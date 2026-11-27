"""Turkey Run playtest + screenshots (Playwright, Chromium headless).
Serves game/ on :8081 (already running). Writes screenshots to screenshots/.
"""
import json
import sys
import time

sys.path.insert(0, '/home/hatch/workspace/airdrop-agent/.venv/lib/python3.12/site-packages')
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:8081'
OUT = '/home/hatch/workspace/makefun/turkey-game/screenshots'
errors = []
requests = []

with sync_playwright() as p:
    browser = p.chromium.launch(args=['--no-sandbox', '--disable-gpu'])
    page = browser.new_page(viewport={'width': 1280, 'height': 720})
    page.on('console', lambda m: errors.append(f'console.{m.type}: {m.text}') if m.type in ('error', 'warning') else None)
    page.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
    page.on('request', lambda r: requests.append(r.url))

    # --- 1. Title screen ---
    page.goto(BASE + '/?shot=title', wait_until='networkidle')
    page.wait_for_timeout(1200)
    title_ok = page.evaluate("() => !!window.__TURKEY_GAME__ && !!document.querySelector('canvas')")
    print('title loads:', title_ok)
    page.screenshot(path=f'{OUT}/02-title.png')
    print('shot 02-title.png')

    # --- 2. Cover: in-play chase ---
    page.goto(BASE + '/?shot=cover', wait_until='networkidle')
    page.wait_for_timeout(1200)
    state = page.evaluate("() => window.__TURKEY_GAME__.scene ? 'GameScene' : 'none'")
    print('cover scene:', state)
    page.screenshot(path=f'{OUT}/01-cover.png')
    print('shot 01-cover.png')

    # --- 3. Hazard: kitchen jump over oven ---
    page.goto(BASE + '/?shot=hazard', wait_until='networkidle')
    page.wait_for_timeout(1200)
    page.screenshot(path=f'{OUT}/03-hazard.png')
    print('shot 03-hazard.png')

    # --- 4. End screen (caught) ---
    page.goto(BASE + '/?shot=end', wait_until='networkidle')
    page.wait_for_timeout(1200)
    page.screenshot(path=f'{OUT}/04-end.png')
    print('shot 04-end.png')

    # --- 5. Real play: title -> start -> run -> HUD moves ---
    page.goto(BASE + '/', wait_until='networkidle')
    page.wait_for_timeout(1000)
    page.keyboard.press('Enter')
    page.wait_for_timeout(500)
    s0 = page.evaluate("() => window.__TURKEY_GAME__.state()")
    # jump a few times, dash once
    page.keyboard.press('Space')
    page.wait_for_timeout(600)
    page.keyboard.press('Space')
    page.wait_for_timeout(800)
    page.keyboard.press('Shift')
    page.wait_for_timeout(1500)
    s1 = page.evaluate("() => window.__TURKEY_GAME__.state()")
    print('play start:', json.dumps(s0))
    print('play after 3.4s:', json.dumps(s1))
    hud = page.evaluate("""() => {
        const c = document.querySelector('canvas');
        return { canvas: !!c, w: c ? c.width : 0, h: c ? c.height : 0 };
    }""")
    print('canvas:', json.dumps(hud))

    # --- 6. Force caught: 1 life + farmer on top ---
    # (headless rAF runs slow, so the 900ms game-time switch takes ~4s real)
    page.evaluate("() => { const g = window.__TURKEY_GAME__; g.setLives(1); g.setFarmerGap(30); }")
    page.wait_for_timeout(5000)
    end1 = page.evaluate("() => window.__TURKEY_GAME__.activeScenes()")
    print('after forced catch, active scenes:', end1)
    page.wait_for_timeout(500)

    # --- 7. Restart from end screen, then force escape ---
    page.keyboard.press('Enter')
    page.wait_for_timeout(800)
    page.evaluate("() => { window.__TURKEY_GAME__.setDistance(749); }")
    page.wait_for_timeout(5000)
    end2 = page.evaluate("() => window.__TURKEY_GAME__.activeScenes()")
    print('after forced escape, active scenes:', end2)

    # --- 8. Restart again, confirm back in play ---
    page.keyboard.press('Enter')
    page.wait_for_timeout(800)
    s2 = page.evaluate("() => window.__TURKEY_GAME__.state()")
    print('after restart:', json.dumps(s2))

    browser.close()

external = [u for u in requests if not u.startswith('http://localhost:8081') and not u.startswith('data:')]
print('---')
print('external requests:', len(external), external[:5])
print('errors:', len(errors))
for e in errors[:10]:
    print(' ', e)
