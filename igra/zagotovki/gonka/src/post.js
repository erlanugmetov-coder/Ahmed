// Последний проход: свечение, тона, виньетка, капли на стекле
import * as T from 'three';
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post{constructor(ren,smp=4){this.r=ren;this.smp=smp;this.sc=new T.Scene();this.k=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.sc.add(this.q);
  const o={type:T.HalfFloatType,depthBuffer:false};this.g=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:smp});this.b=[0,1,2,3].map(()=>[new T.WebGLRenderTarget(4,4,o),new T.WebGLRenderTarget(4,4,o)]);
  const S=(f,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
  this.br=S('varying vec2 v;uniform sampler2D t;uniform vec2 p;uniform float por;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*p;vec3 s=min(texture2D(t,v+o).rgb,vec3(9.));float l=max(s.r,max(s.g,s.b));c+=s*max(0.,l-por)/max(l,.001);}gl_FragColor=vec4(c*.25,1.);}',{t:{value:null},p:{value:new T.Vector2()},por:{value:.8}});
  this.bl=S('varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+p*1.385).rgb+texture2D(t,v-p*1.385).rgb)*.316;c+=(texture2D(t,v+p*3.23).rgb+texture2D(t,v-p*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},p:{value:new T.Vector2()}});
  this.f=S(`varying vec2 v;uniform sampler2D t,b0,b1,b2,b3;uniform float sv,vi,uT,igr,ek;
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){vec3 c=texture2D(t,v).rgb;vec3 b=texture2D(b0,v).rgb*.55+texture2D(b1,v).rgb*.5+texture2D(b2,v).rgb*.45+texture2D(b3,v).rgb*.5;c+=b*sv;
    vec3 p=clamp(c,0.,1.);c=aces(c*ek);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.13);c+=vec3(-.006,.004,.014)*(1.-l)*vi;
    float d=length((v-.5)*vec2(.85,.95));c*=1.-vi*.55*smoothstep(.35,.8,d);c=mix(c,p,igr);c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),c));c+=(h(v*917.+uT)-.5)*.018*(1.-igr);gl_FragColor=vec4(c,1.);}`,{t:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},b3:{value:null},sv:{value:.5},vi:{value:.8},uT:{value:0},igr:{value:0},ek:{value:1}})}
 razmer(w,h){this.w=w;this.h=h;this.g.setSize(w,h);this.b.forEach((p,i)=>p.forEach(t=>t.setSize(Math.max(4,w>>(i+2)),Math.max(4,h>>(i+2)))))}
 p(m,rt){this.q.material=m;this.r.setRenderTarget(rt);this.r.render(this.sc,this.k)}
 itog(){const br=this.br.uniforms,bl=this.bl.uniforms;if(this.f.uniforms.igr.value<1)this.b.forEach(([a,b],i)=>{if(i==0){br.t.value=this.g.texture;br.p.value.set(1/this.w,1/this.h);br.por.value=.75;this.p(this.br,a)}else{br.t.value=this.b[i-1][0].texture;br.p.value.set(1/a.width/2,1/a.height/2);br.por.value=0;this.p(this.br,a)}
   bl.t.value=a.texture;bl.p.value.set(1/a.width,0);this.p(this.bl,b);bl.t.value=b.texture;bl.p.value.set(0,1/a.height);this.p(this.bl,a)});
  const u=this.f.uniforms;u.t.value=this.g.texture;this.b.forEach((p,i)=>u['b'+i].value=p[0].texture);this.p(this.f,null)}}
