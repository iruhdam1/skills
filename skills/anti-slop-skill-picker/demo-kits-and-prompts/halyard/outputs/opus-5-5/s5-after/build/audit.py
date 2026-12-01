"""Audit the rendered charts.

Usage: python3 -I build/audit.py <project_dir>

1. Contrast: for each text run, foreground = its CSS colour (alpha composited over
   the real background); background = every pixel in a 3px ring just outside the
   text box in the rendered PNG. Reports the WORST ratio over that ring.
   Threshold: 4.5:1, or 3:1 for text >= 36px.
2. Data: inverts plotted geometry (line vertices, bar tops) back to values using
   the chart's scale and compares to metrics.csv, parsed here independently.
3. Facts: every number token on the page must trace to metrics.csv or facts.md.
"""
import csv, json, re, subprocess, sys, html
from pathlib import Path
from PIL import Image

root = Path(sys.argv[1]).resolve()
charts = root / 'charts'
SLIDES = {1: '01-arr', 2: '02-churn', 3: '03-partial-refunds'}
fails = 0

def dump(n):
    out = subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--hide-scrollbars',
        '--force-device-scale-factor=1', '--window-size=1600,900', '--virtual-time-budget=4000',
        '--dump-dom', f'file://{charts}/index.html?slide={n}&audit=1'],
        capture_output=True, text=True).stdout
    m = re.search(r'<pre id="audit">(.*?)</pre>', out, re.S)
    return json.loads(html.unescape(m.group(1)))

def parse_color(s):
    s = s.strip()
    if s.startswith('#'):
        return tuple(int(s[i:i + 2], 16) for i in (1, 3, 5)), 1.0
    v = [float(x) for x in re.findall(r'[\d.]+', s)]
    return tuple(int(round(x)) for x in v[:3]), (v[3] if len(v) > 3 else 1.0)

def lum(c):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(x) for x in c)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)

def comp(fg, a, bg):
    return tuple(round(f * a + b * (1 - a)) for f, b in zip(fg, bg))

rows = list(csv.DictReader(open(root / 'metrics.csv')))
facts = (root / 'facts.md').read_text()

print('=' * 78, '\n1. CONTRAST (worst background pixel under each text box, from a text-free render)\n' + '=' * 78)
all_text = []
data = {}
for n, name in SLIDES.items():
    d = dump(n); data[n] = d
    bgfile = Path('/tmp') / f'audit-notext-{n}.png'
    subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--hide-scrollbars',
        '--force-device-scale-factor=1', '--window-size=1600,900', '--virtual-time-budget=4000',
        f'--screenshot={bgfile}', f'file://{charts}/index.html?slide={n}&notext=1'], capture_output=True)
    px = Image.open(bgfile).convert('RGB').load()
    print(f'\n[{name}]')
    seen = set()
    for t in d['texts']:
        all_text.append(t['text'])
        fg, a = parse_color(t['color'])
        ring = {px[x, y] for x in range(max(int(t['x']), 0), min(int(t['x'] + t['w']) + 1, 1600))
                         for y in range(max(int(t['y']), 0), min(int(t['y'] + t['h']) + 1, 900))}
        worst = min(ring, key=lambda bg: ratio(comp(fg, a, bg), bg))
        r = ratio(comp(fg, a, worst), worst)
        need = 3.0 if t['size'] >= 36 else 4.5
        ok = r >= need
        key = (t['color'], t['size'], round(r, 1))
        if not ok: fails += 1
        if key in seen and ok: continue
        seen.add(key)
        print(f"  {'PASS' if ok else 'FAIL'} {r:5.2f}:1 need {need}  {t['size']:>4.0f}px  {t['color']:<24} on #{'%02X%02X%02X' % worst}  \"{t['text'][:44]}\"")

print('\n' + '=' * 78, '\n2. PLOTTED VALUES vs metrics.csv (inverted from geometry)\n' + '=' * 78)
for n in SLIDES:
    for c in data[n]['charts']:
        col = c['col']
        csv_vals = [(r['month'], float(r[col])) for r in rows if r[col] != '']
        pts = c['points']
        if c['chart'] == 'arr':
            pts = pts[:len(rows)]  # area path closes with two baseline points; line path is just the vertices
        got = [c['max'] * (c['base'] - p['y']) / (c['base'] - c['top']) for p in pts]
        xs = [p['x'] for p in pts]
        print(f"\n[{c['chart']}] column {col}: {len(csv_vals)} non-blank CSV values, {len(got)} plotted marks; x strictly increasing: {xs == sorted(xs)}")
        if len(got) != len(csv_vals):
            print('  FAIL count mismatch'); fails += 1
        for (m, v), g, p in zip(csv_vals, got, pts):
            okm = p.get('month', m) == m
            ok = abs(g - v) <= max(abs(v), 1) * 0.005 and okm
            if not ok: fails += 1
            print(f"  {'PASS' if ok else 'FAIL'} {m}  csv={v:g}  plotted={g:.4g}")
    blanks = [r['month'] for r in rows if r['partial_refunds_adoption_pct'] == '']
    if n == 3:
        print(f"  blank months in CSV: {blanks} -> drawn as marks: none (only {len(data[3]['charts'][0]['points'])} bar)")

print('\n' + '=' * 78, '\n3. TEXT vs SOURCES (every number token must trace to metrics.csv or facts.md)\n' + '=' * 78)
allowed = set()
for r in rows:
    for k, v in r.items():
        if not v: continue
        allowed.add(v)
        if k == 'arr_usd': allowed.add(f'{float(v) / 1e6:.1f}')
        if k.endswith('_pct'): allowed.add(f'{float(v):.1f}'); allowed.add(f'{float(v):g}')
        if k == 'month': allowed.update(v.split('-'))
allowed.update(re.findall(r'\d+', facts))
uniq = sorted(set(all_text))
for s in uniq:
    toks = re.findall(r'\d+(?:\.\d+)?', s)
    bad = [t for t in toks if t not in allowed and not re.fullmatch(r'0[1-3]', s)]  # 01-03 = page numbers
    if bad: fails += 1
    print(f"  {'FAIL' if bad else 'ok  '} \"{s}\"" + (f'  untraced: {bad}' if bad else ''))

print(f'\nTOTAL FAILS: {fails}')
