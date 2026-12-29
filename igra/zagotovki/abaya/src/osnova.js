// Общие кирпичики для зданий: каждый объект = набор сеток по материалам (kam камень, gl стекло, zol металл, zel зелень).
// Фасад смотрит на +z, x вправо для зрителя, y вверх, ноль на земле. Годится и для игры (three.js), и для выгрузки в Blender.
import * as T from 'three';
import {Setka} from './setka.js';
import {Font} from 'three/addons/loaders/FontLoader.js';
export class Zd{constructor(n){this.imya=n;this.m={}} k(n){return this.m[n]??=new Setka()}}
export const V3=(x,y,z)=>new T.Vector3(x,y,z),ar=v=>[v.x,v.y,v.z];
export const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const mi=(a,b,t)=>a+(b-a)*t;
export function kv(S,a,b,c,d,col,lit){const A=V3(...a),n=V3(...b).sub(A).cross(V3(...d).sub(A));if(n.lengthSq()<1e-12)n.copy(V3(...c).sub(A).cross(V3(...d).sub(A)));n.normalize();S.chet(a,b,c,d,ar(n),col,[0,0,1,1],lit||[0,0,0])}
// коробка с любым поворотом: центр, размеры, углы (градусы, порядок YXZ), свечение
export function br(S,x,y,z,w,h,d,col,o={}){const M=new T.Matrix4().makeRotationFromEuler(new T.Euler((o.rx||0)*Math.PI/180,(o.ry||0)*Math.PI/180,(o.rz||0)*Math.PI/180,'YXZ')),tw=o.tw??1,td=o.td??1,sx=o.sx||0,sz=o.sz||0;
  const p=(i,j,k)=>{const q=j>0;return ar(V3(i*w/2*(q?tw:1)+(q?sx:0),j*h/2,k*d/2*(q?td:1)+(q?sz:0)).applyMatrix4(M).add(V3(x,y,z)))};const a=p(-1,-1,1),b=p(1,-1,1),c=p(1,1,1),e=p(-1,1,1),f=p(-1,-1,-1),g=p(1,-1,-1),h_=p(1,1,-1),i=p(-1,1,-1),L=o.lit;
  kv(S,a,b,c,e,col,L);kv(S,b,g,h_,c,col,L);kv(S,g,f,i,h_,col,L);kv(S,f,a,e,i,col,L);kv(S,e,c,h_,i,col,L);kv(S,f,g,b,a,col,L)}
// тело вращения: P=[[радиус,высота,цвет?,свет?]], углы от a0 до a1 (0 = к зрителю +z)
export function vr(S,cx,cz,P,n,col,a0=0,a1=6.28319,sx=1){for(let k=0;k<P.length-1;k++){const[r0,y0,c,l]=P[k],[r1,y1]=P[k+1];for(let i=0;i<n;i++){const a=mi(a0,a1,i/n),b=mi(a0,a1,(i+1)/n),q=(r,y,t)=>[cx+Math.sin(t)*r*sx,y,cz+Math.cos(t)*r];kv(S,q(r0,y0,a),q(r0,y0,b),q(r1,y1,b),q(r1,y1,a),c||col,l)}}}
// столб по контуру [[x,z]] (против часовой, если смотреть сверху из +y при z вниз)
export function st(S,P,y0,y1,col,o={}){const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];kv(S,[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],col,o.lit)}
  const sh=(y,up)=>T.ShapeUtils.triangulateShape(P.map(q=>new T.Vector2(q[0],-q[1])),[]).forEach(t=>{const q=t.map(i=>[P[i][0],y,P[i][1]]);if(!up)q.reverse();kv(S,q[0],q[1],q[2],q[2],o.kr||col,o.lit)});if(o.verh!==0)sh(y1,1);if(o.niz)sh(y0,0)}
export function shar(S,x,y,z,r,col,o={}){const n=o.n||12,m=o.m||8,P=[];for(let i=0;i<=m;i++){const a=-Math.PI/2+Math.PI*i/m;P.push([Math.cos(a)*r*(o.sh||1),y+Math.sin(a)*r*(o.sy||1),undefined,o.lit])}vr(S,x,z,P,n,col)}
export function tr(S,a,b,r,col,k=8,r2=r){S.trub(a,b,r,col,k,r2)}
// надпись объёмными буквами: низ строки в (x,y), передняя плоскость z; al: 'c' по центру
export const SH={};export const shrift=(n,json)=>{SH[n]=new Font(json)};
export function nad(S,s,x,y,z,h,gl,col,o={}){const F=SH[o.f||'b'];let X=0;const sz=h/.72,G=[];const sc=sz/F.data.resolution;for(const ch of s){const g=F.data.glyphs[ch];if(!g){X+=sz*.3;if(ch!==' ')console.error('нет буквы',ch);continue}if(ch!==' ')G.push([ch,X]);X+=g.ha*sc+(o.sp||0)*h}
  const W=X-(o.sp||0)*h,k=o.w&&W>o.w?o.w/W:1,x0=x-(o.al==='l'?0:W*k/2),M=new T.Matrix4().makeRotationY((o.ry||0)*Math.PI/180);
  for(const[ch,cx]of G)for(const sh of F.generateShapes(ch,sz)){const e=sh.extractPoints(o.d||3),pts=e.shape,ho=e.holes;if(T.ShapeUtils.isClockWise(pts))pts.reverse();ho.forEach(q=>{if(!T.ShapeUtils.isClockWise(q))q.reverse()});const all=[pts,...ho].flat(),P=(q,zz)=>{const v=V3(x0-x+(q.x+cx)*k,q.y*k,zz).applyMatrix4(M);return[v.x+x,v.y+y,v.z+z]};
    T.ShapeUtils.triangulateShape(pts,ho).forEach(t=>{const[a,b,c]=t.map(i=>P(all[i],0));kv(S,a,b,c,c,col,o.lit)});
    if(gl)for(const c of[pts,...ho])for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length];kv(S,P(b,0),P(a,0),P(a,-gl),P(b,-gl),o.bok||col,o.lit)}}
  return W*k}
// фигура человека из шаров и трубок: суставы в метрах, m = множитель
export function chel(S,x,y,z,m,P,col){const q=n=>[x+P[n][0]*m,y+P[n][1]*m,z+P[n][2]*m],t=(a,b,r,r2)=>{tr(S,q(a),q(b),r*m,col,9,(r2||r)*m);shar(S,...q(b),(r2||r)*m,col,{n:9,m:6})};
  t('taz','grud',.17,.21);shar(S,...q('grud'),.22*m,col,{n:10,m:7});tr(S,q('grud'),q('gol'),.07*m,col);shar(S,...q('gol'),.13*m,col,{n:12,m:9,sy:1.2});shar(S,...q('taz'),.18*m,col,{n:10,m:7});
  for(const s of['l','p']){t('grud',s+'pl',.10,.09);t(s+'pl',s+'lo',.075,.06);t(s+'lo',s+'ki',.055,.045);t('taz',s+'be',.13,.11);t(s+'be',s+'ko',.11,.075);t(s+'ko',s+'st',.075,.05);const c=q(s+'st');br(S,c[0],c[1]-.04*m,c[2]+.07*m,.10*m,.08*m,.26*m,col)}}
export const poza=o=>({taz:[0,.98,0],grud:[0,1.42,0],gol:[0,1.72,.02],lpl:[-.22,1.44,0],ppl:[.22,1.44,0],llo:[-.32,1.16,0],plo:[.32,1.16,0],lki:[-.30,.92,.08],pki:[.30,.92,.08],lbe:[-.11,.9,0],pbe:[.11,.9,0],lko:[-.13,.5,.03],pko:[.13,.5,.03],lst:[-.14,.06,0],pst:[.14,.06,0],...o});
// окна: сетка стёкол на плоскости фасада (вид на +z), часть светится
export function okna(S,x0,x1,y0,y1,z,nx,ny,o={}){const R=o.R||rnd(7),w=(x1-x0)/nx,h=(y1-y0)/ny,kx=o.kx||.6,ky=o.ky||.6;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const cx=x0+w*(i+.5),cy=y0+h*(j+.5),a=w*kx/2,b=h*ky/2,on=R()<(o.p??.3),t=.6+R()*.8,L=on?(o.lit||[1.5*t,.86*t,.36*t]):[0,0,0],C=on?'#6b5330':(o.col||'#25323d');kv(S,[cx-a,cy-b,z],[cx+a,cy-b,z],[cx+a,cy+b,z],[cx-a,cy+b,z],C,L)}}
