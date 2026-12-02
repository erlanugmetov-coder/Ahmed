import re
P=450.0
def B(n):return round(n*P)
NEW=r'''STEP=r"""t=>{
 const cl=x=>Math.max(0,Math.min(1,x)), ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, P=%P%;
 const show=(id,a,b,f=180)=>{const e=document.getElementById(id);if(e)e.style.opacity=Math.min(cl((t-a)/f),1-cl((t-(b-f))/f))};
 const bd=document.getElementById('bd');bd.style.opacity=1-cl((t-%B24%)/200);bd.style.zIndex=199;
 for(let i=1;i<=6;i++)show('p'+i,(i-1)*4*P,i*4*P+90,120);if(t<120)document.getElementById('p1').style.opacity=1;
 const pe=(id,a)=>{const e=document.querySelector('#'+id+' .emo');if(!e)return;const k=t-a;if(k<0)return;const s=k<220?0.3+0.95*(k/220):k<400?1.25-0.25*((k-220)/180):1;e.style.transform='scale('+s+') rotate('+(k<900?Math.sin(k/60)*12*(1-k/900):0)+'deg)';e.style.display='inline-block'};
 for(let i=1;i<=6;i++)pe('p'+i,(i-1)*4*P);pe('endc',%B52%);
 const p1e=document.querySelector('#p1 .emo');if(p1e&&t>500&&t<%B4%)p1e.style.transform='translateX('+Math.sin(t/40)*4+'px)';
 const bp=()=>{const ph=(t%P)/P;return 1+0.045*Math.max(0,1-ph*4)};
 ['p1','p2','p3','p4','p5','p6'].forEach(id=>{const b=document.querySelector('#'+id+' .big');if(b)b.style.transform='scale('+bp()+')'});
 const W=window;
 if(!W.__s1&&t>=%B23%){W.__s1=1;const di=document.querySelector('[data-k=date]'),ti=document.querySelector('[data-k=time]');di.type='text';di.value='';di.placeholder='%PH%';ti.type='text';ti.value='18:00';const n=document.querySelector('[data-k=n1]');n.scrollIntoView({block:'start'});scrollBy(0,-90)}
 const type=(k,txt,a,b)=>{if(t>=a&&t<=b+40){const el=document.querySelector('[data-k='+k+']');if(!el)return;const n=Math.round(txt.length*cl((t-a)/(b-a)));const v=txt.slice(0,n);if(el.value!==v){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}el.style.borderColor='#0f5a5c'}};
 type('n1','Ерлан',%B24%,%B26%);type('n2','Айнаш',%B26.5%,%B28.5%);
 if(!W.__d&&t>=%B29%){W.__d=1;const el=document.querySelector('[data-k=date]');el.value='12.06.2027';S.date='2027-06-12';el.style.borderColor='#0f5a5c'}
 const tap=document.getElementById('tap');
 const pb=document.getElementById('previewBtn');
 const T1=%B29.5%,T2=%B32%;
 if(t>=T1&&t<T1+600&&pb){const r=pb.getBoundingClientRect();tap.style.left=(r.left+r.width/2)+'px';tap.style.top=(r.top+r.height/2)+'px';tap.style.opacity=1-cl((t-T1)/600);tap.style.transform='scale('+(0.6+cl((t-T1)/600))+')'}
 if(!W.__pv&&t>=%B30%){W.__pv=1;pb.click()}
 if(t>=T2-150&&t<T2+450){tap.style.left='50%';tap.style.top='50%';tap.style.opacity=1-cl((t-T2+150)/600);tap.style.transform='scale('+(0.6+cl((t-T2+150)/600))+')'}
 if(!W.__ev&&t>=T2){W.__ev=1;['.paybar','.wm','.back'].forEach(s=>{const e=document.querySelector(s);if(e)e.remove()});const e=document.getElementById('env');e&&e.click()}
 if(t>=T2){let c=document.getElementById('cfz');if(!c){c=document.createElement('canvas');c.id='cfz';c.width=innerWidth*2;c.height=innerHeight*2;c.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:500;pointer-events:none';document.body.appendChild(c);let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const cols=['#e0b13a','#d4a017','#ff5c8a','#ff8c42','#3ec1a8','#6c8cff','#c9a24a'];W.__cf=[];for(let i=0;i<240;i++){const a=-Math.PI/2+(R()-.5)*2.6,v=0.55+R()*1.1;W.__cf.push({vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.25,c:cols[i%cols.length],w:14+R()*16,h:9+R()*10,r:R()*6,vr:(R()-.5)*0.02,sp:R()<.25})}}
 const k=t-T2,x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);if(k<3600){const cx=c.width/2,cy=c.height*0.52,g=0.0011;W.__cf.forEach(p=>{const px=cx+p.vx*k*1.15,py=cy+p.vy*k+0.5*g*k*k*1.15;const al=Math.max(0,1-k/3600);x.save();x.globalAlpha=al;x.translate(px,py);x.rotate(p.r+p.vr*k);x.fillStyle=p.c;if(p.sp){x.beginPath();x.arc(0,0,p.w/2.4,0,7);x.fill()}else x.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.vr*k*3)));x.restore()})}}
 __tick(t);
 if(t>%B34%){const H=document.documentElement.scrollHeight-innerHeight;scrollTo(0,H*ease(cl((t-%B34%)/(%B50%-%B34%))))}
 if(W.__ev){['.paybar','.wm','.back'].forEach(s=>{const e=document.querySelector(s);if(e)e.remove()})}
 const e=document.getElementById('endc');if(e)e.style.opacity=cl((t-%B50%)/250);
 const cta=document.getElementById('cta');if(cta&&t>%B50%)cta.style.transform='scale('+(1+0.06*Math.max(0,1-((t%P)/P)*3))+')';
}"""'''
CARDS={"ru": ["<div class=\"emo\">😰</div><div class=\"big\">Той через<br>2 недели?</div>", "<div class=\"emo\">😱</div><div class=\"big\">А приглашения<br>ещё нет?</div>", "<div class=\"emo\">⏳</div><div class=\"big\">Написали<br>дизайнеру…</div>", "<div class=\"emo\">😩</div><div class=\"big\" style=\"font-style:italic\">«Будет готово<br>через 2–3 дня»</div>", "<div class=\"emo\">😎</div><div class=\"big\" style=\"color:#e9c97a\">Стоп!<br>Не паникуем!</div>", "<div class=\"emo\">🎉</div><div class=\"big\">Теперь приглашение<br>можно сделать<br><span class=\"gold\">самому</span></div>"], "kz": ["<div class=\"emo\">😰</div><div class=\"big\">Той 2 аптадан<br>кейін бе?</div>", "<div class=\"big\">Ал шақыру<br>әлі жоқ па?</div>", "<div class=\"emo\">⏳</div><div class=\"big\">Дизайнерге<br>жаздыңыз…</div>", "<div class=\"big\" style=\"font-style:italic\">«2–3 күнде<br>дайын болады»</div>", "<div class=\"emo\">😎</div><div class=\"big\" style=\"color:#e9c97a\">Тоқта!<br>Абыржымаңыз!</div>", "<div class=\"emo\">🎉</div><div class=\"big\">Енді шақыруды<br><span class=\"gold\">өзіңіз</span><br>жасай аласыз</div>"]}
def fill(s,ph):
    s=s.replace('%P%',str(P)).replace('%PH%',ph)
    return re.sub(r'%B([\d.]+)%',lambda m:str(B(float(m.group(1)))),s)
for src,dst,ph in [('rec_ru.py','recm_ru.py','дд.мм.гггг'),('rec3.py','recm_kz.py','кк.аа.жжжж')]:
    s=open(src).read()
    s=re.sub(r'STEP=r"""t=>\{.*?\n\}"""',lambda m:fill(NEW,ph),s,flags=re.S)
    s=s.replace("mk('endc','twist','<div style=\"font-family:Cormorant","mk('endc','twist','<div class=\"emo\" style=\"font-size:64px;margin-bottom:6px\">👍</div><div style=\"font-family:Cormorant",1)
    s=s.replace('<div style="margin-top:22px;background:linear-gradient','<div id="cta" style="margin-top:22px;background:linear-gradient',1)
    s=s.replace('DUR=24.5','DUR=30.6')
    L='ru' if 'ru' in dst else 'kz'
    s=re.sub(r" mk\('p1'.*?\n mk\('p2'.*?\n mk\('p3'.*?\n",lambda m:''.join(" mk('p%d','%s','%s');\n"%(i+1,'twist' if i>=4 else 'pain',h) for i,h in enumerate(CARDS[L])),s,flags=re.S)
    assert "mk('p6'" in s
    s=re.sub(r'fr="/home/claude/reel/[^"]+"','fr="/home/claude/reel/'+dst[:-3]+'"',s)
    for k in ['👍','id="cta"','DUR=30.6','%B',str(P)]:
        assert (k in s)!=(k=='%B'),(dst,k)
    open(dst,'w').write(s)
print('ok')
