#!/bin/zsh
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
for t in "$@"; do
  for try in 1 2 3; do
    out=$(curl -s -A "$UA" -G 'https://commons.wikimedia.org/w/api.php' --data-urlencode "action=query" --data-urlencode "prop=imageinfo" --data-urlencode "iiprop=extmetadata|url|size|mime" --data-urlencode "titles=$t" --data-urlencode "format=json")
    [[ -n "$out" ]] && break; sleep 3
  done
  printf '%s' "$out" | python3 -I -c '
import json,sys,re,html
try: d=json.load(sys.stdin)
except Exception: print("== BAD RESPONSE"); sys.exit()
for p in d["query"]["pages"].values():
    print("==",p["title"])
    if "imageinfo" not in p: print("  (no imageinfo)"); continue
    ii=p["imageinfo"][0]
    print("  url:",ii["url"]); print("  size:",ii["width"],"x",ii["height"],ii["mime"])
    em=ii.get("extmetadata",{})
    for k in ["LicenseShortName","License","UsageTerms","Artist","Credit","Attribution","ImageDescription","DateTimeOriginal"]:
        if k in em:
            v=html.unescape(re.sub(r"<[^>]+>","",em[k]["value"])).strip()
            v=re.sub(r"\s+"," ",v)
            print(f"  {k}: {v[:450]}")
'
  sleep 0.7
done
