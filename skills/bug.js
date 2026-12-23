/* Кнопка 🐞 «Нашли ошибку?» — в шапке каждой игры, рядом с ҚАЗ/РУС.
   Открывает WhatsApp Ерлана с готовым текстом: игра, язык, номер задания.
   При первом открытии игры — облачко-подсказка на 3,5 с (один раз на игру). */
(function(){
  var WA="77773666265";
  var G=(location.pathname.match(/skills\/([^\/]+)/)||[])[1]||"";
  var NAMES={drobi:["Дроби-квест","Бөлшектер-квест"],area:["Периметр и площадь","Периметр және аудан"],stolbik:["Столбиком","Бағанмен"],
    soroban:["Соробан","Соробан"],line:["Числовая прямая","Сан түзуі"],units:["Лесенка единиц","Бірліктер сатысы"],
    gorod:["Город мастеров","Шеберлер қаласы"],diver:["Diver","Diver"],tilashar:["Тілашар","Тілашар"],zhol:["Путь жизни","Тіршілік жолы"],les:["Лес умножения","Көбейту орманы"],drob1:["Что такое дробь","Бөлшек деген не"],eng:["Английский · Курс 1","Ағылшын · 1-курс"]};
  if(!NAMES[G])return;
  /* ---- общий дневник: каждая игра пишет сюда ответы с первой попытки и ошибки ----
     skills-diary = { игра: { t:{тема:{r:'1011…'(последние 20), h:совет}}, e:[{d:время, tp:тема, x:что не так}] (последние 20) } } */
  function dload(){try{return JSON.parse(localStorage.getItem("skills-diary")||"{}")||{}}catch(e){return {}}}
  function dsave(D){try{if(/[?&]new\b/.test(location.search))return;localStorage.setItem("skills-diary",JSON.stringify(D))}catch(e){}}
  function clean(x){return String(x==null?"":x).replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim().slice(0,160)}
  function KZ(x){try{if(!window.DF_TR||!x)return "";var r=clean(DF_TR(x));return r&&r!==x?r:""}catch(e){return ""}}
  window.DF_LOG=function(topic,ok,hint){try{topic=clean(topic)||NAMES[G][0];var D=dload(),g=D[G]=D[G]||{t:{},e:[]},t=g.t[topic]=g.t[topic]||{r:""};
    t.r=(t.r+(ok?"1":"0")).slice(-20);if(hint)t.h=clean(hint);t.d=Date.now();var k=KZ(topic);if(k)t.k=k;if(hint){k=KZ(hint);if(k)t.hk=k}dsave(D)}catch(e){}};
  window.DF_ERR=function(topic,text){try{var D=dload(),g=D[G]=D[G]||{t:{},e:[]};var tp=clean(topic)||NAMES[G][0],x=clean(text),o={d:Date.now(),tp:tp,x:x},k=KZ(tp);if(k)o.tk=k;k=KZ(x);if(k)o.xk=k;g.e.push(o);
    if(g.e.length>20)g.e.splice(0,g.e.length-20);dsave(D)}catch(e){}};
  var KK=(function(){try{var q=(location.search.match(/[?&]lang=(kk|ru)\b/)||[])[1];return (q||localStorage.getItem("skills-lang"))==="kk"}catch(e){return false}})();
  var T=KK?{btn:"Қате тапсаңыз — жазыңыз",hint:"Қате таптыңыз ба? 🐞 басыңыз",head:"🐞 Ойындағы қате: ",lang:"Тіл: ҚАЗ",what:"Не дұрыс емес: "}
          :{btn:"Сообщить об ошибке",hint:"Нашли ошибку? Жми 🐞",head:"🐞 Ошибка в игре: ",lang:"Язык: РУС",what:"Что не так: "};
  function task(){
    var t=(document.body&&document.body.innerText)||"";
    var m=t.match(/(Задача|Тапсырма|Уровень|Деңгей|Миссия|Глава|Тарау|Урок|Сабақ)\s*№?\s*\d+(\s*(из|\/)\s*\d+)?/);
    return m?m[0].replace(/\s+/g," "):"";
  }
  function link(){
    var n=NAMES[G][KK?1:0], tk=task();
    var msg=T.head+n+"\n"+T.lang+(tk?" · "+tk:"")+"\n"+T.what;
    return "https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
  }
  function hint(b){
    var key="skills-bughint-"+G;
    try{if(localStorage.getItem(key))return;localStorage.setItem(key,"1")}catch(e){return}
    setTimeout(function(){
      var r=b.getBoundingClientRect();if(!r.width)return;
      var h=document.createElement("div");h.setAttribute("data-df-skip","1");h.textContent=T.hint;
      h.style.cssText="position:fixed;z-index:9999;left:"+Math.max(8,Math.min(r.left+r.width/2-110,innerWidth-228))+"px;top:"+(r.bottom+8)+"px;width:220px;box-sizing:border-box;text-align:center;background:#1f2937;color:#fff;font:700 13px/1.3 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:8px 10px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.25);pointer-events:none;opacity:0;transition:opacity .3s";
      document.body.appendChild(h);requestAnimationFrame(function(){h.style.opacity="1"});
      setTimeout(function(){h.style.opacity="0";setTimeout(function(){h.remove()},400)},3500);
    },900);
  }
  function add(){
    if(document.querySelector(".df-bug"))return true;
    var home=document.querySelector(".df-home");if(!home)return false;
    var lang=document.querySelector(".df-lang");
    var tight=!!home.closest(".hud");
    if(!lang&&G!=="tilashar")return false; /* ждём переключатель языка, чтобы встать после него */
    var b=document.createElement("a");b.className="df-bug";b.textContent="🐞";b.href="#";b.target="_blank";b.rel="noopener";
    b.setAttribute("data-df-skip","1");b.setAttribute("aria-label",T.btn);b.title=T.btn;
    var S=tight?26:36;if(tight&&lang)lang.style.marginLeft="2px";
    b.style.cssText="display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;flex:none;margin-left:"+(tight?"4px":"8px")+";width:"+S+"px;height:"+S+"px;font-size:"+(tight?14:18)+"px;box-sizing:border-box;border-radius:999px;background:#fff4e5;border:2px solid #f0b46a;line-height:1;font-family:system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 6px rgba(0,0,0,.08);pointer-events:auto;-webkit-tap-highlight-color:transparent";
    b.onclick=function(){b.href=link();try{window.umami&&umami.track("bug-"+G)}catch(e){}};
    if(lang)lang.insertAdjacentElement("afterend",b);else home.insertAdjacentElement("afterend",b);
    /* не влезла в строку — сокращаем «← В начало · ⏳» до «← ⏳», как в Diver */
    setTimeout(function(){
      if(Math.abs(b.getBoundingClientRect().top-home.getBoundingClientRect().top)>10){
        window.DF_SHORT=true;home.textContent=home.textContent.replace(/^←\s*[^·⏳⏸]*·\s*/,"← ");home.style.padding="7px 10px"}
      hint(b)},60);
    return true;
  }
  /* шапку игры перерисовывают на разных экранах — следим и возвращаем кнопку */
  var busy=false;
  function check(){if(busy)return;busy=true;setTimeout(function(){busy=false;add()},120)}
  /* © внизу страницы игры — в обычном потоке, не поверх игры */
  function copy(){if(G==="diver"||document.querySelector(".df-copy"))return;var f=document.createElement("div");f.className="df-copy";f.setAttribute("data-df-skip","1");
    f.textContent="© 2026 Ерлан Нугметов · dflowkz.com";f.style.cssText="clear:both;text-align:center;font:600 12px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:rgba(100,100,120,.75);padding:18px 12px 22px";document.body.appendChild(f)}
  function start(){add();copy();new MutationObserver(check).observe(document.body,{childList:true,subtree:true})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
