import sys, json, urllib.request, urllib.parse
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
def get(params):
    url='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)
    import subprocess,time
    for attempt in range(6):
        out=subprocess.run(['curl','-s','-A',UA,url],capture_output=True,text=True,timeout=90).stdout
        try:
            d=json.loads(out); time.sleep(2.5); return d
        except Exception:
            time.sleep(30)
    raise SystemExit('gave up: '+url)
mode=sys.argv[1]
if mode=='search':
    for term in sys.argv[2:]:
        d=get({'action':'query','list':'search','srsearch':term,'srnamespace':6,'srlimit':50,'format':'json'})
        print('## SEARCH',term, d['query']['searchinfo']['totalhits'])
        for s in d['query']['search']: print('  ',s['title'])
elif mode=='cat':
    for cat in sys.argv[2:]:
        d=get({'action':'query','list':'categorymembers','cmtitle':'Category:'+cat,'cmtype':'file|subcat','cmlimit':200,'format':'json'})
        print('## CAT',cat)
        for s in d['query'].get('categorymembers',[]): print('  ',s['title'])
elif mode=='info':
    for t in sys.argv[2:]:
        if not t.startswith('File:'): t='File:'+t
        d=get({'action':'query','prop':'imageinfo','iiprop':'extmetadata|url|size|mime','titles':t,'format':'json'})
        for p in d['query']['pages'].values():
            print('##',p.get('title'))
            if 'imageinfo' not in p: print('  MISSING'); continue
            ii=p['imageinfo'][0]
            print('  url:',ii['url']); print('  size:',ii['width'],'x',ii['height'],ii['mime'])
            em=ii.get('extmetadata',{})
            for k in ['LicenseShortName','License','UsageTerms','Artist','Credit','Attribution','ImageDescription','DateTimeOriginal','Categories']:
                if k in em: print('  %s: %s'%(k,em[k]['value'][:600].replace('\n',' ')))
