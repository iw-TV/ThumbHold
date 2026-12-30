/* ThumbHold – Oberfläche. Zeichnen: engine.js, Export: export.js */
(() => {
const $ = i => document.getElementById(i), A = window.ASSETS;
const D = {
 de: { try: 'Mit Daumen testen', make: 'Video erstellen', play: 'Abspielen', pause: 'Pause', pvl: 'Vorschau des Videos', scrubl: 'Zeitpunkt', close: 'Schließen', legal: 'Impressum', aiPic: 'Tiere, Overall und Wiese sind KI-generierte Bilder.', cancel: 'Abbrechen',
  tabs: ['Motiv', 'Szene', 'Texte', 'Ablauf', 'Prompts'], who: 'Wer fliegt?', panda: 'Panda', owl: 'Eule', pig: 'Schwein', npc: 'Dein Kopf', own: 'Eigenes',
  stand: 'Stehend', flying: 'Im Flug', pick: 'Foto wählen', pickP: 'Bild wählen', redo: 'Neu ausschneiden', size: 'Größe', height: 'Höhe', tilt: 'Neigung',
  npcHint: 'Dein Foto bleibt auf diesem Gerät. Ohne zweites Foto wird für den Flug das erste benutzt.', npcEx: 'Beispielkopf, bis du ein Foto wählst.', ownHint: 'Am besten PNG mit transparentem Hintergrund, 3:4. Einfarbiger Hintergrund wird automatisch entfernt. Passende Bild-Prompts findest du unter „Prompts“.',
  startBg: 'Farbe am Start', flyBg: 'Hintergrund im Flug', meadow: 'Wiese', light: 'Licht', day: 'Tag', evening: 'Abend', night: 'Nacht', motion: 'Bewegung', forward: 'Nach vorn', side: 'Seitwärts', calm: 'Ruhig', speed: 'Tempo', petals: 'Blütenblätter fliegen mit', free: 'Eigene Farbe',
  t1: 'Am Start', t2: 'Während des Flugs', t3: 'Zum Schluss', cta: 'Zusatzzeile, z. B. Link', font: 'Schrift', round: 'Rund', clear: 'Klar', hand: 'Handschrift', tsize: 'Textgröße',
  format: 'Format', fps: 'Bilder pro Sekunde', s1: 'Start', s2: 'Flug', s3: 'Schluss', ty: 'Höhe der Daumen', acc: 'Farbe der Daumenfelder', safe: 'Bereiche zeigen, die TikTok und Reels ungefähr verdecken (nur Vorschau)', len: 'Gesamtlänge', sec: 's', dev: 'Dieses Gerät',
  pr: ['Stehend', 'Im Flug', 'Szene', 'Körper'], prA: 'Welches Tier?', prAv: 'Capybara', prS: 'Welche Landschaft?', prSv: 'Blumenwiese mit Holzzaun und Bäumen', prHint: 'In einen Bild-Generator einfügen und das Ergebnis unter „Motiv“ oder „Szene“ laden.', copy: 'Prompt kopieren', copied: 'Kopiert', copyNo: 'Bitte Text markieren und kopieren', tpl: 'Schablone speichern',
  cutH: 'Kopf ausschneiden', oval: 'Oval', free2: 'Freihand', cutOval: 'Foto ziehen, bis der Kopf im Oval sitzt. Das Kinn gehört an den unteren Rand.', cutFree: 'Mit dem Finger einmal um den Kopf fahren. Neu ansetzen beginnt von vorn.', zoom: 'Größe', rot: 'Drehen', cutOk: 'Kopf übernehmen',
  hold: 'Beide Daumen auflegen und halten', holdM: 'Maus oder Leertaste gedrückt halten', exRun: 'Video wird erstellt', exDone: 'Dein Video ist fertig', exErr: 'Das hat nicht geklappt', exInfo: 'Bitte dieses Fenster geöffnet lassen.', exNo: 'Dieser Browser kann keine Videos aufnehmen. Mit aktuellem Chrome, Edge oder Safari geht es.', exFail: 'Beim Erstellen ist ein Fehler aufgetreten. Versuch es noch einmal oder wähle ein kleineres Format.', save: 'Video speichern', saved: 'Gespeichert', saveNo: 'Speichern wurde abgebrochen oder ist hier nicht möglich.', back: 'Zurück', mute: 'Ohne Ton. Musik fügst du direkt in TikTok oder Instagram hinzu.', imgErr: 'Dieses Bild lässt sich nicht öffnen. Bitte JPG, PNG oder WebP nehmen.',
  share: 'Teilen', shH: 'Video teilen', an: 'An', von: 'Von', opt: 'freiwillig', oL: 'Link zum Auspacken', oLp: 'Umschlag öffnen und mitfliegen', oG: 'GIF', oGp: 'für WhatsApp und andere Chats', oV: 'Video (MP4)', oVp: 'für TikTok, Reels und Shorts', oLn: r => `Ohne deine eigenen Bilder, dafür mit ${r}`, nH: 'Deine eigenen Bilder sind nicht im Link', nB: r => `Empfänger sehen stattdessen ${r}. Aus Datensparsamkeit enthält der Link nur Texte und Einstellungen, deine Bilder bleiben auf deinem Gerät.`, nG: 'Mit eigenen Bildern: GIF oder Video', rH: ['Panda im Overall', 'den Panda im Overall'], rA: ['Panda', 'den Panda'], rB: ['Wiese', 'die Wiese'], and: ' und ', lH: 'Dein Link ist fertig', lB: b => `Gültig bis ${b}. Wer den Link hat, kann ihn öffnen.`, lC: 'Link kopieren', lG: 'Link teilen', lT: 'Selbst öffnen', lS: b => `Post für dich, gültig bis ${b}. Der Link ist lang, das gehört so: Der Inhalt steckt darin.`, lQ: 'QR-Code zum Scannen', lQn: 'Für einen QR-Code ist der Link zu lang.', pA: n => 'Post für ' + (n || 'dich'), pV: n => 'von ' + n, pO: 'Umschlag öffnen', pE: 'Dieser Link ist abgelaufen', pX: 'Dieser Link ist unvollständig', pEn: 'Links gelten 24 Stunden. Lass ihn dir noch einmal schicken.', pN: 'Noch einmal', pB: 'Selbst eins bauen', pP: 'Ohne Halten abspielen', gH: 'Dein GIF ist fertig', gR: 'GIF wird erstellt', gN: 'Kürzer und kleiner als das Video, damit es in Chats passt.', saveG: 'GIF speichern',
  def: ['Leg deine Daumen hierhin', 'Gut festhalten!', 'Danke für deine Zeit!', 'Hab einen schönen Tag'] },
 en: { try: 'Try with thumbs', make: 'Create video', play: 'Play', pause: 'Pause', pvl: 'Video preview', scrubl: 'Position', close: 'Close', legal: 'Imprint', aiPic: 'Animals, overall and meadow are AI-generated pictures.', cancel: 'Cancel',
  tabs: ['Animal', 'Scene', 'Texts', 'Timing', 'Prompts'], who: 'Who is flying?', panda: 'Panda', owl: 'Owl', pig: 'Pig', npc: 'Your head', own: 'Custom',
  stand: 'Standing', flying: 'Flying', pick: 'Choose photo', pickP: 'Choose image', redo: 'Cut out again', size: 'Size', height: 'Height', tilt: 'Tilt',
  npcHint: 'Your photo stays on this device. Without a second photo, the first one is used in flight too.', npcEx: 'Sample head until you choose a photo.', ownHint: 'Ideally a PNG with a transparent background, 3:4. A plain background is removed automatically. Matching image prompts are under “Prompts”.',
  startBg: 'Colour at the start', flyBg: 'Background in flight', meadow: 'Meadow', light: 'Light', day: 'Day', evening: 'Evening', night: 'Night', motion: 'Motion', forward: 'Forward', side: 'Sideways', calm: 'Calm', speed: 'Speed', petals: 'Petals fly along', free: 'Custom colour',
  t1: 'At the start', t2: 'During the flight', t3: 'At the end', cta: 'Extra line, e.g. a link', font: 'Typeface', round: 'Round', clear: 'Clear', hand: 'Handwritten', tsize: 'Text size',
  format: 'Format', fps: 'Frames per second', s1: 'Start', s2: 'Flight', s3: 'Ending', ty: 'Thumb height', acc: 'Thumb pad colour', safe: 'Show areas TikTok and Reels roughly cover (preview only)', len: 'Total length', sec: 's', dev: 'This device',
  pr: ['Standing', 'Flying', 'Scene', 'Body'], prA: 'Which animal?', prAv: 'capybara', prS: 'Which landscape?', prSv: 'flower meadow with a wooden fence and trees', prHint: 'Paste into an image generator, then load the result under “Animal” or “Scene”.', copy: 'Copy prompt', copied: 'Copied', copyNo: 'Please select and copy the text', tpl: 'Save template',
  cutH: 'Cut out the head', oval: 'Oval', free2: 'Freehand', cutOval: 'Drag the photo until the head fits the oval. The chin belongs at the bottom edge.', cutFree: 'Trace once around the head with your finger. Starting again resets the outline.', zoom: 'Size', rot: 'Rotate', cutOk: 'Use this head',
  hold: 'Place both thumbs and hold', holdM: 'Hold the mouse button or space bar', exRun: 'Creating your video', exDone: 'Your video is ready', exErr: 'That did not work', exInfo: 'Please keep this window open.', exNo: 'This browser cannot record video. A current Chrome, Edge or Safari can.', exFail: 'Something went wrong while creating the video. Try again or choose a smaller format.', save: 'Save video', saved: 'Saved', saveNo: 'Saving was cancelled or is not possible here.', back: 'Back', mute: 'No sound. Add music directly in TikTok or Instagram.', imgErr: 'This image cannot be opened. Please use JPG, PNG or WebP.',
  share: 'Share', shH: 'Share your video', an: 'To', von: 'From', opt: 'optional', oL: 'Link to unwrap', oLp: 'Open the envelope and fly along', oG: 'GIF', oGp: 'for WhatsApp and other chats', oV: 'Video (MP4)', oVp: 'for TikTok, Reels and Shorts', oLn: r => `Without your own pictures, with ${r} instead`, nH: 'Your own pictures are not in the link', nB: r => `Recipients see ${r} instead. To keep data to a minimum, the link only holds texts and settings. Your pictures stay on your device.`, nG: 'With your pictures: GIF or video', rH: ['the panda in the overall', 'the panda in the overall'], rA: ['the panda', 'the panda'], rB: ['the meadow', 'the meadow'], and: ' and ', lH: 'Your link is ready', lB: b => `Valid until ${b}. Anyone with the link can open it.`, lC: 'Copy link', lG: 'Share link', lT: 'Open it yourself', lS: b => `Mail for you, valid until ${b}. The link is long, that is normal: the content is inside it.`, lQ: 'QR code to scan', lQn: 'The link is too long for a QR code.', pA: n => 'Mail for ' + (n || 'you'), pV: n => 'from ' + n, pO: 'Open envelope', pE: 'This link has expired', pX: 'This link is incomplete', pEn: 'Links are valid for 24 hours. Please ask for a new one.', pN: 'Once more', pB: 'Make your own', pP: 'Play without holding', gH: 'Your GIF is ready', gR: 'Creating your GIF', gN: 'Shorter and smaller than the video so that it fits into chats.', saveG: 'Save GIF',
  def: ['Put your thumbs here', 'Hold on tight!', 'Thanks for your time!', 'Have a lovely day'] }
};
const FORMATS = { '1080x1920': '9:16 in 1080p', '720x1280': '9:16 in 720p', '1080x1350': '4:5 in 1080p' };
const THUMB_Y = { panda: .6, owl: .56, pig: .71, npc: .62, own: .6 };
const SWATCH = ['#ffffff', '#f3efe2', '#dbe6da', '#f4dbe1', '#d5e6ee', '#1d2822'];

/* ---------- Zustand ---------- */
let S = { lang: (navigator.language || 'de').startsWith('de') ? 'de' : 'en', who: 'panda', tab: 0, idleBg: '#ffffff', bg: 'meadow', light: 'day', motion: 'forward', speed: 1, petals: true,
  texts: null, font: 'baloo', textSize: 1, accent: '#93324c', t1: 3, t2: 6, t3: 4, ty: null, format: '1080x1920', fps: 30, safe: false, head: { size: 1, dy: 0, tilt: 0 }, prompt: 0, prA: '', prS: '', an: '', von: '' };
try { const o = JSON.parse(localStorage.getItem('thumbhold') || '{}'); for (const k in S) if (k in o && (S[k] === null || o[k] === null || typeof o[k] === typeof S[k])) S[k] = o[k]; } catch { /* ohne Speicher geht es auch */ }
if (!D[S.lang]) S.lang = 'de'; if (!(S.who in THUMB_Y) || S.who === 'own') S.who = 'panda'; if (S.bg !== 'meadow') S.bg = 'meadow';
if (!(S.format in FORMATS) && S.format !== 'device') S.format = '1080x1920';
const T = k => D[S.lang][k];
const texts = () => S.texts || T('def');
let img = {}, heads = { idle: null, fly: null }, photos = {}, own = { idle: null, fly: null }, ownBg = null, bgN = 0, cfg = null, ready = false;
const persist = () => { try { localStorage.setItem('thumbhold', JSON.stringify(S)); } catch { /* egal */ } };

function dims() {
  if (S.format !== 'device') return S.format.split('x').map(Number);
  const w = Math.min(screen.width, screen.height), h = Math.max(screen.width, screen.height), k = 1080 / w;
  return [1080, Math.min(2400, Math.round(h * k / 2) * 2)];
}
let actorCache = {};
function actors(S, heads) {
  const key = S.who === 'npc' ? JSON.stringify(S.head) + (heads.id || 0) : S.who;
  if (actorCache.key === key) return actorCache.v;
  const pack = (im, paws) => { const a = TH.analyse(im); return { img: im, box: a.box, paws: paws || a.paws }; };
  let v;
  if (S.who === 'npc') {
    const hi = heads.idle || img.headIdle, hf = heads.fly || heads.idle || img.headFly;
    v = { idle: pack(TH.stampHead(img['suit-idle'], hi, TH.NECK.idle, S.head)), fly: pack(TH.stampHead(img['suit-fly'], hf, TH.NECK.fly, S.head), [[112, 490], [745, 455]]) };
  } else if (S.who === 'own' && (own.idle || own.fly)) v = { idle: pack(own.idle || own.fly), fly: pack(own.fly || own.idle) };
  else { const w = S.who === 'own' ? 'panda' : S.who; v = { idle: pack(img[w + '-idle']), fly: pack(img[w + '-fly']) }; }
  actorCache = { key, v }; return v;
}
function config(S, heads) {
  const a = actors(S, heads), t = S.texts || D[S.lang].def;
  return { ...a, idleBg: S.idleBg, bgImg: S.bg === 'own' && ownBg ? ownBg : img['bg-meadow'], bgKey: S.bg + bgN, light: S.light, motion: S.motion, speed: S.speed, petals: S.petals,
    text1: t[0], text2: t[1], text3: t[2], cta: t[3], font: S.font, textSize: S.textSize, accent: S.accent, thumbY: S.ty ?? THUMB_Y[S.who], t1: S.t1, t2: S.t2, t3: S.t3 };
}
function build() { cfg = config(S, heads); }
function change(jump) { if (!ready) return; build(); persist(); if (jump != null) { time = jump; } sizePv(); dirty = true; }

/* ---------- Vorschau ---------- */
const pv = $('cv'), px = pv.getContext('2d');
let time = 0, playing = !matchMedia('(prefers-reduced-motion:reduce)').matches, last = 0, dirty = true, busy = false;
function sizePv() {
  const [W, H] = dims(), v = document.querySelector('.view'), k = Math.min(v.clientWidth / W, v.clientHeight / H), r = Math.min(2, devicePixelRatio || 1);
  const w = Math.round(W * k), h = Math.round(H * k), cw = Math.round(w * r), ch = Math.round(h * r);
  if (pv.width !== cw || pv.height !== ch) { pv.width = cw; pv.height = ch; pv.style.width = w + 'px'; pv.style.height = h + 'px'; dirty = true; }
}
function safeAreas() {
  const W = pv.width, H = pv.height; px.setTransform(1, 0, 0, 1, 0, 0); px.fillStyle = 'rgba(147,50,76,.38)';
  px.fillRect(0, 0, W, H * .07); px.fillRect(0, H * .8, W, H * .2); px.fillRect(W * .87, H * .42, W * .13, H * .38);
}
const fmt = s => s.toLocaleString(S.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (!cfg || busy) return;
  if (!box.hidden) return testFrame(dt);
  const tot = TH.total(cfg); if (playing) { time += dt; if (time >= tot) time = 0; } else if (!dirty) return;
  dirty = false; time = Math.min(time, tot - .001);
  TH.draw(px, pv.width, pv.height, cfg, TH.at(cfg, time)); if (S.safe) safeAreas();
  $('scrub').value = time / tot * 1000; fill($('scrub')); $('clock').textContent = `${fmt(time)} / ${fmt(tot)} ${T('sec')}`;
}
const fill = e => e.style.setProperty('--p', (e.value - e.min) / (e.max - e.min) * 100 + '%');
function setPlay(p) { playing = p; dirty = true; $('playi').setAttribute('d', p ? 'M8 5v14M16 5v14' : 'M7 4.5v15l12-7.5z'); $('play').querySelector('span').textContent = T(p ? 'pause' : 'play'); }
$('play').onclick = () => setPlay(!playing);
$('scrub').oninput = e => { setPlay(false); time = e.target.value / 1000 * TH.total(cfg); };

/* ---------- Fliegen mit echten Daumen: zum Testen und als Post im Umschlag ----------
   Schritte: s0 Umschlag zu, s1 Lasche auf, s2 Karte kommt heraus, s3 Karte offen (Daumen auflegen) */
const box = $('test'), tc = $('tc'), tx = tc.getContext('2d'), ptr = new Map(); let held = 0, idleT = 0, space = false, touch = true, mail = null, auto = false, seen = false, back = null, tcfg = null, timers = [];
function sizeTest() {
  const r = Math.min(2, devicePixelRatio || 1), W = innerWidth, h = innerHeight, w = Math.min(W, Math.round(h * (touch ? .75 : 9 / 16))), ew = Math.min(W * .88, 420, h * .6);
  if (tc.width !== Math.round(w * r) || tc.height !== Math.round(h * r)) { tc.width = Math.round(w * r); tc.height = Math.round(h * r); }
  tc.style.width = w + 'px'; tc.style.height = h + 'px'; box.style.setProperty('--w', ew + 'px'); box.style.setProperty('--s', Math.min(ew * .62 / h, ew * .8 / w));
}
const step = n => { box.className = 'test s' + n; $('pa').inert = n > 0; };
function hint() {
  const open = box.classList.contains('s3'), end = open && seen; $('th').hidden = !open || end || held > 0; $('pp').hidden = !open || end || held > 0 || !mail; $('pend').hidden = !end || !mail;
}
function fresh() { held = 0; idleT = 0; auto = false; seen = false; ptr.clear(); space = false; hint(); }
function openTest(m) {
  back = document.activeElement; mail = m?.S ? m : null; tcfg = mail ? config(mail.S, mail.heads) : cfg; touch = matchMedia('(pointer:coarse)').matches; const t = D[mail ? mail.S.lang : S.lang];
  $('th').textContent = t[touch ? 'hold' : 'holdM']; $('pp').textContent = t.pP; $('pn').textContent = t.pN; $('pb').textContent = t.pB; $('ph').textContent = t.pA(mail?.an); $('pv').textContent = mail?.von ? t.pV(mail.von) : ''; $('pa').textContent = t.pO; $('pmsg').textContent = '';
  step(mail ? 0 : 3); $('tx').hidden = !!mail?.link; sizeTest(); box.hidden = false; fresh(); (mail ? $('pa') : $('tx')).focus();
}
function broken(kind) { const t = T; mail = { link: true, S: null, dead: true }; $('ph').textContent = t(kind === 'expired' ? 'pE' : 'pX'); $('pmsg').textContent = t('pEn'); $('pv').textContent = ''; $('pa').textContent = t('pB'); sizeTest(); step(0); $('tx').hidden = $('th').hidden = $('pp').hidden = $('pend').hidden = true; box.hidden = false; $('pa').focus(); }
function closeTest() { timers.forEach(clearTimeout); box.hidden = true; const m = mail; mail = null; dirty = true; if (m && !m.dead) actorCache = {}; build(); (back?.isConnected && back !== document.body ? back : $('try')).focus(); }
$('pa').onclick = () => {
  if (mail.dead) return own1(); $('tc').focus({ preventScroll: true });
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { step(3); fresh(); return; }
  step(1); timers = [setTimeout(() => step(2), 460), setTimeout(() => { step(3); fresh(); }, 1240)];
};
/* Selbst eins bauen: Namen sind schon getauscht, eigene Einstellungen bleiben */
function own1() { const m = mail; if (m.link) { history.replaceState(null, '', location.pathname + location.search); if (!m.dead) { S.an = m.von; S.von = S.von || m.an; } document.title = 'ThumbHold'; back = $('share'); } closeTest(); persist(); document.body.classList.remove('mail'); sizePv(); }
$('pb').onclick = own1; $('pn').onclick = () => { fresh(); tc.focus({ preventScroll: true }); }; $('pp').onclick = () => { auto = true; };
function testFrame(dt) {
  if (!tcfg || mail?.dead) return; const s3 = box.classList.contains('s3');
  const mid = innerWidth / 2, p = [false, false]; if (s3) { ptr.forEach(q => { if (q.type === 'touch') p[q.x > mid ? 1 : 0] = true; else p[0] = p[1] = true; }); if (space) p[0] = p[1] = true; }
  const on = p[0] && p[1] || auto || (seen && mail), was = held > 0; if (on) held += dt; else { if (held) idleT = 0; held = 0; idleT += dt; }
  if (mail && !seen && held > tcfg.t2 + 2.2) { seen = true; hint(); } if (was !== held > 0) hint();
  TH.draw(tx, tc.width, tc.height, tcfg, { ti: idleT, left: 9, tf: on ? held : -1, to: held > tcfg.t2 ? held - tcfg.t2 : 0, pressed: p });
}
$('try').onclick = () => openTest(); $('tx').onclick = closeTest;
const free = e => !box.classList.contains('s3') || e.target.closest('button');
box.addEventListener('pointerdown', e => { if (free(e)) return; e.preventDefault(); ptr.set(e.pointerId, { type: e.pointerType, x: e.clientX }); try { box.setPointerCapture(e.pointerId); } catch { /* egal */ } });
box.addEventListener('pointermove', e => { const q = ptr.get(e.pointerId); if (q) q.x = e.clientX; });
for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, e => ptr.delete(e.pointerId));
for (const n of ['touchstart', 'touchmove']) box.addEventListener(n, e => { if (!free(e)) e.preventDefault(); }, { passive: false });
box.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (box.hidden) return; if (e.key === 'Escape' && !mail?.link) closeTest(); if (e.key === ' ' && box.classList.contains('s3') && !e.target.closest('button:not(#tx)')) { e.preventDefault(); space = true; } });
addEventListener('keyup', e => { if (e.key === ' ') { if (space) e.preventDefault(); space = false; } });
addEventListener('blur', () => { ptr.clear(); space = false; });

/* ---------- Bausteine ---------- */
const el = (tag, at = {}, ...kids) => { const e = document.createElement(tag); for (const k in at) k === 'on' ? Object.entries(at.on).forEach(([n, f]) => e.addEventListener(n, f)) : k === 'text' ? e.textContent = at.text : e.setAttribute(k, at[k]); e.append(...kids.filter(Boolean)); return e; };
const group = (title, ...k) => el('div', {}, el('h2', { text: title }), ...k);
function seg(label, opts, val, on) {
  const bar = el('i'), w = el('div', { class: 'seg', role: 'group', 'aria-label': label }, bar), bs = opts.map(([v, t]) => el('button', { type: 'button', text: t, 'aria-pressed': v === val, on: { click: () => { bs.forEach((b, i) => b.setAttribute('aria-pressed', opts[i][0] === v)); val = v; pos(); on(v); } } }));
  const pos = () => { const b = bs[opts.findIndex(o => o[0] === val)] || bs[0]; bar.style.width = b.offsetWidth + 'px'; bar.style.translate = b.offsetLeft + 'px 0'; };
  w.append(...bs); bar.style.transition = 'none'; new ResizeObserver(pos).observe(w); requestAnimationFrame(() => { pos(); requestAnimationFrame(() => bar.style.transition = ''); }); return w;
}
function slider(id, label, min, max, step, val, show, on) {
  const o = el('output', { text: show(val) }), r = el('input', { type: 'range', id, min, max, step, on: { input: () => { o.textContent = show(+r.value); fill(r); on(+r.value); } } }); r.value = val; fill(r);
  return el('label', { class: 'f' }, el('span', {}, label, o), r);
}
function colors(label, list, val, on) {
  const w = el('div', { class: 'sw', role: 'group', 'aria-label': label }), names = [];
  const bs = list.map(c => el('button', { type: 'button', 'data-c': c, 'aria-label': c, 'aria-pressed': c === val, on: { click: () => { mark(c); on(c); } } }));
  bs.forEach(b => b.style.setProperty('--c', b.dataset.c));
  const mark = c => bs.forEach((b, i) => b.setAttribute('aria-pressed', list[i] === c));
  const inp = el('input', { type: 'color', value: val, 'aria-label': `${label}: ${T('free')}`, on: { input: e => { mark(e.target.value); on(e.target.value); } } });
  const plus = el('span', { text: '+', 'aria-hidden': 'true' }); w.append(...bs, el('label', { title: T('free') }, plus, inp)); return w;
}
const pickFile = cb => { const f = $('file'); f.value = ''; f.onchange = async () => { if (!f.files[0]) return; const u = URL.createObjectURL(f.files[0]); try { const i = await TH.loadImage(u); const s = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)), c = TH.mk(i.naturalWidth * s, i.naturalHeight * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); await cb(c); } catch (e) { console.warn(e); note(T('imgErr')); } finally { URL.revokeObjectURL(u); } }; f.click(); };
function note(t) { const p = el('p', { class: 'hint', role: 'alert', text: t }); $('panel').firstChild?.prepend(p); $('panel').scrollTop = 0; setTimeout(() => p.remove(), 6000); }
const thumb = (src, n = 112) => { const c = TH.mk(n, n), x = c.getContext('2d'), w = src.naturalWidth || src.width, h = src.naturalHeight || src.height, s = Math.min(n / w, n / h); x.imageSmoothingQuality = 'high'; x.drawImage(src, (n - w * s) / 2, (n - h * s) / 2, w * s, h * s); return c; };

/* Eigenes Tier: einfarbigen Rand entfernen und auf 3:4 einpassen */
function prepOwn(c) {
  const x = c.getContext('2d', { willReadFrequently: true }), w = c.width, h = c.height, im = x.getImageData(0, 0, w, h), d = im.data, at = (i, j) => (j * w + i) * 4;
  const cs = [at(2, 2), at(w - 3, 2), at(2, h - 3), at(w - 3, h - 3)];
  if (cs.every(p => d[p + 3] > 250)) {
    const ref = [0, 1, 2].map(k => cs.reduce((s, p) => s + d[p + k], 0) / 4), near = p => Math.max(Math.abs(d[p] - ref[0]), Math.abs(d[p + 1] - ref[1]), Math.abs(d[p + 2] - ref[2]));
    if (cs.every(p => near(p) < 24)) {
      const seen = new Uint8Array(w * h), st = []; for (let i = 0; i < w; i++) st.push(i, (h - 1) * w + i); for (let j = 0; j < h; j++) st.push(j * w, j * w + w - 1);
      while (st.length) { const q = st.pop(); if (seen[q]) continue; seen[q] = 1; const n = near(q * 4); if (n > 24) continue; d[q * 4 + 3] = n < 9 ? 0 : Math.round((n - 9) / 15 * 255); const i = q % w; if (i) st.push(q - 1); if (i < w - 1) st.push(q + 1); if (q >= w) st.push(q - w); if (q < w * (h - 1)) st.push(q + w); }
      x.putImageData(im, 0, 0);
    }
  }
  const o = TH.mk(TH.SW, TH.SH), s = Math.min(TH.SW / w, TH.SH / h), y = o.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, (TH.SW - w * s) / 2, (TH.SH - h * s) / 2, w * s, h * s); return o;
}

/* ---------- Seiten ---------- */
const pages = [
 () => {
  const sel = id => { S.who = id; S.ty = null; change(); render(); };
  const pics = { panda: img['panda-fly'], owl: img['owl-idle'], pig: img['pig-fly'], npc: TH.stampHead(img['suit-idle'], heads.idle || img.headIdle, TH.NECK.idle, S.head), own: null };
  const g = el('div', { class: 'picks' }); for (const id in pics) { const th = el('span', { class: 'th' }); if (pics[id]) th.append(thumb(pics[id], 180)); else if (own.idle || own.fly) th.append(thumb(own.fly || own.idle, 180)); else th.innerHTML = '<svg class="i"><path d="M12 5v14M5 12h14"/></svg>'; g.append(el('button', { type: 'button', 'aria-pressed': S.who === id, on: { click: () => sel(id) } }, th, T(id))); }
  const out = [group(T('who'), g)];
  const slot = (k, title, pic, sub, fn) => el('button', { type: 'button', class: 'slot', on: { click: fn } }, thumb(pic), el('span', {}, el('b', { text: title }), sub));
  if (S.who === 'npc') {
    const go = k => pickFile(c => openCut(c, k));
    out.push(el('div', { class: 'two' }, slot('idle', T('stand'), heads.idle || img.headIdle, T('pick'), () => go('idle')), slot('fly', T('flying'), heads.fly || heads.idle || img.headFly, T('pick'), () => go('fly'))), el('p', { class: 'hint', text: (heads.idle || heads.fly ? '' : T('npcEx') + ' ') + T('npcHint') }));
    const h = (k, l, a, b, st, sh) => slider('h-' + k, T(l), a, b, st, S.head[k], sh, v => { S.head[k] = v; change(); });
    out.push(el('div', { class: 'two' }, h('size', 'size', .6, 1.5, .02, v => Math.round(v * 100) + ' %'), h('dy', 'height', -1, 1, .02, v => Math.round(-v * 100)), h('tilt', 'tilt', -25, 25, 1, v => v + '°')));
  }
  if (S.who === 'own') {
    const go = k => pickFile(c => { own[k] = prepOwn(c); actorCache = {}; change(k === 'fly' ? S.t1 + 1 : 0); render(); });
    out.push(el('div', { class: 'two' }, slot('idle', T('stand'), own.idle || own.fly || img['panda-idle'], T('pickP'), () => go('idle')), slot('fly', T('flying'), own.fly || own.idle || img['panda-fly'], T('pickP'), () => go('fly'))), el('p', { class: 'hint', text: T('ownHint') }));
  }
  if (S.who !== 'own') out.push(el('p', { class: 'hint', text: T('aiPic') }));
  return out;
 },
 () => {
  const fly = () => { if (time < S.t1 + .6 || time > S.t1 + S.t2) return S.t1 + 1; return null; };
  const g = el('div', { class: 'picks' }), cell = (id, t, pic, fn) => { const th = el('span', { class: 'th cover' }); if (pic) th.append(el('img', { src: pic, alt: '' })); else th.innerHTML = '<svg class="i"><path d="M12 5v14M5 12h14"/></svg>'; g.append(el('button', { type: 'button', 'aria-pressed': S.bg === id, on: { click: fn } }, th, t)); };
  cell('meadow', T('meadow'), A['bg-meadow'], () => { S.bg = 'meadow'; change(fly()); render(); });
  cell('own', T('own'), ownBg ? ownBg.url : null, () => { const again = S.bg === 'own' || !ownBg; if (again) pickFile(c => { ownBg = c; ownBg.url = thumbUrl(c); bgN++; S.bg = 'own'; change(fly()); render(); }); else { S.bg = 'own'; change(fly()); render(); } });
  const pet = el('input', { type: 'checkbox', id: 'petals', on: { change: e => { S.petals = e.target.checked; change(fly()); } } }); pet.checked = S.petals;
  return [group(T('flyBg'), g), group(T('light'), seg(T('light'), ['day', 'evening', 'night'].map(k => [k, T(k)]), S.light, v => { S.light = v; change(fly()); })),
   group(T('motion'), seg(T('motion'), ['forward', 'side', 'calm'].map(k => [k, T(k)]), S.motion, v => { S.motion = v; change(fly()); })),
   slider('speed', T('speed'), .4, 2, .05, S.speed, v => Math.round(v * 100) + ' %', v => { S.speed = v; change(fly()); }), el('label', { class: 'chk' }, pet, T('petals')),
   group(T('startBg'), colors(T('startBg'), SWATCH, S.idleBg, v => { S.idleBg = v; change(0); }))];
 },
 () => {
  const ta = (i, k, when) => { const f = el('textarea', { id: 'txt' + i, rows: 2, maxlength: 90, on: { input: e => { S.texts = [...texts()]; S.texts[i] = e.target.value; change(when()); }, focus: () => { change(when()); } } }); f.value = texts()[i]; return el('label', { class: 'f' }, el('span', { text: T(k) }), f); };
  const st = () => { setPlay(false); return 1.2; }, fl = () => { setPlay(false); return S.t1 + 1.6; }, en = () => { setPlay(false); return S.t1 + S.t2 + 2; };
  return [el('div', { class: 'two' }, ta(0, 't1', st), ta(1, 't2', fl), ta(2, 't3', en), ta(3, 'cta', en)),
   group(T('font'), seg(T('font'), [['baloo', T('round')], ['onest', T('clear')], ['caveat', T('hand')]], S.font, v => { S.font = v; change(); })),
   slider('tsize', T('tsize'), .6, 1.4, .05, S.textSize, v => Math.round(v * 100) + ' %', v => { S.textSize = v; change(); })];
 },
 () => {
  const sum = el('output'), upd = () => sum.textContent = fmt(S.t1 + S.t2 + S.t3) + ' ' + T('sec'); upd();
  const sec = (k, l, a, b) => slider(k, T(l), a, b, .5, S[k], v => fmt(v) + ' ' + T('sec'), v => { S[k] = v; upd(); change(); });
  const f = el('select', { id: 'format', on: { change: e => { S.format = e.target.value; change(); } } }); for (const k in FORMATS) f.append(el('option', { value: k, text: FORMATS[k] })); f.append(el('option', { value: 'device', text: T('dev') })); f.value = S.format;
  const sf = el('input', { type: 'checkbox', id: 'safe', on: { change: e => { S.safe = e.target.checked; change(); } } }); sf.checked = S.safe;
  return [el('div', { class: 'two' }, el('label', { class: 'f' }, el('span', { text: T('format') }), f), el('div', { class: 'f' }, el('span', { text: T('fps') }), seg(T('fps'), [[30, '30'], [60, '60']], S.fps, v => { S.fps = v; persist(); })),
    sec('t1', 's1', 1, 8), sec('t2', 's2', 2, 15), sec('t3', 's3', 1.5, 10), el('div', { class: 'f' }, el('span', { text: T('len') }), sum)),
   slider('ty', T('ty'), .4, .8, .01, S.ty ?? THUMB_Y[S.who], v => Math.round((1 - v) * 100) + ' %', v => { S.ty = v; change(); }),
   group(T('acc'), colors(T('acc'), ['#93324c', '#4f7a5c', '#e8b23a', '#2f6f86', '#1d2822'], S.accent, v => { S.accent = v; change(1); })), el('label', { class: 'chk' }, sf, T('safe'))];
 },
 () => {
  const pre = el('pre', { tabindex: 0 }), keys = ['idle', 'fly', 'scene', 'body'];
  const a = el('input', { type: 'text', id: 'pra', placeholder: T('prAv'), on: { input: e => { S.prA = e.target.value; show(); } } }), s = el('input', { type: 'text', id: 'prs', placeholder: T('prSv'), on: { input: e => { S.prS = e.target.value; show(); } } }); a.value = S.prA; s.value = S.prS;
  const fa = el('label', { class: 'f' }, el('span', { text: T('prA') }), a), fs = el('label', { class: 'f' }, el('span', { text: T('prS') }), s), tp = el('button', { type: 'button', class: 'btn', text: T('tpl'), on: { click: saveTemplate } });
  const show = () => { fa.hidden = S.prompt > 1; fs.hidden = S.prompt !== 2; tp.hidden = S.prompt === 2; pre.textContent = THPrompts[keys[S.prompt]](S.prA.trim() || 'capybara', S.prS.trim() || D.en.prSv); persist(); }; show();
  const cp = el('button', { type: 'button', class: 'btn pri', text: T('copy'), on: { click: async () => { try { await navigator.clipboard.writeText(pre.textContent); cp.textContent = T('copied'); } catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); cp.textContent = document.execCommand('copy') ? T('copied') : T('copyNo'); } setTimeout(() => cp.textContent = T('copy'), 2500); } } });
  return [seg('Prompt', T('pr').map((t, i) => [i, t]), S.prompt, v => { S.prompt = v; show(); }), fa, fs, el('p', { class: 'hint', text: T('prHint') }), el('div', { class: 'row' }, tp, cp), pre];
 }
];
const thumbUrl = c => thumbCover(c).toDataURL('image/jpeg', .8);
const thumbCover = c => { const o = TH.mk(160, 180), s = Math.max(160 / c.width, 180 / c.height); o.getContext('2d').drawImage(c, (160 - c.width * s) / 2, (180 - c.height * s) / 2, c.width * s, c.height * s); return o; };
function render() { const p = $('panel'), top = p.scrollTop; p.replaceChildren(el('section', { role: 'tabpanel', 'aria-label': T('tabs')[S.tab] }, ...pages[S.tab]())); p.scrollTop = top; }

const ICON = ['M12 21c-4.5 0-7-2.4-7-5.2C5 13 8.500 11 12 11s7 2 7 4.800C19 18.600 16.500 21 12 21zM5 9.500v-2M9.500 6V4M14.500 6V4M19 9.500v-2', 'M3 18l6-8 4 5 3-3.500 5 6.500zM16.500 7.500h.01', 'M5 7V5h14v2M12 5v14M9 19h6', 'M12 7v5l3.500 2M12 3a9 9 0 100 18 9 9 0 000-18z', 'M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5'];
function tabs() {
  const n = $('tabs'), ink = el('span', { class: 'ink' });
  n.replaceChildren(ink, ...T('tabs').map((t, i) => { const b = el('button', { type: 'button', role: 'tab', 'aria-selected': i === S.tab, tabindex: i === S.tab ? 0 : -1, on: { click: () => go(i) } }); b.innerHTML = `<svg class="i"><path d="${ICON[i]}"/></svg>`; b.append(t); return b; }));
  ink.style.translate = S.tab * 100 + '% 0';
}
function go(i) { if (i < 0 || i > 4 || i === S.tab) return; S.tab = i; persist(); const n = $('tabs'); [...n.querySelectorAll('button')].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); n.firstChild.style.translate = i * 100 + '% 0'; $('panel').scrollTop = 0; render(); }
$('tabs').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { go(S.tab + d); $('tabs').querySelectorAll('button')[S.tab].focus(); } });
let sx = null; $('panel').addEventListener('touchstart', e => { sx = e.touches.length === 1 && !e.target.closest('input,textarea,select,pre') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
$('panel').addEventListener('touchend', e => { if (!sx) return; const dx = e.changedTouches[0].clientX - sx[0], dy = e.changedTouches[0].clientY - sx[1]; sx = null; if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) go(S.tab + (dx < 0 ? 1 : -1)); });

function lang(l) {
  S.lang = l; document.documentElement.lang = l; $('de').setAttribute('aria-pressed', l === 'de'); $('en').setAttribute('aria-pressed', l === 'en');
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = T(e.dataset.i)); document.querySelectorAll('[data-al]').forEach(e => e.setAttribute('aria-label', T(e.dataset.al)));
  $('legal').href = 'legal.html#' + l; $('legal').hidden = !!window.claude;
  setPlay(playing); tabs(); if (ready) { render(); change(); }
}
$('de').onclick = () => lang('de'); $('en').onclick = () => lang('en');

/* ---------- Kopf ausschneiden ---------- */
const cc = $('cut'), cx = cc.getContext('2d'); let C = null;
const OV = { x: 400, y: 390, rx: 235, ry: 310 };
function openCut(c, slot) { C = { c, slot, mode: 'oval', x: 400, y: 400, z: Math.max(800 / c.width, 800 / c.height), r: 0, pts: [], p: new Map() }; C.base = C.z; $('cutmode').replaceChildren(seg(T('cutH'), [['oval', T('oval')], ['free', T('free2')]], 'oval', v => { C.mode = v; C.pts = []; cutUi(); })); cutUi(); $('dcut').showModal(); }
function cutUi() { $('cuthint').textContent = T(C.mode === 'oval' ? 'cutOval' : 'cutFree'); $('cz').value = C.z / C.base * 100; $('cr').value = C.r; fill($('cz')); fill($('cr')); $('cutok').disabled = C.mode === 'free' && C.pts.length < 12; drawCut(); }
function photo(x) { x.save(); x.translate(C.x, C.y); x.rotate(C.r * Math.PI / 180); x.scale(C.z, C.z); x.drawImage(C.c, -C.c.width / 2, -C.c.height / 2); x.restore(); }
const oval = () => Array.from({ length: 90 }, (_, i) => { const a = i / 45 * Math.PI, s = Math.sin(a); return [OV.x + Math.cos(a) * OV.rx * (s > 0 ? 1 - .14 * s * s : 1), OV.y + s * OV.ry]; });
function drawCut() {
  cx.clearRect(0, 0, 800, 800); photo(cx); const p = C.mode === 'oval' ? oval() : C.pts;
  const path = () => p.forEach((q, i) => cx[i ? 'lineTo' : 'moveTo'](...q));
  if (C.mode === 'oval' || (C.done && p.length > 11)) { cx.fillStyle = 'rgba(16,23,19,.62)'; cx.beginPath(); cx.rect(0, 0, 800, 800); path(); cx.closePath(); cx.fill('evenodd'); }
  if (p.length) for (const [w, s] of [[9, '#1d2822'], [5, '#fff']]) { cx.beginPath(); path(); if (C.mode === 'oval' || C.done) cx.closePath(); cx.lineWidth = w; cx.strokeStyle = s; cx.lineJoin = 'round'; cx.stroke(); }
}
const pos = e => { const r = cc.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 800, (e.clientY - r.top) / r.height * 800]; };
cc.addEventListener('pointerdown', e => { e.preventDefault(); try { cc.setPointerCapture(e.pointerId); } catch { /* egal */ } if (C.mode === 'free' && C.p.size === 0) { C.pts = [pos(e)]; C.done = false; } C.p.set(e.pointerId, pos(e)); });
cc.addEventListener('pointermove', e => {
  if (!C || !C.p.has(e.pointerId)) return; const q = pos(e), o = C.p.get(e.pointerId);
  if (C.mode === 'free') { const l = C.pts.at(-1); if (Math.hypot(q[0] - l[0], q[1] - l[1]) > 5) C.pts.push(q); }
  else if (C.p.size === 1) { C.x += q[0] - o[0]; C.y += q[1] - o[1]; }
  else { const b = [...C.p].find(([k]) => k !== e.pointerId)[1], d0 = Math.hypot(o[0] - b[0], o[1] - b[1]), d1 = Math.hypot(q[0] - b[0], q[1] - b[1]); zoom(TH.clamp(C.z * d1 / Math.max(1, d0), C.base * .2, C.base * 6), b[0], b[1]); }
  C.p.set(e.pointerId, q); cutUi();
});
const zoom = (z, ox = OV.x, oy = OV.y) => { const k = z / C.z; C.x = ox + (C.x - ox) * k; C.y = oy + (C.y - oy) * k; C.z = z; };
for (const n of ['pointerup', 'pointercancel']) cc.addEventListener(n, e => { if (!C) return; C.p.delete(e.pointerId); if (C.mode === 'free') { C.done = true; cutUi(); } });
cc.addEventListener('wheel', e => { e.preventDefault(); if (C.mode === 'oval') { zoom(TH.clamp(C.z * Math.exp(-e.deltaY * .0015), C.base * .2, C.base * 6)); cutUi(); } }, { passive: false });
const moved = () => { if (C.mode === 'free') { C.pts = []; C.done = false; } cutUi(); };
$('cz').oninput = e => { zoom(C.base * e.target.value / 100); moved(); }; $('cr').oninput = e => { C.r = +e.target.value; moved(); };
$('cutx').onclick = () => $('dcut').close();
$('cutok').onclick = () => { const q = 2, f = TH.mk(800 * q, 800 * q), x = f.getContext('2d'); x.scale(q, q); x.imageSmoothingQuality = 'high'; photo(x); heads.id = (heads.id || 0) + 1; heads[C.slot] = TH.cutHead(f, (C.mode === 'oval' ? oval() : C.pts).map(p => [p[0] * q, p[1] * q]), 4); actorCache = {}; $('dcut').close(); change(C.slot === 'fly' ? S.t1 + 1 : 0); render(); };

/* ---------- Speichern ---------- */
const dl = window.claude?.use ? window.claude.use('downloads').catch(() => null) : null;
async function saveFile(blob, filename) {
  if (dl) { const d = await dl; if (d) { await d.save({ filename, data: blob }); return; } throw new Error('unavailable'); }
  const f = new File([blob], filename, { type: blob.type });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] });
  const a = el('a', { href: URL.createObjectURL(blob), download: filename }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function saveTemplate() {
  const c = TH.mk(864, 1152), x = c.getContext('2d'), fly = S.prompt !== 0; x.fillStyle = '#fff'; x.fillRect(0, 0, 864, 1152); x.strokeStyle = '#93324c'; x.fillStyle = '#1d2822'; x.lineWidth = 4; x.setLineDash([16, 12]);
  x.strokeRect(40, 180, 784, 820); x.setLineDash([]); x.textAlign = 'center'; x.font = '600 30px "TH Onest",sans-serif'; x.fillText('864 x 1152 px, 3:4, transparent', 432, 90); x.fillText(fly ? 'whole body inside the frame' : 'standing, centred', 432, 150);
  if (fly) { for (const [px, t] of [[125, 'left paw'], [739, 'right paw']]) { x.beginPath(); x.arc(px, 500, 85, 0, 7); x.stroke(); x.font = '600 26px "TH Onest",sans-serif'; x.fillText(t, px, 509); } x.beginPath(); x.ellipse(432, 420, 170, 190, 0, 0, 7); x.stroke(); x.fillText('head', 432, 430); x.beginPath(); x.ellipse(432, 780, 150, 190, 0, 0, 7); x.stroke(); x.fillText('body', 432, 790); }
  else { x.beginPath(); x.ellipse(432, 430, 190, 210, 0, 0, 7); x.stroke(); x.fillText('head', 432, 440); x.beginPath(); x.ellipse(432, 800, 180, 180, 0, 0, 7); x.stroke(); x.fillText('body', 432, 810); x.beginPath(); x.moveTo(200, 985); x.lineTo(664, 985); x.stroke(); }
  c.toBlob(b => saveFile(b, fly ? 'thumbhold-template-flying.png' : 'thumbhold-template-standing.png').catch(e => { if (e.name !== 'AbortError' && e.code !== 'declined') note(T('saveNo')); }), 'image/png');
}
let ab = null, res = null, url = null, lk = null;
const SITE = 'https://iw-tv.github.io/ThumbHold/';
const pane = (n, h) => { for (const k of ['pick', 'run', 'done', 'lk']) $('p-' + k).hidden = k !== n; $('exh').textContent = h; };
const dex = $('dex');
/* Eigene Bilder kommen nie in den Link. Was die Empfänger stattdessen sehen: k 0 = Kurzform, 1 = im Satz */
const ownHead = () => S.who === 'npc' && !!(heads.idle || heads.fly);
const instead = k => [ownHead() && 'rH', S.who === 'own' && (own.idle || own.fly) && 'rA', S.bg === 'own' && ownBg && 'rB'].filter(Boolean).map(x => T(x)[k]).join(T('and'));
$('share').onclick = () => { pane('pick', T('shH')); $('san').value = S.an; $('svon').value = S.von; const no = instead(0); $('oLp').textContent = no ? T('oLn')(no) : T('oLp'); dex.showModal(); };
$('san').oninput = e => { S.an = e.target.value; persist(); }; $('svon').oninput = e => { S.von = e.target.value; persist(); };
async function link() {
  const no = instead(1), { key, till } = await THLink.pack(ownHead() ? { ...S, head: { size: 1, dy: 0, tilt: 0 } } : S, texts(), cfg.thumbY);
  const base = !window.claude && /^http/.test(location.protocol) ? location.origin + location.pathname.replace(/[^/]*$/, '') : SITE, u = base + 'p/#' + key;
  lk = { u, key, till: new Date(till).toLocaleString(S.lang === 'de' ? 'de-DE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) };
  $('lu').value = u; $('lb').textContent = T('lB')(lk.till); $('lno').hidden = !no; $('lnb').textContent = T('nB')(no); $('ls').textContent = '';
  const q = $('qr'), fits = u.length <= 1100; q.hidden = !fits; $('lqn').hidden = fits;
  if (fits) { const g = qrcode(0, 'L'); g.addData(u); g.make(); const n = g.getModuleCount(), k = Math.max(3, Math.floor(720 / (n + 8))), x = q.getContext('2d'); q.width = q.height = (n + 8) * k; x.fillStyle = '#fff'; x.fillRect(0, 0, q.width, q.height); x.fillStyle = '#1d2822'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (g.isDark(i, j)) x.fillRect((j + 4) * k, (i + 4) * k, k, k); }
  let can = false; try { can = !window.claude && !!navigator.share && matchMedia('(pointer:coarse)').matches; } catch { /* egal */ }
  $('lg').hidden = !can; $('lc').classList.toggle('pri', !can); pane('lk', T('lH'));
}
$('oL').onclick = link;
$('lc').onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(lk.u); ok = true; } catch { $('lu').select(); ok = document.execCommand('copy'); } $('ls').textContent = T(ok ? 'copied' : 'copyNo'); };
$('lg').onclick = async () => { try { await navigator.share({ text: T('lS')(lk.till), url: lk.u }); } catch (e) { if (e.name !== 'AbortError') $('ls').textContent = T('copyNo'); } };
$('lt').onclick = async () => { const m = await THLink.unpack(lk.key); dex.close(); openTest(m); };
async function make(kind) {
  const [W, H] = dims(), gif = kind === 'gif'; pane('run', T(gif ? 'gR' : 'exRun')); $('exbar').style.width = 0; $('exinfo').textContent = (gif ? '' : `${W} × ${H}, ${S.fps} fps. `) + T('exInfo'); $('exx').focus();
  busy = true; ab = new AbortController(); res = null; let lock = null; try { lock = await navigator.wakeLock?.request('screen'); } catch { /* egal */ }
  const snap = { ...cfg }, on = p => $('exbar').style.width = p * 100 + '%', v = $('exv'), g = $('exg');
  try {
    res = await (gif ? THGif(snap, W, H, on, ab.signal) : THExport(snap, W, H, S.fps, on, ab.signal));
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(res.blob); v.hidden = gif; g.hidden = !gif; if (gif) g.src = url; else { v.src = url; v.play().catch(() => {}); }
    pane('done', T(gif ? 'gH' : 'exDone')); $('exnote').textContent = `${res.ext.toUpperCase()}, ${(res.blob.size / 1e6).toLocaleString(S.lang, { maximumFractionDigits: 1 })} MB. ${T(gif ? 'gN' : 'mute')}`; $('exs').textContent = T(gif ? 'saveG' : 'save'); $('exs').hidden = false; $('exs').focus();
  } catch (e) {
    if (e.name === 'AbortError') pane('pick', T('shH')); else { console.error(e); v.hidden = g.hidden = $('exs').hidden = true; pane('done', T('exErr')); $('exnote').textContent = T(e.message === 'unsupported' ? 'exNo' : 'exFail'); }
  } finally { busy = false; dirty = true; lock?.release?.().catch(() => {}); }
}
$('oG').onclick = () => make('gif'); $('oV').onclick = () => make('mp4'); $('exx').onclick = () => ab.abort();
document.querySelectorAll('.zur').forEach(b => b.onclick = () => { $('exv').pause(); pane('pick', T('shH')); }); $('dx').onclick = () => { if (busy) ab.abort(); dex.close(); };
dex.addEventListener('cancel', e => { if (busy) { e.preventDefault(); ab.abort(); } }); dex.addEventListener('close', () => $('exv').pause());
$('exs').onclick = async () => { const b = $('exs'), was = b.textContent; try { await saveFile(res.blob, `thumbhold-${S.who}.${res.ext}`); b.textContent = T('saved'); setTimeout(() => b.textContent = was, 2500); } catch (e) { if (e.name === 'AbortError' || e.code === 'declined') return; $('exnote').textContent = T('saveNo'); } };

/* ---------- Start ---------- */
const inLink = () => (/^#k=(.+)$/.exec(location.hash) || [])[1];
(async () => {
  if (inLink()) document.body.classList.add('mail');
  lang(S.lang);
  const fonts = [['TH Baloo', 'baloo', 800], ['TH Caveat', 'caveat', 700], ...[400, 600, 800].map(w => ['TH Onest', 'onest-' + w, w])];
  await Promise.all([...fonts.map(async ([n, k, w]) => { try { document.fonts.add(await new FontFace(n, `url(${A[k]})`, { weight: String(w) }).load()); } catch (e) { console.warn(e); } }),
    ...Object.keys(A).filter(k => A[k].startsWith('data:image')).map(async k => { img[k] = await TH.loadImage(A[k]); })]);
  img.headIdle = TH.cutHead(img['panda-idle'], [[145, 235], [555, 235], [560, 400], [528, 480], [470, 545], [400, 582], [350, 588], [290, 575], [225, 525], [185, 470], [145, 415]]);
  img.headFly = TH.cutHead(img['panda-fly'], [[215, 190], [660, 190], [660, 360], [628, 440], [560, 490], [495, 540], [432, 554], [368, 540], [305, 490], [245, 445], [212, 360]]);
  const seal = $('seal').getContext('2d'); seal.translate(-13.5, 0); TH.zone(seal, 900, 90, { thumbY: 1, accent: '#93324c' }, 0, 0, true);
  ready = true; build(); render(); sizePv(); new ResizeObserver(sizePv).observe(document.querySelector('.view')); addEventListener('resize', () => { if (!box.hidden) sizeTest(); });
  const open = async () => { const k = inLink(); if (!k) return; try { const m = await THLink.unpack(k); m.link = true; document.documentElement.lang = m.S.lang; document.title = D[m.S.lang].pA(m.an); openTest(m); } catch (e) { broken(e.message); } };
  await open(); addEventListener('hashchange', open);
  requestAnimationFrame(loop);
})();
window.TH.app = { get cfg() { return cfg; }, S, seek: t => { setPlay(false); time = t; dirty = true; } };   // für Tests
})();
