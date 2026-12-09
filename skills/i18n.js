/* df-i18n: казахская версия игр.
   Язык выбирается на главной (localStorage «skills-lang»), ?lang=kk|ru тоже работает.
   Словарь игры — window.DF_KK = {phrases:{ru:kk}, exact:{ru:kk}, rx:[[RegExp, "замена"]]}.
   Переводим текст на экране (и всё, что игра дорисует потом); код игры не трогаем. */
(function(){
  var LANG="ru";
  try{LANG=localStorage.getItem("skills-lang")==="kk"?"kk":"ru"}catch(e){}
  var q=(location.search.match(/[?&]lang=(kk|ru)\b/)||[])[1];
  if(q){LANG=q;try{localStorage.setItem("skills-lang",q)}catch(e){}}
  window.DF_LANG=LANG;

  /* общий для всех игр: кнопка «В начало» и её таймер */
  var BASE={"В начало — все игры":"Басына — барлық ойындар","В начало":"Басына","пауза":"үзіліс"};

  function addSwitch(){
    var home=document.querySelector(".df-home");
    if(!home||document.querySelector(".df-lang"))return !!home;
    var w=document.createElement("span");w.className="df-lang";w.setAttribute("role","group");w.setAttribute("aria-label","Тіл / Язык");
    w.style.cssText="display:inline-flex;vertical-align:middle;margin-left:8px;border:2px solid rgba(0,0,0,.14);border-radius:999px;overflow:hidden;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.08);flex:none";
    /* в тесной панели игры (Diver) — одна кнопка: показывает язык, на который переключит */
    var tight=!!home.closest(".hud");
    if(tight)w.style.marginLeft="6px";
    [["kk","ҚАЗ"],["ru","РУС"]].filter(function(x){return !tight||x[0]!==LANG}).forEach(function(x){
      var b=document.createElement("button");b.type="button";b.textContent=x[1];b.setAttribute("data-df-skip","1");
      var on=x[0]===LANG;b.setAttribute("aria-pressed",on);
      b.style.cssText="border:0;margin:0;cursor:pointer;font:800 13px/1 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:8px 10px;min-height:34px;"+(on?"background:#1f2937;color:#fff":"background:#fff;color:#6b7280");
      if(tight){b.style.color="#1f2937";b.setAttribute("aria-label",x[0]==="kk"?"Қазақша":"Русский")}
      b.onclick=function(){if(x[0]===LANG)return;try{localStorage.setItem("skills-lang",x[0])}catch(e){}
        var u=location.href.replace(/([?&])lang=(kk|ru)&?/,"$1").replace(/[?&]$/,"");location.replace(u)};
      w.appendChild(b)});
    w.style.pointerEvents="auto";
    var row2=tight&&document.querySelector(".hud2");
    if(row2)row2.appendChild(w);else home.insertAdjacentElement("afterend",w);
    return true;
  }
  function trySwitch(n){if(!addSwitch()&&n>0)setTimeout(function(){trySwitch(n-1)},300)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){trySwitch(20)});else trySwitch(20);

  if(LANG!=="kk")return;
  document.documentElement.lang="kk";

  var K=window.DF_KK||{}, PH={}, EX=K.exact||{}, HM=K.html||{}, HRX=K.htmlrx||[], HAS_H=HRX.length||Object.keys(HM).length;
  /* даты вида «9 дек.» — месяц по-казахски */
  var MON={"янв.":"қаң.","февр.":"ақп.","мар.":"нау.","апр.":"сәу.","мая":"мам.","июн.":"мау.","июл.":"шіл.","авг.":"там.","сент.":"қыр.","окт.":"қаз.","нояб.":"қар.","дек.":"жел."};
  var RX=(K.rx||[]).concat([[/(\d{1,2}) (янв\.|февр\.|мар\.|апр\.|мая|июн\.|июл\.|авг\.|сент\.|окт\.|нояб\.|дек\.)/g,function(m,d,mo){return d+" "+MON[mo]}]]);
  Object.keys(BASE).forEach(function(k){PH[k]=BASE[k]});
  Object.keys(K.phrases||{}).forEach(function(k){PH[k]=K.phrases[k]});
  var KEYS=Object.keys(PH).sort(function(a,b){return b.length-a.length});
  var CYR=/[А-Яа-яЁё]/, L="А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі";
  var LRX=new RegExp("["+L+"A-Za-z]");
  var isL=function(c){return !!c&&LRX.test(c)};

  function tr(s0){
    if(!s0||!CYR.test(s0))return s0;
    var s=s0.indexOf("\u00a0")>=0?s0.replace(/\u00a0/g," "):s0, r=tr1(s);
    return r===s?s0:r;
  }
  function tr1(s){
    var t=s.trim();
    if(EX[t]!=null)return s.replace(t,EX[t]);
    var out=s;
    for(var i=0;i<RX.length;i++)out=out.replace(RX[i][0],RX[i][1]);
    for(var j=0;j<KEYS.length;j++){
      var k=KEYS[j];if(out.indexOf(k)<0)continue;
      /* слово целиком: если ключ начинается/кончается буквой, соседний символ не должен быть буквой («лет» не трогает «билет») */
      var bL=isL(k.charAt(0)), bR=isL(k.charAt(k.length-1)), from=0, idx, res="";
      while((idx=out.indexOf(k,from))>=0){
        if((bL&&isL(out.charAt(idx-1)))||(bR&&isL(out.charAt(idx+k.length)))){res+=out.slice(from,idx+1);from=idx+1;continue}
        res+=out.slice(from,idx)+PH[k];from=idx+k.length}
      out=res+out.slice(from);
    }
    return out;
  }
  window.DF_TR=tr;
  /* целые предложения с выделенными словами: ключ — текст элемента, значение — готовый HTML на казахском */
  var BLOCK="div,p,section,ul,ol,li,button,input,select,textarea,svg,table,h1,h2,h3,header,main,article";
  function elem(n){
    var key=n.textContent.replace(/\s+/g," ").trim();
    if(!key||n.getAttribute("data-dfk")===key)return n.hasAttribute("data-dfk")&&n.getAttribute("data-dfk")===key;
    if(!CYR.test(key)||n.querySelector(BLOCK))return false;
    var v=HM[key];
    if(v==null)for(var i=0;i<HRX.length;i++){if(HRX[i][0].test(key)){v=key.replace(HRX[i][0],HRX[i][1]);break}}
    if(v==null)return false;
    n.innerHTML=v;n.setAttribute("data-dfk",n.textContent.replace(/\s+/g," ").trim());return true;
  }
  var SKIP=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;
  function node(n){
    if(n.nodeType===3){var p=n.parentNode;if(!p||SKIP.test(p.nodeName)||(p.getAttribute&&p.getAttribute("data-df-skip")))return;
      var v=n.nodeValue,t=tr(v);if(t!==v)n.nodeValue=t;return}
    if(n.nodeType!==1||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.nodeName))return;
    ["placeholder","title","aria-label","alt"].forEach(function(a){var v=n.getAttribute(a);if(v&&CYR.test(v)){var t=tr(v);if(t!==v)n.setAttribute(a,t)}});
    if(n.nodeName==="TEXTAREA")return;
    if(HAS_H&&elem(n))return;
    if(n.nodeName==="INPUT"&&(n.type==="button"||n.type==="submit")&&CYR.test(n.value))n.value=tr(n.value);
    for(var c=n.firstChild;c;c=c.nextSibling)node(c);
  }
  function run(){
    node(document.body);
    var tt=tr(document.title);if(tt!==document.title)document.title=tt;
    new MutationObserver(function(ms){
      for(var i=0;i<ms.length;i++){var m=ms[i];
        if(m.type==="characterData")node(m.target);
        else if(m.type==="attributes")node(m.target);
        else for(var j=0;j<m.addedNodes.length;j++)node(m.addedNodes[j]);}
      var tt=tr(document.title);if(tt!==document.title)document.title=tt;
    }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label"]});
  }
  if(document.body)run();else document.addEventListener("DOMContentLoaded",run);
})();
