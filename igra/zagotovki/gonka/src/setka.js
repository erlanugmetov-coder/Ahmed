// Сборщик геометрии: коробки и плоскости складываются в одну сетку
import * as T from 'three';
const C=new T.Color();
export class Setka{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.l=[]}
  chet(a,b,c,d,n,col,uv=[0,0,1,1],lit=[0,0,0]){ // a низ-лево, b низ-право, c верх-право, d верх-лево
    C.set(col);const[u0,v0,u1,v1]=uv,U=[[u0,v0],[u1,v0],[u1,v1],[u0,v0],[u1,v1],[u0,v1]];[a,b,c,a,c,d].forEach((q,i)=>{this.p.push(...q);this.n.push(...n);this.u.push(...U[i]);this.c.push(C.r,C.g,C.b);this.l.push(...lit)})}
  kor(x,y,z,w,h,d,col,g='xXyYzZ',m=.25){ // коробка: центр и размеры; g = нужные грани; m = плиток на метр
    const x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2,z0=z-d/2,z1=z+d/2;
    if(g.includes('X'))this.chet([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],col,[-z1*m,y0*m,-z0*m,y1*m]);
    if(g.includes('x'))this.chet([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],col,[z0*m,y0*m,z1*m,y1*m]);
    if(g.includes('Y'))this.chet([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],col,[x0*m,-z1*m,x1*m,-z0*m]);
    if(g.includes('y'))this.chet([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],col,[x0*m,z0*m,x1*m,z1*m]);
    if(g.includes('Z'))this.chet([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],col,[x0*m,y0*m,x1*m,y1*m]);
    if(g.includes('z'))this.chet([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],col,[-x1*m,y0*m,-x0*m,y1*m])}
  fas(s,X,z0,z1,y0,y1,col,uv,lit){ // плоскость, глядящая на дорогу; s=+1 правая сторона
    if(s>0)this.chet([X,y0,z0],[X,y0,z1],[X,y1,z1],[X,y1,z0],[-1,0,0],col,uv,lit);else this.chet([X,y0,z1],[X,y0,z0],[X,y1,z0],[X,y1,z1],[1,0,0],col,uv,lit)}
  trub(a,b,r,col,k=6,r2=r){const A=new T.Vector3(...a),B=new T.Vector3(...b),D=B.clone().sub(A).normalize(),U=Math.abs(D.y)>.9?new T.Vector3(1,0,0):new T.Vector3(0,1,0),P=U.cross(D).normalize(),Q=D.clone().cross(P);
    for(let i=0;i<k;i++){const f=t=>{const q=t/k*Math.PI*2;return P.clone().multiplyScalar(Math.cos(q)).addScaledVector(Q,Math.sin(q))},n0=f(i),n1=f(i+1),v=(o,n,R)=>[o.x+n.x*R,o.y+n.y*R,o.z+n.z*R],nn=n0.clone().add(n1).normalize();this.chet(v(A,n0,r),v(A,n1,r),v(B,n1,r2),v(B,n0,r2),[nn.x,nn.y,nn.z],col)}}
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('aLit',new T.Float32BufferAttribute(this.l,3));return g}}
