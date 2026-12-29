import{Mir}from'./mir.js';
window.start=async(w,h,pr,o={})=>{await document.fonts.ready;await document.fonts.load('800 40px Mont','АӘҒІҮ');const c=document.getElementById('c');const m=window.m=new Mir(c,{zapis:true,...o});m.razmer(w,h,pr);return Object.keys(m).length};
window.kadr=(st,z,x,kam)=>{const m=window.m;m.stup(st);m.z=z;m.x=x;m.t=-z/26;Object.assign(m.kam,kam||{});m.postavit();const t=performance.now();m.ris();const u=document.getElementById('c').toDataURL('image/jpeg',.92);return[u,performance.now()-t]};
