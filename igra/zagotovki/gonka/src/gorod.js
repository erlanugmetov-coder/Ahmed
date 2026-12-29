// Квартал 96 м: дома, магазины, деревья, фонари, арыки. Игрушечный квартал из коробок. Горы, небо, телебашня.
import * as T from 'three';
import {Setka} from './setka.js';
import {semya,shum} from './tek.js';
export const KV=96,PX=13.2; // длина квартала, линия домов
const TEPL=[[1.25,.78,.36],[1.35,.92,.52],[1.1,.62,.28],[.75,.95,1.25],[1.3,.85,.42]];
function dom(S,R,s,z0,z1,tip,mag){ // z0 дальний край, z1 ближний; s сторона
  const{st,ok,vi,de,sv,vy,vv,or,zd}=S,X=o=>s*(PX-o),D=z1-z0,zc=(z0+z1)/2,cv={p:['#d9c9ae','#cfd3cf','#d8b7a0','#c9d2c0'],s:['#e3b968','#dba06a','#e5cb8c'],t:['#8a97a3','#77848f']}[tip][R()*3|0]||'#77848f';
  const et=tip=='s'?3:tip=='p'?4+(R()*1.4|0):6,h1=4.5,he=tip=='t'?3.5:3.05,H=h1+et*he+.9,G=13;
  st.kor(s*(PX+G/2),H/2,zc,G,H,D,cv,s>0?'xYZz':'XYZz');
  st.kor(s*(PX+G/2-.18),H+.2,zc,G+.7,.42,D+.5,tip=='s'?'#f3ece0':'#8d8a84',s>0?'xYyZz':'XYyZz');
  st.kor(X(.05),h1-.05,zc,.5,.3,D,'#efe9dd',s>0?'xYy':'XYy');
  const n=Math.max(3,Math.round(D/3.5)),b=D/n;
  // первый этаж: витрины и двери
  for(let i=0;i<n;i++){const a=z0+b*i+.25,c=a+b-.5,k=(mag*2+i)%4,q=[k/4+.004,.0,(k+1)/4-.004,1],on=R()<.9?1:.12;vi.fas(s,X(.04),a,c,.55,3.35,'#ffffff',q,[1.5*on,1.18*on,.78*on]);
    st.kor(X(.08),.3,(a+c)/2,.16,.55,c-a+.1,'#4a4642',s>0?'xY':'XY');st.kor(X(.1),1.9,a-.12,.24,3.4,.26,'#6b655d',s>0?'xZz':'XZz')}
  const nw=D*.62,za=zc;st.kor(X(.42),3.62,za,.9,.12,nw,['#b8432f','#2f7f63','#c98a2a','#345f9e'][R()*4|0],'xXyYZz');
  const vyk=mag%8,v0=1-(vyk+1)/8,v1=1-vyk/8;zd.kor(X(.12),4.35,za,.24,1.25,5.1,'#141416',s>0?'xYyZz':'XYyZz');vy.fas(s,X(.27),za-2.5,za+2.5,3.76,4.94,'#fff',[0,v0+.001,1,v1-.001],[1,1,1]);
  // вывеска поперёк тротуара, лицом к водителю
  const zz=z1-1.2,vesh=(v2,yb,xa,w,hh)=>{const x0=s>0?xa-w:-xa,x1=s>0?xa:-xa+w;vy.chet([x0,yb,zz],[x1,yb,zz],[x1,yb+hh,zz],[x0,yb+hh,zz],[0,0,1],'#fff',[0,1-(v2+1)/8+.001,1,1-v2/8-.001],[1,1,1]);zd.kor((x0+x1)/2,yb+hh/2,zz-.13,w,hh,.22,'#101012');for(const q of[.15,hh-.15])zd.kor(s*(PX-.1),yb+q,zz-.13,Math.abs(PX-xa)*2+.4,.09,.09,'#30353a')};
  const v2=(vyk+3+(s>0?2:0))%8;if(mag%3!=1)vesh(v2,5.15+(mag%2)*.75,12.6,5.4,1.36);
  else{const k=(mag>>1)%4,W=1.7,Hh=6.8,xq=s>0?10.4:-10.4-W;vv.chet([xq,4.3,zz],[xq+W,4.3,zz],[xq+W,4.3+Hh,zz],[xq,4.3+Hh,zz],[0,0,1],'#fff',[k/4+.001,0,(k+1)/4-.001,1],[1,1,1]);zd.kor(xq+W/2,4.3+Hh/2,zz-.13,W,Hh,.22,'#101012');for(const q of[5,8,10.6])zd.kor(s*(12.1+.6),q,zz-.13,1.4,.1,.1,'#30353a')}
  // этажи
  for(let e=0;e<et;e++){const y=h1+e*he+.55;
    if(tip=='p'&&e>0&&e%2==0){or.fas(s,X(.03),z0+.1,z1-.1,y-.62,y-.18,'#fff',[0,0,D/3.4,1])}
    for(let i=0;i<n;i++){const c=z0+b*(i+.5),lit=R()<.56,L=TEPL[R()*5|0],m=.55+R()*.8,k=R()*8|0,q=[(k%4)/4+.003,1-((k>>2)+1)/2+.004,(k%4+1)/4-.003,1-(k>>2)/2-.004],li=lit?L.map(v=>v*m):[.015,.02,.03];
      if(tip=='t'){ok.fas(s,X(.03),c-b/2+.1,c+b/2-.1,y-.35,y+he-.75,'#fff',q,li);de.kor(X(.08),y+he/2-.5,c-b/2,.16,he,.12,'#4c555d',s>0?'xZz':'XZz');continue}
      const w2=.86,h2=1.62;ok.fas(s,X(.03),c-w2,c+w2,y,y+h2,'#fff',q,li);const tr=tip=='s'?'#f6efe2':'#ece8df';
      st.kor(X(.09),y-.09,c,.26,.14,w2*2+.4,tr,s>0?'xYyZ':'XYyZ');
      if(tip=='s'){st.kor(X(.07),y+h2+.13,c,.2,.24,w2*2+.44,tr,s>0?'xYyZ':'XYyZ');for(const g of[-1,1])st.kor(X(.05),y+h2/2,c+g*(w2+.1),.14,h2,.17,tr,s>0?'xZ':'XZ')}
      const bal=tip=='p'?i%2==(mag%2):(i==1||i==n-2)&&e%2==0;
      if(bal){const bw=b*.86,gl=1.15;st.kor(X(gl/2),y-.42,c,gl,.16,bw,'#b9b4aa');if(tip=='p'){const zs=R();st.kor(X(gl-.05),y+.1,c,.1,.95,bw,zs<.4?'#c9d9e0':zs<.7?'#e2c79a':'#d6d0c4');st.kor(X(gl/2),y+.1,c+bw/2-.05,gl,.95,.08,'#c9c3b7','Zz');
            if(R()<.5){ok.fas(s,X(gl-.04),c-bw/2+.05,c+bw/2-.05,y+.6,y+1.95,'#fff',q,li.map(v=>v*.7));st.kor(X(gl/2),y+2,c,gl+.1,.12,bw+.05,'#8f9aa0');st.kor(X(gl/2),y+1.27,c+bw/2-.03,gl,1.35,.05,'#aab4b8','Zz')}}
        else{for(let j=0;j<=8;j++)de.kor(X(gl-.05),y+.1,c-bw/2+j*bw/8,.05,.9,.05,'#2b2b2e','xXzZ');de.kor(X(gl-.05),y+.56,c,.08,.07,bw,'#2b2b2e')}}
      else if(R()<.22)st.kor(X(.28),y-.42,c+.3,.42,.55,.8,'#dfe2e0',s>0?'xYyZ':'XYyZ')}}
  // торец к водителю: окна и роспись
  const ko=3;for(let e=0;e<et;e++)for(let i=0;i<ko;i++){const xx=s*(PX+2+i*3.6),y=h1+e*he+.55,lit=R()<.45,L=TEPL[R()*5|0],k=R()*8|0,q=[(k%4)/4+.003,1-((k>>2)+1)/2+.004,(k%4+1)/4-.003,1-(k>>2)/2-.004];ok.chet([xx-.8,y,z1+.03],[xx+.8,y,z1+.03],[xx+.8,y+1.6,z1+.03],[xx-.8,y+1.6,z1+.03],[0,0,1],'#fff',q,lit?L.map(v=>v*.8):[.015,.02,.03]);st.kor(xx,y-.08,z1+.08,1.95,.14,.2,'#ece8df','ZYy')}
  if(tip=='p')or.chet([Math.min(X(0),X(-12)),H-1.1,z1+.04],[Math.max(X(0),X(-12)),H-1.1,z1+.04],[Math.max(X(0),X(-12)),H-.1,z1+.04],[Math.min(X(0),X(-12)),H-.1,z1+.04],[0,0,1],'#fff',[0,0,3,1]);
  if(tip=='t'){sv.kor(X(.1),H+.55,zc,.12,.12,D,'#58e0ff','xXyYZz');for(let k=sv.l.length-108;k<sv.l.length;k+=3){sv.l[k]=2.2}}
}
function derevo(S,R,x,z,h){S.st.trub([x,0,z],[x+.15,h*.48,z],.17,'#5b4a3a',7,.1);S.st.trub([x+.1,h*.4,z],[x-.9,h*.62,z+.3],.08,'#5b4a3a',5,.04);S.st.trub([x+.1,h*.42,z],[x+1,h*.66,z-.3],.08,'#5b4a3a',5,.04);
  for(let i=0;i<30;i++){const a=R()*6.28,b=Math.acos(2*R()-1),r=.65+.35*R(),ex=Math.sin(b)*Math.cos(a)*r*1.75,ey=Math.cos(b)*r*h*.3,ez=Math.sin(b)*Math.sin(a)*r*1.75,c=[x+ex,h*.7+ey,z+ez],w=1.05+R()*.6,t=R()*3.14,dx=Math.cos(t)*w,dz=Math.sin(t)*w,ty=(R()-.5)*.8,n=new T.Vector3(ex,ey*.7+.7,ez).normalize(),l=(.55+.45*Math.max(0,n.y)+R()*.18);const col=new T.Color(.78*l,.95*l,.62*l);
    S.li.chet([c[0]-dx,c[1]-w+ty,c[2]-dz],[c[0]+dx,c[1]-w-ty,c[2]+dz],[c[0]+dx,c[1]+w-ty,c[2]+dz],[c[0]-dx,c[1]+w+ty,c[2]-dz],[n.x,n.y,n.z],col)}
  S.st.kor(x,.17,z,1.5,.06,1.5,'#3a322b','Y')}
function fonar(S,s,z){const x=s*8.2;S.de.trub([x,0,z],[x,6.9,z],.1,'#33383c',7,.07);S.de.trub([x,6.9,z],[s*5.9,7.5,z],.06,'#33383c',6);S.de.kor(x,.35,z,.34,.7,.34,'#2b2f33');S.de.kor(s*5.75,7.52,z,1.1,.13,.36,'#33383c');S.sv.kor(s*5.75,7.43,z,.9,.06,.28,'#ffc27a','xXyZz');for(let k=S.sv.l.length-90;k<S.sv.l.length;k+=3)S.sv.l[k]=7;
  S.ko.push([s*5.8,z])}
function konusy(L){const p=[],n=[],u=[],k=18,h=7.35,r=3.5;for(const[x,z]of L)for(let i=0;i<k;i++){const a=i/k*6.2832,b=(i+1)/k*6.2832,v=(q,R,y)=>[x+Math.cos(q)*R,y,z+Math.sin(q)*R];const A=v(a,.18,h),B=v(b,.18,h),C=v(b,r,.02),D=v(a,r,.02),na=[Math.cos(a),.4,Math.sin(a)],nb=[Math.cos(b),.4,Math.sin(b)];p.push(...A,...B,...C,...A,...C,...D);n.push(...na,...nb,...nb,...na,...nb,...na);u.push(0,1,1,1,1,0,0,1,1,0,0,0)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g}
export function kvartal(M,nom){const R=semya(100+nom*17),S={};for(const k of['st','ok','vi','de','sv','vy','vv','or','li','uk','tr','zd'])S[k]=new Setka();S.ko=[];
  const PL=[['p','s','p'],['s','p','s'],['s','t','p'],['s','p','s']];
  for(const s of[-1,1]){let z=-KV+1;const T_=PL[(nom+(s>0?2:0))%4],L=[24,27,24];const go=[1.5,2.2];
    for(let i=0;i<3;i++){dom(S,R,s,z,z+L[i],T_[i],nom*3+i*2+(s>0?1:0)*3+(s>0?i:0));z+=L[i]+go[i%2]+.6}
    // тротуар, бордюр, арык
    S.tr.kor(s*10.2,.08,-KV/2,6.1,.16,KV,'#a9a59c','Y'+(s>0?'x':'X'),.5);S.tr.kor(s*7.02,.1,-KV/2,.28,.2,KV,'#c8c5bd','Y'+(s>0?'x':'X'),.5);
    for(const q of[-KV+14,-KV+19,-KV+41,-KV+46,-KV+67,-KV+71.5])derevo(S,R,s*(9.9+R()*.3),q+R()*1.5,6.6+R()*1.9);
    for(let q=-KV+12;q<0;q+=24)fonar(S,s,q);
    for(let q=0;q<4;q++){const zq=-20-q*19-R()*6;S.st.kor(s*11.4,.55,zq,.55,.12,1.9,'#8a5a34');S.de.kor(s*11.4,.3,zq-.7,.5,.45,.08,'#26282b');S.de.kor(s*11.4,.3,zq+.7,.5,.45,.08,'#26282b')}
    for(let q=-10;q<=-1;q+=1.5)S.de.trub([s*7.5,.1,q],[s*7.5,1,q],.05,'#30353a',5)}
  // перекрёсток: перетяжка с указателем и светофорами
  const zp=-7;for(const s of[-1,1])S.de.trub([s*7.6,0,zp],[s*7.6,6.6,zp],.13,'#3b4146',8);S.de.trub([-7.6,6.5,zp],[7.6,6.5,zp],.09,'#3b4146',6);S.de.trub([-7.6,7.1,zp],[7.6,7.1,zp],.06,'#3b4146',6);
  if(nom%2==0){S.uk.chet([-3.4,6.0,zp+.14],[3.4,6.0,zp+.14],[3.4,7.7,zp+.14],[-3.4,7.7,zp+.14],[0,0,1],'#fff',[0,0,1,1]);S.de.kor(0,6.85,zp+.05,6.9,1.75,.1,'#20262b')}
  for(const x of nom%2==0?[-5.3,5.3]:[-4.2,0,4.2]){S.de.kor(x,6.1,zp+.1,.42,1.25,.34,'#14171a');[['#ff3020',0],['#ffb020',0],['#2dff8a',5]].forEach(([c,l],k)=>{const o=S.sv.l.length;S.sv.kor(x,6.5-k*.4,zp+.29,.26,.26,.04,l?c:'#2a2a2a','Z');for(let i=o;i<S.sv.l.length;i+=3){S.sv.l[i]=l||1;S.sv.l[i+1]=1}})}
  const G=new T.Group(),D=(k,m,o={})=>{if(!S[k].p.length)return;const q=new T.Mesh(S[k].geo(),m);q.castShadow=k!='sv'&&k!='tr';q.receiveShadow=true;q.name=k;G.add(q);return q};
  D('st',M.stena);D('ok',M.okno);D('vi',M.vitr);D('de',M.det);D('sv',M.svet);D('or',M.orn);D('li',M.list);D('uk',M.ukaz);
  const vy=D('vy',M.vyv),vv=D('vv',M.vyvV),zd=D('zd',M.det);G.userData.vyv=[vy,vv,zd].filter(Boolean);const tr=D('tr',M.stena);tr.layers.set(1);
  const ko=new T.Mesh(konusy(S.ko),M.konus);ko.renderOrder=5;ko.layers.set(1);G.add(ko);G.userData.kon=ko;
  G.traverse(q=>{q.matrixAutoUpdate=false});return G}
// ---- игрушечный квартал
export function kvartalIgr(nom){const R=semya(300+nom*5),S=new Setka(),cv=['#f2c14e','#e8743b','#5aa9a0','#f0906a','#8fb8de','#d95d5d','#f5d98b'];
  for(const s of[-1,1]){let z=-KV+1;while(z<-14){const L=11+R()*7,H=10+R()*13,c=cv[R()*7|0],zc=z+L/2;S.kor(s*(PX+5),H/2,zc,10,H,L-.6,c);
      for(let y=2.2;y<H-1.5;y+=2.8)for(let q=z+1.3;q<z+L-2;q+=2.6)S.fas(s,s*(PX-.03),q,q+1.4,y,y+1.5,'#35608f');
      for(let y=2.2;y<H-1.5;y+=2.8)for(let i=0;i<3;i++){const x=s*(PX+1.6+i*2.8);S.chet([x-.7,y,z+L-.27],[x+.7,y,z+L-.27],[x+.7,y+1.5,z+L-.27],[x-.7,y+1.5,z+L-.27],[0,0,1],'#35608f')}z+=L}
    S.kor(s*10.2,.08,-KV/2,6.4,.16,KV,'#b9c2c4','Y'+(s>0?'x':'X'));
    for(let q=-KV+8;q<-10;q+=16){S.kor(s*9.3,1,q,.5,2,.5,'#8a5a3a');S.kor(s*9.3,3.4,q,2.6,3,2.6,'#4fa35a')}}
  const G=new T.Mesh(S.geo(),new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));G.castShadow=G.receiveShadow=true;const g=new T.Group();g.add(G);return g}
export function dorogaIgr(){const S=new Setka();S.kor(0,-.01,0,14.2,.02,900,'#5b6b7c','Y');const g=new T.Mesh(S.geo(),new T.MeshLambertMaterial({vertexColors:true}));g.receiveShadow=true;const S2=new Setka();for(let i=-40;i<40;i++)for(const x of[-2.1,2.1])S2.kor(x,.02,i*10,.28,.02,4.2,'#ffffff','Y');for(const x of[-6.5,6.5])S2.kor(x,.02,0,.2,.02,900,'#ffffff','Y');const p=new T.Mesh(S2.geo(),new T.MeshBasicMaterial({color:0xffffff}));const G=new T.Group();G.add(g,p);G.userData.pol=p;return G}
// ---- горы: хребет с настоящим рельефом, снег сверху
export function gory(U){const N=512,h=shum(N,5,7,31),h2=shum(N,9,6,55),A=260,B=60,p=[],ix=[],SM=(x,y,H)=>{x=((x%N)+N)%N;y=((y%N)+N)%N;const a=x|0,b=y|0,fx=x-a,fy=y-b,g=(i,j)=>H[((j)%N)*N+(i)%N];return(g(a,b)*(1-fx)+g(a+1,b)*fx)*(1-fy)+(g(a,b+1)*(1-fx)+g(a+1,b+1)*fx)*fy};
  for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const u=i/A*2-1,v=j/B,x=u*2100,z=-900-v*1100;const r1=1-Math.abs(SM(i*1.7+40,j*2.6,h)*2-1),r2=1-Math.abs(SM(i*3.1,j*4.2+90,h2)*2-1);const env=Math.pow(Math.min(1,v*1.25),1.15)*(1-.35*Math.max(0,v-.8)/.2);const piki=.62+.38*Math.exp(-Math.pow((u*2100-120)/330,2))+.22*Math.exp(-Math.pow((u*2100+420)/170,2));
    p.push(x,(Math.pow(r1,2.3)*430+r2*r2*150+40*Math.pow(r1*r2,3)*3)*env*piki-6,z)}
  for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+1,c=a+A+1,d=c+1;ix.push(a,b,d,a,d,c)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
  const m=new T.ShaderMaterial({uniforms:{uNoch:U.uNoch,uMok:U.uMok,uFon:U.uFon},vertexShader:'varying vec3 n,w;void main(){n=normal;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform float uNoch,uMok,uFon;varying vec3 n,w;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){vec3 N=normalize(n);float q=ns(w.xz*.03)*.6+ns(w.xz*.09)*.3+ns(w.xy*.25)*.2;float sn=smoothstep(150.,215.,w.y+q*70.-(1.-N.y)*95.);
   vec3 kam=mix(vec3(.20,.21,.24),vec3(.33,.31,.31),q),les=vec3(.10,.17,.12);vec3 c=mix(mix(les,kam,smoothstep(60.,170.,w.y+q*60.)),vec3(.93,.95,1.),sn);
   vec3 Ld=normalize(vec3(.65,.5,.5)),Ln=normalize(vec3(-.55,.5,.55));float d=max(dot(N,Ld),0.),nn=max(dot(N,Ln),0.);
   vec3 den=c*(d*vec3(.95,.84,.70)+vec3(.16,.23,.38)*.9);vec3 noc=c*(nn*vec3(.20,.34,.62)*1.05+vec3(.035,.06,.12));noc+=c*vec3(.30,.16,.06)*.55*uFon*exp(-max(w.y,0.)*.012);
   vec3 r=mix(den,noc,uNoch);vec3 tum=mix(vec3(.62,.74,.88),mix(vec3(.035,.062,.115),vec3(.105,.095,.12),uFon),uNoch);float f=mix(.13,.07,uNoch)+.8*exp(-max(w.y,0.)*mix(.021,.018,uNoch));gl_FragColor=vec4(mix(r,tum,clamp(f,0.,1.)),1.);}`});
  const G=new T.Group(),mh=new T.Mesh(g,m);mh.frustumCulled=false;G.add(mh);
  // Көктөбе: холм и телебашня
  const S=new Setka(),L=new Setka(),bx=-74,bz=-640,by=66;S.trub([bx,by,bz],[bx,by+42,bz],3.4,'#c9ccd0',10,2.2);S.trub([bx,by+42,bz],[bx,by+50,bz],6,'#e8eaec',12,6);S.trub([bx,by+50,bz],[bx,by+84,bz],1.9,'#d8dadd',8,1.2);S.trub([bx,by+84,bz],[bx,by+112,bz],.9,'#d84a3a',6,.3);
  L.trub([bx,by+43,bz],[bx,by+45.5,bz],6.2,'#ffd9a0',12,6.2);for(let y=0;y<9;y++)L.trub([bx,by+4+y*4.2,bz],[bx,by+5+y*4.2,bz],3.5-y*.13,y%2?'#40b8ff':'#40ffd0',10,3.5-y*.13);for(const y of[62,74,86,98,110])L.kor(bx,by+y,bz,2.6,1.6,2.6,'#ff2a18');
  for(let i=2;i<L.l.length;i+=3)L.l[i-2]=2.6;const hl=new T.SphereGeometry(150,28,10,0,6.3,0,1.2);const hm=new T.Mesh(hl,m);hm.scale.set(1.5,.48,.8);hm.position.set(bx-40,-4,bz-20);
  const tb=new T.Mesh(S.geo(),new T.ShaderMaterial({uniforms:{uNoch:U.uNoch},vertexShader:'attribute vec3 color;varying vec3 c,n;void main(){c=color;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uNoch;varying vec3 c,n;void main(){float d=.45+.6*max(0.,dot(n,normalize(vec3(.6,.4,.6))));gl_FragColor=vec4(mix(mix(c*d,vec3(.62,.74,.88),.25),c*d*vec3(.09,.14,.26),uNoch),1.);}'}));
  G.userData.ogni=L.geo();G.add(tb,hm);G.traverse(o=>{o.frustumCulled=false});return{G,ogni:L.geo()}}
export function nebo(U){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uNoch:U.uNoch,uFon:U.uFon,uMok:U.uMok,uIgr:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=q.xyww;}',fragmentShader:`uniform float uNoch,uFon,uMok,uIgr;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return ns(p)*.5+ns(p*2.1)*.27+ns(p*4.3)*.15+ns(p*8.7)*.08;}
   void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec2 p=v.xz/(y+.16)*1.3;float o=fb(p+3.);vec3 den=mix(vec3(.66,.80,.95),vec3(.16,.38,.76),smoothstep(0.,.62,y));den=mix(den,vec3(1.,.98,.95),smoothstep(.52,.78,o)*.75);
   vec3 noc=mix(vec3(.060,.105,.20),vec3(.007,.014,.040),smoothstep(0.,.75,y));noc+=vec3(.08,.11,.18)*smoothstep(.42,.8,o)*.42;noc+=vec3(.26,.13,.05)*uFon*(.30*exp(-y*5.)+.22*smoothstep(.45,.8,o)*exp(-y*1.2));
   vec3 c=mix(den,noc,uNoch);c=mix(c,mix(vec3(.62,.84,.95),vec3(.36,.68,.90),smoothstep(0.,.6,y)),uIgr);gl_FragColor=vec4(c,1.);}`});const s=new T.Mesh(new T.SphereGeometry(10,24,16),m);s.frustumCulled=false;s.renderOrder=-10;return s}
