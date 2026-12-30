/* Link zum Auspacken: Der ganze Inhalt steckt hinter dem „#“. Diesen Teil schickt kein Browser an den Server.
   Hinein kommen nur Texte und Einstellungen, niemals eigene Bilder: Die bleiben auf dem Gerät, gezeigt wird Panda oder Wiese.
   Links gelten 24 Stunden. Ohne Server prüft das die Seite beim Öffnen, der Zeitpunkt steht mit im Link. */
window.THLink = (() => {
  const FRIST = 864e5, WHO = ['panda', 'owl', 'pig', 'npc'], LIGHT = ['day', 'evening', 'night'], MOVE = ['forward', 'side', 'calm'], FONT = ['baloo', 'onest', 'caveat'];
  const b64 = u => { let s = ''; for (const q of u) s += String.fromCharCode(q); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const pipe = async (u, f) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(f)).arrayBuffer());
  const r2 = v => Math.round(v * 100) / 100;
  async function pack(S, texts, thumbY) {
    const till = Date.now() + FRIST, o = { x: Math.floor(till / 6e4), w: Math.max(0, WHO.indexOf(S.who)), l: S.lang, t: texts, y: r2(thumbY) };
    const put = (k, v, d) => { if (v !== d) o[k] = v; };
    put('a', S.an.trim(), ''); put('v', S.von.trim(), ''); put('i', S.idleBg, '#ffffff'); put('g', LIGHT.indexOf(S.light), 0); put('m', MOVE.indexOf(S.motion), 0); put('s', r2(S.speed), 1); put('p', S.petals ? 1 : 0, 1);
    put('f', FONT.indexOf(S.font), 0); put('z', r2(S.textSize), 1); put('c', S.accent, '#93324c'); put('d', S.t2, 6);
    if (S.who === 'npc') { const h = S.head; if (h.size !== 1 || h.dy || h.tilt) o.h = [r2(h.size), r2(h.dy), h.tilt]; }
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
    return { an: z(o.a, 30), von: z(o.v, 30), heads: {},
      S: { who: WHO[o.w] || 'panda', lang: o.l === 'de' ? 'de' : 'en', texts: [0, 1, 2, 3].map(i => z(o.t?.[i], 90)), idleBg: hex(o.i, '#ffffff'), bg: 'meadow', light: LIGHT[o.g] || 'day', motion: MOVE[o.m] || 'forward', speed: num(o.s, .4, 2, 1), petals: o.p !== 0,
        font: FONT[o.f] || 'baloo', textSize: num(o.z, .6, 1.4, 1), accent: hex(o.c, '#93324c'), ty: num(o.y, .4, .8, .6), t1: 3, t2: num(o.d, 2, 15, 6), t3: 4, head: { size: num(h[0], .6, 1.5, 1), dy: num(h[1], -1, 1, 0), tilt: num(h[2], -25, 25, 0) } } };
  }
  return { pack, unpack };
})();
