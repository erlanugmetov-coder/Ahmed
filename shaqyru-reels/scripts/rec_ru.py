import asyncio, json, sys, os, shutil
from playwright.async_api import async_playwright
OUT=sys.argv[1]
FPS=30; DUR=24.5
PRE={"ev":"uylenu","design":"ak","il":"ru","tier":"prem","time":"18:00","venue":"Ресторан «Алтын Орда»","addr":"Алматы, Кульджинский тракт, 25","hosts":"Нұрлан – Гүлмира","phone":"+77771234567","prog":"18:00 Сбор гостей\n19:00 Беташар\n20:00 Начало тоя","dress":"Белые и бежевые тона"}
SETUP=r"""()=>{
 window.__vt=0;const Q=[];let RAF=[];
 window.setTimeout=(fn,ms)=>{Q.push({at:__vt+(ms||0),fn,rep:0});return Q.length};
 window.setInterval=(fn,ms)=>{Q.push({at:__vt+ms,fn,rep:ms});return Q.length};
 window.clearInterval=()=>{};
 window.requestAnimationFrame=fn=>{RAF.push(fn);return 1};
 window.__tick=(t)=>{__vt=t;
   for(const q of Q.slice()){if(!q.done&&q.at<=t){if(q.rep){q.at+=q.rep}else q.done=1;try{q.fn()}catch(e){}}}
   const r=RAF;RAF=[];r.forEach(f=>{try{f(t)}catch(e){}});
   document.getAnimations().forEach(a=>{if(a.__st===undefined){a.__st=t;a.pause()}a.currentTime=t-a.__st});};
 const st=document.createElement('style');st.textContent=`
  html{scroll-behavior:auto!important}
  .card2{position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 34px;font-family:Montserrat;opacity:0}
  .card2.pain{background:radial-gradient(ellipse at 50% 40%,#3a1c1c,#120c0d 75%);color:#fff}
  .card2.twist{background:radial-gradient(ellipse at 50% 35%,#2a2418,#0f0e12 70%);color:#f1e7d2}
  .card2 .big{font-size:38px;font-weight:800;line-height:1.2}
  .card2 .emo{font-size:76px;margin-bottom:14px}
  .card2 .gold{color:#e9c97a}
  .card2 .sm{font-size:20px;font-weight:600;opacity:.85;margin-top:16px;line-height:1.4}
  .tap{position:fixed;z-index:210;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;background:rgba(233,201,122,.45);border:3px solid #e9c97a;opacity:0;pointer-events:none}
  #pickMap,.maprow,#geoOk,#gisInput,label.f[id=t-mapL]{display:none!important}
  .sticky{visibility:visible!important}`;
 document.head.appendChild(st);
 const mk=(id,cls,html)=>{const d=document.createElement('div');d.id=id;d.className='card2 '+cls;d.innerHTML=html;document.body.appendChild(d)};
 mk('bd','pain','');document.getElementById('bd').style.opacity=1;
 mk('p1','pain','<div class="emo">😰</div><div class="big">Той через 2 недели —<br>а приглашения<br>всё ещё нет?</div>');
 mk('p2','pain','<div class="emo">⏳</div><div class="big">Написали дизайнеру…</div><div class="sm">«Будет готово через 2–3 дня»</div>');
 mk('p3','twist','<div class="emo">😎</div><div class="sm" style="opacity:1;margin:0 0 10px;font-size:26px;color:#e9c97a">Стоп! Не паникуем!</div><div class="big">Теперь приглашение<br>можно сделать<br><span class="gold">самому</span> 🎉</div><div class="sm">— по своему вкусу 👇</div>');
 const tp=document.createElement('div');tp.className='tap';tp.id='tap';document.body.appendChild(tp);
 mk('endc','twist','<div style="font-family:Cormorant Garamond;font-size:58px;font-weight:700;color:#e9c97a">Шақыру</div><div class="sm" style="opacity:1">Выберите дизайн, который нравится,<br>создайте сами и сразу<br>отправьте гостям</div><div class="sm">На 3 языках · карта 2ГИС<br>кнопка «Я приду»</div><div style="margin-top:22px;background:linear-gradient(135deg,#e9c97a,#b8913e);color:#111;font-weight:800;font-size:21px;padding:15px 28px;border-radius:30px">Ссылка в профиле 👆</div>');
}"""
STEP=r"""t=>{
 const cl=x=>Math.max(0,Math.min(1,x)), ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
 const show=(id,a,b,f=300)=>{const e=document.getElementById(id);if(e)e.style.opacity=Math.min(cl((t-a)/f),1-cl((t-(b-f))/f))};
 const bd=document.getElementById('bd');bd.style.opacity=1-cl((t-8000)/300);bd.style.zIndex=199;
 show('p1',0,3700,250);if(t<250)document.getElementById('p1').style.opacity=1;show('p2',3600,6300,250);show('p3',6200,8300,250);
 const pe=(id,a)=>{const e=document.querySelector('#'+id+' .emo');if(!e)return;const k=t-a;if(k<0)return;const s=k<350?0.3+0.9*(k/350):k<550?1.2-0.2*((k-350)/200):1;e.style.transform='scale('+s+') rotate('+(k<900?Math.sin(k/60)*12*(1-k/900):0)+'deg)';e.style.display='inline-block'};
 pe('p1',100);pe('p2',3600);pe('p3',6200);
 const p1e=document.querySelector('#p1 .emo');if(p1e&&t>900&&t<3600)p1e.style.transform='translateX('+Math.sin(t/40)*4+'px)';
 const p1=document.getElementById('p1');if(p1&&t<3700){p1.style.transform='scale('+(1+t/3700*0.06)+')'}
 const W=window;
 if(!W.__s1&&t>=7800){W.__s1=1;const di=document.querySelector('[data-k=date]'),ti=document.querySelector('[data-k=time]');di.type='text';di.value='';di.placeholder='дд.мм.гггг';ti.type='text';ti.value='18:00';const n=document.querySelector('[data-k=n1]');n.scrollIntoView({block:'start'});scrollBy(0,-90)}
 const type=(k,txt,a,b)=>{if(t>=a&&t<=b+40){const el=document.querySelector('[data-k='+k+']');if(!el)return;const n=Math.round(txt.length*cl((t-a)/(b-a)));const v=txt.slice(0,n);if(el.value!==v){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}el.style.borderColor='#0f5a5c'}};
 type('n1','Ерлан',8500,9600);type('n2','Айнаш',9900,11000);
 if(!W.__d&&t>=11300){W.__d=1;const el=document.querySelector('[data-k=date]');el.value='12.06.2027';S.date='2027-06-12';el.style.borderColor='#0f5a5c'}
 const tap=document.getElementById('tap');
 const pb=document.getElementById('previewBtn');
 if(t>=11900&&t<12500&&pb){const r=pb.getBoundingClientRect();tap.style.left=(r.left+r.width/2)+'px';tap.style.top=(r.top+r.height/2)+'px';tap.style.opacity=1-cl((t-11900)/600);tap.style.transform='scale('+(0.6+cl((t-11900)/600))+')'}
 if(!W.__pv&&t>=12300){W.__pv=1;pb.click()}
 if(t>=13400&&t<14000){tap.style.left='50%';tap.style.top='50%';tap.style.opacity=1-cl((t-13400)/600);tap.style.transform='scale('+(0.6+cl((t-13400)/600))+')'}
 if(!W.__ev&&t>=13500){W.__ev=1;['.paybar','.wm','.back'].forEach(s=>{const e=document.querySelector(s);if(e)e.remove()});const e=document.getElementById('env');e&&e.click()}
 __tick(t);
 if(t>15400){const H=document.documentElement.scrollHeight-innerHeight;scrollTo(0,H*ease(cl((t-15400)/6000)))}
 if(W.__ev){['.paybar','.wm','.back'].forEach(s=>{const e=document.querySelector(s);if(e)e.remove()})}
 const e=document.getElementById('endc');if(e)e.style.opacity=cl((t-21300)/500);
}"""
async def main():
    fr="/home/claude/reel/fr_ru"; shutil.rmtree(fr,ignore_errors=True); os.makedirs(fr)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--lang=ru-RU"])
        pg=await b.new_page(viewport={"width":432,"height":768},device_scale_factor=2.5,locale="ru-RU")
        await pg.goto("file:///home/claude/ahmed/shaqyru/index.html"); await pg.wait_for_timeout(600)
        await pg.evaluate("o=>{Object.assign(S,o);document.querySelector('[data-l=ru]').click();S.il='ru';renderUI()}",PRE)
        await pg.evaluate(SETUP)
        N=int(DUR*FPS)
        for f in range(N):
            await pg.evaluate(STEP,f*1000/FPS)
            await pg.screenshot(path=f"{fr}/{f:04d}.jpg",type="jpeg",quality=92)
        await b.close()
    os.system(f"ffmpeg -y -loglevel error -framerate {FPS} -i {fr}/%04d.jpg -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p {OUT}")
asyncio.run(main())
