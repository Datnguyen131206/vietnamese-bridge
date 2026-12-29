/* Loads the site's videos so they play and can be sought on any host.
 *
 * Cloudflare's static hosting ignores byte-range requests: it answers with the
 * whole file. Without ranges Safari will not play a video at all, and Chrome
 * cannot jump to a part it has not downloaded. So we ask for two bytes first:
 *   206 -> the host supports ranges, play the file directly;
 *   200 -> this reply already is the whole file, so keep it and play it from memory.
 */
(function () {
  'use strict';
  var jobs = {}; // url -> { done: Promise<src>, part: 0..1, watch: [fn] }

  function read(res, job) {
    var total = +res.headers.get('content-length') || 0;
    if (!res.body || !res.body.getReader) return res.blob();
    var reader = res.body.getReader(), parts = [], got = 0;
    return reader.read().then(function next(r) {
      if (r.done) return new Blob(parts, { type: res.headers.get('content-type') || 'video/mp4' });
      parts.push(r.value);
      got += r.value.length;
      if (total) { job.part = Math.min(1, got / total); job.watch.forEach(function (f) { f(job.part); }); }
      return reader.read().then(next);
    });
  }

  // Resolves to something to put in <video src>. onProgress gets 0..1.
  function load(url, onProgress) {
    var job = jobs[url];
    if (!job) {
      job = jobs[url] = { part: 0, watch: [] };
      job.done = fetch(url, { headers: { Range: 'bytes=0-1' } }).then(function (res) {
        if (res.status === 206) { if (res.body) res.body.cancel(); return url; }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return read(res, job).then(function (b) { return URL.createObjectURL(b); });
      }).catch(function () { delete jobs[url]; return url; }); // let the browser try by itself
    }
    if (onProgress) { job.watch.push(onProgress); onProgress(job.part); }
    return job.done;
  }

  function saving() { var c = navigator.connection; return !!(c && c.saveData); }

  // Silent looping background video. It waits for the page to finish loading, so
  // it never competes with the text and pictures; the poster shows until then.
  function background(v, url) {
    if (!v || v._siteVideo) return;
    v._siteVideo = true;
    v.muted = v.defaultMuted = true;
    v.loop = v.playsInline = true;
    if (saving()) return;
    var play = function () {
      if (!v.isConnected || !v.paused) return;
      var p = v.play();
      // some phones only allow playback after a touch (low power mode)
      if (p && p.catch) p.catch(function () { window.addEventListener('pointerdown', play, { once: true }); });
    };
    var start = function () {
      load(url).then(function (src) { if (v.isConnected) { v.src = src; play(); } });
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }

  window.siteVideo = { load: load, background: background, saving: saving };
})();
