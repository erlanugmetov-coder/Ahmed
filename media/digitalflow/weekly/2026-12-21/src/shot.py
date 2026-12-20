import sys,os
from playwright.sync_api import sync_playwright
# shot.py page.html t out.png
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':432,'height':768},device_scale_factor=2)
    pg.goto('file://'+os.path.abspath(sys.argv[1]));pg.wait_for_timeout(600)
    for a in sys.argv[2:]:
        t,out=a.split(':');pg.evaluate(f'render({t})');pg.screenshot(path=out)
    b.close()
