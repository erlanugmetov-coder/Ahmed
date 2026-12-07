import re
import json,html as H
from PIL import Image
HUM='/home/claude/reel/hum/'
CLOSE={'apke_c.png':(734,-110,226),'apa_c.png':(683,-42,225),'couple_c.png':(994,-347,235),'dove_tired_c.png':(1418,-1026,221),
 'qudagi2_c.png':(1207,-575,218),'dove_relax_c.png':(1571,-547,227),'boy_tired_c.png':(686,-127,205),'qudagi_sad_c.png':(907,-269,175)}
def size(img):
  im=Image.open(HUM+img);return im.size
def headx(img):
  im=Image.open(HUM+img).convert('RGBA');w,h=im.size;a=im.split()[3]
  xs=[];
  for y in range(int(h*0.02),int(h*0.15),3):
    for x in range(0,w,2):
      if a.getpixel((x,y))>128: xs.append(x)
  return sum(xs)/len(xs)/w if xs else 0.5
def charstyle(img,mode,dx=0):
  w,h=size(img)
  if mode=='close':
    if img in CLOSE:
      W,L,T=CLOSE[img];return f'width:{W}px;left:{L+dx}px;top:{T}px;transform-origin:50% 20%'
    hh=1300;ww=w*hh/h;L=216-headx(img)*ww
    return f'height:{hh}px;left:{L+dx:.0f}px;top:212px;transform-origin:50% 20%'
  if mode=='medium':
    hh=820;ww=w*hh/h;return f'height:{hh}px;left:{216-ww/2+dx:.0f}px;top:230px;transform-origin:50% 25%'
  if img=='dove_tired_c.png': return 'width:428px;left:2px;bottom:120px'
  if img=='dove_relax_c.png': return 'width:430px;left:1px;bottom:90px'
  if img=='couple_c.png': return 'width:420px;left:6px;bottom:20px'
  if img in ('boy_horse_c.png','horse_sit_c.png','boy_relax_c.png'): return f'width:428px;left:{2+dx}px;bottom:70px'
  hh=520;ww=w*hh/h
  if ww>420: ww=420;hh=h*ww/w
  return f'height:{hh:.0f}px;left:{216-ww/2+dx:.0f}px;bottom:24px'
def build(spec,out):
  SD=spec.get('site','site');shots=spec['shots'];end=spec['end'];N=len(shots)
  endb=N*4
  css=open(HUM+'golub6_ru.html').read();head=css[:css.index('<body>')]
  head=head.replace('.bub{position:absolute;','.bub{position:absolute;width:max-content;max-width:392px;')
  head=head.replace('</style>','.cap{z-index:20}\n#cf{z-index:5}\n.pl{color:#fff;-webkit-text-stroke:5px #111;paint-order:stroke fill;letter-spacing:1px;text-shadow:0 4px 0 #111}\n</style>')
  body=['<body>\n<div id="bg"></div><img id="bgi" src="bg_yard.jpg"><div style="display:none"><img src="bg_yard.jpg"><img src="bg_hall.jpg"><img src="bg_yurt.jpg"><img src="bg_yardw.jpg"><img src="bg_steppe.jpg"></div>']
  for i,s in enumerate(shots):
    el=[f'<div class="s" id="S{i}">']
    k=s['type']
    if k=='char':
      el.append(f'<img class="ch" id="C{i}" src="{s["img"]}" style="{charstyle(s["img"],s["mode"],s.get("dx",0))}">')
      if s.get('extra')=='dove_fly': el.append(f'<img class="ch" id="X{i}" src="dove_c.png" style="width:190px;right:-6px;top:330px;transform-origin:50% 50%">')
      if s.get('sun'): el.append('<div id="SUN{i}" style="position:absolute;right:30px;top:180px;width:110px;height:110px;border-radius:50%;background:#ffd84d;box-shadow:0 0 60px #ffd84d"></div>'.replace('{i}',str(i)))
      if s.get('stars'): el.append(f'<div class="cap" id="ST{i}" style="top:{s["stars"][1]}px;left:{s["stars"][0]}px;right:auto;font-size:56px">💫</div>')
    elif k=='phone':
      el.append(f'<div id="phone"><img id="site" data-dir="{spec.get("site","site")}" src="{spec.get("site","site")}/f001.jpg"></div>')
    elif k=='chat':
      el.append(f'<div class="wa" id="W{i}"><div class="top">{s["title"]}</div>')
      y=70
      if s.get('link'):
        el.append(f'<div class="msg me" id="M{i}_L" style="top:70px;width:250px"><div class="lk"><img src="{SD}/f050.jpg" style="width:100%;height:120px;object-fit:cover;object-position:top;display:block"><div class="tt">{s["link"]}</div></div>bit.ly/toigakel…</div>');y=282
      for j,(n,t) in enumerate(s['msgs']):
        el.append(f'<div class="msg" id="M{i}_{j}" style="top:{y+j*(58 if len(s['msgs'])<5 else 54)}px"><b>{n}</b>{t}</div>')
      el.append('</div>')
    elif k=='bus':
      el.append(f'<img class="ch" id="BUS{i}" src="bus_c.png" style="width:560px;left:440px;bottom:110px"><img class="ch" id="LAMB{i}" src="lamb_c.png" style="width:170px;left:1010px;bottom:110px">')
    if s.get('cap'):
      two='<br>' in s['cap'];L=len(s['cap']);fs=s.get('capfs',25 if two else (27 if L<=20 else 23))
      el.append(f'<div class="cap" id="K{i}" style="top:{s.get('captop',22 if two else 38)}px;font-size:{fs}px;{"" if two else "white-space:nowrap"}"><span class="pl">{s["cap"]}</span></div>')
    if s.get('bigcap'):
      el.append(f'<div class="cap" id="K{i}" style="top:140px;font-size:52px"><span class="pl">{s["bigcap"]}</span></div>')
    if s.get('badge'):
      el.append(f'<div class="badge" id="BD{i}" style="position:absolute;right:24px;top:150px;background:#e53935;color:#fff;font-weight:900;font-size:30px;padding:8px 18px;border-radius:30px;border:4px solid #111;box-shadow:4px 5px 0 #111">{s["badge"]}</div>')
    if s.get('bub'):
      side=s.get('side','l');pos='left:16px' if side=='l' else 'right:14px'
      tx=s.get('tx',120)
      el.append(f'<div class="bub {side}" id="B{i}" style="--tx:{tx}px;{pos};top:{s.get("btop",118)}px">{s["bub"]}</div>')
    el.append('</div>');body.append('\n'.join(el))
  e=end
  body.append(f'''<div class="s" id="END"><img class="ch" id="E1" src="{e["chars"][0][0]}" style="{e["chars"][0][1]}"><img class="ch" id="E2" src="{e["chars"][1][0]}" style="{e["chars"][1][1]}">
 {e["html"]}</div>''')
  body.append('<div id="wm" style="position:absolute;left:0;right:0;top:86px;text-align:center;z-index:500;font-family:M,Montserrat,sans-serif;font-weight:700;font-size:14px;color:rgba(255,255,255,.9);text-shadow:0 1px 3px rgba(0,0,0,.6);letter-spacing:.4px">💌 @toiga.kel.kz</div>\n<canvas id="cf" width="1080" height="1920"></canvas>')
  meta=[{'type':s['type'],'mode':s.get('mode'),'bg':s['bg'],'frames':s.get('frames'),'msgs':len(s.get('msgs',[])),'link':bool(s.get('link')),'extra':s.get('extra'),'stars':bool(s.get('stars')),'badge':bool(s.get('badge'))} for s in shots]
  js='''<script>
const P=450,B=n=>n*P,cl=x=>Math.max(0,Math.min(1,x));
const pop=k=>k<0?0:k<200?0.3+0.95*(k/200):k<360?1.25-0.25*((k-200)/160):1;
const $=id=>document.getElementById(id);
const DURMS='''+str(int(spec.get('dur',27)*1000))+''';const SH='''+json.dumps(meta)+''',N=SH.length,ENDB='''+str(endb)+''';
const LOOP=!location.search.includes('noloop');
let seed=3;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const parts=[];for(let i=0;i<220;i++){parts.push({x:R(),vx:(R()-.5)*0.5,vy:0.25+R()*0.5,c:['#ffd84d','#ff5c8a','#3ec1a8','#6c8cff','#ff8c42','#fff'][i%6],w:14+R()*16,h:9+R()*10,r:R()*6,vr:(R()-.5)*0.02,d:R()*1500})}
const OFF={yard:[-650,-150,-450],hall:[-400,-750,-100],yurt:[-600,-250,-800],yardw:[-650,-150,-450],steppe:[-500,-150,-800]};
function setbg(bg,i,kb){if(bg.startsWith('linear')){$('bgi').style.display='none';$('bg').style.background=bg}else{const o=OFF[bg][i%3];$('bgi').style.display='block';$('bgi').src='bg_'+bg+'.jpg';$('bgi').style.left=(o+(i%2?-60:60)*cl(kb/B(4)))+'px';$('bg').style.background='#000'}}
window.render=function(t){
 document.querySelectorAll('.ch,.bub,.cap,#phone,.wa,.badge').forEach(e=>e.style.transform='');
 let si=Math.floor(t/B(4));let loopFrame=LOOP&&t>=DURMS-450;if(loopFrame)si=0;
 const inEnd=!loopFrame&&t>=B(ENDB);
 for(let i=0;i<N;i++)$('S'+i).style.opacity=(!inEnd&&i===si)?1:0;
 $('END').style.opacity=inEnd?1:0;$('wm').style.opacity=inEnd?0:1;
 const kb=loopFrame?B(4):t-B(si*4);const k=si===0?kb+500:kb;
 const punch=1+0.07*Math.max(0,1-kb/180);document.body.style.transform=loopFrame?'':`scale(${punch})`;
 let fi=1;
 if(inEnd){$('bgi').style.display='none';$('bg').style.background='linear-gradient(160deg,#2b1055,#7597de)';const ke=t-B(ENDB);
   $('E1').style.transform=`translateY(${(1-cl(ke/300))*300}px)`;$('E2').style.transform=`translateY(${(1-cl((ke-B(1))/300))*300}px)`;
   ['E3','TOI','UP','SLOG'].forEach((id,j)=>{const e=$(id);if(e)e.style.transform=`scale(${pop(ke-B([0,1,3,5][j]))})`});
 } else {
  const s=SH[si];setbg(s.bg,si,kb);
  const C=$('C'+si);
  if(C){ if(s.mode==='close')C.style.transform=`scale(${1+0.05*cl(k/B(4))})`; else if(s.type==='char'&&s.extra!=='walk')C.style.transform=`translateY(${(1-cl(k/250))*400}px)`; }
  if(s.extra==='walk'&&C)C.style.transform=`translateX(${(1-cl(k/500))*-420}px)`;
  const X=$('X'+si);if(X)X.style.transform=`translateX(${(1-cl(k/500))*300}px) translateY(${Math.sin(t/120)*12}px)`;
  const ST=$('ST'+si);if(ST)ST.style.transform=`rotate(${t/4}deg) scale(${cl((k-300)/200)})`;
  const Bb=$('B'+si);if(Bb)Bb.style.transform=`scale(${pop(k)})`;
  const K=$('K'+si);if(K)K.style.transform=`scale(${pop(k)})`;
  const BD=$('BD'+si);if(BD)BD.style.transform=`scale(${pop(k)})`;
  if(s.type==='phone'){const [a,b]=s.frames||[1,110];fi=Math.max(1,Math.min(162,Math.round(a+(b-a)*cl(k/B(4)))));$('phone').style.transform=`scale(${1+0.1*cl(k/B(4))})`}
  if(s.type==='chat'){const L=$('M'+si+'_L');if(L)L.style.transform=`scale(${pop(k)})`;for(let j=0;j<s.msgs;j++){$('M'+si+'_'+j).style.transform=`scale(${pop(k-B((s.link?0.6:0.2)+j*Math.min(0.8,3/s.msgs)))})`}}
  if(s.type==='bus'){$('BUS'+si).style.transform=`translateX(${-cl(k/B(4))*1050}px)`;$('LAMB'+si).style.transform=`translateX(${-cl((k-B(0.8))/B(3.2))*900}px) translateY(${-Math.abs(Math.sin(t/140))*22}px) scaleX(-1)`}
 }
 {const bt=(t%P)/P,bb=Math.max(0,1-bt*3.5),amp=(Math.floor(t/P)%4==0)?1.6:1;
  document.querySelectorAll('.ch').forEach(e=>{if(e.id.startsWith('BUS'))return;e.style.transform+=` translateY(${-bb*10*amp}px) scaleY(${1+0.025*bb*amp})`});
  document.querySelectorAll('.bub,.cap,.badge').forEach(e=>{e.style.transform+=` scale(${1+0.04*bb*amp})`});
  document.querySelectorAll('#phone,.wa').forEach(e=>{e.style.transform+=` translateY(${-bb*7*amp}px)`});}
 const c=$('cf'),x=c.getContext('2d');x.clearRect(0,0,1080,1920);
 let cs=-1;if(inEnd)cs=B(ENDB);else if(!loopFrame&&SH[si].type==='phone')cs=B(si*4)+250;
 if(cs>=0&&t>=cs){const kk=t-cs;parts.forEach(p=>{const tt=kk-p.d;if(tt<0)return;const py=-60+tt*p.vy*1.4;const px=p.x*1080+Math.sin(tt/300+p.r)*40+p.vx*tt;if(py>1980)return;x.save();x.translate(px,py);x.rotate(p.r+p.vr*tt);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.vr*tt*3)));x.restore()})}
 window.__fi=fi;return fi;
}
</script></body></html>'''
  open(HUM+out,'w').write(re.sub(r'#flash\{[^}]*\}\n?','',head)+'\n'.join(body)+js)
END_RU='''<div class="cap" id="E3" style="top:80px;font-size:32px">Создайте приглашение</div>
 <div class="cap" id="TOI" style="top:125px;font-size:104px;color:#ffd84d">САМИ</div>
 <div class="cap" id="UP" style="top:265px;font-size:27px">👆 Ссылка в шапке<br>профиля</div>
 <div class="cap" id="SLOG" style="top:340px;font-size:50px;color:#ffd84d">Тойға кел! 💌</div>'''
