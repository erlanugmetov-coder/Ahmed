import sys, os, subprocess, shutil
from playwright.sync_api import sync_playwright
# usage: render.py page.html out_dir duration fps
page_path, out, dur, fps = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4])
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width':432,'height':768}, device_scale_factor=2.5)
    pg.goto('file://' + os.path.abspath(page_path))
    pg.wait_for_timeout(600)
    n = int(dur*fps)
    for i in range(n):
        pg.evaluate(f'render({i/fps})')
        pg.screenshot(path=f'{out}/f{i:05d}.jpg', type='jpeg', quality=92)
    b.close()
print('frames', n)
