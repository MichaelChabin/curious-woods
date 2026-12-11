import json,sys,urllib.request,urllib.parse,time
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
def call(params):
    url='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)
    for i in range(4):
        try:
            r=urllib.request.Request(url,headers={'User-Agent':UA})
            with urllib.request.urlopen(r,timeout=60) as f:
                b=f.read()
            return json.loads(b)
        except Exception as e:
            err=e; time.sleep(2+2*i)
    print("FAILED",params,err); return {}
mode=sys.argv[1]
for term in sys.argv[2:]:
    print("=====",mode,term)
    if mode=='search':
        d=call(dict(action='query',list='search',srsearch=term,srnamespace=6,srlimit=50,format='json'))
        for x in d.get('query',{}).get('search',[]): print(x['title'])
    elif mode=='cat':
        d=call(dict(action='query',list='categorymembers',cmtitle='Category:'+term,cmtype='file',cmlimit=200,format='json'))
        for x in d.get('query',{}).get('categorymembers',[]): print(x['title'])
    elif mode=='subcat':
        d=call(dict(action='query',list='categorymembers',cmtitle='Category:'+term,cmtype='subcat',cmlimit=200,format='json'))
        for x in d.get('query',{}).get('categorymembers',[]): print(x['title'])
    time.sleep(1)
