// Liwa Box helper v5: fast AI, visitor accounts, demo-day tally and live city boxes.
// Bindings: Workers AI named AI, and a KV namespace named LIWA_KV.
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
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "*").split(",").map(s => s.trim()).filter(Boolean);
    const ok = allowed.includes("*") || allowed.includes(origin);
    const cors = { "Access-Control-Allow-Origin": allowed.includes("*") ? "*" : (ok ? origin : "null"), "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Vary": "Origin" };
    const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method === "GET") return json({ ok: true, service: "Liwa Box AI", version: 5, accounts: !!env.LIWA_KV, tally: !!env.LIWA_KV });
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
