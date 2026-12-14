# Встраивает products.json в index.html (каталог открывается сразу, даже если отдельный файл не загрузился)
import json,re,os
d=os.path.dirname(os.path.abspath(__file__))
P=json.load(open(os.path.join(d,"products.json")))
s=open(os.path.join(d,"index.html")).read()
tag='<script id="pdata">window.PDATA='+json.dumps(P,ensure_ascii=False,separators=(",",":"))+'</script>'
s=re.sub(r'<script id="pdata">.*?</script>',lambda m:tag,s,flags=re.S) if 'id="pdata"' in s else s.replace("<script>\nconst PHONE",tag+"\n<script>\nconst PHONE",1)
open(os.path.join(d,"index.html"),"w").write(s)
