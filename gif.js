/* GIF-Export: eine gemeinsame Farbtabelle für den ganzen Film, unveränderte Bildpunkte werden durchsichtig.
   GIFs werden schnell riesig, darum kleiner, mit 10 Bildern pro Sekunde und gekürzten Zeiten. */
window.THGif = async function (cfg0, W0, H0, onProgress, signal) {
  const cfg = { ...cfg0, t1: Math.min(cfg0.t1, 2), t2: Math.min(cfg0.t2, 3), t3: Math.min(cfg0.t3, 3) };
  const W = 300, H = Math.round(W * H0 / W0), fps = 10, n = Math.round(TH.total(cfg) * fps);
  const big = TH.mk(W * 2, H * 2), b = big.getContext('2d'), c = TH.mk(W, H), x = c.getContext('2d', { willReadFrequently: true });
  const grab = t => { TH.draw(b, W * 2, H * 2, cfg, TH.at(cfg, t)); x.imageSmoothingQuality = 'high'; x.drawImage(big, 0, 0, W, H); return x.getImageData(0, 0, W, H).data; };
  const key = (r, g, bl) => (r >> 3) << 10 | (g >> 3) << 5 | bl >> 3;

  // Farben zählen, dann den Farbraum so lange teilen, bis 255 Farben übrig sind (Median Cut)
  const cnt = new Float64Array(32768), sum = [0, 1, 2].map(() => new Float64Array(32768));
  for (let i = 0; i < 14; i++) { const d = grab(TH.total(cfg) * (i + .5) / 14); for (let p = 0; p < d.length; p += 4) { const k = key(d[p], d[p + 1], d[p + 2]); cnt[k]++; for (let q = 0; q < 3; q++) sum[q][k] += d[p + q]; } }
  const cols = []; for (let k = 0; k < 32768; k++) if (cnt[k]) cols.push({ w: Math.sqrt(cnt[k]), n: cnt[k], v: sum.map(s => s[k] / cnt[k]) });
  const info = a => { let best = 0, ax = 0; for (let q = 0; q < 3; q++) { let lo = 255, hi = 0; for (const o of a) { if (o.v[q] < lo) lo = o.v[q]; if (o.v[q] > hi) hi = o.v[q]; } const r = (hi - lo) * [.9, 1.2, .7][q]; if (r > best) { best = r; ax = q; } } return { a, ax, s: best * Math.sqrt(a.reduce((s, o) => s + o.w, 0)) }; };
  let boxes = [info(cols)];
  while (boxes.length < 255) {
    let i = 0; boxes.forEach((o, k) => { if (o.s > boxes[i].s) i = k; }); const o = boxes[i]; if (!(o.s > 0) || o.a.length < 2) break;
    o.a.sort((p, q) => p.v[o.ax] - q.v[o.ax]); let half = o.a.reduce((s, p) => s + p.w, 0) / 2, m = 0; while (m < o.a.length - 1 && half > 0) half -= o.a[m++].w; m = Math.max(1, m);
    boxes.splice(i, 1, info(o.a.slice(0, m)), info(o.a.slice(m)));
  }
  const pal = boxes.map(o => { const s = o.a.reduce((t, p) => t + p.n, 0); return [0, 1, 2].map(q => Math.round(o.a.reduce((t, p) => t + p.v[q] * p.n, 0) / s)); });
  const lut = new Int16Array(32768).fill(-1), near = (r, g, bl) => { const k = key(r, g, bl); if (lut[k] >= 0) return lut[k]; let m = 1e9, j = 0; for (let i = 0; i < pal.length; i++) { const p = pal[i], e = (p[0] - r) ** 2 * .8 + (p[1] - g) ** 2 * 1.4 + (p[2] - bl) ** 2 * .5; if (e < m) { m = e; j = i; } } return lut[k] = j; };

  const out = []; let buf = new Uint8Array(1 << 16), len = 0;
  const put = v => { if (len === buf.length) { out.push(buf); buf = new Uint8Array(1 << 16); len = 0; } buf[len++] = v; }, u16 = v => { put(v & 255); put(v >> 8); }, str = s => { for (const ch of s) put(ch.charCodeAt(0)); };
  str('GIF89a'); u16(W); u16(H); put(0xf7); put(0); put(0); for (let i = 0; i < 256; i++) for (let q = 0; q < 3; q++) put(pal[i]?.[q] ?? 0);
  put(0x21); put(0xff); put(11); str('NETSCAPE2.0'); put(3); put(1); u16(0); put(0);
  const lzw = px => {
    put(8); const blk = new Uint8Array(255); let bl = 0, acc = 0, bits = 0, size = 9, next = 258, dict = new Map();
    const emit = code => { acc |= code << bits; bits += size; while (bits >= 8) { blk[bl++] = acc & 255; acc >>>= 8; bits -= 8; if (bl === 255) { put(255); for (let i = 0; i < 255; i++) put(blk[i]); bl = 0; } } };
    emit(256); let cur = px[0];
    for (let i = 1; i < px.length; i++) { const k = cur << 8 | px[i], f = dict.get(k); if (f !== undefined) { cur = f; continue; } emit(cur); if (next < 4096) { dict.set(k, next++); if (next > 1 << size && size < 12) size++; } else { emit(256); dict = new Map(); size = 9; next = 258; } cur = px[i]; }
    emit(cur); emit(257); if (bits > 0) { blk[bl++] = acc & 255; } if (bl) { put(bl); for (let i = 0; i < bl; i++) put(blk[i]); } put(0);
  };
  let prev = null; const idx = new Uint8Array(W * H);
  for (let i = 0; i < n; i++) {
    if (signal.aborted) throw new DOMException('aborted', 'AbortError');
    const d = grab(i / fps), last = i === n - 1;
    if (!prev) { prev = new Uint8ClampedArray(W * H * 3); for (let p = 0; p < W * H; p++) { idx[p] = near(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]); for (let q = 0; q < 3; q++) prev[p * 3 + q] = d[p * 4 + q]; } }
    else for (let p = 0; p < W * H; p++) { const a = p * 4, e = p * 3; if (Math.abs(d[a] - prev[e]) + Math.abs(d[a + 1] - prev[e + 1]) + Math.abs(d[a + 2] - prev[e + 2]) < 20) idx[p] = 255; else { idx[p] = near(d[a], d[a + 1], d[a + 2]); prev[e] = d[a]; prev[e + 1] = d[a + 1]; prev[e + 2] = d[a + 2]; } }
    put(0x21); put(0xf9); put(4); put(i ? 5 : 4); u16(last ? 120 : 10); put(255); put(0); put(0x2c); u16(0); u16(0); u16(W); u16(H); put(0); lzw(idx);
    onProgress((i + 1) / n); await new Promise(r => setTimeout(r));
  }
  put(0x3b); out.push(buf.slice(0, len));
  return { blob: new Blob(out, { type: 'image/gif' }), ext: 'gif' };
};
