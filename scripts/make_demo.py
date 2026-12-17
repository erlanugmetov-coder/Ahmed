#!/usr/bin/env python3
"""Демо-каталог под конкретного продавца за один запуск.
Использование: python3 scripts/make_demo.py config.json
Создаёт папку k/<slug>/ (страница dflowkz.com/k/<slug>/) на основе шаблона ognetushiteli/.
config.json:
{
 "slug": "proftruba-temirtau",            # латиница, цифры, дефис
 "seller": "Профтруба · Тимур",           # название в шапке (имя/фирма из объявления)
 "tagline": "Металлопрокат · Темиртау",
 "h1": "Профильная труба всех размеров",
 "p": "Для бригад и цехов. Цена за метр, доставка.",
 "until": "2026-12-31",                   # демо до (ГГГГ-ММ-ДД)
 "accent": "#d62828",                     # необязательно: основной цвет
 "cats": [{"name": "Профтруба", "icon": "🔩"}, ...],
 "items": [{"cat": "Профтруба", "name": "Профтруба 20×20", "sub": "толщина 1,5–2 мм · за метр", "price": 450, "emoji": "🔩"}, ...],
 "note": "необязательно: текст в подвале",
 "phone": "необязательно: номер WhatsApp продавца (иначе заявки идут Ерлану)"
}
price: число (только если цена есть в объявлении) или null → «Цена — по запросу».
"""
import json, re, sys, os, colorsys, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
c = json.load(open(sys.argv[1], encoding="utf-8"))
slug = c["slug"]; assert re.fullmatch(r"[a-z0-9-]{3,60}", slug), "slug: латиница/цифры/дефис"
out = os.path.join(ROOT, "k", slug); os.makedirs(os.path.join(out, "img"), exist_ok=True)
E = lambda s: html.escape(str(s), quote=True)

def shade(hexc, l):
    r, g, b = (int(hexc[i:i+2], 16)/255 for i in (1, 3, 5))
    h, _, s = colorsys.rgb_to_hls(r, g, b)
    r, g, b = colorsys.hls_to_rgb(h, l, min(s, 0.85))
    return "#%02x%02x%02x" % (int(r*255), int(g*255), int(b*255))
acc = c.get("accent") or "#d62828"
dark, blush, line, bg = shade(acc, .36), shade(acc, .95), shade(acc, .91), shade(acc, .985)

def svg(emoji, tint):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="%s"/>'
            '<text x="100" y="128" font-size="92" text-anchor="middle" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">%s</text></svg>') % (tint, emoji)
cats = [x["name"] for x in c["cats"]]; icons = {x["name"]: x.get("icon", "📦") for x in c["cats"]}
prods = []
for i, it in enumerate(c["items"], 1):
    assert it["cat"] in cats, "нет категории " + it["cat"]
    open(os.path.join(out, "img", f"{i}.svg"), "w", encoding="utf-8").write(svg(it.get("emoji") or icons[it["cat"]], blush))
    pr = it.get("price"); prods.append({"id": i, "cat": it["cat"], "name": it["name"], "sub": it.get("sub", ""), "img": f"img/{i}.svg", "price": pr if isinstance(pr, (int, float)) and pr > 0 else None})
json.dump(prods, open(os.path.join(out, "products.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

h = open(os.path.join(ROOT, "ognetushiteli", "index.html"), encoding="utf-8").read()
d, m, y = c["until"][8:10], c["until"][5:7], c["until"][:4]
note = c.get("note") or "Демо-каталог: цены — из ваших объявлений на Kaspi, остальные позиции — пример. Пришлите прайс и фото — поставим ваши."
subs = [
 (r"<title>.*?</title>", f"<title>{E(c['h1'])} — {E(c['tagline'])}</title>"),
 (r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{E(c["p"])} Отметьте нужное и отправьте заявку в WhatsApp.">'),
 (r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{E(c["h1"])} — каталог">'),
 (r'<meta property="og:image" content="[^"]*">\n', ""),
 (r'content="#fbeaea"', f'content="{blush}"'),
 (r"--rose:#d62828;--rose2:#b5171f;--blush:#fbeaea;--sky:#eef1f5;--ink:#2b2d33;--mute:#7c7f88;--line:#ecdede;--bg:#fbf8f7",
  f"--rose:{acc};--rose2:{dark};--blush:{blush};--sky:#eef1f5;--ink:#2b2d33;--mute:#7c7f88;--line:{line};--bg:{bg}"),
 (r"linear-gradient\(160deg,#fde8e6 0%,#fbf3ef 55%,#eef1f5 100%\)", f"linear-gradient(160deg,{blush} 0%,{bg} 55%,#eef1f5 100%)"),
 (r'fill="#b5171f"', f'fill="{dark}"'),
 (r"rgba\(214,40,40,", "rgba(%d,%d,%d," % tuple(int(acc[i:i+2], 16) for i in (1, 3, 5))),
 (r"работает до \d\d\.\d\d", f"работает до {d}.{m}"),
 (r'DEMO_UNTIL="[^"]*"', f'DEMO_UNTIL="{y}-{m}-{d}T23:59:59+05:00"'),
 (r'<div class="who"><b>.*?</b><span>.*?</span></div>', f'<div class="who"><b>{E(c["seller"])}</b><span>{E(c["tagline"])}</span></div>'),
 (r"<h1>.*?</h1>", f"<h1>{E(c['h1'])}</h1>"),
 (r"(</h1>\s*)<p>.*?</p>", lambda mo: mo.group(1) + f"<p>{E(c['p'])}</p>"),
 (r'<img src="img/op4.jpg"[^>]*>', '<img src="img/1.svg" alt="">'),
 (r"Демо-каталог:.*?<br>", note.replace("\\", "") + "<br>"),
 (r"const ORDER=\[.*?\];", "const ORDER=" + json.dumps(cats, ensure_ascii=False) + ";"),
 (r"const ICON=\{.*?\};", "const ICON=" + json.dumps(icons, ensure_ascii=False) + ";"),
 (r'"og-cart"', f'"k-{slug}"'),
 (r"🧯", "🛒"),
 (r'SL="ognetushiteli"', f'SL="k-{slug}"'),
]
ph = re.sub(r"\D", "", c.get("phone", ""))
if ph:
    if ph.startswith("8"): ph = "7" + ph[1:]
    pretty = "8 " + ph[1:4] + " " + ph[4:7] + " " + ph[7:9] + " " + ph[9:11]
    a, b = h.split('<div id="demoEnd"', 1); b1, b2 = b.split("</div></div>", 1)
    h = (a + '<div id="demoEnd"' + b1 + "</div></div>" + b2.replace("77773666265", ph)).replace("8 777 366 62 65 (демо)", pretty)
    h = h.replace(a, a.replace("77773666265", ph), 1)
for pat, rep in subs:
    h2 = re.sub(pat, rep if callable(rep) else rep.replace("\\", "\\\\"), h, count=1, flags=re.S)
    if h2 == h and pat != r"🧯": print("ПРОПУЩЕНО:", pat[:50])
    h = h2
h = h.replace("rgba(214,40,40,", "rgba(%d,%d,%d," % tuple(int(acc[i:i+2], 16) for i in (1, 3, 5)))
h = h.replace("🧯", "🛒")
open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(h)
print(f"OK https://dflowkz.com/k/{slug}/  ({len(prods)} позиций, демо до {d}.{m}.{y})")
