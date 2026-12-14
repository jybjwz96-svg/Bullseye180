"""Maakt vooraf HTML van belangrijke pagina's, zodat zoekmachines de inhoud direct zien.
Gebruik (vanuit de projectmap, met een lokale server op poort 8802 zonder nep-API):
  python3 scripts/prerender.py
Vereist: playwright + chrome. De app neemt de pagina daarna gewoon over (zelfde inhoud).
WK-pagina's en productpagina's worden NIET vooraf gemaakt: die veranderen vaak en worden door de app getoond."""
import asyncio, os, re, sys, json
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.environ.get('BASE', 'http://localhost:8802')
SITE = open(os.path.join(ROOT, 'scripts', 'SITE')).read().strip()
locs = re.findall(r'<loc>https?://[^/]+(/[^<]*)</loc>', open(os.path.join(ROOT, 'sitemap.xml')).read())
paths = [p for p in locs if p.startswith(('/webshop', '/gids')) or p in ('/dartcounter', '/over-ons', '/contact', '/faq', '/disclaimer', '/privacy')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1280, 'height': 900})
        n = 0
        for path in paths:  # oude versies eerst weg, zodat we vanaf de lege app-shell renderen
            f = os.path.join(ROOT, path.strip('/'), 'index.html')
            if path != '/' and os.path.isfile(f): os.remove(f)
        for path in paths:
            await pg.goto(BASE + path); await pg.wait_for_timeout(250)
            html = await pg.evaluate("""() => { const d = document.documentElement.cloneNode(true);
              d.querySelectorAll('.party,#toast .x,.ctr-exit,#cmpbar,#tabbar').forEach(e => e.remove());
              d.querySelectorAll('[data-done]').forEach(e => e.removeAttribute('data-done'));
              return '<!DOCTYPE html>\\n' + d.outerHTML; }""")
            html = re.sub(r'<html lang="nl"( data-prerendered="1")*', '<html lang="nl" data-prerendered="1"', html, 1).replace(BASE, SITE)
            out = os.path.join(ROOT, path.strip('/'), 'index.html')
            os.makedirs(os.path.dirname(out), exist_ok=True)
            open(out, 'w').write(html); n += 1
        print(n, "pagina's vooraf gemaakt"); await b.close()
asyncio.run(main())
