import asyncio,os,sys,shutil
from playwright.async_api import async_playwright
html,outd,q=sys.argv[1],sys.argv[2],(sys.argv[3] if len(sys.argv)>3 else '')
FPS=30;DUR=float(os.environ.get('DUR','27'));out='/home/claude/reel/hum/'+outd
shutil.rmtree(out,ignore_errors=True);os.makedirs(out)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':432,'height':768},device_scale_factor=2.5)
    await pg.goto('file:///home/claude/reel/hum/'+html+q);await pg.wait_for_timeout(1200)
    last=None
    for i in range(int(FPS*DUR)):
      t=i*1000/FPS
      fi=await pg.evaluate(f'render({t})')
      if fi!=last:
        await pg.evaluate(f"(async()=>{{const im=document.getElementById('site');im.src=im.dataset.dir+'/f{fi:03d}.jpg';await im.decode()}})()");last=fi
      await pg.evaluate("document.getElementById('bgi').decode().catch(()=>0)")
      await pg.screenshot(path=f'{out}/{i:04d}.jpg',type='jpeg',quality=88)
    await b.close()
asyncio.run(main())
