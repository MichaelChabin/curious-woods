#!/bin/zsh
# usage: cs.sh "search terms"  -> titles
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
curl -s -A "$UA" -G 'https://commons.wikimedia.org/w/api.php' --data-urlencode "action=query" --data-urlencode "list=search" --data-urlencode "srsearch=$1" --data-urlencode "srnamespace=6" --data-urlencode "srlimit=50" --data-urlencode "format=json" | python3 -I -c 'import json,sys; d=json.load(sys.stdin); [print(x["title"]) for x in d["query"]["search"]]'
