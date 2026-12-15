# Собирает products.json из прайса клиента (price_20-10.xlsx) + 7 ВКП из первого демо
import openpyxl,json,re,os
d=os.path.dirname(os.path.abspath(__file__))
ws=openpyxl.load_workbook(os.path.join(d,"price_20-10.xlsx"),data_only=True).active
SHORT={"Вентиляторы канальные прямоугольного сечения с ЕС-двигателями":"Канальные EC (VKPN)",
"Вентиляторы радиальные низкого давления общего и специального назначения":"Радиальные низкого давления",
"Вентиляторы дымоудаления низкого давления":"Дымоудаление низкого давления",
"Вентиляторы среднего давления общего и специального назначения":"Радиальные среднего давления",
"Вентиляторы дымоудаления среднего давления":"Дымоудаление среднего давления",
"Калориферы водяные прямоугольного сечения":"Калориферы водяные",
"Охладители водяные":"Охладители водяные","Охладители фреоновые":"Охладители фреоновые",
"Дефлекторы":"Дефлекторы","Рекуператоры пластинчатые":"Рекуператоры",
"Калориферы электрические круглого сечения":"Электрокалориферы круглые",
"Калориферы электрические прямоугольного сечения":"Электрокалориферы прямоугольные"}
old=json.load(open(os.path.join(d,"products_vkp.json")))
P=[]
for o in old:
  if o["cat"].startswith("Канальные вентиляторы ВКП"):
    o=dict(o);o["cat"]="Канальные ВКП";o["g"]="";o["t"]=o["name"];P.append(o)
nid=100;cur=None;bad=[]
VR=re.compile(r'VR-(\d+-\d+)-(\d+,\d+)-(?:([A-Z]+\d*)-)?(\d+(?:,\d+)?)/(\d+)-[\d,]+-\d-([LP])\d')
for r in ws.iter_rows(values_only=True):
  v=[c for c in r if c is not None]
  if not v or v[0]=="Номенклатура":continue
  if len(v)==1:cur=SHORT[v[0]];continue
  name=str(v[0]).strip();price=round(float(v[2]));g="";t=name;sub=""
  m=VR.search(name)
  if m:
    mod,no,ex,kw,rpm,rot=m.groups()
    g=f"VR-{mod} №{no}"
    t=f"№{no} · {kw} кВт · {rpm} об/мин"
    sub=" · ".join(x for x in [("исп. "+ex) if ex else "", "вращение "+("левое" if rot=="L" else "правое"), name.replace("Вентилятор радиальный ","")] if x)
  elif cur=="Канальные EC (VKPN)":
    m=re.search(r'(\d+)-(\d+)/',name);g="";t=f"VKPN EC {m.group(1)}×{m.group(2)}";sub=name.replace("Вентилятор ","")+" · EC-двигатель"
  elif re.search(r'(NWP|OWP|OFP|NEP)',name):
    m=re.search(r'(NWP|OWP|OFP|NEP)[- ](\d+)[-*](\d+)/([\d,]+)(?:-([RL]))?',name)
    a,b=m.group(2),m.group(3)
    if m.group(1)=="OFP":a,b=str(int(a)*10),str(int(b)*10)
    g=f"{a}×{b} мм"
    if m.group(1)=="NEP":t=f"{a}×{b} · {m.group(4)} кВт";sub=name.replace("Нагреватель электрический ","")
    else:t=f"{a}×{b} · {m.group(4)} "+("ряд" if m.group(4)=="1" else "ряда");sub=re.sub(r'^(Водяной нагреватель|Охладитель водяной|Охладитель фреоновый) ','',name)
  elif "NEK" in name:
    m=re.search(r'NEK-(\d+)/([\d,]+)',name);g=f"Ø{m.group(1)} мм";t=f"Ø{m.group(1)} · {m.group(2)} кВт";sub=name.replace("Нагреватель электрический ","")
  elif "RKP" in name:
    m=re.search(r'RKP (\d+)-(\d+)',name);t=f"RKP {int(m.group(1))*10}×{int(m.group(2))*10} мм";sub=name
  elif name.startswith("Дефлектор"):
    m=re.search(r'Дефлектор-(\d+)',name);t=f"Дефлектор Ø{m.group(1)} мм";sub=name+" · оцинковка"
  else: bad.append(name)
  P.append({"id":nid,"cat":cur,"g":g,"t":t,"name":name,"sub":sub,"price":price,"u":"шт"});nid+=1
import math
def key(p):
  m=re.search(r'№([\d,]+)',p["g"]) or re.search(r'(\d+)',p["g"] or "0")
  return float(m.group(1).replace(",",".")) if m else 0
CATS=["Канальные ВКП","Канальные EC (VKPN)","Радиальные низкого давления","Радиальные среднего давления","Дымоудаление низкого давления","Дымоудаление среднего давления","Калориферы водяные","Электрокалориферы прямоугольные","Электрокалориферы круглые","Охладители водяные","Охладители фреоновые","Рекуператоры","Дефлекторы"]
assert set(CATS)=={p["cat"] for p in P}
P.sort(key=lambda p:(CATS.index(p["cat"]),p["g"].split(" №")[0] if "№" in p["g"] else "",key(p),p["g"],p["price"]))
OUT={"cats":CATS,"items":[[p["id"],CATS.index(p["cat"]),p["g"],p["t"],(p["sub"] if p["sub"] else p["name"]),p["price"],p["name"]] for p in P]}
json.dump(OUT,open(os.path.join(d,"products.json"),"w"),ensure_ascii=False,separators=(",",":"))
print(len(P),"bad:",bad[:5])
