// Liwa Box helper v6: fast AI, visitor accounts, demo-day tally, live city boxes,
// shared Bridge chats between visitors and producers, and Stripe checkout (test mode only).
// Bindings: Workers AI named AI, and a KV namespace named LIWA_KV.
// Optional secret: STRIPE_SECRET_KEY (must start with sk_test_; live keys are refused).
const FAST = "@cf/meta/llama-3.1-8b-instruct-fp8-fast";
const SMART = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const IMAGE_MODEL = "@cf/black-forest-labs/flux-1-schnell";
const DAY = 86400;

const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const rand = n => hex(crypto.getRandomValues(new Uint8Array(n)));
async function hashPw(pw, saltHex) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 100000 }, key, 256));
}
// Bridge: producer keys are SHA-256 of "liwabox-bridge:<id>:<password>" for the sample producers.
const PRODUCER_KEYS = {"honey": "140888b394ad0284af7c0d43b3a4560afb652cca8223446d9e416ea75856060f", "dates": "581a04c8a67c289fe78bc27a4146862345fb127f0449a47382154e936cdfe919", "bakhoor": "a06150f1c349fcc7071971fd8750ec888886529d0f922292d9092c976f677d32"};
const PRODUCERS = Object.keys(PRODUCER_KEYS);
const RETURN_OK = /^https:\/\/zaynnotfound\.github\.io\/(liwabox|yahla)\/|^http:\/\/localhost(:\d+)?\//;
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "*").split(",").map(s => s.trim()).filter(Boolean);
    const ok = allowed.includes("*") || allowed.includes(origin);
    const cors = { "Access-Control-Allow-Origin": allowed.includes("*") ? "*" : (ok ? origin : "null"), "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Vary": "Origin" };
    const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method === "GET") return json({ ok: true, service: "Liwa Box AI", version: 6, accounts: !!env.LIWA_KV, tally: !!env.LIWA_KV, bridge: !!env.LIWA_KV, stripe: /^sk_test_/.test(env.STRIPE_SECRET_KEY || "") });
    if (request.method !== "POST") return json({ error: "Use POST" }, 405);
    if (!ok) return json({ error: "Site not allowed" }, 403);
    let body; try { body = await request.json(); } catch { return json({ error: "Bad request" }, 400); }
    const path = new URL(request.url).pathname;

    /* ---------- demo-day tally: pre-orders and adoptions ---------- */
    if (path === "/tally") {
      const KV = env.LIWA_KV;
      if (!KV) return json({ error: "tally_off" }, 503);
      const day = new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10);
      const read = async k => { try { return JSON.parse(await KV.get(k) || "null") || { orders: 0, adopt: 0 }; } catch { return { orders: 0, adopt: 0 }; } };
      const month = day.slice(0, 7), CITY = ["ad", "dxb", "ain"];
      const boxes = async () => { const o = {}; for (const c of CITY) o[c] = +(await KV.get("box:" + month + ":" + c) || 0); return o; };
      if (body.op === "add") {
        const kind = body.kind === "adopt" ? "adopt" : "orders";
        const ip = request.headers.get("CF-Connecting-IP") || "x";
        const ik = "tip:" + ip + ":" + day, n = +(await KV.get(ik) || 0);
        if (n >= 40) return json({ error: "rate_limited" }, 429);
        await KV.put(ik, String(n + 1), { expirationTtl: 2 * DAY });
        const d = await read("tally:" + day), a = await read("tally:all");
        d[kind]++; a[kind]++;
        await KV.put("tally:" + day, JSON.stringify(d), { expirationTtl: 60 * DAY });
        await KV.put("tally:all", JSON.stringify(a));
        if (kind === "orders" && CITY.includes(body.city)) { const bk = "box:" + month + ":" + body.city; await KV.put(bk, String(+(await KV.get(bk) || 0) + 1), { expirationTtl: 70 * DAY }); }
        return json({ ok: true, day, today: d, all: a, boxes: await boxes() });
      }
      return json({ ok: true, day, today: await read("tally:" + day), all: await read("tally:all"), boxes: await boxes() });
    }

    /* ---------- Bridge: shared chats between a visitor and a producer ---------- */
    if (path.startsWith("/bridge/")) {
      const KV = env.LIWA_KV;
      if (!KV) return json({ error: "bridge_off" }, 503);
      const pid = String(body.pid || "");
      if (!PRODUCERS.includes(pid)) return json({ error: "bad_producer" }, 400);
      const isProducer = typeof body.pk === "string" && same(body.pk, PRODUCER_KEYS[pid]);
      const vidOk = v => /^[a-f0-9]{24,64}$/.test(v || "");
      const readThread = async vid => { try { return JSON.parse(await KV.get("bt:" + pid + ":" + vid) || "[]"); } catch { return []; } };
      if (path === "/bridge/thread") {
        if (!vidOk(body.vid)) return json({ error: "bad_visitor" }, 400);
        return json({ msgs: await readThread(body.vid) });
      }
      if (path === "/bridge/inbox") {
        if (!isProducer) return json({ error: "producer_only" }, 401);
        let idx = []; try { idx = JSON.parse(await KV.get("bi:" + pid) || "[]"); } catch {}
        const threads = [];
        for (const t of idx.slice(0, 20)) threads.push({ vid: t.vid, at: t.at, msgs: await readThread(t.vid) });
        return json({ threads });
      }
      if (path === "/bridge/post") {
        const vid = String(body.vid || ""), m = body.msg || {};
        if (!vidOk(vid)) return json({ error: "bad_visitor" }, 400);
        const from = ["v", "p", "s"].includes(m.from) ? m.from : null;
        if (!from) return json({ error: "bad_message" }, 400);
        // Producers' own replies need the producer key; AI replies are labelled ai.
        if (from === "p" && !isProducer && !m.ai) return json({ error: "producer_only" }, 401);
        const str = (x, n) => typeof x === "string" ? x.slice(0, n) : undefined;
        const clean = { id: str(m.id, 40) || rand(6), from, text: str(m.text, 1500) || "", tr: str(m.tr, 1500), lang: str(m.lang, 40), to: str(m.to, 40), code: str(m.code, 16), about: str(m.about, 20), ai: m.ai ? 1 : undefined, err: m.err ? 1 : undefined, at: Date.now() };
        if (!clean.text && !clean.tr) return json({ error: "empty" }, 400);
        const th = await readThread(vid);
        const i = th.findIndex(x => x.id === clean.id);
        if (i >= 0) { clean.at = th[i].at; th[i] = clean; } else { if (th.length >= 200) return json({ error: "thread_full" }, 429); th.push(clean); }
        await KV.put("bt:" + pid + ":" + vid, JSON.stringify(th), { expirationTtl: 90 * DAY });
        if (from === "v") {
          let idx = []; try { idx = JSON.parse(await KV.get("bi:" + pid) || "[]"); } catch {}
          idx = [{ vid, at: Date.now() }, ...idx.filter(x => x.vid !== vid)].slice(0, 50);
          await KV.put("bi:" + pid, JSON.stringify(idx), { expirationTtl: 90 * DAY });
        }
        return json({ ok: true, msg: clean });
      }
      return json({ error: "Not found" }, 404);
    }

    /* ---------- Stripe checkout, test mode only ---------- */
    if (path.startsWith("/pay/")) {
      const key = env.STRIPE_SECRET_KEY || "";
      if (!/^sk_test_/.test(key)) return json({ error: "stripe_off" }, 503);
      const stripe = async (method, url, form) => {
        const r = await fetch("https://api.stripe.com/v1/" + url, { method, headers: { Authorization: "Bearer " + key, "Content-Type": "application/x-www-form-urlencoded" }, body: form ? form.toString() : undefined });
        const d = await r.json(); if (!r.ok) throw new Error((d.error && d.error.message) || "stripe_error"); return d;
      };
      if (path === "/pay/session") {
        const ret = String(body.returnUrl || "");
        if (!RETURN_OK.test(ret)) return json({ error: "bad_return" }, 400);
        const lines = (Array.isArray(body.lines) ? body.lines : []).slice(0, 30);
        if (!lines.length) return json({ error: "empty" }, 400);
        const f = new URLSearchParams();
        f.set("mode", "payment");
        let total = 0, bad = false;
        lines.forEach((l, i) => {
          const name = String(l.name || "Liwa Box item").slice(0, 120), aed = Math.round(Number(l.aed) * 100), q = Math.max(1, Math.min(20, Math.floor(Number(l.q) || 1)));
          if (!(aed > 0 && aed <= 500000)) { bad = true; return; }
          total += aed * q;
          f.set(`line_items[${i}][price_data][currency]`, "aed");
          f.set(`line_items[${i}][price_data][product_data][name]`, name);
          f.set(`line_items[${i}][price_data][unit_amount]`, String(aed));
          f.set(`line_items[${i}][quantity]`, String(q));
        });
        if (bad) return json({ error: "bad_price" }, 400);
        if (total > 1000000) return json({ error: "too_much" }, 400);
        const base = ret.split("#")[0].split("?")[0];
        f.set("success_url", base + "?paid={CHECKOUT_SESSION_ID}#orders");
        f.set("cancel_url", base + "?paycancel=1#checkout");
        f.set("metadata[order]", String(body.order || "").slice(0, 40));
        try { const s = await stripe("POST", "checkout/sessions", f); return json({ url: s.url, id: s.id }); }
        catch (e) { return json({ error: "stripe_failed", detail: String(e.message).slice(0, 200) }, 502); }
      }
      if (path === "/pay/check") {
        const id = String(body.id || "");
        if (!/^cs_test_[A-Za-z0-9]+$/.test(id)) return json({ error: "bad_session" }, 400);
        try { const s = await stripe("GET", "checkout/sessions/" + id); return json({ paid: s.payment_status === "paid", amount: s.amount_total / 100, currency: s.currency, order: s.metadata && s.metadata.order }); }
        catch (e) { return json({ error: "stripe_failed", detail: String(e.message).slice(0, 200) }, 502); }
      }
      return json({ error: "Not found" }, 404);
    }

    /* ---------- accounts ---------- */
    if (path.startsWith("/auth/") || path.startsWith("/me/")) {
      const KV = env.LIWA_KV;
      if (!KV) return json({ error: "accounts_off" }, 503);
      const session = async () => {
        const t = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
        if (!/^[a-f0-9]{64}$/.test(t)) return null;
        const email = await KV.get("sess:" + t);
        return email ? { t, email } : null;
      };
      const newSession = async (email) => { const t = rand(32); await KV.put("sess:" + t, email, { expirationTtl: 30 * DAY }); return t; };

      if (path === "/auth/signup") {
        const name = String(body.name || "").trim().slice(0, 60);
        const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
        const pw = String(body.password || "");
        if (!name) return json({ error: "name_required" }, 400);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: "bad_email" }, 400);
        if (pw.length < 8 || pw.length > 200) return json({ error: "weak_password" }, 400);
        if (await KV.get("user:" + email)) return json({ error: "email_taken" }, 409);
        const salt = rand(16);
        await KV.put("user:" + email, JSON.stringify({ name, salt, hash: await hashPw(pw, salt), created: Date.now() }));
        return json({ token: await newSession(email), name, email });
      }
      if (path === "/auth/login") {
        const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
        const pw = String(body.password || "");
        const fails = Number(await KV.get("fail:" + email) || 0);
        if (fails >= 8) return json({ error: "too_many_tries" }, 429);
        const raw = await KV.get("user:" + email);
        const u = raw ? JSON.parse(raw) : null;
        const good = u && same(await hashPw(pw, u.salt), u.hash);
        if (!good) { await KV.put("fail:" + email, String(fails + 1), { expirationTtl: 900 }); return json({ error: "wrong_login" }, 401); }
        if (fails) await KV.delete("fail:" + email);
        return json({ token: await newSession(email), name: u.name, email });
      }
      const s = await session();
      if (!s) return json({ error: "signed_out" }, 401);
      if (path === "/auth/logout") { await KV.delete("sess:" + s.t); return json({ ok: true }); }
      if (path === "/me/get") {
        const u = JSON.parse(await KV.get("user:" + s.email) || "{}");
        const data = JSON.parse(await KV.get("data:" + s.email) || "null");
        return json({ name: u.name, email: s.email, data });
      }
      if (path === "/me/save") {
        const str = JSON.stringify(body.data ?? null);
        if (str.length > 400000) return json({ error: "too_big" }, 413);
        await KV.put("data:" + s.email, str);
        return json({ ok: true });
      }
      if (path === "/me/delete") {
        await KV.delete("data:" + s.email); await KV.delete("user:" + s.email); await KV.delete("sess:" + s.t);
        return json({ ok: true });
      }
      return json({ error: "Not found" }, 404);
    }

    /* ---------- AI ---------- */
    if (!env.AI) return json({ error: "Workers AI binding named AI is missing" }, 500);
    if (path === "/chat") {
      const messages = (Array.isArray(body.messages) ? body.messages.slice(-20) : [])
        .filter(m => m && ["system", "user", "assistant"].includes(m.role) && typeof m.content === "string")
        .map(m => ({ role: m.role, content: m.content.slice(0, 14000) }));
      if (!messages.length) return json({ error: "No messages" }, 400);
      const max_tokens = Math.max(64, Math.min(Number(body.max_tokens) || 500, 1500));
      const models = body.smart ? [SMART, FAST] : [FAST, SMART];
      let last = "";
      for (const model of models) {
        try {
          if (body.stream) {
            const stream = await env.AI.run(model, { messages, max_tokens, temperature: 0.6, stream: true });
            return new Response(stream, { headers: { ...cors, "Content-Type": "text/event-stream", "Cache-Control": "no-cache" } });
          }
          const r = await env.AI.run(model, { messages, max_tokens, temperature: 0.6 });
          let text = r?.response ?? r?.choices?.[0]?.message?.content;
          if (text && typeof text !== "string") text = JSON.stringify(text);
          if (text) return json({ text, model });
          last = "Empty answer";
        } catch (e) { last = String(e && e.message || e); }
      }
      const limit = /neuron|quota|limit|4006|capacity/i.test(last);
      return json({ error: limit ? "daily_limit" : "ai_failed", detail: last.slice(0, 300) }, limit ? 429 : 502);
    }
    if (path === "/image") {
      const prompt = String(body.prompt || "").slice(0, 1800);
      if (!prompt) return json({ error: "No prompt" }, 400);
      try {
        const r = await env.AI.run(IMAGE_MODEL, { prompt, steps: 4 });
        if (!r || !r.image) return json({ error: "No image" }, 502);
        return json({ image: "data:image/jpeg;base64," + r.image });
      } catch (e) {
        const m = String(e && e.message || e);
        return json({ error: /neuron|quota|limit|4006/i.test(m) ? "daily_limit" : "ai_failed", detail: m.slice(0, 300) }, 502);
      }
    }
    return json({ error: "Not found" }, 404);
  }
};
