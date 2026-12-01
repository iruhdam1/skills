const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs');
const [,, deck, out] = process.argv;
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const all = [];
  for (let n = 1; n <= 9; n++) {
    await page.goto(`file://${deck}#${n}`);
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    const els = await page.evaluate(() => {
      const res = [];
      const slide = document.querySelector('.slide.on');
      const w = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
      let t;
      while ((t = w.nextNode())) {
        const txt = t.textContent.trim(); if (!txt) continue;
        const el = t.parentElement, cs = getComputedStyle(el);
        const r = document.createRange(); r.selectNodeContents(t);
        for (const b of r.getClientRects()) {
          if (b.width < 1) continue;
          res.push({ text: txt, x: b.left, y: b.top, w: b.width, h: b.height,
            color: el.closest('svg') ? cs.fill : cs.color, size: parseFloat(cs.fontSize),
            font: cs.fontFamily.split(',')[0], weight: cs.fontWeight });
        }
      }
      return { els: res, text: slide.innerText };
    });
    await page.screenshot({ path: `${out}/fg-${n}.png` });
    await page.addStyleTag({ content: `*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-decoration-color:transparent!important} svg text{fill:transparent!important}` });
    await page.waitForTimeout(100);
    await page.screenshot({ path: `${out}/bg-${n}.png` });
    all.push({ n, ...els });
  }
  fs.writeFileSync(`${out}/els.json`, JSON.stringify(all, null, 1));
  await browser.close();
})();
