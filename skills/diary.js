/* Общий дневник для родителей в кабинете.
   Данные: skills-diary (ответы с первой попытки и ошибки — пишут сами игры через bug.js)
   и skills-active (секунды занятий по дням и играм). Открывается долгим нажатием, чтобы ребёнок не открыл случайно. */
(function(){
  var KK=false;function upd(){KK=(typeof LANG!=="undefined"&&LANG==="kk")}upd();
  var T=function(ru,kk){return KK?kk:ru};
  var LIST=(typeof SKILLS!=="undefined"?SKILLS:[]).filter(function(s){return s.id!=="diver"||true});
  function J(k){try{return JSON.parse(localStorage.getItem(k)||"{}")||{}}catch(e){return {}}}
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function dk(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
  function pct(r){r=r||"";return r.length?Math.round(r.split("").filter(function(c){return c==="1"}).length/r.length*100):null}
  function col(p){return p>=85?"#5fd38d":p>=65?"#ffc23d":"#ff7a6b"}
  function gname(s){return KK?(s.kk||s.name):s.name}
  function DAYS(){return KK?["жс","дс","сс","ср","бс","жм","сб"]:["вс","пн","вт","ср","чт","пт","сб"]}

  var css=document.createElement("style");
  css.textContent=".dfd-btn{position:relative;overflow:hidden;width:100%;margin-top:12px;border:2px dashed var(--line);background:transparent;color:var(--muted);border-radius:14px;padding:12px 14px;font-weight:800;font-size:15px;text-align:left;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none}"+
  ".dfd-btn i{position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(255,194,61,.18);transition:none}.dfd-btn small{display:block;font-weight:600;font-size:12px;margin-top:2px;opacity:.8}"+
  ".dfd{position:fixed;inset:0;z-index:9000;background:var(--night,#12163a);color:var(--text,#f3f1ff);overflow:auto;-webkit-overflow-scrolling:touch}"+
  ".dfd-in{max-width:520px;margin:0 auto;padding:16px 14px 40px}.dfd-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}"+
  ".dfd-top h2{margin:0;font-size:22px}.dfd-top h2 small{display:block;font-size:13px;color:var(--muted);font-weight:600}"+
  ".dfd-x{flex:none;width:44px;height:44px;border-radius:14px;border:2px solid var(--line);background:var(--panel);color:var(--text);font-size:20px;font-weight:800;cursor:pointer}"+
  ".dfd-c{background:var(--panel,#20275e);border:2px solid var(--line,#323b7d);border-radius:18px;padding:14px;margin:12px 0}.dfd-c h3{margin:0 0 8px;font-size:16px}"+
  ".dfd-h{color:var(--muted);font-size:13px;line-height:1.4;margin:6px 0 0}"+
  ".dfd-wk{display:flex;gap:6px;align-items:flex-end;height:110px;margin-top:8px}.dfd-wk div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;font-size:12px;color:var(--muted)}"+
  ".dfd-wk b{display:block;width:100%;border-radius:6px 6px 3px 3px;background:var(--gold,#ffc23d);min-height:3px}.dfd-wk em{font-style:normal;color:var(--text);font-weight:800}"+
  ".dfd-row{display:flex;align-items:center;gap:8px;margin:7px 0;font-size:14px}.dfd-row span:first-child{flex:1;min-width:0}.dfd-bar{flex:none;width:80px;height:8px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}.dfd-bar i{display:block;height:100%}"+
  ".dfd-row b{flex:none;width:42px;text-align:right}.dfd-help{border-left:4px solid #ff7a6b;padding:8px 10px;margin:9px 0;background:rgba(255,122,107,.08);border-radius:0 12px 12px 0}"+
  ".dfd-help p{margin:4px 0 0;font-size:13px;color:var(--muted)}.dfd-go{display:table;margin-top:6px;background:var(--gold,#ffc23d);color:#12163a;font-weight:900;font-size:13px;border-radius:999px;padding:7px 12px;text-decoration:none}"+
  ".dfd-g{border-top:1px solid var(--line);padding-top:10px;margin-top:10px}.dfd-g:first-of-type{border-top:0;margin-top:0;padding-top:0}.dfd-gh{display:flex;align-items:center;gap:8px;font-weight:800}"+
  ".dfd-gh i{flex:none;width:10px;height:10px;border-radius:50%}.dfd-gh span{flex:1}.dfd-gh small{color:var(--muted);font-weight:600}"+
  ".dfd-err{font-size:13px;line-height:1.4;padding:7px 0;border-top:1px solid var(--line)}.dfd-err:first-of-type{border-top:0}.dfd-err small{color:var(--muted)}.dfd a.dfd-more{color:var(--gold);font-weight:800;font-size:13px}";
  document.head.appendChild(css);

  function minutes7(){
    var A=J("skills-active"),out=[],per={};
    for(var i=6;i>=0;i--){var d=new Date(Date.now()-i*864e5),k=dk(d),day=A[k]||{},s=0;
      Object.keys(day).forEach(function(g){s+=day[g];per[g]=(per[g]||0)+day[g]});out.push({d:d,m:Math.round(s/60)})}
    return {days:out,per:per};
  }
  function html(){
    var D=J("skills-diary"),M=minutes7(),tot=M.days.reduce(function(s,x){return s+x.m},0),mx=Math.max(10,Math.max.apply(null,M.days.map(function(x){return x.m})));
    var h='<div class="dfd-in"><div class="dfd-top"><h2>📒 '+T("Дневник","Күнделік")+'<small>'+T("для родителей · все игры","ата-аналарға · барлық ойындар")+'</small></h2><button class="dfd-x" type="button" data-dfd-x aria-label="×">✕</button></div>';
    /* время */
    h+='<div class="dfd-c"><h3>⏱ '+T("Время за 7 дней","7 күнгі уақыт")+'</h3><div class="dfd-h">'+T("Сегодня","Бүгін")+': <b>'+M.days[6].m+' '+T("мин","мин")+'</b> · '+T("за неделю","аптада")+': <b>'+tot+' '+T("мин","мин")+'</b></div>';
    h+='<div class="dfd-wk">'+M.days.map(function(x){return '<div><em>'+(x.m||"")+'</em><b style="height:'+Math.round(x.m/mx*80)+'px;opacity:'+(x.m?1:.25)+'"></b>'+DAYS()[x.d.getDay()]+'</div>'}).join("")+'</div></div>';
    /* темы */
    var all=[];LIST.forEach(function(s){var g=D[s.id];if(!g||!g.t)return;Object.keys(g.t).forEach(function(tp){var r=g.t[tp].r||"";all.push({s:s,tp:KK&&g.t[tp].k||tp,r:r,p:pct(r),h:KK&&g.t[tp].hk||g.t[tp].h})})});
    var weak=all.filter(function(x){return x.r.length>=3&&x.p<65}).sort(function(a,b){return a.p-b.p}).slice(0,4);
    h+='<div class="dfd-c"><h3>🆘 '+T("Где помочь","Қай жерде көмектесу керек")+'</h3>';
    if(!all.length)h+='<div class="dfd-h">'+T("Появится после первых занятий: нужно 3+ ответа по теме.","Алғашқы сабақтардан кейін пайда болады: тақырып бойынша 3+ жауап керек.")+'</div>';
    else if(!weak.length)h+='<div class="dfd-h">👍 '+T("Слабых тем сейчас нет. Так держать!","Қазір әлсіз тақырып жоқ. Жарайсың!")+'</div>';
    else h+=weak.map(function(x){return '<div class="dfd-help"><b>'+esc(gname(x.s))+' · '+esc(x.tp)+'</b> — <b style="color:'+col(x.p)+'">'+x.p+'%</b>'+(x.h?'<p>💡 '+esc(x.h)+'</p>':'')+'<a class="dfd-go" href="'+x.s.url+'">'+T("Повторить","Қайталау")+' ▶</a></div>'}).join("");
    h+='</div>';
    /* по играм */
    var games=LIST.filter(function(s){return (D[s.id]&&D[s.id].t&&Object.keys(D[s.id].t).length)||(M.per[s.id]>=30)});
    h+='<div class="dfd-c"><h3>🎮 '+T("По играм","Ойындар бойынша")+'</h3>';
    if(!games.length)h+='<div class="dfd-h">'+T("Пока пусто — откройте любую игру.","Әзірге бос — кез келген ойынды ашыңыз.")+'</div>';
    h+=games.map(function(s){var g=D[s.id]||{t:{}},tps=Object.keys(g.t||{}).map(function(tp){return {tp:KK&&g.t[tp].k||tp,r:g.t[tp].r||"",p:pct(g.t[tp].r)}}).filter(function(x){return x.r.length});
      var R=tps.map(function(x){return x.r}).join(""),P=pct(R),m=Math.round((M.per[s.id]||0)/60);
      tps.sort(function(a,b){return a.p-b.p});
      var x='<div class="dfd-g"><div class="dfd-gh"><i style="background:'+s.c+'"></i><span>'+esc(gname(s))+'</span><small>'+m+' '+T("мин","мин")+'</small>'+(P!=null?'<b style="color:'+col(P)+'">'+P+'%</b>':'')+'</div>';
      x+=tps.slice(0,4).map(function(t){return '<div class="dfd-row"><span>'+esc(t.tp)+' <small style="color:var(--muted)">'+t.r.length+'</small></span><span class="dfd-bar"><i style="width:'+t.p+'%;background:'+col(t.p)+'"></i></span><b style="color:'+col(t.p)+'">'+t.p+'%</b></div>'}).join("");
      if(s.id==="tilashar")x+='<a class="dfd-more" href="tilashar/">'+T("Подробно по словам → отчёт в Тілашаре","Сөздер бойынша толық → Тілашардағы есеп")+'</a>';
      return x+'</div>'}).join("");
    h+='<div class="dfd-h">'+T("% — верно с первой попытки, последние 20 ответов по теме. Серое число — сколько ответов.","% — бірінші әрекеттен дұрыс, тақырып бойынша соңғы 20 жауап. Сұр сан — жауаптар саны.")+'</div></div>';
    /* последние ошибки */
    var E=[];LIST.forEach(function(s){((D[s.id]||{}).e||[]).forEach(function(e){E.push({s:s,e:e})})});
    E.sort(function(a,b){return b.e.d-a.e.d});E=E.slice(0,8);
    if(E.length){h+='<div class="dfd-c"><h3>✏️ '+T("Последние ошибки","Соңғы қателер")+'</h3>'+E.map(function(x){var d=new Date(x.e.d);
      return '<div class="dfd-err"><small>'+(KK?d.getDate()+" "+["қаң.","ақп.","нау.","сәу.","мам.","мау.","шіл.","там.","қыр.","қаз.","қар.","жел."][d.getMonth()]:d.toLocaleDateString("ru-RU",{day:"numeric",month:"short"}))+' · '+esc(gname(x.s))+' · '+esc(KK&&x.e.tk||x.e.tp)+'</small><br>'+esc(KK&&x.e.xk||x.e.x)+'</div>'}).join("")+'</div>'}
    h+='<div class="dfd-h" style="text-align:center">'+T("Дневник хранится только в этом телефоне.","Күнделік тек осы телефонда сақталады.")+'</div></div>';
    return h;
  }
  function open(){upd();
    var w=document.createElement("div");w.className="dfd";w.innerHTML=html();document.body.appendChild(w);document.body.style.overflow="hidden";
    w.querySelector("[data-dfd-x]").onclick=function(){w.remove();document.body.style.overflow=""};
    try{window.umami&&umami.track("diary-open")}catch(e){}
  }
  function mount(){
    var host=document.getElementById("parDiary"),trail=document.getElementById("trail");if((!host&&!trail)||document.querySelector(".dfd-btn"))return;
    var b=document.createElement("button");b.type="button";b.className="dfd-btn";
    label(b);
    var tm=null,t0=0,raf=0;
    function fill(){return b.querySelector("i")}
    function stop(){clearTimeout(tm);cancelAnimationFrame(raf);var f=fill();if(f)f.style.width="0"}
    function step(){var k=Math.min(1,(Date.now()-t0)/700),f=fill();if(f)f.style.width=(k*100)+"%";if(k<1)raf=requestAnimationFrame(step)}
    var opened=false;
    b.addEventListener("pointerdown",function(e){opened=false;t0=Date.now();step();tm=setTimeout(function(){stop();opened=true;open()},700)});
    /* отпустили раньше — подсказка, как открыть */
    b.addEventListener("pointerup",function(){var short=!opened&&Date.now()-t0<700;stop();if(short)nudge()});
    ["pointerleave","pointercancel"].forEach(function(ev){b.addEventListener(ev,stop)});
    function nudge(){var sm=b.querySelector("small");if(!sm)return;sm.textContent=T("👆 Нажмите и держите 1 секунду — это для родителей","👆 1 секунд басып ұстап тұрыңыз — бұл ата-аналарға");sm.style.color="var(--gold)";
      clearTimeout(b._n);b._n=setTimeout(function(){label(b)},2600)}
    b.addEventListener("contextmenu",function(e){e.preventDefault()});
    b.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}});
    if(host)host.appendChild(b);else trail.insertAdjacentElement("afterend",b);
  }
  function label(b){upd();b.innerHTML='<i></i>📒 '+T("Дневник для родителей","Ата-аналарға арналған күнделік")+'<small>'+T("Где ошибается, сколько занимался · нажмите и подержите","Қай жерде қателеседі, қанша жаттықты · басып ұстап тұрыңыз")+'</small>'}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
  /* сменили язык в кабинете — переписываем подпись кнопки */
  new MutationObserver(function(){var b=document.querySelector(".dfd-btn");if(b){label(b)}else mount()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.DF_DIARY_OPEN=open;
})();
