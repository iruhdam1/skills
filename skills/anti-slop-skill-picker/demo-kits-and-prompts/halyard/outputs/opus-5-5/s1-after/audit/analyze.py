import json, re, sys
from PIL import Image
A=sys.argv[1]; facts=open(sys.argv[2]).read()
data=json.load(open(f'{A}/els.json'))
def lin(c):
    c=c/255; return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
def L(p): return 0.2126*lin(p[0])+0.7152*lin(p[1])+0.0722*lin(p[2])
def parse(c):
    m=re.match(r'rgba?\(([^)]*)\)',c); v=[float(x) for x in re.split(r'[ ,/]+',m.group(1).strip()) if x]
    return v[:3],(v[3] if len(v)>3 else 1.0)
fails=[]; rows=[]
for s in data:
    bg=Image.open(f"{A}/bg-{s['n']}.png").convert('RGB')
    for e in s['els']:
        rgb,a=parse(e['color'])
        x0,y0=int(e['x']),int(e['y']); x1,y1=int(e['x']+e['w']),int(e['y']+e['h'])
        x0=max(0,x0); y0=max(0,y0); x1=min(1920,x1); y1=min(1080,y1)
        px=list(bg.crop((x0,y0,x1,y1)).getdata())[::3] or [bg.getpixel((x0,y0))]
        worst=99
        for p in px:
            fg=[a*rgb[i]+(1-a)*p[i] for i in range(3)]
            l1,l2=sorted([L(fg),L(p)],reverse=True)
            worst=min(worst,(l1+0.05)/(l2+0.05))
        need=3.0 if e['size']>=36 else 4.5
        ok=worst>=need and e['size']>=24
        rows.append((s['n'],e['text'][:46],e['size'],round(worst,2),need,ok))
        if not ok: fails.append(rows[-1])
# dedupe rows per (slide,text)
seen={}
for r in rows:
    k=(r[0],r[1])
    if k not in seen or r[3]<seen[k][3]: seen[k]=r
print(f"{'sl':>2} {'px':>5} {'min':>6} {'need':>4}  text")
for r in sorted(seen.values()):
    print(f"{r[0]:>2} {r[2]:>5.0f} {r[3]:>6.2f} {r[4]:>4}  {'OK  ' if r[5] else 'FAIL'} {r[1]}")
print('\nFAILS:',len({(f[0],f[1]) for f in fails}))
# numbers
print('\nNUMBER CHECK')
fn=facts.replace(',','')
for s in data:
    toks=set(re.findall(r'[$+]?\d[\d,\.]*\s?(?:[kKMB%]|ms)?\+?',s['text']))
    for t in sorted(toks):
        core=t.replace(',','').strip()
        found = core in fn or core.rstrip('%') in fn
        print(f"  s{s['n']}: {t!r:14} {'in facts' if found else 'NOT IN FACTS'}")
