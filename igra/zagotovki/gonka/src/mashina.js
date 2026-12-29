// Машина: кузов по сечениям, стёкла, колёса, фонари, крыло с именем. Плюс игрушечная машина и встречные.
import * as T from 'three';
import {Setka} from './setka.js';
import {holst,tx,SHR} from './tek.js';
import {osvet} from './mat.js';
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mi=(a,b,t)=>a+(b-a)*t;
function kr(tab,z){if(z<=tab[0][0])return tab[0][1];for(let i=1;i<tab.length;i++)if(z<=tab[i][0]){const[a,b]=tab[i-1],[c,d]=tab[i],p=i>1?tab[i-2]:tab[i-1],q=i<tab.length-1?tab[i+1]:tab[i],t=(z-a)/(c-a),m0=(d-p[1])/(c-p[0]||1)*(c-a),m1=(q[1]-b)/(q[0]-a||1)*(c-a),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b+(t3-2*t2+t)*m0+(-2*t3+3*t2)*d+(t3-t2)*m1}return tab[tab.length-1][1]}
function poverh(f,nu,nv){const p=[],ix=[],u=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){p.push(...f(i/nu,j/nv));u.push(j/nv,i/nu)}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+1,c=a+nv+1,d=c+1;ix.push(a,b,d,a,d,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('aLit',new T.Float32BufferAttribute(new Float32Array(p.length),3));g.setIndex(ix);g.computeVertexNormals();return g}
// таблицы спортивного купе: z от -2.2 (нос) до 2.2 (корма)
const W_=[[-2.2,.70],[-2.0,.86],[-1.4,.955],[-.6,.93],[.3,.935],[1.1,.99],[1.55,1.025],[2.0,.99],[2.2,.94]];
const H_=[[-2.2,.56],[-1.9,.68],[-1.2,.83],[-.8,.885],[0,.93],[.8,.985],[1.4,1.02],[1.9,1.035],[2.2,1.0]];
const KOL=[-1.33,1.52],RK=.375;
const yb=z=>{let y=.20+.24*sm(1.75,2.1,z);for(const k of KOL){const d=Math.abs(z-k),R=.44;if(d<R)y=Math.max(y,.33+Math.sqrt(R*R-d*d)*.98)}return y};
function kuzov(t,v){const z=-2.2+4.4*t,W=kr(W_,z),H=kr(H_,z),b=yb(z),s=v*2-1,a=Math.abs(s),q=Math.sign(s)||1;let x,y;let fl=0;for(const k of KOL){const d=Math.abs(z-k);fl=Math.max(fl,1-sm(.40,.72,d))}
  if(a>.52){const r=(1-a)/.48;y=mi(b,H-.11,r);const h=(y-.2)/(H-.31);x=W*(.93+.07*Math.sin(Math.min(1,h)*2.6))+fl*.045*sm(.0,.5,h)-(1-sm(.0,.22,h))*.03;x-=.028*Math.exp(-Math.pow((h-.52)/.12,2))*(1-fl)}
  else{const r=a/.52,ed=Math.pow(r,5);y=H-.11*ed+.028*(1-r*r)-.03*Math.exp(-Math.pow((r-.62)/.13,2))*(z<-.7?1:.3);x=(W+(fl*.045))*Math.pow(r,.93)*(1-.0*ed)}
  return[q*x,y,z]}
const RV=[[-.98,.885],[-.55,1.10],[-.15,1.255],[.25,1.30],[.7,1.265],[1.2,1.145],[1.62,1.03]],RW=[[-.98,.66],[-.3,.60],[.4,.585],[1.0,.55],[1.62,.46]];
function salon(t,v,d=0){const z=mi(-.98,1.62,t),Y=kr(RV,z)+d,B=kr(H_,z)-.05,w=kr(RW,z)+d,s=v*2-1,a=Math.abs(s),q=Math.sign(s)||1;const wb=mi(.80,.64,sm(.2,1.6,z))+d;let x,y;if(a>.5){const r=(1-a)/.5;y=mi(B,Y-.075,r);x=mi(wb,w,Math.pow(r,1.15))}else{const r=a/.5;y=Y-.075*Math.pow(r,4);x=w*r}return[q*x,y,z]}
export function koleso(r,sh,M,yark){const G=new T.Group(),sh_=new T.Mesh(new T.CylinderGeometry(r,r,sh,30,1,true),M.rez);sh_.rotation.z=Math.PI/2;const S=new Setka();
  const pr=(x0,x1,r0,r1,c,n=30)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,P=(x,R,q)=>[x,Math.sin(q)*R,Math.cos(q)*R];S.chet(P(x0,r0,a),P(x0,r0,b),P(x1,r1,b),P(x1,r1,a),[Math.sign(x1-x0+.001)*.5||.7,Math.sin(a)*.6,Math.cos(a)*.6],c)}};
  const X=sh/2;pr(X-.0,X-.02,r,r*.76,'#0b0b0c');pr(X-.015,X-.03,r*.77,r*.72,yark);pr(X-.05,X-.16,r*.72,r*.70,'#33363a');pr(X-.16,X-.16,r*.7,.02,'#101113');
  for(let k=0;k<7;k++){const a=k/7*6.2832;for(const o of[-.09,.09]){const c=Math.cos(a+o*1.4),s=Math.sin(a+o*1.4),c1=Math.cos(a+o*.5),s1=Math.sin(a+o*.5),w=.022,n=[-s,c];const A=[X-.02,s*r*.73,c*r*.73],B=[X-.045,s1*.05,c1*.05];S.chet([A[0],A[1]+c*w,A[2]-s*w],[A[0],A[1]-c*w,A[2]+s*w],[B[0],B[1]-c1*w,B[2]+s1*w],[B[0],B[1]+c1*w,B[2]-s1*w],[1,0,0],'#c9ced3')}}
  pr(X-.03,X-.03,.07,.0,yark,14);const d=new T.Mesh(S.geo(),M.disk);G.add(sh_,d);return G}
export class Mashina{constructor(M0,env){const G=this.G=new T.Group(),ost=o=>osvet(o,'totalEmissiveRadiance=vec3(0.);');this.kr=new T.MeshPhysicalMaterial({color:'#02a9d6',roughness:.30,metalness:.18,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25,side:T.DoubleSide});osvet(this.kr,'totalEmissiveRadiance=diffuseColor.rgb*vec3(.10,.12,.15)*uMok;');
  const st=ost(new T.MeshPhysicalMaterial({color:'#0a0d10',roughness:.06,metalness:0,clearcoat:1,envMapIntensity:1.5})),ch=ost(new T.MeshStandardMaterial({color:'#0c0d0f',roughness:.42,metalness:.3,side:T.DoubleSide})),kb=ost(new T.MeshStandardMaterial({color:'#ffc928',roughness:.35,metalness:.1,envMapIntensity:1,side:T.DoubleSide}));
  const M={rez:ost(new T.MeshStandardMaterial({color:'#0d0d0e',roughness:.85,side:T.DoubleSide})),disk:ost(new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.75,side:T.DoubleSide}))};this.M=M;
  const T_=this.telo=new T.Group();G.add(T_);const add=(g,m,o={})=>{const q=new T.Mesh(g,m);q.castShadow=true;Object.assign(q,o);T_.add(q);return q};
  add(poverh(kuzov,150,64),this.kr);add(poverh((t,v)=>salon(t,v),40,40),st);
  // крыша и стойки в цвет кузова
  add(poverh((t,v)=>salon(mi(.30,.60,t),mi(.27,.73,v),.012),14,24),this.kr);
  for(const s of[-1,1]){const l=(a,b)=>add(poverh((t,v)=>{const q=mi(a[0],b[0],t)+(v-.5)*.035,w=mi(a[1],b[1],t);return salon(q,s>0?w:1-w,.013)},14,3),this.kr);l([.02,.985],[.31,.735]);l([.60,.735],[.97,.95]);
    // полосы
    add(poverh((t,v)=>{const p=kuzov(mi(.03,.29,t),.5+s*.052+(v-.5)*.05);p[1]+=.006;return p},30,3),kb);add(poverh((t,v)=>{const p=salon(mi(.31,.59,t),.5+s*.075+(v-.5)*.07,.02);return p},14,3),kb);
    // порог, зеркало, воздухозаборник
    const S=new Setka();S.kor(s*.90,.19,.02,.16,.10,1.85,'#0c0d0f');S.kor(s*.98,1.02,-.62,.24,.13,.10,'#0c0d0f');S.kor(s*.86,.97,-.62,.12,.03,.05,'#0c0d0f');add(S.geo(),ch);
    const z=new Setka();z.fas(s>0?-1:1,s*1.012,.62,.98,.52,.80,'#050506');add(z.geo(),ch)}
  // корма: чёрная панель, полоса света, бампер, диффузор
  const pan=add(poverh((t,v)=>{const s=v*2-1;return[s*.90,mi(.60,.965,t),2.205+.045*(1-s*s)-.03*Math.pow(Math.abs(s),6)+.012*Math.sin(t*3.1)]},8,30),ch);
  add(poverh((t,v)=>{const s=v*2-1,W=.94;return[s*W*(1-.03*t),mi(.27+.21*sm(.60,.74,Math.abs(s)),.62,t),2.20+.10*(1-Math.pow(Math.abs(s),4))*Math.sin(Math.min(1,t*1.15)*2.2)-.05*Math.pow(Math.abs(s),6)]},14,30),this.kr);
  add(poverh((t,v)=>{const s=v*2-1;return[s*.93*(1-.02*t),mi(.962,1.012,t),2.24-.07*t+.03*(1-s*s)-.03*Math.pow(Math.abs(s),6)]},4,30),this.kr);
  add(poverh((t,v)=>{const s=v*2-1;return[s*.66,mi(.17,.36,t),mi(2.05,2.30,t)-.03*s*s]},4,16),ch);const D=new Setka();for(let i=-3;i<=3;i++)D.kor(i*.175,.245,2.17,.022,.17,.28,'#17191c');for(const s of[-1,1]){D.kor(s*.80,.545,2.235,.20,.07,.05,'#08090a')}D.kor(0,.62,2.28,1.72,.018,.02,'#0b0c0d');add(D.geo(),ch);
  const tr=ost(new T.MeshStandardMaterial({color:'#aeb4ba',metalness:.9,roughness:.25,side:T.DoubleSide}));for(const s of[-1,1])for(const o of[0,.13]){const c=add(new T.CylinderGeometry(.052,.052,.16,20,1,true),tr);c.rotation.x=Math.PI/2;c.position.set(s*(.36+o),.30,2.29);const d=add(new T.CircleGeometry(.046,16),new T.MeshBasicMaterial({color:0x020202}));d.position.set(s*(.36+o),.30,2.30)}
  // свет сзади: одна линия через всю корму и два блока
  this.zad=new T.MeshBasicMaterial({color:0xff1408});this.pol=add(poverh((t,v)=>{const s=v*2-1;return[s*.885,mi(.915,.945,t),2.222+.045*(1-s*s)-.03*Math.pow(Math.abs(s),6)]},2,30),this.zad);
  for(const s of[-1,1])for(let k=0;k<3;k++)add(poverh((t,v)=>{const q=.60+k*.098+v*.074+t*.012,X=s*q,a=q/.9;return[X,mi(.80,.892,t),2.224+.045*(1-a*a)-.03*Math.pow(a,6)]},2,4),this.zad);
  const dv=new T.MeshBasicMaterial({color:0xff1408});this.zad.side=T.DoubleSide;
  // передние фары
  this.per=new T.MeshBasicMaterial({color:0xfff4dc,side:T.DoubleSide});for(const s of[-1,1])add(poverh((t,v)=>{const p=kuzov(mi(.022,.055,t),.5+s*mi(.17,.24,v));p[1]+=.01;p[2]-=.01;return p},4,6),this.per);
  // крыло
  const KR=new Setka();for(const s of[-1,1]){KR.kor(s*.58,1.14,1.93,.035,.26,.15,'#0c0d0f')}add(KR.geo(),ch);add(poverh((t,v)=>{const s=v*2-1,a=t*6.2832;return[s*.96,1.285+Math.sin(a)*.026-.02*s*s,1.99+Math.cos(a)*.17]},14,20),this.kr);
  for(const s of[-1,1]){const S=new Setka();S.kor(s*.965,1.28,1.99,.025,.15,.38,'#ffc928');add(S.geo(),kb)}
  // имя: на корме, на заднем стекле, на номере
  this.im=[];const nab=(w,h)=>{const[c,g]=holst(w,h),t=tx(c,{rep:false});this.im.push([c,g,t]);return t};
  this.mI=new T.MeshBasicMaterial({map:nab(1024,220),transparent:true,side:T.DoubleSide,depthWrite:false});this.mI.color.setScalar(2.1);
  this.o1=add(poverh((t,v)=>{const s=(v*2-1)*.60;return[s*.96,mi(.655,.905,t),2.232+.045*(1-s*s)]},2,20),this.mI,{castShadow:false,renderOrder:3});
  this.mZ=new T.MeshBasicMaterial({map:nab(1024,330),transparent:true,side:T.DoubleSide,depthWrite:false});this.mZ.color.setScalar(1.25);
  this.o2=add(poverh((t,v)=>salon(mi(.90,.655,t),mi(.30,.70,v),.02),14,20),this.mZ,{castShadow:false,renderOrder:3});
  this.mN=ost(new T.MeshStandardMaterial({map:nab(512,120),roughness:.5}));this.o3=add(new T.PlaneGeometry(.52,.122),this.mN,{castShadow:false});this.o3.position.set(0,.48,2.312);
  this.kol=[];for(const s of[-1,1])for(const z of KOL){const o=new T.Group(),k=koleso(z>0?RK:.335,z>0?.36:.26,M,'#ffc928');if(s<0)k.rotation.y=Math.PI;o.add(k);o.position.set(s*(z>0?.84:.82),z>0?RK:.335,z);G.add(o);this.kol.push([o,k,s,z]);k.traverse(q=>{q.castShadow=true})}
  // тени внутри арок и днище
  const DN=new Setka();DN.kor(0,.42,0,1.5,.5,4.0,'#060607');add(DN.geo(),ch);
  // подсветка и блики
  this.bl=[];for(const s of[-1,1]){const q=new T.Sprite(M0.oreol('#ff2a12',.42));q.position.set(s*.74,.86,2.36);q.scale.set(1.5,.95,1);T_.add(q);this.bl.push(q)}const q=new T.Sprite(M0.oreol('#ff2a12',.16));q.position.set(0,.93,2.36);q.scale.set(3.2,.45,1);T_.add(q);this.bl.push(q);
  this.imya('ЕРЛАН')}
 imya(s){this.nm=s;s=(s||'').toUpperCase().slice(0,12);const pis=(i,f)=>{const[c,g,t]=this.im[i];g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height);t.needsUpdate=true},vp=(g,t,w,h,k)=>{let f=h*k;g.font=`800 ${f}px ${SHR}`;const l=g.measureText(t).width+(t.length-1)*f*.06;if(l>w){f*=w/l;g.font=`800 ${f}px ${SHR}`}try{g.letterSpacing=(f*.06)+'px'}catch(e){}g.textAlign='center';g.textBaseline='middle';return f};
  pis(0,(g,w,h)=>{vp(g,s,w*.96,h,.95);g.fillStyle='#fff';g.fillText(s,w/2,h*.54)});
  pis(1,(g,w,h)=>{const f=vp(g,s,w*.94,h,.74);g.lineJoin='round';g.lineWidth=f*.16;g.strokeStyle='#06313d';g.strokeText(s,w/2,h*.53);g.fillStyle='#ffd23e';g.fillText(s,w/2,h*.53)});
  pis(2,(g,w,h)=>{g.fillStyle='#f3f4f2';g.fillRect(0,0,w,h);g.lineWidth=8;g.strokeStyle='#111';g.strokeRect(6,6,w-12,h-12);g.fillStyle='#1a9fc0';g.fillRect(14,14,56,h-28);g.fillStyle='#ffd23e';g.beginPath();g.arc(42,h*.42,13,0,7);g.fill();const f=vp(g,s,300,h,.7);g.fillStyle='#111';g.fillText(s,225,h*.55);g.fillRect(388,14,5,h-28);g.font=`800 ${h*.6}px ${SHR}`;g.fillText('02',450,h*.55)})}
 pokazImya(v){this.o1.visible=this.o2.visible=v;this.o3.visible=true;const[c,g,t]=this.im[2];if(v!==this._v){this._v=v;if(v)this.imya(this.nm);else{g.fillStyle='#f3f4f2';g.fillRect(0,0,512,120);g.lineWidth=8;g.strokeStyle='#111';g.strokeRect(6,6,500,108);g.fillStyle='#1a9fc0';g.fillRect(14,14,56,92);t.needsUpdate=true}}}
 svet(on,torm=0){const k=on?1:0;this.zad.color.setRGB(mi(.32,2.3+torm*3.5,k),mi(.02,.12+torm*.1,k),mi(.015,.07,k));this.per.color.setScalar(on?3:.8);this.bl.forEach(b=>{b.visible=on;b.material.opacity=.75+torm*.6});this.mI.color.setScalar(on?1.9:.95)}
 hod(put,rul,kren,tan){for(const[o,k,s,z]of this.kol){k.rotation.x=(s<0?1:-1)*put/RK;if(z<0)o.rotation.y=-rul}this.telo.rotation.z=kren;this.telo.rotation.x=tan}}
// игрушечная машина из коробок
export function mashinaIgr(){const S=new Setka(),c='#19b0cf',d='#0e86a3',y='#ffcf33';S.kor(0,.55,0,1.95,.5,4.3,c);S.kor(0,.98,.25,1.5,.45,2.0,'#e9f7fb');S.kor(0,1.24,.25,1.5,.12,1.9,c);S.kor(0,.55,2.16,1.7,.16,.06,'#e33a2e');S.kor(0,.32,2.1,1.9,.14,.2,d);S.kor(0,1.17,1.95,1.9,.08,.35,y);for(const s of[-1,1]){S.kor(s*.6,1.0,1.95,.08,.35,.1,d)}
  S.kor(0,.81,-1.4,.5,.03,1.4,y);const g=S.geo(),m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=true;const G=new T.Group();G.add(m);const kg=new T.CylinderGeometry(.38,.38,.34,8);kg.rotateZ(Math.PI/2);const km=new T.MeshLambertMaterial({color:'#2b3440',flatShading:true}),kk=new T.MeshLambertMaterial({color:'#dfe8ee',flatShading:true}),kc=new T.CylinderGeometry(.18,.18,.36,8);kc.rotateZ(Math.PI/2);G.userData.kol=[];for(const s of[-1,1])for(const z of[-1.35,1.35]){const k=new T.Group();k.add(new T.Mesh(kg,km),new T.Mesh(kc,kk));k.position.set(s*.92,.38,z);G.add(k);G.userData.kol.push(k)}return G}
// другие машины на улице
export function poputka(M0,vid,cv,igr){const S=new Setka(),L=new Setka(),b=vid=='avtobus',f=vid=='furgon',Dl=b?10:f?5.2:4.5,W=b?2.5:f?2.0:1.82,H=b?3.0:f?2.25:1.45,G=new T.Group();
  if(igr){S.kor(0,b?1.7:f?1.3:.6,0,W,b?2.6:f?1.7:.6,Dl,cv);if(!b&&!f)S.kor(0,1.1,.1,W*.84,.5,Dl*.5,'#dcecf4');S.kor(0,b?2.2:f?1.6:1.1,.02,W*.9,b?.8:.45,b||f?Dl+.05:Dl*.5+.05,'#dcecf4','zZ');const m=new T.Mesh(S.geo(),new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=true;G.add(m);const kg=new T.CylinderGeometry(.36,.36,W+.06,8);kg.rotateZ(Math.PI/2);for(const z of[-Dl*.32,Dl*.32]){const k=new T.Mesh(kg,new T.MeshLambertMaterial({color:'#2b3440'}));k.position.set(0,.36,z);G.add(k)}return G}
  const pr=(t,v)=>{const z=mi(-Dl/2,Dl/2,t),s=v*2-1,a=Math.abs(s),q=Math.sign(s)||1;let top=b?H:f?mi(1.1,H,sm(-Dl/2,-Dl/2+1.3,z)):mi(.72,.98,sm(-Dl/2,-Dl*.18,z));const ew=1-.10*Math.pow(Math.abs(t*2-1),10),w=W/2*ew;let bo=.26;for(const k of[-Dl*.32,Dl*.32]){const d=Math.abs(z-k);if(d<.42)bo=Math.max(bo,.33+Math.sqrt(.176-d*d))}if(a>.5){const r=(1-a)/.5;return[q*w*(1-(b||f?.05:.1)*Math.pow(r,3)),mi(bo,top-.08,r),z]}const r=a/.5;return[q*w*(b||f?.95:.9)*r,top-.08*Math.pow(r,6),z]};
  const kr=osvet(new T.MeshPhysicalMaterial({color:cv,roughness:.35,metalness:.3,clearcoat:.8,clearcoatRoughness:.1,side:T.DoubleSide}),'totalEmissiveRadiance=vec3(0.);'),st=osvet(new T.MeshStandardMaterial({color:'#0b0e12',roughness:.08,envMapIntensity:1.4,side:T.DoubleSide}),'totalEmissiveRadiance=vec3(0.);');
  const add=(g,m)=>{const q=new T.Mesh(g,m);q.castShadow=true;G.add(q);return q};add(poverh(pr,60,24),kr);
  const zad=(y0,y1,w,zz,m)=>add(poverh((t,v)=>[(v*2-1)*w,mi(y0,y1,t),zz+.02],2,8),m);const Zt=Dl/2;zad(.3,b?H-.1:f?H-.1:.95,W*.45,Zt-.01,kr);
  if(!b&&!f)add(poverh((t,v)=>{const z=mi(-Dl*.24,Dl*.36,t),Y=mi(.95,H,Math.pow(Math.max(0,Math.sin(t*3.1415)),.55)),s=v*2-1,a=Math.abs(s),q=Math.sign(s)||1;return a>.5?[q*mi(W*.44,W*.35,(1-a)*2),mi(.9,Y-.05,(1-a)*2),z]:[q*W*.35*a*2,Y-.05*Math.pow(a*2,4),z]},24,20),st);
  else{zad(b?1.7:1.25,b?2.6:1.9,W*.40,Zt+.005,st);for(const s of[-1,1])add(poverh((t,v)=>[s*(W/2+.004)*.985,mi(b?1.5:1.3,b?2.5:1.9,t),mi(-Zt+.5,Zt-(b?.5:2.6),v)],2,8),st)}
  const R=Zt+.03,yf=b?1.0:f?.95:.78;for(const s of[-1,1]){L.kor(s*W*.40,yf,R,W*.15,b||f?.34:.13,.03,'#ff2010','Z');L.kor(s*W*.38,.68,-R,W*.16,.12,.03,'#fff0d0','z')}for(let i=0;i<L.l.length;i+=3){L.l[i]=3.2}
  if(vid=='taksi'){L.kor(0,1.53,.1,.5,.16,.2,'#ffd23e');for(let i=L.l.length-108;i<L.l.length;i+=3)L.l[i]=1.6}
  if(b){L.kor(0,2.78,R,1.3,.2,.02,'#ffb030','Z');for(let i=L.l.length-18;i<L.l.length;i+=3)L.l[i]=2}
  const s=new T.Mesh(L.geo(),M0.svet);G.add(s);const N=new Setka();N.kor(0,b?.6:.55,R+.005,.52,.12,.01,'#eceeea','Z');G.add(new T.Mesh(N.geo(),M0.det));const kg=new T.CylinderGeometry(.33,.33,W-.05,18);kg.rotateZ(Math.PI/2);for(const z of[-Dl*.32,Dl*.32]){const k=new T.Mesh(kg,new T.MeshStandardMaterial({color:'#0c0c0d',roughness:.8}));k.position.set(0,.33,z);G.add(k)}
  const DN=new Setka();DN.kor(0,.5,0,W*.8,.4,Dl*.92,'#050505');G.add(new T.Mesh(DN.geo(),M0.det));
  for(const q of[-1,1]){const o=new T.Sprite(M0.oreol('#ff2a12',.7));o.position.set(q*W*.40,yf,R+.1);o.scale.set(1.3,.9,1);o.userData.noch=1;G.add(o)}return G}
