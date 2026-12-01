// Only active with ?audit: reports every text run's box, size, colour, font, and the page text.
if (location.search.includes("audit")) window.addEventListener("load", async () => {
  await document.fonts.ready;
  const out = { fonts: {}, runs: [], text: document.querySelector(".canvas").innerText };
  for (const f of ['400 20px "Valley Sans"', '500 20px "Valley Sans"', '400 20px "Departure Mono"'])
    out.fonts[f] = [...document.fonts].some(ff => ff.status === "loaded" && f.includes(ff.family.replace(/"/g, "")) && f.startsWith(ff.weight));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = walker.nextNode())) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement, cs = getComputedStyle(el), r = document.createRange(); r.selectNodeContents(n);
    for (const b of r.getClientRects()) out.runs.push({ text: n.textContent.trim(), size: parseFloat(cs.fontSize), weight: cs.fontWeight,
      family: cs.fontFamily, color: cs.color, box: [b.left, b.top, b.right, b.bottom].map(Math.round) });
  }
  const pre = document.createElement("pre"); pre.id = "audit"; pre.textContent = JSON.stringify(out); document.body.append(pre);
});
