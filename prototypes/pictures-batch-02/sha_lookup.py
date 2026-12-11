import hashlib, json, sys, time, urllib.request, urllib.parse, os, re, html
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
def call(params):
    url='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':UA}),timeout=60) as f: return json.loads(f.read())
        except Exception as e: time.sleep(3+3*i)
    return {}
def clean(v): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',v or ''))).strip()
out={}
for path in sys.argv[1:]:
    sha=hashlib.sha1(open(path,'rb').read()).hexdigest()
    d=call(dict(action='query',list='allimages',aisha1=sha,aiprop='url',format='json'))
    hits=d.get('query',{}).get('allimages',[])
    if not hits: out[path]={'commons':None}; print('NOT ON COMMONS', path); continue
    title='File:'+hits[0]['name']
    m=call(dict(action='query',prop='imageinfo',iiprop='extmetadata|url|size',titles=title,format='json'))
    p=next(iter(m['query']['pages'].values())); ii=p['imageinfo'][0]; em=ii.get('extmetadata',{})
    g=lambda k: clean(em.get(k,{}).get('value',''))
    rec=dict(title=title,page=ii.get('descriptionurl'),url=ii['url'],size=f"{ii['width']}x{ii['height']}",licence=g('LicenseShortName'),artist=g('Artist'),credit=g('Credit')[:200],desc=g('ImageDescription')[:400],date=g('DateTimeOriginal')[:40],usage=g('UsageTerms'),attr=g('Attribution')[:200],copyrighted=g('Copyrighted'),categories=g('Categories')[:300])
    out[path]=rec
    print('==',path); [print('  ',k+':',v) for k,v in rec.items() if v]
    time.sleep(0.5)
json.dump(out,open(os.environ.get('OUT','sha_lookup.json'),'w'),indent=1,ensure_ascii=False)
