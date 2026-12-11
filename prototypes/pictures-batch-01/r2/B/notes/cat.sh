#!/bin/zsh
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
curl -s -A "$UA" -G 'https://commons.wikimedia.org/w/api.php' --data-urlencode "action=query" --data-urlencode "list=categorymembers" --data-urlencode "cmtitle=Category:$1" --data-urlencode "cmtype=file" --data-urlencode "cmlimit=200" --data-urlencode "format=json" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); [print(x["title"]) for x in d["query"]["categorymembers"]]'
