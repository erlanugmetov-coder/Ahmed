import asyncio, json, sys, os, shutil
from playwright.async_api import async_playwright
OUT=sys.argv[1]
FPS=30; DUR=30.6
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
 mk('p1','pain','<div class="emo">😰</div><div class="big">Той через<br>2 недели?</div>');
 mk('p2','pain','<div class="emo">😱</div><div class="big">А приглашения<br>ещё нет?</div>');
 mk('p3','pain','<div class="emo">⏳</div><div class="big">Написали<br>дизайнеру…</div>');
 mk('p4','pain','<div class="emo">😩</div><div class="big" style="font-style:italic">«Будет готово<br>через 2–3 дня»</div>');
 mk('p5','twist','<div class="emo">😎</div><div class="big" style="color:#e9c97a">Стоп!<br>Не паникуем!</div>');
 mk('p6','twist','<div class="emo">🎉</div><div class="big">Теперь приглашение<br>можно сделать<br><span class="gold">самому</span></div>');
 const tp=document.createElement('div');tp.className='tap';tp.id='tap';document.body.appendChild(tp);
 mk('endc','twist','<div class="emo" style="font-size:64px;margin-bottom:6px">👍</div><div style="font-family:Cormorant Garamond;font-size:58px;font-weight:700;color:#e9c97a">Шақыру</div><div class="big" style="font-size:30px;margin-top:10px">Создайте приглашение<br>сами</div>');
 mk('endc2','twist','<div class="big" style="font-size:30px">Создайте приглашение</div><div id="toi" style="font-family:Montserrat;font-weight:900;font-size:96px;line-height:1.05;color:#e9c97a;text-shadow:0 0 30px rgba(233,201,122,.45);margin:8px 0">САМИ</div><div id="arr" style="font-size:56px;margin-top:6px">👆</div><div class="big" style="font-size:28px">Ссылка в шапке профиля</div><div class="sm" style="opacity:1;font-size:20px;margin-top:12px">@shaqyru.toy</div>');
}"""
STEP=r"""t=>{
 const cl=x=>Math.max(0,Math.min(1,x)), ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, P=450.0;
 const show=(id,a,b,f=180)=>{const e=document.getElementById(id);if(e)e.style.opacity=Math.min(cl((t-a)/f),1-cl((t-(b-f))/f))};
 const bd=document.getElementById('bd');bd.style.opacity=1-cl((t-10800)/200);bd.style.zIndex=199;
 for(let i=1;i<=6;i++)show('p'+i,(i-1)*4*P,i*4*P+90,120);if(t<120)document.getElementById('p1').style.opacity=1;
 const pe=(id,a)=>{const e=document.querySelector('#'+id+' .emo');if(!e)return;const k=t-a;if(k<0)return;const s=k<220?0.3+0.95*(k/220):k<400?1.25-0.25*((k-220)/180):1;e.style.transform='scale('+s+') rotate('+(k<900?Math.sin(k/60)*12*(1-k/900):0)+'deg)';e.style.display='inline-block'};
 for(let i=1;i<=6;i++)pe('p'+i,(i-1)*4*P);pe('endc',23400);
 const p1e=document.querySelector('#p1 .emo');if(p1e&&t>500&&t<1800)p1e.style.transform='translateX('+Math.sin(t/40)*4+'px)';
 const bp=()=>{const ph=(t%P)/P;return 1+0.045*Math.max(0,1-ph*4)};
 ['p1','p2','p3','p4','p5','p6'].forEach(id=>{const b=document.querySelector('#'+id+' .big');if(b)b.style.transform='scale('+bp()+')'});
 const W=window;
 if(!W.__s1&&t>=10350){W.__s1=1;const di=document.querySelector('[data-k=date]'),ti=document.querySelector('[data-k=time]');di.type='text';di.value='';di.placeholder='дд.мм.гггг';ti.type='text';ti.value='18:00';const n=document.querySelector('[data-k=n1]');n.scrollIntoView({block:'start'});scrollBy(0,-90)}
 const type=(k,txt,a,b)=>{if(t>=a&&t<=b+40){const el=document.querySelector('[data-k='+k+']');if(!el)return;const n=Math.round(txt.length*cl((t-a)/(b-a)));const v=txt.slice(0,n);if(el.value!==v){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}el.style.borderColor='#0f5a5c'}};
 type('n1','Ерлан',10800,11700);type('n2','Айнаш',11925,12825);
 if(!W.__d&&t>=13050){W.__d=1;const el=document.querySelector('[data-k=date]');el.value='12.06.2027';S.date='2027-06-12';el.style.borderColor='#0f5a5c'}
 const tap=document.getElementById('tap');
 const pb=document.getElementById('previewBtn');
 const T1=13275,T2=14400;
 if(t>=T1&&t<T1+600&&pb){const r=pb.getBoundingClientRect();tap.style.left=(r.left+r.width/2)+'px';tap.style.top=(r.top+r.height/2)+'px';tap.style.opacity=1-cl((t-T1)/600);tap.style.transform='scale('+(0.6+cl((t-T1)/600))+')'}
 if(!W.__pv&&t>=13500){W.__pv=1;pb.click()}
 if(t>=T2-150&&t<T2+450){tap.style.left='50%';tap.style.top='50%';tap.style.opacity=1-cl((t-T2+150)/600);tap.style.transform='scale('+(0.6+cl((t-T2+150)/600))+')'}
 if(!W.__ev&&t>=T2){W.__ev=1;['.paybar','.wm','.back'].forEach(s=>{const e=document.querySelector(s);if(e)e.remove()});const e=document.getElementById('env');e&&e.click()}
 if(t>=T2){let c=document.getElementById('cfz');if(!c){c=document.createElement('canvas');c.id='cfz';c.width=innerWidth*2;c.height=innerHeight*2;c.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:500;pointer-events:none';document.body.appendChild(c);let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const cols=['#e0b13a','#d4a017','#ff5c8a','#ff8c42','#3ec1a8','#6c8cff','#c9a24a'];W.__cf=[];for(let i=0;i<240;i++){const a=-Math.PI/2+(R()-.5)*2.6,v=0.55+R()*1.1;W.__cf.push({vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.25,c:cols[i%cols.length],w:14+R()*16,h:9+R()*10,r:R()*6,vr:(R()-.5)*0.02,sp:R()<.25})}}
 const k=t-T2,x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);if(k<3600){const cx=c.width/2,cy=c.height*0.52,g=0.0011;W.__cf.forEach(p=>{const px=cx+p.vx*k*1.15,py=cy+p.vy*k+0.5*g*k*k*1.15;const al=Math.max(0,1-k/3600);x.save();x.globalAlpha=al;x.translate(px,py);x.rotate(p.r+p.vr*k);x.fillStyle=p.c;if(p.sp){x.beginPath();x.arc(0,0,p.w/2.4,0,7);x.fill()}else x.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.vr*k*3)));x.restore()})}}
 __tick(t);
 if(t>15300){const H=document.documentElement.scrollHeight-innerHeight;scrollTo(0,H*ease(cl((t-15300)/(22500-15300))))}
 if(W.__ev){['.paybar','.wm','.back'].forEach(s=>{const e=document.querySelector(s);if(e)e.remove()})}
 const e=document.getElementById('endc');if(e)e.style.opacity=cl((t-22500)/250);
 const e2=document.getElementById('endc2');if(e2){e2.style.opacity=cl((t-26100)/200);e2.style.zIndex=210} const toi=document.getElementById('toi');if(toi&&t>26100){const k=t-26100;const s0=k<250?0.4+0.8*(k/250):k<420?1.2-0.2*((k-250)/170):1;toi.style.transform='scale('+(s0*(1+0.06*Math.max(0,1-((t%450.0)/450.0)*3)))+')'} const ar=document.getElementById('arr');if(ar)ar.style.transform='translateY('+(Math.abs(Math.sin(t/450.0*Math.PI))*-14)+'px)';
 const cta=document.getElementById('cta');if(cta&&t>22500)cta.style.transform='scale('+(1+0.06*Math.max(0,1-((t%P)/P)*3))+')';
}"""
async def main():
    fr="/home/claude/reel/recm_ru"; shutil.rmtree(fr,ignore_errors=True); os.makedirs(fr)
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
