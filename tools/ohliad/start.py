"""Початкові картинки міст для головної: media/misto/start<клас>.webp"""
import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    for k in (5, 6, 7, 8, 9):
        c = b.new_context(viewport={"width": 1366, "height": 900}, service_workers="block"); g = c.new_page()
        g.goto("http://localhost:8765/misto/" + ("" if k == 6 else f"{k}/"), wait_until="load"); g.wait_for_function("!!localStorage['shl-pic']", timeout=90000)
        s = g.evaluate("JSON.parse(localStorage['shl-pic']).p"); open(f"out/start{k}.webp", "wb").write(base64.b64decode(s.split(",")[1])); print(k, s[:22], len(s)); c.close()
    b.close()
