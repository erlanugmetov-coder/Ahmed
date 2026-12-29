// Новый год на улице: огни, гирлянды, ёлка, сугробы. Всё нарисовано кодом, образец — фотографии новогоднего Алматы (площадь у Дворца, гостиница, проспекты).
import {Zd,kv,br,vr,st,shar,tr,nad,rnd,mi} from './osnova.js';
const PI=Math.PI,sn=Math.sin,cs=Math.cos;
export const ZOLOTO=[2.1,1.25,.42],LED=[1.0,1.5,2.2],BEL=[1.9,1.7,1.4],CV=[[2.4,.35,.25],[2.2,1.35,.3],[.35,1.9,.6],[.35,.9,2.6],[2.0,.4,1.7]];
// всё, что нарисует f, будет светиться
export function sv(S,l,f){const n=S.l.length;f();for(let i=n;i<S.l.length;i+=3){S.l[i]=l[0];S.l[i+1]=l[1];S.l[i+2]=l[2]}}
// подсветка снизу: добавляет свет по высоте. f(x,y,z,[r,g,b]) -> сила
export function zaliv(S,l,f){for(let i=0;i<S.p.length;i+=3){const k=f(S.p[i],S.p[i+1],S.p[i+2]);for(let j=0;j<3;j++)S.l[i+j]+=S.c[i+j]*l[j]*k}}
export function lamp(S,x,y,z,r,l,c='#ffe9b8'){const a=[[r,0,0],[0,0,r],[-r,0,0],[0,0,-r]];for(let i=0;i<4;i++){const p=a[i],q=a[(i+1)%4];for(const s of[1,-1]){const A=[x+p[0],y,z+p[2]],B=[x+q[0],y,z+q[2]],C=[x,y+r*s,z];s>0?kv(S,B,A,C,C,c,l):kv(S,A,B,C,C,c,l)}}}
// гирлянда между точками: провис, лампочки через шаг, r размер; l цвет или список цветов
export function gir(S,a,b,o={}){const{pr=0,sh=.5,r=.06,l=ZOLOTO,nit=.014,bah=0,R}=o,d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.round(d/sh)),P=t=>[mi(a[0],b[0],t),mi(a[1],b[1],t)-pr*4*t*(1-t),mi(a[2],b[2],t)],ls=Array.isArray(l[0]);
  if(nit){const m=Math.max(1,Math.min(n,pr?14:1));sv(S,(ls?ZOLOTO:l).map(q=>q*.35),()=>{for(let i=0;i<m;i++)tr(S,P(i/m),P((i+1)/m),nit,'#ffe9b8',4)})}
  for(let i=0;i<=n;i++){const p=P(i/n),L=ls?l[i%l.length]:l;lamp(S,...p,r,L);if(bah){const h=bah*(.45+.55*(R?R():(i*7%5)/4)),k=Math.max(2,Math.round(h/.22));sv(S,L.map(q=>q*.25),()=>tr(S,p,[p[0],p[1]-h,p[2]],.008,'#ffe9b8',3));for(let j=1;j<=k;j++)lamp(S,p[0],p[1]-h*j/k,p[2],r*.8,L)}}}
export const lin=(S,P,o)=>{for(let i=0;i<P.length-1;i++)gir(S,P[i],P[i+1],o)};
// снежинка из света в плоскости xy
export function snezh(S,x,y,z,R,l=LED,t=.05,ry=0){const c=cs(ry),s=sn(ry),p=(u,v)=>[x+u*c,y+v,z-u*s];sv(S,l,()=>{for(let i=0;i<6;i++){const a=i*PI/3+PI/6,d=[cs(a),sn(a)];tr(S,p(0,0),p(d[0]*R,d[1]*R),t,'#eaf6ff',5);for(const[k,m]of[[.45,.30],[.72,.24]])for(const e of[-1,1]){const b=a+e*PI/3;tr(S,p(d[0]*R*k,d[1]*R*k),p(d[0]*R*k+cs(b)*R*m,d[1]*R*k+sn(b)*R*m),t*.8,'#eaf6ff',4)}}})}
export function zvezda(S,x,y,z,R,l){for(const f of[1,-1])for(let i=0;i<5;i++){const a=i/5*2*PI,b=a+.63,c=a-.63,q=(r,w)=>[x+sn(w)*r,y+cs(w)*r,z],Z=[x,y,z+f*R*.3];if(f>0){kv(S,q(R*.42,b),q(R,a),Z,Z,'#ffe08a',l);kv(S,q(R,a),q(R*.42,c),Z,Z,'#ffd25a',l.map(v=>v*.7))}else{kv(S,q(R,a),q(R*.42,b),Z,Z,'#ffe08a',l);kv(S,q(R*.42,c),q(R,a),Z,Z,'#ffd25a',l.map(v=>v*.7))}}}
// вал снега: ряд бугров вдоль дороги
export function sugrob(S,x,z0,z1,w,h,sd=1){const R=rnd(sd),n=Math.ceil(Math.abs(z0-z1)/1.5),g=[];const V=7;for(let i=0;i<=n;i++){const z=mi(z0,z1,i/n),k=.55+R()*.6,o=(R()-.5)*.25,q=[];for(let j=0;j<=V;j++){const u=j/V*2-1;q.push([x+o*(1-u*u)+u*w/2*(.92+R()*.16),.10+h*k*Math.pow(Math.max(0,1-u*u),.7)*(.85+R()*.3),z])}g.push(q)}for(let i=0;i<n;i++)for(let j=0;j<V;j++)kv(S,g[i][j],g[i][j+1],g[i+1][j+1],g[i+1][j],'#eef3fa')}
export function podarok(S,x,z,a,h,c,l){br(S,x,h/2,z,a,h,a,c,{lit:l});br(S,x,h/2,z,a*1.02,h*1.01,a*.18,'#ffe08a',{lit:[.9,.62,.2]});br(S,x,h/2,z,a*.18,h*1.01,a*1.02,'#ffe08a',{lit:[.9,.62,.2]});for(const s of[-1,1])br(S,x+s*a*.16,h+a*.10,z,a*.3,a*.16,a*.12,'#ffe08a',{rz:s*28,lit:[.9,.62,.2]})}
// главная ёлка у Дворца: золотая, со снежинками, звездой, подарками и лучами гирлянд
export function elka(H=31){const Z=new Zd('elka'),L=Z.k('zel'),M=Z.k('zol'),K=Z.k('kam'),R=rnd(2027),r=H*.245,y0=1.6;
  vr(L,0,0,[[r*.96,y0,'#1f5136',[.16,.11,.03]],[r*.5,y0+H*.48,'#1f5136',[.16,.11,.03]],[.18,y0+H,'#1f5136',[.2,.13,.04]]],28,'#1f5136');for(let j=0;j<16;j++){const t=j/16,y=y0+t*H,q=r*(1-t)+.2,n=22;for(let i=0;i<n;i++){const a=(i+j*.5)/n*2*PI,b=a+2*PI/n,m=(a+b)/2,p=(k,u,w)=>[sn(w)*k,u,cs(w)*k];kv(L,p(q*.94,y+1.2,a),p(q*1.09,y-.25,m),p(q*.94,y+1.2,b),p(q*.94,y+1.2,b),'#2c6a45',[.12,.09,.02])}}
  const n=34;for(let i=0;i<n;i++){const a=i/n*2*PI;gir(M,[sn(a)*r*1.10,y0,cs(a)*r*1.10],[sn(a)*.25,y0+H*.985,cs(a)*.25],{sh:.62,r:.115,nit:.03,l:[[2.5,1.5,.45],[2.5,1.5,.45],[2.3,1.7,.9]]})}
  for(let i=0;i<54;i++){const t=.04+.86*i/54,a=i*2.39996,q=r*1.13*(1-t)+.2,y=y0+t*H;if(i%2)snezh(M,sn(a)*q,y,cs(a)*q,.62*(1.15-t*.5),[2.6,1.75,.5],.07,-a+0);else shar(M,sn(a)*q,y,cs(a)*q,.36,['#d8202c','#2f7fd8','#ffd23e'][i/2%3|0],{n:9,m:6,lit:[[.9,.08,.08],[.12,.4,1.1],[1.1,.8,.2]][i/2%3|0]})}
  tr(M,[0,y0+H-.3,0],[0,y0+H+1.0,0],.12,'#ffe08a',6);zvezda(M,0,y0+H+2.0,0,1.7,[3.0,2.2,.8]);
  // короб и подарки
  vr(K,0,0,[[r*1.28,0,'#a51f2b',[.22,.02,.03]],[r*1.28,1.3,'#f4efe6',[.4,.3,.15]],[r*1.24,1.6,'#f4efe6',[.4,.3,.15]],[.5,1.7,'#eef3fa']],24,'#a51f2b');for(let i=0;i<14;i++){const a=i/14*2*PI+.1;podarok(K,sn(a)*r*1.62,cs(a)*r*1.62,1.5+R()*.7,1.3+R()*.8,['#c4202c','#1f7a46','#f0b41c','#2767b8'][i%4],[[.35,.03,.04],[.04,.22,.09],[.5,.34,.05],[.04,.14,.4]][i%4])}
  // лучи к столбикам
  const m=14,RR=r*3.6;for(let i=0;i<m;i++){const a=(i+.5)/m*2*PI,p=[sn(a)*RR,6.2,cs(a)*RR];tr(K,[p[0],0,p[2]],p,.09,'#3d4347',6);lamp(M,...p,.3,[2.6,1.7,.6]);gir(M,[0,y0+H-1,0],p,{pr:1.6,sh:.95,r:.07,nit:.022,l:[2.0,1.45,.7]});const b=(i+1.5)/m*2*PI;gir(M,p,[sn(b)*RR,6.2,cs(b)*RR],{pr:.8,sh:.7,r:.075,nit:.02,l:CV})}return Z}
// светящийся год
export function god(s='2027'){const Z=new Zd('god'),K=Z.k('kam'),M=Z.k('zol');br(K,0,.45,0,16,.9,2.6,'#a51f2b',{lit:[.2,.02,.03]});nad(M,s,0,.95,.55,4.6,1.0,'#ffd98c',{lit:[2.3,1.45,.5],bok:'#ffb84a'});for(let i=0;i<=26;i++)lamp(M,-7.8+i*.6,.95,1.32,.09,CV[i%5]);return Z}
// олень из света
export function olen(){const Z=new Zd('olen'),M=Z.k('zol');sv(M,[1.5,1.75,2.0],()=>{const t=(a,b,r=.055,q)=>tr(M,a,b,r,'#f2faff',6,q),T=[[-1.0,1.55],[-1.1,1.25],[-.5,1.05],[.5,1.1],[.85,1.35],[1.15,2.1],[1.05,2.45],[1.35,2.55],[1.75,2.3],[1.7,2.12],[1.42,2.1],[1.1,1.6]];for(const z of[-.16,.16]){for(let i=0;i<T.length;i++){const a=T[i],b=T[(i+1)%T.length];t([a[0],a[1]+.3,z],[b[0],b[1]+.3,z])}for(const[x,k]of[[-.95,-.1],[-.6,.08],[.55,-.06],[.85,.12]])t([x,1.45,z],[x+k,0,z],.05,.035);t([1.2,2.8,z],[.95,3.6,z*3.2]);t([.95,3.6,z*3.2],[1.25,4.1,z*4]);t([1.05,3.25,z*2.4],[1.5,3.75,z*3.2]);t([.98,3.5,z*3],[.6,3.95,z*4.2])}for(let i=0;i<T.length;i+=2)t([T[i][0],T[i][1]+.3,-.16],[T[i][0],T[i][1]+.3,.16],.03)});return Z}
// растяжка поперёк дороги: занавес огней и снежинки
export function rast(w,y=8.4){const Z=new Zd('rast'),M=Z.k('zol'),R=rnd(5);for(const s of[-1,1]){tr(Z.k('kam'),[s*w,0,0],[s*w,y+.7,0],.085,'#4a5054',7,.06);snezh(M,s*w,y+1.3,0,.5,[2.4,1.6,.6],.05);for(let i=0;i<40;i++){const a=i*.8,h=.4+i*.19;lamp(M,s*w+sn(a)*.12,h,cs(a)*.12,.045,ZOLOTO)}}gir(M,[-w,y,0],[w,y,0],{pr:1.0,sh:.42,r:.055,bah:1.3,R,l:[[2.3,1.45,.55],[2.3,1.45,.55],[1.9,1.7,1.4]]});gir(M,[-w,y+.5,0],[w,y+.5,0],{pr:.35,sh:.8,r:.07,l:CV});for(const x of[-w*.5,w*.5])snezh(M,x,y-1.15,.05,.85,LED,.04);return Z}
