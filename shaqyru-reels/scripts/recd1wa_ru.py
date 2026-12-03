import asyncio,os,subprocess,shutil
from playwright.async_api import async_playwright
FPS=30;DUR=27.0;out='/home/claude/reel/hum/frd1wa_ru'
shutil.rmtree(out,ignore_errors=True);os.makedirs(out)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':432,'height':768},device_scale_factor=2.5)
    await pg.goto('file:///home/claude/reel/hum/den1v2_ru.html?noloop');await pg.wait_for_timeout(800)
    last=None
    for i in range(int(FPS*DUR)):
      t=i*1000/FPS
      fi=await pg.evaluate(f'render({t})')
      if fi!=last:
        await pg.evaluate(f"(async()=>{{const im=document.getElementById('site');im.src='site/f{fi:03d}.jpg';await im.decode()}})()");last=fi
      await pg.screenshot(path=f'{out}/{i:04d}.jpg',type='jpeg',quality=88)
    await b.close()
asyncio.run(main())
