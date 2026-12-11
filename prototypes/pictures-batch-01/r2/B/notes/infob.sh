#!/bin/zsh
# batched imageinfo: all args in one API call
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
titles=$(printf '%s|' "$@"); titles=${titles%|}
for try in 1 2 3 4; do
  out=$(curl -s -A "$UA" -G 'https://commons.wikimedia.org/w/api.php' --data-urlencode "action=query" --data-urlencode "prop=imageinfo" --data-urlencode "iiprop=extmetadata|url|size|mime" --data-urlencode "titles=$titles" --data-urlencode "format=json")
  [[ -n "$out" ]] && break; sleep $((5*try))
done
printf '%s' "$out" | python3 -I -c '
import json,sys,re,html
try: d=json.load(sys.stdin)
except Exception: print("== BAD RESPONSE"); sys.exit()
for p in d["query"]["pages"].values():
    print("==",p["title"])
    if "imageinfo" not in p: print("  (no imageinfo)"); continue
    ii=p["imageinfo"][0]
    print("  url:",ii["url"].split("?")[0]); print("  size:",ii["width"],"x",ii["height"],ii["mime"])
    em=ii.get("extmetadata",{})
    for k in ["LicenseShortName","License","UsageTerms","Artist","Credit","Attribution","ImageDescription","DateTimeOriginal"]:
        if k in em:
            v=html.unescape(re.sub(r"<[^>]+>","",em[k]["value"])).strip()
            v=re.sub(r"\s+"," ",v)
            print(f"  {k}: {v[:450]}")
'
sleep 3
