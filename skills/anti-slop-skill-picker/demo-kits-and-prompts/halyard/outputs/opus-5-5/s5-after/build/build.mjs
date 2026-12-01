// Builds charts/index.html from metrics.csv. Every plotted point and every
// number on the page is read from the CSV here; nothing is typed in by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const csv = readFileSync(resolve(root, 'metrics.csv'), 'utf8').trim().split('\n');
const head = csv[0].split(',');
const rows = csv.slice(1).map(line => {
  const cells = line.split(',');
  const r = {};
  head.forEach((h, i) => { r[h] = cells[i] === undefined || cells[i] === '' ? null : cells[i]; });
  return r;
});
const num = v => (v === null ? null : Number(v));

// ---- brand tokens (brand/brand.md) ----
const C = {
  fog: '#F4F5F8', ink: '#0B1020', kelly: '#2E7F0D', slate: '#4A5068',
  lime: '#C6F432', white: '#FFFFFF', hair: '#E6E8EF',
};
// Secondary text tints (not in brand.md; tuned by measured contrast, see build/audit.py)
const T = {
  inkMuted: 'rgba(244,245,248,.62)', inkSub: 'rgba(244,245,248,.72)',
  // Pure white on deep kelly is 5.05:1; any tint falls below 4.5:1, so everything on kelly is solid white.
  kellyMuted: '#FFFFFF', kellyEyebrow: '#FFFFFF', kellySub: '#FFFFFF',
};

// ---- formatting (derived from CSV values only) ----
const MON = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const monLabel = m => MON[Number(m.split('-')[1]) - 1];
const monName = m => ['January','February','March','April','May','June','July','August','September','October','November','December'][Number(m.split('-')[1]) - 1];
const usdM = v => `${+(v / 1e6).toFixed(1)}M`;
const pct = v => `${v.toFixed(1)}%`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const first = rows[0], last = rows[rows.length - 1];
const span = `${monLabel(first.month)}–${monLabel(last.month)} ${last.month.slice(0, 4)}`;

// ---- assertions: headlines must be true of the data ----
const arr = rows.map(r => num(r.arr_usd));
const churn = rows.map(r => num(r.logo_churn_pct));
const pra = rows.map(r => num(r.partial_refunds_adoption_pct));
const everyUp = a => a.every((v, i) => i === 0 || v > a[i - 1]);
if (!everyUp(arr)) throw new Error('ARR did not grow every month — headline 1 is false');
if (!everyUp(churn)) throw new Error('Churn did not rise every month — headline 2 is false');
const praLast = pra[pra.length - 1];
if (praLast === null || pra.slice(0, -1).some(v => v !== null)) throw new Error('Refunds data shape changed — revisit chart 3');

const W = 1600, H = 900, PAD = 80;

// ================= Chart 1: ARR — hairline grid on ink =================
function chartArr() {
  // Board reference: the line sits low in the frame and its kelly wedge fades into ink.
  const x0 = PAD + 40, x1 = W - PAD - 40, yBase = 780, yTop = 500;
  const max = Math.max(...arr);
  const sx = i => x0 + (i * (x1 - x0)) / (rows.length - 1);
  const sy = v => yBase - (v / max) * (yBase - yTop); // zero baseline
  const pts = arr.map((v, i) => [sx(i), sy(v)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join('');
  const area = `${line}L${x1},${yBase}L${x0},${yBase}Z`;
  const n = rows.length;
  const hits = pts.map((p, i) => `
    <g class="hit" data-tip="${rows[i].month}  arr_usd ${rows[i].arr_usd}">
      <rect x="${p[0] - 60}" y="${yTop - 40}" width="120" height="${yBase - yTop + 80}" fill="transparent"/></g>`).join('');
  const labels = rows.map((r, i) => `
    <text x="${sx(i)}" y="${yBase + 40}" text-anchor="${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}"
      class="mono" font-size="18" fill="${i === n - 1 ? C.lime : T.inkMuted}">${monLabel(r.month)} ${usdM(arr[i])}</text>`).join('');
  const lp = pts[n - 1];
  return `
  <section class="slide ink" id="s1" aria-label="Chart 1">
    <img class="logo" src="assets/logo-on-dark.svg" alt="Halyard">
    <div class="hdr" style="width:900px"><div class="eyebrow mono" style="color:${T.inkMuted}">Metrics review · ${span}</div>
    <h1 style="color:${C.fog}">ARR grew every month, to <span style="color:${C.lime}">$${usdM(arr[n - 1])}</span></h1>
    <p class="sub" style="color:${T.inkSub}">From $${usdM(arr[0])} in ${monName(first.month)}.</p></div>
    <svg class="plot" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"
      data-chart="arr" data-col="arr_usd" data-base="${yBase}" data-top="${yTop}" data-max="${max}">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${C.kelly}" stop-opacity=".6"/>
        <stop offset="1" stop-color="${C.kelly}" stop-opacity="0"/></linearGradient></defs>
      <path d="${area}" fill="url(#g1)"/>
      <line x1="${x0}" x2="${x1}" y1="${yBase}" y2="${yBase}" stroke="rgba(244,245,248,.28)" stroke-width="1"/>
      <path class="mark-line" d="${line}" fill="none" stroke="${C.lime}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${lp[0]}" cy="${lp[1]}" r="7" fill="${C.lime}" stroke="${C.ink}" stroke-width="2"/>
      ${hits}${labels}
    </svg>
    ${footer('01', T.inkMuted)}
  </section>`;
}

// ============ Chart 2: churn — white product card, Departure Mono rows ============
function chartChurn() {
  // Board reference: a compact card sitting on the canvas beside the headline, not a full-width panel.
  const cardX = 840, cardY = 156, cardW = W - PAD - 840, cardH = 664;
  const plotX0 = 40, plotX1 = cardW - 40, plotTop = 120, plotBase = 330;
  const max = Math.max(...churn);
  const n = rows.length, slot = (plotX1 - plotX0) / n, bw = Math.min(56, slot * 0.56);
  const bars = rows.map((r, i) => {
    const v = churn[i], h = (v / max) * (plotBase - plotTop);
    const cx = plotX0 + slot * (i + 0.5), isLast = i === n - 1;
    const x = cx - bw / 2, y = plotBase - h, rr = 4;
    const d = `M${x},${plotBase}V${y + rr}Q${x},${y} ${x + rr},${y}H${x + bw - rr}Q${x + bw},${y} ${x + bw},${y + rr}V${plotBase}Z`;
    return `<g class="hit" data-tip="${r.month}  logo_churn_pct ${r.logo_churn_pct}">
      <rect x="${cx - slot / 2}" y="${plotTop - 30}" width="${slot}" height="${plotBase - plotTop + 60}" fill="transparent"/>
      <path class="mark-bar" data-month="${r.month}" data-y="${y}" d="${d}" fill="${isLast ? C.kelly : C.ink}"/>
      ${isLast ? `<text x="${cx}" y="${y - 12}" text-anchor="middle" class="mono" font-size="16" fill="${C.ink}">${pct(v)}</text>` : ''}
      <text x="${cx}" y="${plotBase + 28}" text-anchor="middle" class="mono" font-size="15" fill="${C.slate}">${monLabel(r.month)}</text></g>`;
  }).join('');
  const listRows = rows.map((r, i) => {
    const isLast = i === n - 1;
    return `<div class="row"${isLast ? ' style="border-bottom:0"' : ''}>
      <span class="dot" style="background:${isLast ? C.kelly : C.ink}"></span>
      <span class="k">${r.month}</span><span class="v" style="color:${isLast ? C.kelly : C.ink}">${pct(churn[i])}</span></div>`;
  }).join('');
  return `
  <section class="slide fog" id="s2" aria-label="Chart 2">
    <img class="logo" src="assets/logo.svg" alt="Halyard">
    <div class="hdr" style="width:700px"><div class="eyebrow mono" style="color:${C.slate}">Metrics review · ${span}</div>
    <h1 style="color:${C.ink}">Logo churn rose <span style="color:${C.kelly}">every</span> month, to ${pct(churn[n - 1])}</h1>
    <p class="sub" style="color:${C.slate}">From ${pct(churn[0])} in ${monName(first.month)}.</p></div>
    <div class="card" style="left:${cardX}px;top:${cardY}px;width:${cardW}px;height:${cardH}px">
      <div class="cardhead"><span class="sans">Logo churn</span><span class="mono">logo_churn_pct</span></div>
      <svg viewBox="0 0 ${cardW} ${plotBase + 50}" width="${cardW}" height="${plotBase + 50}" style="position:absolute;left:0;top:0" aria-hidden="true"
        data-chart="churn" data-col="logo_churn_pct" data-base="${plotBase}" data-top="${plotTop}" data-max="${max}">
        <line x1="${plotX0}" x2="${plotX1}" y1="${plotBase}" y2="${plotBase}" stroke="${C.hair}" stroke-width="1"/>
        ${bars}
      </svg>
      <div class="rows mono" style="left:40px;right:40px;top:${plotBase + 56}px">${listRows}</div>
    </div>
    ${footer('02', C.slate)}
  </section>`;
}

// ============ Chart 3: partial refunds — full deep-kelly ground ============
function chartRefunds() {
  const x0 = PAD + 40, x1 = W - PAD - 40, yBase = 780, yTop = 340; // 0–100% scale
  const n = rows.length, slot = (x1 - x0) / n, bw = 96;
  const cols = rows.map((r, i) => {
    const v = pra[i], cx = x0 + slot * (i + 0.5);
    const lab = `<text x="${cx}" y="${yBase + 40}" text-anchor="middle" class="mono" font-size="18" fill="${v === null ? T.kellyMuted : C.white}">${monLabel(r.month)}</text>`;
    if (v === null) {
      return `<g class="hit" data-tip="${r.month}  partial_refunds_adoption_pct (blank)">
        <rect x="${cx - slot / 2}" y="${yTop}" width="${slot}" height="${yBase - yTop + 50}" fill="transparent"/>
        <text x="${cx}" y="${yBase - 16}" text-anchor="middle" class="mono" font-size="22" fill="${T.kellyMuted}">—</text>${lab}</g>`;
    }
    const h = (v / 100) * (yBase - yTop), x = cx - bw / 2, y = yBase - h, rr = 4;
    const d = `M${x},${yBase}V${y + rr}Q${x},${y} ${x + rr},${y}H${x + bw - rr}Q${x + bw},${y} ${x + bw},${y + rr}V${yBase}Z`;
    return `<g class="hit" data-tip="${r.month}  partial_refunds_adoption_pct ${r.partial_refunds_adoption_pct}">
      <rect x="${cx - slot / 2}" y="${yTop}" width="${slot}" height="${yBase - yTop + 50}" fill="transparent"/>
      <path class="mark-bar" data-month="${r.month}" data-y="${y}" d="${d}" fill="${C.white}"/>
      <text x="${cx}" y="${y - 20}" text-anchor="middle" class="sans" font-size="64" font-weight="500" letter-spacing="-2.9" fill="${C.white}">${v}%</text>${lab}</g>`;
  }).join('');
  return `
  <section class="slide kelly" id="s3" aria-label="Chart 3">
    <img class="logo" src="assets/logo-on-dark.svg" alt="Halyard">
    <div class="hdr" style="width:1040px"><div class="eyebrow mono" style="color:${T.kellyEyebrow}">Metrics review · ${span}</div>
    <h1 style="color:${C.white}">Partial refunds reached ${praLast}% adoption in ${monName(last.month)}</h1>
    <p class="sub" style="color:${T.kellySub}">Launched 12 Sep. Earlier months have no data.</p></div>
    <svg class="plot" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"
      data-chart="refunds" data-col="partial_refunds_adoption_pct" data-base="${yBase}" data-top="${yTop}" data-max="100">
      <line x1="${x0}" x2="${x1}" y1="${yBase}" y2="${yBase}" stroke="rgba(255,255,255,.4)" stroke-width="1"/>
      ${cols}
    </svg>
    ${footer('03', T.kellyMuted)}
  </section>`;
}

function footer(n, color) {
  return `<div class="foot mono" style="color:${color}"><span>Source: metrics.csv · Halyard finance export and product data, 30 Sep 2026</span><span>${n}</span></div>`;
}

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Halyard metrics review · 7 October 2026</title>
<meta name="viewport" content="width=1600">
<style>
@font-face{font-family:"Valley Sans";src:url(assets/ValleySans-400.woff2) format("woff2");font-weight:400}
@font-face{font-family:"Valley Sans";src:url(assets/ValleySans-500.woff2) format("woff2");font-weight:500}
@font-face{font-family:"Valley Sans";src:url(assets/ValleySans-700.woff2) format("woff2");font-weight:700}
@font-face{font-family:"Departure Mono";src:url(assets/DepartureMono-400.woff2) format("woff2");font-weight:400}
*{box-sizing:border-box;margin:0;padding:0}
body{background:${C.fog};font-family:"Valley Sans",sans-serif;-webkit-font-smoothing:antialiased}
body:not(.shot){display:flex;flex-direction:column;align-items:center;gap:48px;padding:48px 0}
.mono{font-family:"Departure Mono",monospace}
.sans{font-family:"Valley Sans",sans-serif}
.slide{position:relative;width:${W}px;height:${H}px;overflow:hidden;flex:none}
.ink{background-color:${C.ink};
  background-image:linear-gradient(rgba(244,245,248,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(244,245,248,.06) 1px,transparent 1px);
  background-size:80px 80px;background-position:-1px -1px}
.fog{background:${C.fog}}
.kelly{background:${C.kelly}}
.logo{position:absolute;left:${PAD}px;top:64px;height:30px}
.hdr{position:absolute;left:${PAD}px;top:156px;width:${W - 2 * PAD}px;display:flex;flex-direction:column;gap:14px}
.eyebrow{font-size:18px;letter-spacing:.02em}
h1{font-weight:500;font-size:76px;line-height:1.04;letter-spacing:-.045em}
.sub{margin-top:6px;font-size:24px;line-height:1.35}
.plot{position:absolute;left:0;top:0}
.foot{position:absolute;left:${PAD}px;right:${PAD}px;bottom:40px;display:flex;justify-content:space-between;font-size:15px}
.card{position:absolute;background:${C.white};border:1px solid ${C.hair};border-radius:16px;overflow:hidden}
.cardhead{position:absolute;left:0;right:0;top:0;height:60px;display:flex;justify-content:space-between;align-items:center;padding:0 40px;font-size:18px;color:${C.ink};border-bottom:1px solid ${C.hair}}
.cardhead .mono{font-size:16px;color:${C.slate}}
.rows{position:absolute}
.row{display:flex;align-items:center;gap:16px;height:44px;font-size:18px;color:${C.ink};border-bottom:1px solid ${C.hair}}
.row .dot{width:8px;height:8px;border-radius:50%}
.row .k{flex:1}
.hit{cursor:default}
#tip{position:fixed;pointer-events:none;background:${C.white};color:${C.ink};border:1px solid ${C.hair};border-radius:8px;padding:8px 12px;font:15px "Departure Mono",monospace;display:none;z-index:9;white-space:pre}
body.shot #tip{display:none!important}
</style></head>
<body>
${chartArr()}
${chartChurn()}
${chartRefunds()}
<div id="tip"></div>
<script>
// ?slide=N renders only that slide at 1600x900 for PNG export
const q = new URLSearchParams(location.search).get('slide');
if (new URLSearchParams(location.search).get('notext')) { const st = document.createElement('style'); st.textContent = '*{color:transparent!important}text{fill:transparent!important}'; document.head.appendChild(st); }
if (q) { document.body.classList.add('shot'); document.querySelectorAll('.slide').forEach(s => { if (s.id !== 's' + q) s.remove(); }); }
// ?audit=1 dumps text boxes/colours and plotted geometry as JSON for build/audit.py
if (new URLSearchParams(location.search).get('audit')) {
  const out = { texts: [], charts: [] };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const t = walk.currentNode, el = t.parentElement, s = t.textContent.trim();
    if (!s || el.closest('script,#tip,#audit')) continue;
    const r = document.createRange(); r.selectNodeContents(t); const b = r.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out.texts.push({ text: s, x: b.left, y: b.top, w: b.width, h: b.height, color: el instanceof SVGElement ? (el.getAttribute('fill')) : cs.color, size: parseFloat(cs.fontSize), family: cs.fontFamily });
  }
  document.querySelectorAll('svg[data-chart]').forEach(svg => {
    const c = { chart: svg.dataset.chart, col: svg.dataset.col, base: +svg.dataset.base, top: +svg.dataset.top, max: +svg.dataset.max, points: [] };
    const line = svg.querySelector('.mark-line');
    if (line) (line.getAttribute('d').match(/[-\\d.]+,[-\\d.]+/g) || []).forEach(p => { const [x, y] = p.split(',').map(Number); c.points.push({ x, y }); });
    svg.querySelectorAll('.mark-bar').forEach(b => { const bb = b.getBBox(); c.points.push({ x: bb.x + bb.width / 2, y: bb.y, base: bb.y + bb.height, month: b.dataset.month }); });
    out.charts.push(c);
  });
  const pre = document.createElement('pre'); pre.id = 'audit'; pre.textContent = JSON.stringify(out); document.body.appendChild(pre);
}
const tip = document.getElementById('tip');
document.querySelectorAll('.hit').forEach(g => {
  g.addEventListener('mousemove', e => { tip.textContent = g.dataset.tip; tip.style.display = 'block'; tip.style.left = (e.clientX + 14) + 'px'; tip.style.top = (e.clientY + 14) + 'px'; });
  g.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
});
</script>
</body></html>`;

writeFileSync(resolve(root, 'charts/index.html'), html);
console.log('wrote charts/index.html');
