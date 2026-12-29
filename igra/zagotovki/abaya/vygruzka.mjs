// Выгрузка улицы для Blender: geo.bin (позиции, цвет, свет) + geo.json (кто где)
import fs from 'fs';import path from 'path';import{fileURLToPath}from'url';import{shrift}from'./src/osnova.js';
const H=path.dirname(fileURLToPath(import.meta.url)),J=f=>JSON.parse(fs.readFileSync(path.join(H,'src',f)));shrift('b',J('shr_b.json'));shrift('s',J('shr_s.json'));
const{karta,MESTA}=await import('./src/karta.js'),{O,I}=karta(),out=process.argv[2],B=[],meta={mesta:MESTA,ob:{},I};let off=0;
for(const[n,o]of Object.entries(O)){meta.ob[n]={};for(const[m,s]of Object.entries(o.m)){const N=s.p.length/3;if(!N)continue;const a=new Float32Array([...function*(){yield*s.p;yield*s.c;yield*s.l}()]);if(a.some(x=>!isFinite(x)))console.log('плохие числа',n,m);meta.ob[n][m]=[off,N];off+=a.length;B.push(Buffer.from(a.buffer))}}
fs.writeFileSync(out+'.bin',Buffer.concat(B));fs.writeFileSync(out+'.json',JSON.stringify(meta));console.log(Object.keys(O).length,'видов',I.length,'штук',off/9/3|0,'треугольников')
