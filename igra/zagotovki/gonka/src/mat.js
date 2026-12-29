// Материалы: ко всем добавлен свет уличных фонарей и фар, посчитанный формулой (без тяжёлых источников)
import * as T from 'three';
import * as K from './tek.js';
export const U={uFon:{value:0},uOkn:{value:0},uFar:{value:0},uCar:{value:new T.Vector3()},uVr:{value:0},uMok:{value:0},uNoch:{value:0},uVyv:{value:0},uTorm:{value:.6}};
export const SVET=`
uniform float uFon,uFar,uNoch,uTorm;uniform vec3 uCar;
vec3 fonari(vec3 P,vec3 N){vec3 s=vec3(0.);float z0=(floor(P.z/24.)+.5)*24.;
  for(int k=0;k<2;k++){float z=k==0?z0:z0+(P.z>z0?24.:-24.);for(int i=0;i<2;i++){vec3 L=vec3(i==0?-5.9:5.9,7.3,z)-P;float d2=dot(L,L);L*=inversesqrt(d2);float kon=smoothstep(.12,.75,L.y);s+=max(dot(N,L)*.85+.15,0.)*kon*36./(d2+4.);}}
  vec3 r=s*vec3(1.,.66,.34)*uFon;
  vec3 q=P-uCar;float f=-q.z-1.6;float w=1.5+f*.26;float lu=(exp(-pow((q.x-.55)/w,2.)*1.6)+exp(-pow((q.x+.55)/w,2.)*1.6))*smoothstep(0.,5.,f)*exp(-f*.052)*step(0.,f)*smoothstep(5.,.4,P.y);r+=lu*vec3(1.,.95,.84)*1.35*uFar*(.35+.65*max(N.y,max(N.z,0.)));
  float b=q.z-2.1;r+=vec3(1.,.05,.03)*uTorm*uFar*.9*exp(-q.x*q.x*.55)*exp(-abs(b)*.75)*smoothstep(-.6,.3,b)*max(N.y,0.)*smoothstep(.5,.1,P.y);
  return r;}`;
export function osvet(m,dop=''){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aLit;varying vec3 vLit;varying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vLit=aLit;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vLit;uniform float uOkn,uVyv,uMok;'+SVET).replace('#include <emissivemap_fragment>',`vec3 NW=inverseTransformDirection(normal,viewMatrix);
    #ifdef USE_EMISSIVEMAP
    vec3 em=texture2D(emissiveMap,vEmissiveMapUv).rgb;
    #else
    vec3 em=vec3(1.);
    #endif
    ${dop||'totalEmissiveRadiance=vec3(0.);'}
    float ao=mix(.6,1.,smoothstep(0.,2.6,vWP.y));diffuseColor.rgb*=ao*mix(1.,.72,uMok);
    totalEmissiveRadiance+=diffuseColor.rgb*fonari(vWP,NW);`)};m.customProgramCacheKey=()=>'o'+dop;return m}
export function sobrat(){const S=K.shtukaturka(),O=K.okna(),V=K.vitriny(),M={};
  M.stena=osvet(new T.MeshStandardMaterial({map:S.karta,normalMap:S.nor,normalScale:new T.Vector2(.5,.5),vertexColors:true,roughness:.86,envMapIntensity:.5}));
  M.det=osvet(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.25,envMapIntensity:.7}));
  M.okno=osvet(new T.MeshStandardMaterial({map:O.karta,emissiveMap:O.svet,emissive:0xffffff,roughness:.12,metalness:.0,envMapIntensity:1.5}),'totalEmissiveRadiance=em*vLit*uOkn;');
  M.vitr=osvet(new T.MeshStandardMaterial({map:V.karta,emissiveMap:V.svet,emissive:0xffffff,roughness:.1,envMapIntensity:1.4}),'totalEmissiveRadiance=em*vLit*uOkn;');
  const Y=K.vyveski(),YV=K.vyveskiV();
  const vm=t=>osvet(new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,roughness:.35}),'totalEmissiveRadiance=em*em*2.6*uVyv+em*.25*uVyv;');
  M.vyv=vm(Y);M.vyvV=vm(YV);M.ukaz=osvet(new T.MeshStandardMaterial({map:K.ukazatel(),roughness:.4}),'totalEmissiveRadiance=diffuseColor.rgb*.55*uFon;');
  M.orn=osvet(new T.MeshStandardMaterial({map:K.ornament(),roughness:.8}));
  M.list=osvet(new T.MeshStandardMaterial({map:K.list(),alphaTest:.42,side:T.DoubleSide,vertexColors:true,roughness:.7,envMapIntensity:.35}));
  M.svet=new T.ShaderMaterial({uniforms:{uFon:U.uFon,uOkn:U.uOkn},vertexShader:'attribute vec3 color;attribute vec3 aLit;varying vec3 c;varying vec3 l;void main(){c=color;l=aLit;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uFon;varying vec3 c;varying vec3 l;void main(){gl_FragColor=vec4(mix(vec3(.55,.56,.55),c*l.x,min(1.,uFon+l.y)),1.);}'});
  M.konus=new T.ShaderMaterial({uniforms:{uFon:U.uFon,uVr:U.uVr,uMok:U.uMok},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying vec2 v;varying vec3 w,n,e;void main(){v=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*normal);e=normalize(cameraPosition-q.xyz);gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:'uniform float uFon,uVr,uMok;varying vec2 v;varying vec3 w,n,e;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.2)))*43758.5);}void main(){float f=pow(abs(dot(n,e)),2.2);float y=w.y/7.3;float a=f*pow(y,1.6)*.20*smoothstep(0.,.12,y);a*=.8+.35*h(floor(vec2(w.x*9.+w.z*7.,w.y*2.+uVr*26.)))*uMok;gl_FragColor=vec4(vec3(1.,.68,.36)*a*uFon*(.35+.65*uMok),1.);}'});
  const P=K.pyatno();M.oreol=(cvet,sila,unif)=>new T.SpriteMaterial({map:P,color:new T.Color(cvet).multiplyScalar(sila),blending:T.AdditiveBlending,depthWrite:false,transparent:true});M.pyatno=P;
  return M}
