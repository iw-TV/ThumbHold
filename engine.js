/* ThumbHold – Zeichen-Engine.
   Alles hier ist eine reine Funktion der Zeit: gleiche Zeit = gleiches Bild.
   Deshalb sehen Vorschau, Test und fertiges Video exakt gleich aus. */
(() => {
const SW = 864, SH = 1152;                       // Format aller Motive (3:4)
const ZONE = { x: .115, r: .1 };                 // Daumenzone: Mitte und Radius relativ zur Breite
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => 1 - (1 - clamp(t)) ** 3;
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const spring = t => t <= 0 ? 0 : 1 - Math.exp(-8 * t) * Math.cos(9 * t);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

function loadImage(src) {
  return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('image')); i.src = src; });
}

/* Umriss, Pfoten: wird aus der Transparenz berechnet, damit auch eigene Bilder sofort passen. */
function analyse(img) {
  const c = mk(SW / 2, SH / 2), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height;
  let l = w, r = 0, t = h, b = 0;
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) if (d[(y * w + i) * 4 + 3] > 60) { if (i < l) l = i; if (i > r) r = i; if (y < t) t = y; if (y > b) b = y; }
  if (r <= l) { l = 0; r = w - 1; t = 0; b = h - 1; }
  const band = Math.round((r - l) * .15);
  const mid = (a, z) => { let sx = 0, sy = 0, n = 0; for (let y = t; y <= b; y++) for (let i = a; i < z; i++) if (d[(y * w + i) * 4 + 3] > 60) { sx += i; sy += y; n++; } return n ? [sx / n * 2, sy / n * 2] : [a * 2, (t + b)]; };
  return { box: [l * 2, t * 2, r * 2, b * 2], paws: [mid(l, l + band), mid(r - band, r + 1)] };
}

/* Halsöffnungen des Overalls: Mitte, Radien, Neigung */
const NECK = { idle: { x: 432, y: 503, rx: 128, ry: 33, a: 0 }, fly: { x: 414, y: 501, rx: 107, ry: 46, a: -.2 } };

/* Kopf zwischen hinteren und vorderen Kragen setzen */
function stampHead(body, head, neck, o) {
  const c = mk(SW, SH), x = c.getContext('2d');
  x.drawImage(body, 0, 0, SW, SH);
  if (!head) return c;
  const hh = 400 * o.size, hw = hh * head.width / head.height;
  x.save(); x.translate(neck.x, neck.y); x.rotate(neck.a + o.tilt * Math.PI / 180);
  x.drawImage(head, -hw / 2, -hh + neck.ry * .75 + o.dy * 100, hw, hh); x.restore();
  x.save(); x.translate(neck.x, neck.y); x.rotate(neck.a);
  x.beginPath(); x.moveTo(-2000, 0); x.lineTo(-neck.rx, 0);
  x.ellipse(0, 0, neck.rx, neck.ry, 0, Math.PI, 0, true);
  x.lineTo(2000, 0); x.lineTo(2000, 3000); x.lineTo(-2000, 3000); x.closePath(); x.clip();
  x.rotate(-neck.a); x.translate(-neck.x, -neck.y);
  x.drawImage(body, 0, 0, SW, SH); x.restore();
  return c;
}

/* Kopf aus einem Bild entlang eines Umrisses ausschneiden, Rand leicht weich */
function cutHead(img, pts, feather = 3) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  const s = Math.min(1, 700 / Math.max(w, h)), c = mk(w * s, h * s), x = c.getContext('2d');
  const m = mk(c.width, c.height), mx = m.getContext('2d');
  const f = feather, n = f ? 8 : 1;                // weicher Rand ohne ctx.filter (Safari)
  for (let k = 0; k < n; k++) {
    const q = 1 - (k * f * 2 / n) / Math.max(m.width, m.height) * 2;
    mx.globalAlpha = 1 / (n - k); mx.globalCompositeOperation = k ? 'source-over' : 'copy';
    mx.save(); mx.translate(m.width / 2, m.height / 2); mx.scale(q, q); mx.translate(-m.width / 2, -m.height / 2);
    mx.beginPath(); pts.forEach((p, i) => mx[i ? 'lineTo' : 'moveTo']((p[0] - x0) * s, (p[1] - y0) * s)); mx.closePath(); mx.fill(); mx.restore();
  }
  x.drawImage(img, -x0 * s, -y0 * s, (img.naturalWidth || img.width) * s, (img.naturalHeight || img.height) * s);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(m, 0, 0);
  return c;
}

/* ---------- Hintergrund ---------- */
const LIGHT = { day: null, evening: '#ffc296', night: '#5a6aa8' };
const VP = { x: .5, y: .46 };                    // Fluchtpunkt
let bgCache = {};
function bgLayer(cfg, W, H) {
  const key = [cfg.bgKey, cfg.light, cfg.motion, W, H].join();
  if (bgCache.key === key) return bgCache.c;
  const img = cfg.bgImg, iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  const base = mk(W, H), b = base.getContext('2d'), s = Math.max(W / iw, H / ih);
  b.imageSmoothingQuality = 'high';
  b.drawImage(img, (W - iw * s) / 2, (H - ih * s) / 2, iw * s, ih * s);
  if (LIGHT[cfg.light]) { b.globalCompositeOperation = 'multiply'; b.fillStyle = LIGHT[cfg.light]; b.fillRect(0, 0, W, H); }
  let c = base;
  if (cfg.motion !== 'calm') {                   // Bewegungsunschärfe einmal vorberechnen
    c = mk(W, H); const x = c.getContext('2d'), n = 18;
    for (let i = 0; i < n; i++) {
      x.globalAlpha = 1 / (i + 1);
      if (cfg.motion === 'forward') { const k = 1 + .2 * i / n; x.drawImage(base, VP.x * W * (1 - k), VP.y * H * (1 - k), W * k, H * k); }
      else { const d = W * .05 * i / n; x.drawImage(base, -d, 0); x.save(); x.translate(2 * W - d, 0); x.scale(-1, 1); x.drawImage(base, 0, 0); x.restore(); }
    }
  }
  bgCache = { key, c };
  return c;
}
function drawBg(x, W, H, cfg, t) {
  const c = bgLayer(cfg, W, H), v = cfg.speed;
  if (cfg.motion === 'side') {                   // gespiegelt aneinandergesetzt: keine sichtbare Naht
    const off = (t * W * .55 * v) % (2 * W);
    for (let i = 0; i < 3; i++) {
      const px = i * W - off; if (px > W || px < -W) continue;
      x.save(); if (i % 2) { x.translate(px + W, 0); x.scale(-1, 1); } else x.translate(px, 0);
      x.drawImage(c, 0, 0, W + 1, H); x.restore();
    }
    return;
  }
  const layer = (p, a) => { const k = cfg.motion === 'calm' ? 1.04 + .03 * Math.sin(t * .5 * v) : 1.9 ** p; x.globalAlpha = a; x.drawImage(c, VP.x * W * (1 - k), VP.y * H * (1 - k), W * k, H * k); x.globalAlpha = 1; };
  if (cfg.motion === 'calm') return layer(0, 1);
  const p = (t * .55 * v) % .5;                  // zwei Ebenen lösen sich ab: endloser Flug nach vorn
  layer(p + .5, 1); layer(p, smooth(p * 2));
}
const PETAL = ['#f7f3e8', '#f2c84b', '#e87a86', '#b58ad0', '#f7f3e8', '#8fb7e6'];
function drawPetals(x, W, H, cfg, t) {
  if (cfg.motion === 'calm' || !cfg.petals) return;
  const v = cfg.speed, D = Math.hypot(W, H);
  for (let i = 0; i < 34; i++) {
    const life = 1.1 + rnd(i) * 1.3, q = t * v / life + rnd(i + 50), p = q % 1, id = i + Math.floor(q) * 40;
    let px, py, sz, a;
    if (cfg.motion === 'forward') {
      a = rnd(id + 7) * Math.PI * 2; const d = (p ** 2.4) * D * .75 + W * .04;
      px = VP.x * W + Math.cos(a) * d; py = VP.y * H + Math.sin(a) * d; sz = W * (.003 + .024 * p ** 2);
    } else { px = W * (1.1 - p * 1.25); py = H * rnd(id + 7) + Math.sin(p * 9 + i) * W * .03; sz = W * (.007 + .012 * rnd(i + 3)); a = 0; }
    x.save(); x.translate(px, py); x.rotate(a + Math.sin(t * 3 + i) * .7); x.globalAlpha = clamp(p * 5) * .92;
    x.fillStyle = PETAL[i % PETAL.length];
    x.beginPath(); x.ellipse(0, 0, sz * 1.5, sz * (.55 + .3 * Math.sin(t * 5 + i * 2)), 0, 0, 7); x.fill(); x.restore();
  }
}

/* ---------- Motiv ---------- */
let w1, w2;
/* Im Flug bleiben die Pfoten fest unter den Daumen, nur Körper und Beine schwingen. */
function warp(img, paws, t, amp) {
  w1 ||= mk(SW, SH + 80); w2 ||= mk(SW + 80, SH + 80);
  const a = w1.getContext('2d'), b = w2.getContext('2d'), [L, R] = paws, st = 6;
  a.clearRect(0, 0, w1.width, w1.height); b.clearRect(0, 0, w2.width, w2.height);
  const iw = img.naturalWidth || img.width, k = iw / SW, ih = img.naturalHeight || img.height;
  const bob = amp * (Math.sin(t * 4.2) * 20 + Math.sin(t * 2.3) * 8);
  for (let i = 0; i < SW; i += st) {
    const u = (i + st / 2 - L[0]) / (R[0] - L[0]), dy = u > 0 && u < 1 ? bob * Math.sin(Math.PI * u) ** 1.4 : 0;
    a.drawImage(img, i * k, 0, st * k, ih, i, 40 + dy, st, SH);
  }
  const y0 = Math.max(L[1], R[1]) + 90, H = w1.height;
  b.drawImage(w1, 0, 0, SW, y0, 40, 0, SW, y0);
  for (let y = Math.floor(y0); y < H; y += st) {
    const q = clamp((y - y0) / 420), dx = amp * Math.sin(t * 5.1 - q * 1.4) * 26 * q ** 1.3;
    b.drawImage(w1, 0, y, SW, st, 40 + dx, y, SW, st);
  }
  return w2;                                     // Bild liegt um (40, 40) versetzt
}
function drawFly(x, W, H, cfg, tf) {
  const m = cfg.fly, [L, R] = m.paws, A = [ZONE.x * W, cfg.thumbY * H], B = [(1 - ZONE.x) * W, cfg.thumbY * H];
  const vx = R[0] - L[0], vy = R[1] - L[1], s = (B[0] - A[0]) / Math.hypot(vx, vy), rot = -Math.atan2(vy, vx);
  const pop = .4 + .6 * spring(tf * 1.25);
  const img = warp(m.img, m.paws, tf, smooth(tf * 2));
  x.save(); x.translate((A[0] + B[0]) / 2, A[1] + (1 - pop) * H * .12); x.scale(pop, pop); x.rotate(rot); x.scale(s, s);
  x.translate(-(L[0] + R[0]) / 2 - 40, -(L[1] + R[1]) / 2 - 40); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0); x.restore();
}
function flyTop(W, H, cfg) { const m = cfg.fly, s = (1 - 2 * ZONE.x) * W / Math.hypot(m.paws[1][0] - m.paws[0][0], m.paws[1][1] - m.paws[0][1]); return cfg.thumbY * H - ((m.paws[0][1] + m.paws[1][1]) / 2 - m.box[1] + 24) * s; }
function idleRect(W, H, cfg) {
  const [l, t, r, b] = cfg.idle.box, s = Math.min(W * .58 / (r - l), H * .43 / (b - t));
  return { s, foot: H * .82, cx: (l + r) / 2, b, top: H * .82 - (b - t) * s };
}
function drawIdle(x, W, H, cfg, t, left) {
  const q = idleRect(W, H, cfg), c = smooth(1 - left / .35), br = Math.sin(t * 2.4) * .012;
  const w = (cfg.idle.box[2] - cfg.idle.box[0]) * q.s;
  x.fillStyle = lum(cfg.idleBg) > .3 ? 'rgba(20,40,28,.1)' : 'rgba(0,0,0,.28)';
  x.beginPath(); x.ellipse(W / 2, q.foot - w * .025, w * (.5 + .05 * c), w * .055, 0, 0, 7); x.fill();
  x.save(); x.translate(W / 2, q.foot); x.transform(1, 0, Math.sin(t * 1.3) * .025 * (1 - c), 1, 0, 0);
  x.scale(q.s * (1 - br + .09 * c), q.s * (1 + br - .16 * c)); x.translate(-q.cx, -q.b);
  x.imageSmoothingQuality = 'high'; x.drawImage(cfg.idle.img, 0, 0, SW, SH); x.restore();
}

/* ---------- Daumenzonen ---------- */
function lum(hex) { const n = parseInt(hex.slice(1), 16), f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); }
function drawZone(x, W, H, cfg, side, t, pressed) {
  const r = ZONE.r * W, cx = side ? W * (1 - ZONE.x) : W * ZONE.x, cy = cfg.thumbY * H;
  const beat = pressed ? 0 : (t * .9) % 1, col = cfg.accent, on = lum(col) > .42 ? '#1d2822' : '#ffffff';
  x.save(); x.translate(cx, cy);
  if (!pressed) { x.globalAlpha = .45 * (1 - beat); x.fillStyle = col; x.beginPath(); x.arc(0, 0, r * (.86 + .5 * beat), 0, 7); x.fill(); x.globalAlpha = 1; }
  const k = pressed ? .8 : .86 + .05 * Math.sin(t * 5.6); x.scale(k, k);
  x.fillStyle = col; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
  x.rotate(side ? -.22 : .22); x.strokeStyle = on; x.lineCap = 'round'; x.lineWidth = r * .065;   // Fingerabdruck
  for (let i = 0; i < 5; i++) {
    const a = r * (.1 + .125 * i), h = r * (.17 + .125 * i);
    x.beginPath(); x.ellipse(0, -r * .02, a, h, 0, Math.PI * (i % 2 ? .93 : 1.02), Math.PI * (i % 2 ? 2.03 : 2.1));
    if (i < 4) x.lineTo(a * .97, r * (.34 - i * .05));
    x.stroke();
    if (i && i < 4) { x.beginPath(); x.moveTo(-a, r * .1); x.lineTo(-a * .96, r * (.4 - i * .07)); x.stroke(); }
  }
  x.restore();
}

/* ---------- Text ---------- */
const FONT = { baloo: '800 %px "TH Baloo", sans-serif', onest: '800 %px "TH Onest", sans-serif', caveat: '700 %px "TH Caveat", cursive' };
function layout(x, text, W, maxH, cfg, scale) {
  const lh = cfg.font === 'caveat' ? .92 : 1.06, up = cfg.font === 'caveat' ? 1.3 : 1;
  for (let size = W * .108 * scale * cfg.textSize * up; ; size *= .93) {
    x.font = FONT[cfg.font].replace('%', size.toFixed(1));
    const sp = x.measureText(' ').width;
    const wrap = max => {
    const lines = []; let over = false;
    for (const par of text.split('\n')) {
      let line = { w: 0, words: [] };
      for (const w of par.split(/\s+/).filter(Boolean)) {
        const ww = x.measureText(w).width; if (ww > max) over = true;
        if (line.words.length && line.w + sp + ww > max) { lines.push(line); line = { w: 0, words: [] }; }
        const at = line.words.length ? line.w + sp : 0; line.words.push({ w, at, ww }); line.w = at + ww;
      }
      if (line.words.length) lines.push(line);
    }
    return { lines, over }; };
    let { lines, over } = wrap(W * .86);
    for (let m = .82; !over && lines.length > 1 && m > .3; m -= .04) { const t = wrap(W * m); if (t.over || t.lines.length > lines.length) break; lines = t.lines; }  // Zeilen ausgleichen
    if ((!over && lines.length * size * lh <= maxH && lines.length <= 5) || size < W * .03) return { size, lh: size * lh, lines, h: lines.length * size * lh };
  }
}
function drawText(x, text, W, y0, y1, cfg, t, tOut, dark, scale = 1) {
  if (!text.trim() || t < 0) return y0;
  const L = layout(x, text, W, Math.max(W * .1, y1 - y0), cfg, scale); let n = 0;
  const top = y0 + Math.max(0, (y1 - y0 - L.h) * .35);
  x.textBaseline = 'middle'; x.textAlign = 'center'; x.lineJoin = 'round';
  L.lines.forEach((ln, i) => ln.words.forEach(w => {
    const k = spring((t - n++ * .07) * 1.5) * (tOut > 0 ? Math.max(0, 1 - smooth(tOut / .18)) : 1); if (k <= .01) return;
    x.save(); x.translate((W - ln.w) / 2 + w.at + w.ww / 2, top + (i + .54) * L.lh); x.scale(k, k);
    if (!dark) { x.strokeStyle = '#1d2822'; x.lineWidth = L.size * .17; x.strokeText(w.w, 0, 0); }
    x.fillStyle = dark || '#ffffff'; x.fillText(w.w, 0, 0); x.restore();
  }));
  return top + L.h;
}

/* ---------- Ein Bild ----------
   s = { ti: Zeit im Intro, left: Restzeit bis zum Abheben, tf: Flugzeit (<0 = noch Intro), to: Zeit seit Schlusstext, pressed: [bool, bool] } */
function draw(x, W, H, cfg, s) {
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  const iris = s.tf < 0 ? 0 : ease(s.tf / .5);
  if (iris < 1) {
    x.fillStyle = cfg.idleBg; x.fillRect(0, 0, W, H);
    const ink = lum(cfg.idleBg) > .3 ? '#1d2822' : '#ffffff', q = idleRect(W, H, cfg), out = Math.max(0, s.tf);
    if (s.tf < 0) drawIdle(x, W, H, cfg, s.ti, s.left);
    drawText(x, cfg.text1, W, H * .1, Math.max(H * .2, q.top - H * .03), cfg, s.ti + .6, out, ink);
    if (s.tf < 0) [0, 1].forEach(i => drawZone(x, W, H, cfg, i, s.ti, s.pressed?.[i]));
  }
  if (s.tf >= 0) {
    x.save();
    if (iris < 1) { x.beginPath(); x.arc(W / 2, cfg.thumbY * H, iris * Math.hypot(W, H) + 1, 0, 7); x.clip(); }
    drawBg(x, W, H, cfg, s.tf); drawPetals(x, W, H, cfg, s.tf); x.restore();
    drawFly(x, W, H, cfg, s.tf);
    const y0 = H * .09, y1 = Math.max(H * .24, flyTop(W, H, cfg));
    if (s.to < .2) drawText(x, cfg.text2, W, y0, y1, cfg, s.tf - .35, s.to, null, .95);
    if (s.to >= .12) {
      const cta = cfg.cta.trim(), room = cta ? (y1 - y0) * .7 : y1 - y0;
      const e = drawText(x, cfg.text3, W, y0, y0 + room, cfg, s.to - .12, 0, null, 1);
      if (cta) drawText(x, cta, W, e + W * .012, Math.max(y1, e + W * .09), cfg, s.to - .6, 0, null, .56);
    }
  }
}
const total = c => c.t1 + c.t2 + c.t3;
const at = (c, t) => ({ ti: Math.min(t, c.t1), left: c.t1 - t, tf: t < c.t1 ? -1 : t - c.t1, to: t < c.t1 + c.t2 ? 0 : t - c.t1 - c.t2 + .0001 });

window.TH = { SW, SH, ZONE, NECK, mk, loadImage, analyse, stampHead, cutHead, draw, at, total, lum, clamp, zone: drawZone };
})();
