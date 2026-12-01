// Dot-screen gradient field: blurred blobs of deep kelly, peach, butter, pistachio
// seen through a dot screen of the background colour. Colours are only those from brand.md.
window.drawField = function (canvas, opts) {
  const { bg, blobs, pitch, fade, dotScale = 1 } = opts;
  const W = canvas.width, H = canvas.height, ctx = canvas.getContext("2d");
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const B = hex(bg), bl = blobs.map(b => ({ ...b, c: hex(b.color) }));
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  for (let y = pitch / 2; y < H; y += pitch) for (let x = pitch / 2; x < W; x += pitch) {
    let tw = 0, c = [0, 0, 0];
    for (const b of bl) {
      const dx = (x - b.x) / b.rx, dy = (y - b.y) / b.ry, w = b.w * Math.exp(-(dx * dx + dy * dy));
      tw += w; for (let i = 0; i < 3; i++) c[i] += w * b.c[i];
    }
    if (tw < 1e-3) continue;
    c = c.map(v => v / tw);
    const s = Math.min(1, tw) * (fade ? fade(x, y) : 1);
    if (s < 0.04) continue;
    const col = c.map((v, i) => Math.round(B[i] + (v - B[i]) * Math.min(1, s * 1.15)));
    const r = pitch * 0.5 * dotScale * (0.22 + 0.68 * Math.sqrt(s));
    ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
};
