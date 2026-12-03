import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
async def main(name):
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':432,'height':768})
    await pg.goto('file:///home/claude/reel/hum/'+name);await pg.wait_for_timeout(1000)
    ims=[]
    for t in [0]+[i*1800+1100 for i in range(12)]+[25000]:
      fi=await pg.evaluate(f'render({t})')
      await pg.evaluate(f"(async()=>{{const im=document.getElementById('site');if(im){{im.src=im.dataset.dir+'/f{fi:03d}.jpg';await im.decode()}}await document.getElementById('bgi').decode().catch(()=>0)}})()")
      await pg.evaluate(f'render({t})')
      f=f'/tmp/b_{name}_{len(ims)}.png';await pg.screenshot(path=f);ims.append(Image.open(f).resize((216,384)))
    await b.close()
  W=Image.new('RGB',(216*7,384*2),'white')
  for i,im in enumerate(ims):W.paste(im,((i%7)*216,(i//7)*384))
  W.save('/home/claude/reel/build/board_'+name.replace('.html','.jpg'))
asyncio.run(main(sys.argv[1]))
