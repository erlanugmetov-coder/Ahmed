# Собирает счётчики каталогов (counterapi.dev) в stats/data.json
import json, urllib.request, urllib.error, datetime, zoneinfo
NS = "dflow-kz"
CAT = ["daniyar", "veliamov", "susyn", "aijan", "obedy-astana"]
tz = zoneinfo.ZoneInfo("Asia/Almaty")
today = datetime.datetime.now(tz).date()
days = [(today - datetime.timedelta(days=i)).strftime("%Y%m%d") for i in range(14)]

def get(key):
    try:
        with urllib.request.urlopen(f"https://api.counterapi.dev/v1/{NS}/{key}/", timeout=20) as r:
            return int(json.load(r).get("count", 0))
    except urllib.error.HTTPError as e:
        return 0 if e.code in (400, 404) else None
    except Exception:
        return None

out = {"updated": datetime.datetime.now(tz).strftime("%Y-%m-%d %H:%M (Алматы)"), "catalogs": {}}
for c in CAT:
    out["catalogs"][c] = {
        "open_total": get(f"{c}-open"),
        "order_total": get(f"{c}-order"),
        "by_day": {d: {"open": get(f"{c}-open-{d}"), "order": get(f"{c}-order-{d}")} for d in days},
    }
with open("stats/data.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print(json.dumps({c: [v["open_total"], v["order_total"]] for c, v in out["catalogs"].items()}))
