import'./zapis.js';import{Mir}from'./mir.js';import{Igra}from'./igra.js';
import{SLOVA}from'./tek.js';window.SLV=SLOVA;window.SL=SLOVA.map(q=>q.c);
window.nach=async(w,h,pr)=>{await document.fonts.load('800 40px Mont','АӘҒІҮ');const m=window.m=new Mir(document.getElementById('c'),{zapis:true,smp:4,otr:.5,kv:5});m.razmer(w,h,pr);document.querySelectorAll('.ok,#zv,#pods').forEach(e=>e.remove());window.g=new Igra(m,{hud:true});document.getElementById('hud').hidden=true;m.stup(6)};
