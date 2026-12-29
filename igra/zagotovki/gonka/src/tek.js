// Все картинки поверхностей рисуются кодом при загрузке: асфальт, штукатурка, окна, листья, вывески
import * as T from 'three';
export let sluch=(s=>()=>((s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),(s^s>>>14)>>>0)/4294967296))(77);
export function semya(n){let s=n*7919+13;return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const SHR='Mont,"Arial Black",Arial,sans-serif';
export function shum(N,cel,okt=4,seed=1){ // бесшовный шум 0..1
  const o=new Float32Array(N*N);let am=1,su=0;const R=semya(seed);
  for(let k=0;k<okt;k++){const c=cel<<k;if(c>N)break;const g=new Float32Array(c*c).map(()=>R());
    for(let y=0;y<N;y++){const fy=y*c/N,y0=fy|0,ty=fy-y0,sy=ty*ty*(3-2*ty),y1=(y0+1)%c;
      for(let x=0;x<N;x++){const fx=x*c/N,x0=fx|0,tx=fx-x0,sx=tx*tx*(3-2*tx),x1=(x0+1)%c;
        o[y*N+x]+=am*((g[y0*c+x0]*(1-sx)+g[y0*c+x1]*sx)*(1-sy)+(g[y1*c+x0]*(1-sx)+g[y1*c+x1]*sx)*sy)}}
    su+=am;am*=.55}
  for(let i=0;i<o.length;i++)o[i]/=su;return o}
export function holst(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
export function tx(c,{srgb=true,rep=true,an=8}={}){const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=an;return t}
export function normali(h,N,k){const d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,a=(h[y*N+(x+1)%N]-h[y*N+(x+N-1)%N])*k,b=(h[((y+1)%N)*N+x]-h[((y+N-1)%N)*N+x])*k,l=1/Math.hypot(a,b,1);d[i*4]=(-a*l*.5+.5)*255;d[i*4+1]=(-b*l*.5+.5)*255;d[i*4+2]=(l*.5+.5)*255;d[i*4+3]=255}
  const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
function izMassiva(N,f){const d=new Uint8Array(N*N*4);for(let i=0;i<N*N;i++){const v=f(i);d[i*4]=v[0];d[i*4+1]=v[1];d[i*4+2]=v[2];d[i*4+3]=v[3]??255}const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
// асфальт: r яркость зерна, g лужи, b трещины
export function asfalt(){const N=512,zer=shum(N,128,2,3),kr=shum(N,8,5,4),lu=shum(N,3,4,9),R=semya(5),tr=new Float32Array(N*N);
  for(let k=0;k<13;k++){let x=R()*N,y=R()*N,a=R()*6.28;const L=60+R()*170;for(let i=0;i<L;i++){a+=(R()-.5)*.9;x+=Math.cos(a);y+=Math.sin(a);const X=((x|0)+N*4)%N,Y=((y|0)+N*4)%N;tr[Y*N+X]=1;if(R()<.5)tr[Y*N+(X+1)%N]=.7}}
  const h=new Float32Array(N*N);for(let i=0;i<N*N;i++)h[i]=zer[i]*.55+kr[i]*.5-tr[i]*.5;
  return{karta:izMassiva(N,i=>[Math.min(255,(zer[i]*.55+kr[i]*.45)*255),lu[i]*255,tr[i]*255]),nor:normali(h,N,2.2)}}
export function shtukaturka(){const N=256,a=shum(N,64,3,21),b=shum(N,4,4,22);const h=new Float32Array(N*N);for(let i=0;i<N*N;i++)h[i]=a[i];return{karta:izMassiva(N,i=>{const v=205+((a[i]-.5)*46+(b[i]-.5)*62);return[v,v,v]}),nor:normali(h,N,1.1)}}
// окна: 4x2 вида, на каждом занавески и рама
export function okna(){const[c,g]=holst(1024,512),[e,q]=holst(1024,512);const R=semya(8);
  for(let k=0;k<8;k++){const X=(k%4)*256,Y=(k>>2)*256;
    const gr=g.createLinearGradient(X,Y,X,Y+256);gr.addColorStop(0,'#2b3642');gr.addColorStop(1,'#11171e');g.fillStyle=gr;g.fillRect(X,Y,256,256);
    const w=q.createRadialGradient(X+128,Y+70,10,X+128,Y+110,190);w.addColorStop(0,'#fff');w.addColorStop(.5,'#c9c9c9');w.addColorStop(1,'#5a5a5a');q.fillStyle=w;q.fillRect(X,Y,256,256);
    for(const[z,f]of[[g,.5],[q,1]]){z.save();z.beginPath();z.rect(X,Y,256,256);z.clip();
      const zan=(x0,x1)=>{for(let x=x0;x<x1;x+=9){const s=Math.sin(x*.7)*.12;z.fillStyle=f<1?`rgba(${150+s*200|0},${140+s*200|0},${125+s*200|0},.55)`:`rgba(${60+s*260|0},${52+s*260|0},${44+s*260|0},.62)`;z.fillRect(X+x,Y,9,256)}};
      if(k%4==0){zan(0,58);zan(198,256)}if(k%4==1)zan(0,256);if(k%4==2){zan(150,256)}
      if(k==3||k==6){z.fillStyle=f<1?'#1f3a24':'#152a12';for(let i=0;i<16;i++){z.beginPath();z.ellipse(X+60+R()*70,Y+170+R()*50,16,7,R()*3,0,7);z.fill()}z.fillRect(X+72,Y+214,44,42)}
      if(k==7){z.fillStyle=f<1?'#0b0d10':'#1b1712';z.beginPath();z.arc(X+150,Y+130,22,0,7);z.fill();z.beginPath();z.roundRect(X+112,Y+152,78,110,26);z.fill()}
      if(k==5){z.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<4;i++)z.fillRect(X+20,Y+60+i*44,216,6)}
      z.fillStyle=f<1?'#d9dad6':'#0a0a0a';z.fillRect(X+122,Y,12,256);z.fillRect(X,Y+74,256,9);z.lineWidth=16;z.strokeStyle=z.fillStyle;z.strokeRect(X,Y,256,256);z.restore()}}
  return{karta:tx(c),svet:tx(e)}}
// витрины: 4 вида
export function vitriny(){const[c,g]=holst(1024,256),[e,q]=holst(1024,256);const R=semya(18);
  for(let k=0;k<4;k++){const X=k*256;const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#33404a');gr.addColorStop(1,'#141a20');g.fillStyle=gr;g.fillRect(X,0,256,256);
    const w=q.createLinearGradient(0,0,0,256);w.addColorStop(0,'#fffdf5');w.addColorStop(.75,'#d8c8a8');w.addColorStop(1,'#6b5a44');q.fillStyle=w;q.fillRect(X,0,256,256);
    const cv=[['#c78a3c','#e0b060','#a86a28'],['#c0392b','#2e6da4','#e2b93b','#3b8f5a'],['#e8f4f0','#49a37a','#d05050'],['#d8577e','#f0c040','#7a4fb0','#e88a50']][k];
    for(let p=0;p<4;p++){const y=62+p*48;q.fillStyle='#7a5a3a';q.fillRect(X+14,y+30,228,5);for(let x=20;x<228;){const s=9+R()*18,h=14+R()*16;q.fillStyle=cv[R()*cv.length|0];if(k==0||k==3){q.beginPath();q.ellipse(X+x+s/2,y+30-h/2,s/2,h/2,0,0,7);q.fill()}else q.fillRect(X+x,y+30-h,s-2,h);x+=s+2}}
    for(const z of[g,q]){z.fillStyle='#1a1d20';z.fillRect(X+124,0,8,256);z.fillRect(X,40,256,6);z.lineWidth=12;z.strokeStyle='#1a1d20';z.strokeRect(X,0,256,256)}}
  return{karta:tx(c),svet:tx(e)}}
export function list(){const[c,g]=holst(256,256);const R=semya(4);for(let i=0;i<210;i++){const a=R()*6.28,r=Math.sqrt(R())*112,l=.62+R()*.5;g.fillStyle=`rgb(${70*l|0},${118*l|0},${48*l|0})`;g.save();g.translate(128+Math.cos(a)*r,128+Math.sin(a)*r);g.rotate(R()*6.28);g.beginPath();g.ellipse(0,0,13,6,0,0,7);g.fill();g.restore()}return tx(c,{rep:false})}
// ---- слова игры
export const SLOVA=[
 {kz:'АЛМА',ru:'яблоко',c:'#e0342f',i:'alma'},{kz:'НАН',ru:'хлеб',c:'#e08a1e',i:'nan'},{kz:'СҮТ',ru:'молоко',c:'#2b8fd9',i:'sut'},
 {kz:'ГҮЛ',ru:'цветок',c:'#d6408f',i:'gul'},{kz:'КІТАП',ru:'книга',c:'#7a4be0',i:'kitap'},{kz:'ДӘРІХАНА',ru:'аптека',c:'#12a35c',i:'dari'}];
export function znak(g,i,x,y,s){g.save();g.translate(x,y);g.scale(s/100,s/100);g.lineJoin=g.lineCap='round';const O=(c,...a)=>{g.fillStyle=c;g.beginPath();g.ellipse(...a);g.fill()},P=(c,f)=>{g.fillStyle=c;g.beginPath();f();g.fill()};
  if(i=='alma'){O('#ff4a42',-16,8,26,30,0,0,7);O('#ff4a42',16,8,26,30,0,0,7);O('#ff8d80',-22,-4,7,11,.5,0,7);g.strokeStyle='#6b3a1a';g.lineWidth=7;g.beginPath();g.moveTo(0,-14);g.quadraticCurveTo(2,-34,10,-40);g.stroke();O('#4fbf4a',20,-32,15,7,-.4,0,7)}
  if(i=='nan'){P('#c9762a',()=>g.roundRect(-42,-24,84,52,26));P('#f0b25a',()=>g.roundRect(-38,-24,76,40,20));g.strokeStyle='#c9762a';g.lineWidth=6;for(const q of[-20,0,20]){g.beginPath();g.moveTo(q-6,-14);g.lineTo(q+6,6);g.stroke()}}
  if(i=='sut'){P('#f4f8fc',()=>{g.moveTo(-14,-42);g.lineTo(14,-42);g.lineTo(14,-22);g.quadraticCurveTo(28,-10,28,6);g.lineTo(28,42);g.lineTo(-28,42);g.lineTo(-28,6);g.quadraticCurveTo(-28,-10,-14,-22)});P('#2b8fd9',()=>g.roundRect(-16,-48,32,12,4));P('#7cc4f5',()=>g.roundRect(-28,6,56,20,2))}
  if(i=='gul'){for(let k=0;k<6;k++)O('#ff7ab8',Math.cos(k*1.047)*24,Math.sin(k*1.047)*24,17,17,0,0,7);O('#ffd23e',0,0,15,15,0,0,7)}
  if(i=='kitap'){P('#ffffff',()=>{g.moveTo(0,-26);g.quadraticCurveTo(-22,-40,-44,-30);g.lineTo(-44,28);g.quadraticCurveTo(-22,18,0,32);g.quadraticCurveTo(22,18,44,28);g.lineTo(44,-30);g.quadraticCurveTo(22,-40,0,-26)});g.strokeStyle='#7a4be0';g.lineWidth=5;g.beginPath();g.moveTo(0,-26);g.lineTo(0,32);for(const q of[-12,2]){g.moveTo(-34,q);g.lineTo(-12,q+4);g.moveTo(34,q);g.lineTo(12,q+4)}g.stroke()}
  if(i=='dari'){P('#ffffff',()=>g.roundRect(-40,-40,80,80,16));P('#12a35c',()=>{g.rect(-10,-28,20,56);g.rect(-28,-10,56,20)})}
  if(i=='shai'){P('#ffffff',()=>{g.moveTo(-34,-14);g.lineTo(34,-14);g.quadraticCurveTo(30,30,0,32);g.quadraticCurveTo(-30,30,-34,-14)});O('#b5561f',0,-14,30,8,0,0,7)}
  if(i=='duken'){P('#ffffff',()=>g.roundRect(-30,-16,60,56,6));g.strokeStyle='#ffffff';g.lineWidth=7;g.beginPath();g.arc(0,-16,16,Math.PI,0);g.stroke()}
  g.restore()}
// вывески улицы: 8 строк 1024x256
export const VYV=[['ДӘРІХАНА','dari','#0c8f4e','#d9ffe9'],['НАН','nan','#c4650c','#fff0c9'],['КІТАП','kitap','#5a2fc0','#e9ddff'],['ГҮЛДЕР','gul','#b82374','#ffe0f0'],['ДҮКЕН','duken','#c42a22','#ffe3dc'],['ДӘМХАНА','shai','#0f7c8c','#d8fbff'],['СҮТ','sut','#1766b8','#e0f1ff'],['АЛМА','alma','#a81f2b','#ffe6e0']];
export function vyveski(){const[c,g]=holst(1024,2048);VYV.forEach(([s,i,f,t],k)=>{const Y=k*256;const gr=g.createLinearGradient(0,Y,0,Y+256);gr.addColorStop(0,f);gr.addColorStop(1,'#000');g.fillStyle='#0a0a0c';g.fillRect(0,Y,1024,256);g.fillStyle=f;g.beginPath();g.roundRect(10,Y+10,1004,236,26);g.fill();g.globalAlpha=.35;g.fillStyle=gr;g.fill();g.globalAlpha=1;g.lineWidth=9;g.strokeStyle=t;g.beginPath();g.roundRect(24,Y+24,976,208,18);g.stroke();
    let fs=150;g.font=`800 ${fs}px ${SHR}`;let w=g.measureText(s).width;const mx=690;if(w>mx){fs*=mx/w;g.font=`800 ${fs}px ${SHR}`;w=g.measureText(s).width}
    const vs=190+30+w,x0=512-vs/2;znak(g,i,x0+92,Y+128,170);g.fillStyle=t;g.textBaseline='middle';g.textAlign='left';g.fillText(s,x0+218,Y+136)});return tx(c,{rep:false})}
export function vyveskiV(){const[c,g]=holst(1024,1024);[0,2,3,4].forEach((n,k)=>{const[s,i,f,t]=VYV[n],X=k*256;g.fillStyle='#0a0a0c';g.fillRect(X,0,256,1024);g.fillStyle=f;g.beginPath();g.roundRect(X+10,10,236,1004,24);g.fill();g.lineWidth=8;g.strokeStyle=t;g.beginPath();g.roundRect(X+22,22,212,980,16);g.stroke();znak(g,i,X+128,120,140);const L=[...s],h=Math.min(150,770/L.length);g.fillStyle=t;g.textAlign='center';g.textBaseline='middle';g.font=`800 ${Math.min(128,h*1.02)}px ${SHR}`;L.forEach((b,j)=>g.fillText(b,X+128,225+(770-h*L.length)/2+h*(j+.5)))});return tx(c,{rep:false})}
export function ukazatel(){const[c,g]=holst(1024,256);g.fillStyle='#0d5fb0';g.fillRect(0,0,1024,256);g.lineWidth=8;g.strokeStyle='#fff';g.beginPath();g.roundRect(14,14,996,228,20);g.stroke();g.beginPath();g.moveTo(620,30);g.lineTo(620,226);g.stroke();g.fillStyle='#fff';g.textBaseline='middle';g.font=`800 62px ${SHR}`;g.fillText('Абай',150,92);g.fillText('даңғылы',150,164);g.font=`800 56px ${SHR}`;g.fillText('Көктөбе',650,92);g.lineWidth=16;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(84,196);g.lineTo(84,66);g.moveTo(50,104);g.lineTo(84,66);g.lineTo(118,104);g.moveTo(700,172);g.lineTo(880,172);g.moveTo(846,140);g.lineTo(880,172);g.lineTo(846,204);g.stroke();return tx(c,{rep:false})}
// фриз с орнаментом
export function ornament(){const[c,g]=holst(512,128);g.fillStyle='#e9dcc0';g.fillRect(0,0,512,128);g.strokeStyle='#a8482e';g.lineWidth=11;g.lineCap='round';for(let k=0;k<4;k++){const X=k*128+64;for(const s of[-1,1]){g.beginPath();g.moveTo(X,112);g.lineTo(X,60);g.bezierCurveTo(X,16,X+s*50,12,X+s*46,46);g.bezierCurveTo(X+s*44,68,X+s*20,62,X+s*24,44);g.stroke()}}g.fillStyle='#a8482e';g.fillRect(0,0,512,7);g.fillRect(0,121,512,7);return tx(c)}
export function doska(sl,sZnakom){const[c,g]=holst(1024,384);g.fillStyle=sl.c;g.beginPath();g.roundRect(12,12,1000,360,70);g.fill();const gr=g.createLinearGradient(0,0,0,384);gr.addColorStop(0,'rgba(255,255,255,.28)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=gr;g.fill();g.lineWidth=16;g.strokeStyle='#fff';g.beginPath();g.roundRect(34,34,956,316,52);g.stroke();
  let fs=210;const mx=sZnakom?620:880;g.font=`800 ${fs}px ${SHR}`;let w=g.measureText(sl.kz).width;if(w>mx){fs*=mx/w;g.font=`800 ${fs}px ${SHR}`;w=g.measureText(sl.kz).width}g.fillStyle='#fff';g.textBaseline='middle';
  if(sZnakom){const x0=512-(230+w)/2;znak(g,sl.i,x0+100,192,215);g.textAlign='left';g.fillText(sl.kz,x0+240,204)}else{g.textAlign='center';g.fillText(sl.kz,512,204)}const t=tx(c,{rep:false});return t}
export function pyatno(){const[c,g]=holst(128,128);const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.42)');r.addColorStop(.6,'rgba(255,255,255,.09)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return tx(c,{rep:false})}
