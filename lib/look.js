/* DIGITAL FLOW — общий «красивый вид» для 3D-примеров (three.js r160).
   Небо + отражения, мягкое солнце, процедурные PBR-текстуры (кирпич, щебень, трава, профиль).
   Подключение: import {setupLook, T} from "../lib/look.js";  */
import * as THREE from "three";
import {Sky} from "three/addons/objects/Sky.js";

const mobile=/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent);

export function setupLook(R,scene,{sunDir=[-.45,.62,.64],span=25,exposure=.62,ambient=.55}={}){
  R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=exposure;
  R.outputColorSpace=THREE.SRGBColorSpace;
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  // небо
  const sky=new Sky();sky.scale.setScalar(4000);
  const u=sky.material.uniforms;u.turbidity.value=4;u.rayleigh.value=1.4;u.mieCoefficient.value=.004;u.mieDirectionalG.value=.85;
  const sd=new THREE.Vector3(...sunDir).normalize();u.sunPosition.value.copy(sd);
  // окружение (отражения металла) — из неба
  const pm=new THREE.PMREMGenerator(R);const es=new THREE.Scene();es.add(sky.clone());
  const env=pm.fromScene(es,0,.1,1000).texture;scene.environment=env;scene.environmentIntensity=.9;
  scene.add(sky);scene.fog=new THREE.Fog(0xdfe8ef,span*2.2,span*6);
  // свет
  const hemi=new THREE.HemisphereLight(0xdfeaff,0x8a7a62,ambient);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xfff1dc,3.1);sun.position.copy(sd).multiplyScalar(40);
  sun.castShadow=true;const ms=mobile?2048:4096;sun.shadow.mapSize.set(ms,ms);
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:1,far:120});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0003;sun.shadow.normalBias=.02;sun.shadow.radius=3;scene.add(sun,sun.target);
  return {sun,sky,hemi};
}

/* ---------- процедурные текстуры: цвет + рельеф (bump) ---------- */
function cnv(size,draw){const c=document.createElement("canvas");c.width=c.height=size;draw(c.getContext("2d"),size);return c}
function tx(c,srgb=true,rep=[1,1]){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.repeat.set(...rep);return t}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* кирпич: облицовочный, ряды со швами; base — основной цвет, var — разброс; 1 текстура ≈ 0,5 × 0,5 м */
export function brick({base=[205,150,100],spread=26,mortar="#cfc6b8",rows=8,cols=2}={}){
  const S=512,h=S/rows,w=S/cols;const mortarW=6;
  const col=cnv(S,(x)=>{x.fillStyle=mortar;x.fillRect(0,0,S,S);
    for(let r=0;r<rows;r++){const off=r%2?w/2:0;for(let c=-1;c<=cols;c++){
      const d=(rnd()-.5)*spread,v=base.map(b=>Math.max(0,Math.min(255,b+d+(rnd()-.5)*10)));
      const X=c*w+off+mortarW/2,Y=r*h+mortarW/2,W=w-mortarW,H=h-mortarW;
      const g=x.createLinearGradient(X,Y,X,Y+H);g.addColorStop(0,`rgb(${v.map(a=>a+8|0)})`);g.addColorStop(1,`rgb(${v.map(a=>a-10|0)})`);
      x.fillStyle=g;x.fillRect(X,Y,W,H);
      for(let k=0;k<60;k++){x.fillStyle=`rgba(0,0,0,${rnd()*.08})`;x.fillRect(X+rnd()*W,Y+rnd()*H,2,2)}}}});
  const bump=cnv(S,(x)=>{x.fillStyle="#000";x.fillRect(0,0,S,S);
    for(let r=0;r<rows;r++){const off=r%2?w/2:0;for(let c=-1;c<=cols;c++){x.fillStyle="#fff";x.fillRect(c*w+off+mortarW/2,r*h+mortarW/2,w-mortarW,h-mortarW)}}});
  return {map:tx(col),bumpMap:tx(bump,false),bumpScale:2.2,roughness:.88};
}
/* щебень / отсев */
export function gravel(){const S=512;
  const col=cnv(S,(x)=>{x.fillStyle="#8f8a82";x.fillRect(0,0,S,S);for(let i=0;i<5200;i++){const v=110+rnd()*110|0,r=1+rnd()*3.5;x.fillStyle=`rgb(${v},${v-4},${v-12})`;x.beginPath();x.arc(rnd()*S,rnd()*S,r,0,7);x.fill()}});
  const bump=cnv(S,(x)=>{x.fillStyle="#333";x.fillRect(0,0,S,S);for(let i=0;i<5200;i++){const v=80+rnd()*175|0,r=1+rnd()*3.5;x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();x.arc(rnd()*S,rnd()*S,r,0,7);x.fill()}});
  return {map:tx(col),bumpMap:tx(bump,false),bumpScale:3,roughness:.97};
}
/* газон */
export function grass(){const S=512;
  const col=cnv(S,(x)=>{x.fillStyle="#6f8446";x.fillRect(0,0,S,S);for(let i=0;i<9000;i++){const g=90+rnd()*90|0;x.strokeStyle=`rgba(${g-40},${g},${g-60},.55)`;x.lineWidth=1;const X=rnd()*S,Y=rnd()*S;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(rnd()-.5)*3,Y-3-rnd()*5);x.stroke()}});
  return {map:tx(col),roughness:1};
}
/* брусчатка «кирпичик» */
export function paving({base=[160,150,140]}={}){const S=512,rows=8,cols=4,h=S/rows,w=S/cols;
  const col=cnv(S,(x)=>{x.fillStyle="#6e6a64";x.fillRect(0,0,S,S);for(let r=0;r<rows;r++){const off=r%2?w/2:0;for(let c=-1;c<=cols;c++){const d=(rnd()-.5)*22;x.fillStyle=`rgb(${base.map(b=>b+d|0)})`;x.fillRect(c*w+off+3,r*h+3,w-6,h-6)}}});
  const bump=cnv(S,(x)=>{x.fillStyle="#000";x.fillRect(0,0,S,S);for(let r=0;r<rows;r++){const off=r%2?w/2:0;for(let c=-1;c<=cols;c++){x.fillStyle="#ddd";x.fillRect(c*w+off+3,r*h+3,w-6,h-6)}}});
  return {map:tx(col),bumpMap:tx(bump,false),bumpScale:2,roughness:.9};
}
/* металл с полимерным покрытием (матовый, как RAL у заборов/навесов) */
export function metal(color,{rough=.42,metal=.55}={}){return new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough,envMapIntensity:1.1})}
/* профиль-«рёбра» для профнастила/сэндвича: bump по одной оси */
export function ribs(n=8){const S=256;const b=cnv(S,(x)=>{for(let i=0;i<n;i++){const g=x.createLinearGradient(i*S/n,0,(i+1)*S/n,0);g.addColorStop(0,"#222");g.addColorStop(.35,"#fff");g.addColorStop(.65,"#fff");g.addColorStop(1,"#222");x.fillStyle=g;x.fillRect(i*S/n,0,S/n,S)}});return tx(b,false)}
export const isMobile=mobile;
