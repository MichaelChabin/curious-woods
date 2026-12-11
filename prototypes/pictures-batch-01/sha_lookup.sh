#!/bin/zsh
# For each file: SHA-1 -> Commons title -> licence data. Writes one JSON line per file to ../sha_lookup.jsonl
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
for f in "$@"; do
  s=$(shasum "$f" | cut -d' ' -f1)
  t=ERR
  for try in 1 2 3 4 5; do
    sleep 2
    t=$(curl -s -m 30 -A "$UA" "https://commons.wikimedia.org/w/api.php?action=query&list=allimages&aisha1=$s&format=json" | python3 -I -c 'import json,sys
try: d=json.load(sys.stdin); h=d["query"]["allimages"]; print("File:"+h[0]["name"] if h else "MISS")
except Exception: print("ERR")')
    [[ "$t" != ERR ]] && break; sleep $((4*try))
  done
  [[ "$t" == MISS ]] && t=""
  if [[ -z "$t" || "$t" == ERR ]]; then printf '{"path":"%s","title":"%s"}\n' "$f" "$t" >> ../sha_lookup.jsonl; echo "NONE $f"; continue; fi
  sleep 2; curl -s -m 30 -A "$UA" -G 'https://commons.wikimedia.org/w/api.php' --data-urlencode action=query --data-urlencode prop=imageinfo --data-urlencode 'iiprop=extmetadata|url|size' --data-urlencode "titles=$t" --data-urlencode format=json | F="$f" python3 -I -c '
import json,sys,re,html,os
def c(v): return re.sub(r"\s+"," ",html.unescape(re.sub(r"<[^>]+>","",v or ""))).strip()
d=json.load(sys.stdin); p=next(iter(d["query"]["pages"].values())); ii=p["imageinfo"][0]; em=ii.get("extmetadata",{})
g=lambda k: c(em.get(k,{}).get("value",""))
r=dict(path=os.environ["F"],title=p["title"],page=ii.get("descriptionurl"),url=ii["url"].split("?")[0],size="%dx%d"%(ii["width"],ii["height"]),licence=g("LicenseShortName"),artist=g("Artist")[:120],credit=g("Credit")[:160],desc=g("ImageDescription")[:350],date=g("DateTimeOriginal")[:30],attr=g("Attribution")[:160])
print(json.dumps(r,ensure_ascii=False))' >> ../sha_lookup.jsonl
  echo "ok $f"
done
