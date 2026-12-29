// Дорога: асфальт, разметка, лужи, отражения улицы
import * as T from 'three';
import {asfalt} from './tek.js';
import {U,SVET} from './mat.js';
export class Doroga{constructor(){const A=asfalt();this.rt=new T.WebGLRenderTarget(256,256,{type:T.HalfFloatType,samples:0});this.rt.texture.generateMipmaps=true;this.rt.texture.minFilter=T.LinearMipmapLinearFilter;this.kam=new T.PerspectiveCamera();this.mat4=new T.Matrix4();
  this.un={...U,tA:{value:A.karta},tN:{value:A.nor},tR:{value:this.rt.texture},uM:{value:this.mat4},uNast:{value:1},uT:{value:0},uSol:{value:new T.Vector3(.65,.6,.5).normalize()},fogColor:{value:new T.Color()},fogDensity:{value:.004},uCam:{value:new T.Vector3()}};
  this.m=new T.ShaderMaterial({uniforms:this.un,vertexShader:'varying vec3 w;varying vec4 r;uniform mat4 uM;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;r=uM*q;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:`
   varying vec3 w;varying vec4 r;uniform sampler2D tA,tN,tR;uniform float uMok,uNast,uT,fogDensity,uFonD,uOkn,uVyv;uniform vec3 uSol,fogColor,uCam;${SVET}
   float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   float pol(float x,float c,float s){float a=fwidth(x)*.8+.006;return 1.-smoothstep(s-a,s+a,abs(x-c));}
   void main(){vec2 p=w.xz;vec4 a=texture2D(tA,p*.16),b=texture2D(tA,p*.031+.37);float ax=abs(p.x);
    float zer=mix(a.r,.5,smoothstep(20.,90.,length(w-uCam)));vec3 c=vec3(.105,.106,.112)*(.55+zer*.95)*(.8+b.r*.45);c*=1.-a.b*.45*(1.-smoothstep(10.,50.,length(w-uCam)));
    float kol=exp(-pow((ax-1.05)*2.6,2.))+exp(-pow((ax-3.15)*2.6,2.))+exp(-pow((ax-5.15)*2.6,2.));c*=1.+.10*kol;
    float zk=mod(-p.y,96.);float bezm=step(13.5,zk)*step(zk,94.);float iz=smoothstep(.12,.42,a.r+b.r*.35);
    float sh=pol(ax,2.1,.075)*step(fract(p.y/9.),.5)*bezm+pol(ax,6.35,.07)*bezm;float zeb=step(9.2,zk)*step(zk,12.6)*step(ax,6.3)*smoothstep(.02,.06,.25-abs(fract(p.x/1.05)-.5));float st=pol(zk,14.4,.2)*step(ax,6.3);
    float razm=clamp(sh+zeb+st,0.,1.)*mix(.55,1.,iz);c=mix(c,vec3(.72,.72,.69),razm*.9);
    vec3 n1=texture2D(tN,p*.34).xyz*2.-1.,n2=texture2D(tN,p*.09+vec2(0.,uT*.02)).xyz*2.-1.;float bl=1.-smoothstep(8.,70.,length(w-uCam));vec3 N=normalize(vec3((n1.x*.55+n2.x*.3)*bl,1.,(n1.y*.55+n2.y*.3)*bl));
    float luz=smoothstep(.50,.60,b.g*.75+a.g*.32)*uMok;luz=max(luz,smoothstep(5.6,6.7,ax)*.55*uMok);
    vec2 ri=vec2(0.);if(uMok>.5&&length(w-uCam)<26.){for(int k=0;k<2;k++){vec2 g=p*(1.6+float(k)*.7)+float(k)*7.;vec2 i=floor(g),f=fract(g)-.5;float t=fract(uT*1.5+hh(i));vec2 o=(vec2(hh(i+3.),hh(i+9.))-.5)*.5;vec2 q=f-o;float l=length(q);float e=sin((l-t*.42)*46.)*smoothstep(.09,0.,abs(l-t*.42))*(1.-t);ri+=q/(l+.001)*e;}}
    N=normalize(mix(N,vec3(0.,1.,0.),luz*.93)+vec3(ri.x,0.,ri.y)*.09*mix(.2,1.,luz));
    vec3 V=normalize(uCam-w);float fr=.03+.97*pow(1.-max(dot(vec3(0.,1.,0.),V),0.),5.);
    vec2 uv=r.xy/r.w;vec2 off=N.xz*vec2(.055,.16);float rz=mix(.055,.006,luz);vec3 R=vec3(0.);float S=0.;float jit=(hh(gl_FragCoord.xy)-.5)*.7;
    for(int i=0;i<9;i++){float k=(float(i)+jit)/8.;float g=exp(-k*k*2.2);float dy=(k-.35)*rz*2.6;vec2 q=uv+off*(.4+.6*k)+vec2(0.,-dy);vec3 s=textureLod(tR,clamp(q,.002,.998),rz*44.).rgb;R+=min(s,vec3(5.))*g;S+=g;}
    R/=S;float ref=mix(.05,mix(.34,.80,luz),uMok)*mix(fr*1.5+.20,1.,uNoch*.55);ref*=mix(.25,1.,uMok);
    c*=mix(1.,.55,uMok);c*=1.-luz*.45;
    vec3 L=mix(vec3(.34,.42,.55)*1.05+vec3(1.25,1.13,.96)*max(dot(N,uSol),0.)*1.15,mix(vec3(.055,.085,.15),vec3(.030,.040,.07),uFon),uNoch);
    vec3 F=fonari(w,N);float vit=exp(-(7.4-ax)*.42)*uOkn*(.6+.4*sin(p.y*.7)*sin(p.y*.23+1.));L+=F+vec3(1.,.70,.40)*vit*.26;
    vec3 o=c*L*1.15+R*ref;float dd=length(w-uCam);float f=1.-exp(-pow(dd*fogDensity,1.35));o=mix(o,fogColor,f);gl_FragColor=vec4(o,1.);}`});
  const g=new T.PlaneGeometry(14.2,700,14,200);g.rotateX(-Math.PI/2);this.o=new T.Mesh(g,this.m);this.o.layers.set(1);this.o.frustumCulled=false}
 razmer(w,h){this.rt.setSize(w,h)}
 otrazit(ren,sc,cam){const v=this.kam;v.copy(cam,false);v.layers.set(0);const p=cam.position,d=new T.Vector3();cam.getWorldDirection(d);v.position.set(p.x,-p.y,p.z);const up=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion);v.up.set(-up.x,up.y,-up.z);v.lookAt(p.x+d.x,-p.y-d.y,p.z+d.z);
  v.projectionMatrix.copy(cam.projectionMatrix);v.updateMatrixWorld();this.mat4.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
  ren.setRenderTarget(this.rt);ren.clear();ren.render(sc,v);ren.setRenderTarget(null)}}
