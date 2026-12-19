"""Liwa Box smoke tests.

Runs the real app in a real browser (Chromium, through Playwright) and checks
that every page and the main journeys work, in English and Arabic, on a laptop
and a phone screen. It needs no internet: calls to the AI server, fonts and
Stripe are blocked, so these tests check the app itself, not those services.

Run from the repository folder:
    pip install playwright
    python -m playwright install chromium
    python tests/smoke_test.py
"""
import asyncio, functools, http.server, os, socketserver, sys, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROUTES = ["home", "shop", "producers", "palm", "year", "points", "gift", "giving",
          "visit", "story", "costs", "join", "about", "box", "orders", "studio"]
VIEWPORTS = {"laptop": (1366, 860), "phone": (390, 844)}
results = []

def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS " if ok else "FAIL ") + name + (f"  ({detail})" if detail and not ok else ""))

def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=ROOT)
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]

async def new_page(browser, base, size):
    page = await browser.new_page(viewport={"width": size[0], "height": size[1]})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)[:160]))
    # Keep the test offline and repeatable: block everything that is not the app itself.
    await page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
    await page.goto(base + "/index.html#home")
    await page.wait_for_timeout(900)
    if await page.query_selector("#gate [data-act=as-vis]"):
        await page.click("#gate [data-act=as-vis]")
        await page.wait_for_timeout(400)
    return page, errors

async def pages_test(browser, base):
    for vname, size in VIEWPORTS.items():
        for lang in ["en", "ar"]:
            page, errors = await new_page(browser, base, size)
            if lang == "ar":
                await page.evaluate("document.querySelector('[data-lang=ar],#langBtn,[data-act=lang]')?.click()")
                await page.wait_for_timeout(500)
                check(f"{vname} Arabic switches to right-to-left", await page.evaluate("document.documentElement.dir") == "rtl")
            bad = []
            for r in ROUTES:
                await page.evaluate(f"location.hash='#{r}'")
                await page.wait_for_timeout(350)
                info = await page.evaluate("""(()=>{const v=document.querySelector('#view,main')||document.body;
                  return {len:(v.innerText||'').trim().length, over:document.documentElement.scrollWidth>innerWidth+2,
                          undef:/undefined|NaN|\\[object Object\\]/.test(v.innerText||'')}})()""")
                if info["len"] < 40 or info["over"] or info["undef"]:
                    bad.append(f"{r}:{info}")
            check(f"{vname} {lang}: all {len(ROUTES)} pages show content, fit the screen, no 'undefined'", not bad, "; ".join(bad))
            check(f"{vname} {lang}: no JavaScript errors", not errors, "; ".join(errors[:3]))
            await page.close()

async def order_test(browser, base):
    page, errors = await new_page(browser, base, VIEWPORTS["laptop"])
    await page.evaluate("location.hash='#shop'"); await page.wait_for_timeout(500)
    await page.click("[data-add]"); await page.wait_for_timeout(300)
    await page.evaluate("location.hash='#checkout'"); await page.wait_for_timeout(700)
    await page.fill("input[name=name]", "Test Visitor")
    await page.fill("input[name=phone]", "0501234567")
    await page.fill("input[name=area]", "Al Furjan")
    before = await page.evaluate("JSON.parse(localStorage.liwabox3||'{}').orders?.length||0")
    await page.evaluate("document.querySelector('form').requestSubmit()"); await page.wait_for_timeout(600)
    has_demo = await page.query_selector("[data-act=paygo]")
    check("checkout opens the payment step", has_demo)
    if has_demo:
        await page.click("[data-act=paygo]"); await page.wait_for_timeout(1300)
    after = await page.evaluate("JSON.parse(localStorage.liwabox3||'{}').orders?.length||0")
    check("a paid order is saved (demo payment)", after == before + 1, f"{before}->{after}")
    total = await page.evaluate("(()=>{const o=JSON.parse(localStorage.liwabox3).orders[0];return o&&(o.total||o.sum||o.amount)})()")
    rc = await page.query_selector(".dlg [data-rcpt]")
    check("the order has a receipt button", rc)
    if rc:
        await rc.click(); await page.wait_for_timeout(700)
        txt = await page.evaluate("document.querySelector('.dlg')?.innerText||''")
        check("the receipt shows the AED 15 shared delivery", "15" in txt)
    await page.evaluate("document.querySelectorAll('[data-act=close]').forEach(x=>x.click())")
    # producer side
    await page.click("[data-act=as-prod]"); await page.wait_for_timeout(700)
    inputs = [i for i in await page.query_selector_all("input") if await i.is_visible()]
    if len(inputs) >= 2:
        await inputs[0].fill("ummsaeed.honey"); await inputs[1].fill("honey"); await inputs[1].press("Enter")
        await page.wait_for_timeout(1000)
    check("demo producer can sign in to the Producer studio", await page.query_selector("[data-stab=orders]"))
    if await page.query_selector("[data-stab=orders]"):
        await page.click("[data-stab=orders]"); await page.wait_for_timeout(500)
        check("the producer's Orders tab lists the new order", "Test Visitor" in await page.evaluate("document.body.innerText"))
    check("order journey: no JavaScript errors", not errors, "; ".join(errors[:3]))
    await page.close()

async def adopt_test(browser, base):
    page, errors = await new_page(browser, base, VIEWPORTS["phone"])
    await page.evaluate("location.hash='#palm'"); await page.wait_for_timeout(700)
    txt = await page.evaluate("document.body.innerText")
    check("Adopt a Palm page shows farms and prices", "AED" in txt and ("palm" in txt.lower()))
    check("Adopt a Palm on a phone: no JavaScript errors", not errors, "; ".join(errors[:3]))
    await page.close()

async def main():
    httpd, port = serve()
    base = f"http://127.0.0.1:{port}"
    async with async_playwright() as p:
        kw = {"args": ["--no-sandbox"]}
        if os.environ.get("CHROME_PATH"):
            kw["executable_path"] = os.environ["CHROME_PATH"]
        browser = await p.chromium.launch(**kw)
        await pages_test(browser, base)
        await order_test(browser, base)
        await adopt_test(browser, base)
        await browser.close()
    httpd.shutdown()
    failed = [r for r in results if not r[1]]
    print(f"\n{len(results) - len(failed)} of {len(results)} checks passed")
    sys.exit(1 if failed else 0)

if __name__ == "__main__":
    asyncio.run(main())
