#!/bin/zsh
# q.sh search|cat|subcat TERM...
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
mode=$1; shift
for term in "$@"; do
  echo "===== $mode $term"
  if [[ $mode == search ]]; then
    args=(--data-urlencode "list=search" --data-urlencode "srsearch=$term" --data-urlencode "srnamespace=6" --data-urlencode "srlimit=50")
  elif [[ $mode == cat ]]; then
    args=(--data-urlencode "list=categorymembers" --data-urlencode "cmtitle=Category:$term" --data-urlencode "cmtype=file" --data-urlencode "cmlimit=200")
  else
    args=(--data-urlencode "list=categorymembers" --data-urlencode "cmtitle=Category:$term" --data-urlencode "cmtype=subcat" --data-urlencode "cmlimit=200")
  fi
  for try in 1 2 3; do
    out=$(curl -s --retry 2 -A "$UA" -G 'https://commons.wikimedia.org/w/api.php' --data-urlencode "action=query" --data-urlencode "format=json" "${args[@]}")
    if [[ -n "$out" ]]; then break; fi; sleep 3
  done
  printf '%s' "$out" | python3 -I -c 'import json,sys
try:
  d=json.load(sys.stdin)
except Exception as e:
  print("BAD RESPONSE"); sys.exit()
q=d.get("query",{})
for x in q.get("search",[])+q.get("categorymembers",[]): print(x["title"])
if "error" in d: print("ERROR",d["error"])'
  sleep 1
done
