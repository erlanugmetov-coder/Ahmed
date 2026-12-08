import asyncio,os,shutil,re,sys
from playwright.async_api import async_playwright
src=open('/home/claude/reel/rec_ru.py').read()
SETUP=re.search(r'SETUP=r"""(.*?)"""',src,re.S).group(1);SETUP=SETUP[:SETUP.index(' const mk=')]+'}'
out='/home/claude/reel/hum/site_stol_kz';shutil.rmtree(out,ignore_errors=True);os.makedirs(out)
FPS=30;DUR=5.4
STEP=r"""t=>{const cl=x=>Math.max(0,Math.min(1,x)),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
 ['.paybar','.wm','.back','.pickbar'].forEach(s=>document.querySelectorAll(s).forEach(e=>e.remove()));
 if(!window.__o&&t>=300){window.__o=1;const e=document.getElementById('env');e&&e.click()}
 __tick(t);
 if(t>1500){const H=document.documentElement.scrollHeight-innerHeight;scrollTo(0,H*ease(cl((t-1500)/3800)))}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--lang=kk-KZ"])
    pg=await b.new_page(viewport={'width':432,'height':768},device_scale_factor=1.4,locale='kk-KZ')
    await pg.goto('file:///home/claude/ahmed/shaqyru/index.html');await pg.wait_for_timeout(500)
    link=await pg.evaluate('demoLink({ev:"uylenu",design:"ak",n1:"Ерлан",n2:"Айнаш",il:"kk",geo:"",date:"2027-06-12",dress:"Ақ және ашық бежевый түстер"})')
    link=link.replace('https://erlanugmetov-coder.github.io/Ahmed/shaqyru/','file:///home/claude/ahmed/shaqyru/index.html').replace('?demo=1','?demo=view&g='+__import__('urllib.parse').parse.quote('Нұрлан аға')+'&s=5')
    await pg.add_init_script(f"window.__SETUP=({SETUP})")
    await pg.goto(link);await pg.wait_for_timeout(1200)
    await pg.evaluate('window.__SETUP()')
    for f in range(int(FPS*DUR)):
      await pg.evaluate(STEP,f*1000/FPS)
      await pg.screenshot(path=f'{out}/f{f+1:03d}.jpg',type='jpeg',quality=85)
    await b.close()
asyncio.run(main())
