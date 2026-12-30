/* Video-Export.
   1. Wahl: WebCodecs – rechnet jedes Bild einzeln, daher kein Ruckeln, echtes MP4 (H.264).
   2. Wahl: MediaRecorder – nimmt den Canvas in Echtzeit auf (MP4 oder WebM, je nach Browser). */
window.THExport = async function (cfg, W, H, fps, onProgress, signal) {
  const c = TH.mk(W, H), x = c.getContext('2d'), dur = TH.total(cfg), n = Math.round(dur * fps);
  const stop = () => { if (signal.aborted) throw new DOMException('aborted', 'AbortError'); };
  const rate = Math.round(W * H * fps * .16);

  if (window.VideoEncoder && window.VideoFrame) {
    let conf = null;
    for (const codec of ['avc1.64002a', 'avc1.4d002a', 'avc1.42002a', 'avc1.640033', 'avc1.42001f']) {
      const k = { codec, width: W, height: H, bitrate: rate, framerate: fps };
      try { if ((await VideoEncoder.isConfigSupported(k)).supported) { conf = k; break; } } catch { /* nächster */ }
    }
    if (conf) try {
      const mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: W, height: H, frameRate: fps }, fastStart: 'in-memory' });
      let err = null;
      const enc = new VideoEncoder({ output: (ch, m) => mux.addVideoChunk(ch, m), error: e => { err = e; } });
      try {
        enc.configure(conf);
        for (let i = 0; i < n; i++) {
          stop(); if (err) throw err;
          TH.draw(x, W, H, cfg, TH.at(cfg, i / fps));
          const f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
          enc.encode(f, { keyFrame: i % (fps * 2) === 0 }); f.close();
          onProgress((i + 1) / n);
          do await new Promise(r => setTimeout(r)); while (enc.encodeQueueSize > 4 && !err && !signal.aborted);
        }
        await enc.flush(); if (err) throw err;
      } finally { if (enc.state !== 'closed') enc.close(); }
      mux.finalize();
      return { blob: new Blob([mux.target.buffer], { type: 'video/mp4' }), ext: 'mp4' };
    } catch (e) { if (e.name === 'AbortError') throw e; console.warn('WebCodecs fehlgeschlagen, nehme MediaRecorder', e); }
  }

  if (!window.MediaRecorder || !c.captureStream) throw new Error('unsupported');
  const mime = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m));
  if (!mime) throw new Error('unsupported');
  TH.draw(x, W, H, cfg, TH.at(cfg, 0));
  const stream = c.captureStream(fps), rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: rate }), parts = [];
  rec.ondataavailable = e => e.data.size && parts.push(e.data);
  const done = new Promise((ok, no) => { rec.onstop = ok; rec.onerror = e => no(e.error || new Error('recorder')); });
  rec.start(500); const t0 = performance.now();
  try {
    for (;;) {
      stop(); const t = (performance.now() - t0) / 1000; if (t >= dur) break;
      TH.draw(x, W, H, cfg, TH.at(cfg, t)); onProgress(t / dur);
      await new Promise(r => requestAnimationFrame(r));
    }
  } finally { if (rec.state !== 'inactive') rec.stop(); }
  await done; stream.getTracks().forEach(t => t.stop());
  return { blob: new Blob(parts, { type: mime.split(';')[0] }), ext: mime.includes('mp4') ? 'mp4' : 'webm' };
};
