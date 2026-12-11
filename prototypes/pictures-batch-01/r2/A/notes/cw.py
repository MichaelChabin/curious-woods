import json, sys, urllib.request, urllib.parse
UA='CuriousWoods-pictures/0.1 (curiouswoods.org)'
import subprocess
def get(url):
    import time
    time.sleep(3)
    for i in range(5):
        out=subprocess.run(['curl','-s','-A',UA,url],capture_output=True,text=True,timeout=120).stdout
        try: return json.loads(out)
        except Exception: time.sleep(15*(i+1))
    print('FAILED', url, out[:200]); return {'query':{'search':[],'searchinfo':{'totalhits':'?'},'categorymembers':[],'pages':{}}}
def search(q, n=50):
    d=get('https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=%s&srnamespace=6&srlimit=%d&format=json'%(urllib.parse.quote(q),n))
    print('== %s: %s hits'%(q,d['query']['searchinfo']['totalhits']))
    for r in d['query']['search']: print('  ',r['title'])
def cat(c, n=200):
    d=get('https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=%s&cmtype=file&cmlimit=%d&format=json'%(urllib.parse.quote('Category:'+c),n))
    ms=d['query']['categorymembers']; print('== Category:%s: %d files'%(c,len(ms)))
    for r in ms: print('  ',r['title'])
def subcats(c):
    d=get('https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=%s&cmtype=subcat&cmlimit=200&format=json'%(urllib.parse.quote('Category:'+c)))
    print('== subcats of %s:'%c)
    for r in d['query']['categorymembers']: print('  ',r['title'])
def info(titles):
    d=get('https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=extmetadata|url|size|mime&titles=%s&format=json&iiextmetadatafilter=LicenseShortName|License|Artist|Credit|ImageDescription|DateTimeOriginal|UsageTerms|Attribution|LicenseUrl'%urllib.parse.quote('|'.join(titles)))
    for p in d['query']['pages'].values():
        print('### '+p['title'])
        if 'imageinfo' not in p: print('  (no imageinfo)'); continue
        ii=p['imageinfo'][0]
        print('  url:',ii['url']); print('  size: %sx%s %s'%(ii['width'],ii['height'],ii['mime']))
        print('  page:',ii['descriptionurl'])
        em=ii.get('extmetadata',{})
        import re
        for k in ['LicenseShortName','License','UsageTerms','LicenseUrl','Artist','Credit','Attribution','DateTimeOriginal','ImageDescription']:
            if k in em:
                v=re.sub('<[^>]+>','',em[k]['value']).strip()
                print('  %s: %s'%(k,v[:600]))
if __name__=='__main__':
    cmd=sys.argv[1]
    if cmd=='s': [search(q) for q in sys.argv[2:]]
    elif cmd=='c': [cat(q) for q in sys.argv[2:]]
    elif cmd=='sc': [subcats(q) for q in sys.argv[2:]]
    elif cmd=='i': info(sys.argv[2:])
