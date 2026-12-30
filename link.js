/* Link zum Auspacken: Der ganze Inhalt steckt hinter dem „#“. Diesen Teil schickt kein Browser an den Server.
   Links gelten 24 Stunden. Ohne Server prüft das die Seite beim Öffnen, der Zeitpunkt steht mit im Link. */
window.THLink = (() => {
  const FRIST = 864e5, WHO = ['panda', 'owl', 'pig', 'npc'], LIGHT = ['day', 'evening', 'night'], MOVE = ['forward', 'side', 'calm'], FONT = ['baloo', 'onest', 'caveat'];
  const b64 = u => { let s = ''; for (const q of u) s += String.fromCharCode(q); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const pipe = async (u, f) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(f)).arrayBuffer());
  const r2 = v => Math.round(v * 100) / 100;
  /* Kopf klein machen: ein JPEG für das Bild, ein zweites für die Form. So passt er in den Link und jeder Browser kann es */
  function headOut(h) {
    const H = 250, w = Math.round(H * h.width / h.height), c = TH.mk(w, H), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(h, 0, 0, w, H);
    const m = TH.mk(w / 2, H / 2), y = m.getContext('2d'); y.fillStyle = '#000'; y.fillRect(0, 0, m.width, m.height);
    const s = TH.mk(w, H), z = s.getContext('2d'); z.drawImage(c, 0, 0); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#fff'; z.fillRect(0, 0, w, H); y.drawImage(s, 0, 0, m.width, m.height);
    x.globalCompositeOperation = 'destination-over'; for (let k = 0; k < 6; k++) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) x.drawImage(c, i * 3, j * 3); x.fillStyle = '#b89a86'; x.fillRect(0, 0, w, H);   // Randfarben nach außen ziehen, sonst schimmert der Grund durch
    return [c.toDataURL('image/jpeg', .55).split(',')[1], m.toDataURL('image/jpeg', .6).split(',')[1]];
  }
  async function headIn(a) {
    const ok = v => typeof v === 'string' && v.length < 60000 && /^\/9j\/[A-Za-z0-9+/]+=*$/.test(v); if (!Array.isArray(a) || !ok(a[0]) || !ok(a[1])) return null;
    try {
      const [i, m] = await Promise.all([a[0], a[1]].map(v => TH.loadImage('data:image/jpeg;base64,' + v))), w = i.naturalWidth, h = i.naturalHeight; if (w > 1000 || h > 1000 || m.naturalWidth > 1000 || m.naturalHeight > 1000) return null;
      const c = TH.mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, w, h); const q = x.getImageData(0, 0, w, h).data; x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, w, h);
      for (let p = 0; p < q.length; p += 4) d.data[p + 3] = TH.clamp((q[p] - 90) / 140) * 255; x.putImageData(d, 0, 0); return c;
    } catch { return null; }
  }
  async function pack(S, texts, thumbY, heads) {
    const till = Date.now() + FRIST, o = { x: Math.floor(till / 6e4), w: WHO.indexOf(S.who), l: S.lang, t: texts, y: r2(thumbY) };
    const put = (k, v, d) => { if (v !== d) o[k] = v; };
    put('a', S.an.trim(), ''); put('v', S.von.trim(), ''); put('i', S.idleBg, '#ffffff'); put('g', LIGHT.indexOf(S.light), 0); put('m', MOVE.indexOf(S.motion), 0); put('s', r2(S.speed), 1); put('p', S.petals ? 1 : 0, 1);
    put('f', FONT.indexOf(S.font), 0); put('z', r2(S.textSize), 1); put('c', S.accent, '#93324c'); put('d', S.t2, 6);
    if (S.who === 'npc') { const h = S.head; if (h.size !== 1 || h.dy || h.tilt) o.h = [r2(h.size), r2(h.dy), h.tilt]; if (heads) { o.k = headOut(heads.idle || heads.fly); if (heads.idle && heads.fly) o.q = headOut(heads.fly); } }
    const u = new TextEncoder().encode(JSON.stringify(o));
    return { key: window.CompressionStream ? '1' + b64(await pipe(u, new CompressionStream('deflate-raw'))) : '0' + b64(u), till };
  }
  /* Fremde Daten: nur Bekanntes übernehmen, alles andere kürzen oder verwerfen */
  async function unpack(s) {
    if (s.length > 90000 || !/^[01][\w-]+$/.test(s)) throw Error('format');
    let u = un64(s.slice(1)); if (s[0] === '1') u = await pipe(u, new DecompressionStream('deflate-raw')); if (u.length > 2e5) throw Error('format');
    const o = JSON.parse(new TextDecoder().decode(u)); if (!o || typeof o !== 'object') throw Error('format');
    const end = o.x * 6e4; if (!Number.isFinite(end)) throw Error('format'); if (end <= Date.now() || end > Date.now() + 2 * FRIST) throw Error('expired');
    const z = (v, n) => String(v ?? '').slice(0, n), num = (v, a, b, d) => Number.isFinite(v) ? TH.clamp(v, a, b) : d, hex = (v, d) => /^#[0-9a-f]{6}$/i.test(v) ? v : d, h = Array.isArray(o.h) ? o.h : [];
    return { an: z(o.a, 30), von: z(o.v, 30), heads: { idle: await headIn(o.k), fly: await headIn(o.q) },
      S: { who: WHO[o.w] || 'panda', lang: o.l === 'de' ? 'de' : 'en', texts: [0, 1, 2, 3].map(i => z(o.t?.[i], 90)), idleBg: hex(o.i, '#ffffff'), bg: 'meadow', light: LIGHT[o.g] || 'day', motion: MOVE[o.m] || 'forward', speed: num(o.s, .4, 2, 1), petals: o.p !== 0,
        font: FONT[o.f] || 'baloo', textSize: num(o.z, .6, 1.4, 1), accent: hex(o.c, '#93324c'), ty: num(o.y, .4, .8, .6), t1: 3, t2: num(o.d, 2, 15, 6), t3: 4, head: { size: num(h[0], .6, 1.5, 1), dy: num(h[1], -1, 1, 0), tilt: num(h[2], -25, 25, 0) } } };
  }
  return { pack, unpack };
})();
