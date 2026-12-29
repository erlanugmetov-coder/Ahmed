// Расстановка маршрута: что где стоит. p = метры вперёд по ходу, x вправо, ry градусы (фасад к дороге: справа −90, слева 90)
import * as D from './zdaniya.js';import * as U from './ulitsa.js';import * as A from './mashina_otkr.js';import {rnd} from './osnova.js';import * as N from './zima.js';import * as Q from './goroda.js';
export const MESTA={tsirk:92,stadion:222,biblioteka:352,dvorets:U.KON+142,gostinitsa:U.KON+152};
export function karta(){const O={},I=[],po=(o,x,p,ry=0,m=1,y=0)=>{O[o.imya]??=o;I.push([o.imya,x,y,-p,ry,m])},R=rnd(11);
  po(U.doroga(),0,0);po(D.tsirk(),58,MESTA.tsirk,-90);po(D.bashni(),165,MESTA.tsirk+52,-90);po(D.stadion(),104,MESTA.stadion,-90);po(D.biblioteka(),42,MESTA.biblioteka,-90);
  po(D.dvorets(),0,MESTA.dvorets,0);po(D.gostinitsa(),-108,MESTA.gostinitsa,52,1.1);po(D.abay(),0,U.KON+64,0,1.0);po(U.kimep(),42,U.KON-30,-90);po(U.steklyanny(),104,U.KON+70,-60);const LV=U.lavki();po(LV,26,MESTA.stadion-44,-90);po(LV,26,MESTA.stadion+48,-90);po(U.naves(),32,MESTA.tsirk+52,-90);po(D.telebashnya(),620,1750,0,1,210);
  po(U.dal(),0,0);const T=[0,1,2,3,4].map(U.derevo),E=[0,1,2].map(U.el),F=U.fonar();const der=(x,p)=>po(T[(R()*5)|0],x+R()*.5,p+R()*1.6,R()*360,.82+R()*.35);
  // аллея: перед зданиями справа разрывы, чтобы их было видно
  const okno=p=>(p>MESTA.tsirk-80&&p<MESTA.tsirk+50)||(p>MESTA.stadion-82&&p<MESTA.stadion+46)||(p>MESTA.biblioteka-84&&p<MESTA.biblioteka+50);
  for(let p=-60;p<U.KON-6;p+=8.6){if(p<U.KON-44)der(-U.SH_D-2,p);if(!okno(p)&&p<U.KON-50)der(U.SH_D+1.8,p);if(R()<.55)der(-U.TROT-3,p+4);if(!okno(p)&&R()<.6&&p<U.KON-40)der(U.TROT+2.5,p+4)}
  for(let p=-50;p<U.KON-4;p+=26){po(F,U.SH_D+1.0,p,0);po(F,-U.SH_D-1.0,p+13,180)}
  // Новый год: ёлка у Дворца, светящийся год, олени, растяжки над дорогой
  po(N.elka(),-25,U.KON+100);po(N.god(),14,U.KON+44,0);const O_=N.olen();for(const[x,q,r]of[[-37,U.KON+58,12],[-44,U.KON+64,-14],[21,MESTA.tsirk-34,-75],[66,MESTA.stadion-7,-60],[66,MESTA.stadion+7,-120],[18,MESTA.biblioteka-22,-80]])po(O_,x,q,r,1.1);const R_=N.rast(U.SH_D+.8);for(const q of[-16,10,36,62,140,166,192,262,288,314,403])po(R_,0,q);
  // дома: слева сплошь, справа между зданиями
  const Dm=[[30,4,0],[36,5,1],[26,8,2],[34,4,3],[24,9,4],[40,5,0],[30,6,2]].map((a,i)=>U.dom(i,...a)),W=[30,36,26,34,24,40,30];let p=-60,i=0;while(p<U.KON-20){const k=i++%7;po(Dm[k],-31-R()*3,p+W[k]/2,90);p+=W[k]+7}
  for(const[a,k]of[[-40,1],[8,0],[34,3],[410,2]])po(Dm[k],33,a,-90);po(Dm[6],78,158,-90);po(Dm[4],80,286,-90);for(const[x,q]of[[36,150],[44,146],[42,280],[52,290],[38,288],[58,278]])der(x,q);for(let q=-60;q<460;q+=44)po(Dm[(q/44&3)+2],-62,q,90);
  for(const x of[-150,-118,-92])po(Dm[(x&3)+1],x-60,U.KON+150,0);for(const x of[92,126,160])po(Dm[(x&3)],x,U.KON+190,0);
  // ели и деревья на площади
  for(const q of[-6,-14,-22,-52,-60])po(E[Math.abs(q)%3],20,U.KON+q,q*7,.85);for(const s of[-1,1])for(let q=-34;q<=38;q+=12)der(MESTA?72+Math.abs(q):0,MESTA.stadion+s*(46+R()*3));for(let q=30;q<100;q+=9)for(const s of[-1,1])der(q,MESTA.stadion+s*(13+0*q));for(const[x,q]of[[31,112],[27,66],[44,118],[-46,66],[-52,84],[38,72]])po(E[(R()*3)|0],x,U.KON+q,R()*360,.62+R()*.25);for(let k=0;k<30;k++){const s=k%3?-1:1;der(s<0?-50-R()*44:62+R()*30,U.KON+34+R()*(s<0?104:60))}for(let k=0;k<26;k++)der(-100+k*9,U.KON+205+R()*20);
  const ch=o=>{O[o.imya]=o};ch(A.mashina());ch(A.rul());ch(A.koleso(0));ch(A.koleso(1));ch(A.poput('m_bel','#eef0f0'));ch(A.poput('m_kr','#b3262c'));ch(A.poput('m_ser','#5b6670'));ch(A.poput('m_taksi','#ffc421','taksi'));ch(A.poput('m_avt','#3f9a4a','avtobus'));ch(A.poput('m_chern','#262b33'));ch(A.poput('m_sin','#2a62b4'));ch(A.poput('m_vned','#2f5a48','vned'));ch(A.poput('m_vneb','#e9e5da','vned'));ch(A.poput('m_bord','#7c1f2c','vned'));ch(A.poput('m_mini','#f1f1ec','mini','#2a7ac0'));ch(A.poput('m_trol','#f4f2ea','trol','#2f9a4e'));
  ch(Q.stolb());Q.DOSKI.forEach((d,i)=>ch(Q.dosk(i,...d)));ch(Q.tabl());ch(Q.telef());ch(Q.schit());for(let i=0;i<4;i++)ch(Q.bolel(i));ch(Q.chainik());[['24',0],['61',0],['100',1]].forEach(([a,b],i)=>ch(Q.gradus(i,a,b)));
  // стоят у левого края под снегом
  {const M=['m_sin','m_vneb','m_bel','m_vned','m_kr','m_ser','m_bord','m_chern'];let k=0;for(const q of[-34,-27,-12,18,25,44,72,79,104,126,133,168,176,204,232,239,262,281,300,322,330,372,379,402])I.push([M[(k++*5)%8],-11.75,.0,-q,180,1])}
  return{O,I}}
