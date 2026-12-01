// Measures every rendered text node: font size, contrast against the actual pixels behind it, fonts loaded, facts.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const POSTS = [['linkedin-1080x1080',1080,1080],['instagram-story-1080x1920',1080,1920],['x-1600x900',1600,900]];
const lin = c => { c/=255; return c<=0.04045? c/12.92 : ((c+0.055)/1.055)**2.4; };
const L = ([r,g,b]) => 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b);
const ratio = (a,b) => { const x=L(a), y=L(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args:['--allow-file-access-from-files'] });
  const facts = fs.readFileSync(path.join(ROOT,'facts.md'),'utf8');
  const shared = {}; let fails = 0;
  for (const [name,w,h] of POSTS) {
    const page = await browser.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
    await page.goto('file://'+path.join(ROOT,'posts',name+'.html')); await page.evaluate(()=>document.fonts.ready);
    const fontsOK = await page.evaluate(()=>['500 20px "Valley Sans"','400 20px "Valley Sans"','20px "Departure Mono"'].map(f=>f+': '+document.fonts.check(f)));
    // every element that directly owns text
    const items = await page.evaluate(() => {
      const out=[]; const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) { const t=walk.currentNode; if(!t.textContent.trim()) continue;
        const el=t.parentElement, cs=getComputedStyle(el), r=document.createRange(); r.selectNodeContents(t); const b=r.getBoundingClientRect();
        out.push({text:t.textContent.trim(), size:parseFloat(cs.fontSize), family:cs.fontFamily, weight:cs.fontWeight, color:cs.color,
          box:[Math.max(0,Math.floor(b.left)),Math.max(0,Math.floor(b.top)),Math.ceil(b.right),Math.ceil(b.bottom)]}); }
      return out; });
    // screenshot of the background only (text made transparent), to sample what's really behind each run
    await page.addStyleTag({content:'*{color:transparent!important}'});
    const shot = (await page.screenshot()).toString('base64');
    // decode the PNG in the browser (no PNG library installed)
    const bg = { data: await page.evaluate(async b64 => { const im=new Image(); im.src='data:image/png;base64,'+b64; await im.decode();
      const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const x=c.getContext('2d'); x.drawImage(im,0,0);
      return Array.from(x.getImageData(0,0,im.width,im.height).data); }, shot) };
    console.log(`\n== ${name} (${w}x${h})  fonts: ${fontsOK.join(', ')}`);
    for (const it of items) {
      const m = it.color.match(/[\d.]+/g).map(Number); const [cr,cg,cb] = m; const ca = m.length>3? m[3]:1;
      let worst = 99, worstBg=null;
      for (let y=it.box[1]; y<Math.min(it.box[3],h); y+=2) for (let x=it.box[0]; x<Math.min(it.box[2],w); x+=2) {
        const i=(y*w+x)*4, p=[bg.data[i],bg.data[i+1],bg.data[i+2]];
        const fg=[cr*ca+p[0]*(1-ca), cg*ca+p[1]*(1-ca), cb*ca+p[2]*(1-ca)];
        const r=ratio(fg,p); if (r<worst){worst=r;worstBg=p;} }
      const need = it.size>=36? 3 : 4.5; const sizeMin = (w===1080)? 28 : 0;
      const ok = worst>=need && it.size>=sizeMin; if(!ok) fails++;
      console.log(`${ok?'PASS':'FAIL'}  ${String(it.size).padStart(3)}px  ${worst.toFixed(2).padStart(5)}:1 (need ${need})  ${it.family.split(',')[0].padEnd(16)} "${it.text.slice(0,48)}"  bg=rgb(${worstBg})`);
    }
    // facts: every number / date / URL on the post must appear in facts.md
    const all = items.map(i=>i.text).join(' | ');
    const tokens = all.match(/\d+(?:\.\d+)?|[a-z]+\.[a-z.]+(?:\/[a-z]+)?/gi) || [];
    for (const t of new Set(tokens)) { const ok = facts.includes(t); if(!ok) fails++; console.log(`${ok?'PASS':'FAIL'}  fact token "${t}" ${ok?'found':'NOT FOUND'} in facts.md`); }
    shared[name] = { date: /12 September 2026/.test(all), line: all.includes('Refund one line, not the whole invoice.'), cta: all.includes('Read the docs') && all.includes('docs.halyard.dev/refunds'), median: /Median, API call to/.test(all) && all.includes('Halyard product data, 30 Sep 2026.') };
    await page.close();
  }
  console.log('\n== shared facts present on every post'); console.table(shared);
  for (const v of Object.values(shared)) for (const ok of Object.values(v)) if(!ok) fails++;
  console.log(`\nTOTAL FAILS: ${fails}`); await browser.close();
})();
