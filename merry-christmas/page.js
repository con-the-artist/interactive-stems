/* contheartist.com/merry-christmas
   The Squarespace page only loads this file (Page settings > Advanced). Edit the words here.
   Uses the site-wide "ct-" styles from the Squarespace header code. */
(function () {
  if (window.self !== window.top || document.getElementById('xm')) return;
  var SONG = 'https://www.dropbox.com/scl/fi/zsfqwjsqw8j8izyxkwqbg/HMD-Acoustic-_Mix01.mp3?rlkey=ng4kd2mtxvv2r17fn7pbe31nn&raw=1';
  var PRESAVE = 'https://lnk.to/acousticbreakup';
  var ART = 'https://con-the-artist.github.io/interactive-stems/link/art/';
  var OUT = Date.now() >= Date.parse('2027-01-22T00:00:00-05:00'); /* EP release day, Toronto */
  var SECS = 244;
  /* loudness of the song, drawn as bars */
  var PEAKS = [.01,.39,.37,.38,.42,.32,.33,.4,.35,.33,.36,.32,.32,.56,.53,.52,.51,.44,.42,.49,.57,.5,.4,.65,.49,.41,.64,.8,.71,.62,.7,.78,.62,.7,.78,.57,.29,.19,.31,.66,.7,.81,.64,.75,.67,.44,.68,.63,.44,.24,.19,.39,.9,.75,.78,.37,.27,.28,.76,.77,.73,.44,.81,.76,.93,.9,.89,.89,.76,.65,.94,.97,.85,.97,.6,1,.83,.81,.95,.88,.86,.47,.81,.91,.83,.94,.82,.73,.83,.8,.56,.53,.67,.62,.87,.95,.9,.58,.95,.58,.45,.36,.76,.7,.71,.71,.71,.65,.64,.6,.72,.54,.2,.25,.49,.9,.68,.78,.68,.82,.62,.74,.84,.59,.37,.29,.84,.76,.77,.78,.7,.75,.32,.89,.82,.76,.71,.83,.58,.84,.83,.72,.75,.78,.64,.74,.73,.69,.85,.78,.77,.76,.93,.83,.91,.86,.73,.49,.92,.93,.86,.9,.53,1,.87,.83,.94,.89,.82,.57,.82,.88,.84,.88,.71,.7,.8,.79,.54,.54,.64,.57,.89,.91,.88,.58,.93,.59,.81,.81,.61,.54,.53,.56,.78,.86,.97,.86,.73,.98,.49,.4,.58,.52,.52,.6,.46,.37,.52,.59,.5,.57,.55,.44,.43,.61,.55,.51,.57,.41,.35,.64,.59,.5,.65,.52,.43,.32,.07,.04,.03,.03,.01,.01];

  var css = [
    '#xm{background:var(--ct-paper);overflow:hidden}',
    '#xm .xm-hero{padding:72px 48px 88px;text-align:center}',
    '#xm .xm-hero h1{font-size:clamp(50px,13vw,190px)!important;color:#fff;margin:18px 0 0}',
    '#xm .xm-hero .ct-hand{font-size:clamp(38px,5vw,60px);margin-top:28px;transform:rotate(-3deg)}',
    '#xm .xm-snow i{position:absolute;top:-12px;border-radius:50%;background:#fff;opacity:.85;animation:xm-fall linear infinite}',
    '@keyframes xm-fall{to{transform:translate(var(--dx),var(--fall))}}',
    '#xm .xm-note{max-width:680px;margin:0 auto;text-align:center;font-size:20px;line-height:1.6;color:#333}',
    '#xm .xm-note p+p{margin-top:18px}',
    '#xm .xm-gift{position:relative;max-width:760px;margin:64px auto 0;background:var(--ct-red);color:#fff;padding:44px 40px 32px;box-shadow:0 24px 50px rgba(20,40,120,.18)}',
    '#xm .xm-tag{position:absolute;top:-30px;right:28px;background:#fff;color:var(--ct-blue);padding:10px 20px 8px;font-size:30px;transform:rotate(4deg);box-shadow:0 6px 16px rgba(0,0,0,.18)}',
    '#xm .xm-top{display:flex;align-items:center;gap:22px}',
    '#xm .xm-play{all:unset;box-sizing:border-box;flex:none;width:76px;height:76px;border-radius:50%;background:#fff;color:var(--ct-red);display:grid;place-items:center;cursor:pointer}',
    '#xm .xm-play:hover{transform:scale(1.05)}#xm .xm-play svg{width:34px;height:34px}',
    '#xm .xm-play:focus-visible,#xm .xm-wave:focus-visible{outline:3px solid #fff;outline-offset:4px}',
    "#xm .xm-song{font-family:'Archivo Black',sans-serif;font-size:clamp(25px,4.4vw,40px);line-height:1;letter-spacing:-.03em}",
    '#xm .xm-song span{display:block;margin-top:8px;font:700 15px/1.3 "Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:0}',
    '#xm .xm-wave{position:relative;height:84px;margin:28px 0 10px;cursor:pointer;touch-action:pan-y}',
    '#xm .xm-wave canvas{position:absolute;inset:0;width:100%;height:100%}',
    '#xm .xm-times{display:flex;justify-content:space-between;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}',
    '#xm .xm-err{margin-top:12px;font-size:15px}#xm .xm-err a{text-decoration:underline!important}',
    '#xm .xm-ep{display:flex;flex-wrap:wrap;gap:56px;align-items:center;border-top:1.5px solid var(--ct-ink);padding-top:88px}',
    '#xm .xm-cover{position:relative;flex:1 1 300px;max-width:440px;transform:rotate(-2deg);box-shadow:0 24px 50px rgba(20,40,120,.16)}',
    '#xm .xm-cover img{display:block;width:100%;height:auto}',
    '#xm .xm-ep h2{font-size:clamp(34px,4.6vw,62px)!important;text-transform:lowercase!important;color:var(--ct-blue);line-height:.92!important}',
    "#xm .xm-date{margin-top:24px;font-family:'Archivo Black',sans-serif;font-size:clamp(24px,3vw,32px);line-height:1.1;color:var(--ct-red)}",
    '#xm .ct-btn{padding:19px 30px}',
    '#xm .xm-merch{background:var(--ct-blue);color:#fff;padding:80px 48px}',
    '#xm .xm-merch .ct-in{display:flex;flex-wrap:wrap;gap:48px;align-items:center;justify-content:space-between}',
    '#xm .xm-merch h2{font-size:clamp(40px,5.4vw,76px)!important}',
    '#xm .xm-items{flex:1 1 420px;max-width:620px;min-width:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}',
    '#xm .xm-items a{display:block;aspect-ratio:1;background:#fff}#xm .xm-items img{display:block;width:100%;height:100%;object-fit:contain}',
    '@media (max-width:700px){#xm .ct-sec{padding:64px 22px}#xm .xm-hero{padding:48px 22px 64px}#xm .xm-gift{padding:44px 22px 24px}#xm .xm-play{width:64px;height:64px}#xm .xm-top{gap:16px}#xm .xm-note{font-size:18px}#xm .xm-ep{gap:40px;padding-top:64px}#xm .xm-merch{padding:64px 22px}#xm .xm-items{flex-basis:100%}#xm .ct-btn{display:block;text-align:center}}',
    '@media (prefers-reduced-motion:reduce){#xm .xm-snow{display:none}}'
  ].join('\n');

  var snow = '';
  for (var i = 0; i < 34; i++) {
    var s = 3 + (i * 7 % 6), t = 9 + (i * 5 % 9);
    snow += '<i style="left:' + (i * 37 % 100) + '%;width:' + s + 'px;height:' + s + 'px;--dx:' + ((i * 13 % 80) - 40) + 'px;animation-duration:' + t + 's;animation-delay:-' + (i * 11 % 18) + 's"></i>';
  }
  function item(f, alt) { return '<a href="/merch"><img src="' + ART + f + '" alt="' + alt + '" loading="lazy"></a>'; }

  var html =
    '<header class="ct-sky xm-hero"><div class="xm-snow" aria-hidden="true" style="position:absolute;inset:0;--fall:900px">' + snow + '</div>' +
      '<p class="ct-lbl" style="font-weight:700">A note from Con the Artist</p><h1 class="ct-air">Merry<br>Christmas</h1><p class="ct-hand">thank you for being a fan this year!!!</p></header>' +
    '<section class="ct-sec"><div class="xm-note"><p>Thank you for listening, coming to shows, sending messages and singing along this year. It means so much to me.</p><p>As a thank you, here\u2019s a present from me: <strong>Hand Me Down (Acoustic)</strong>.' + (OUT ? '' : ' It isn\u2019t out yet, so you get to hear it early.') + '</p></div>' +
      '<div class="xm-gift" role="group" aria-label="Song player"><span class="ct-hand xm-tag">to: you, from: Con</span><div class="xm-top"><button type="button" class="xm-play" aria-label="Play Hand Me Down (Acoustic)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><p class="xm-song">hand me down<span>acoustic version \u00b7 CON THE ARTIST</span></p></div>' +
      '<div class="xm-wave" tabindex="0" role="slider" aria-label="Song position" aria-valuemin="0" aria-valuemax="' + SECS + '" aria-valuenow="0" aria-valuetext="0:00"><canvas></canvas></div><div class="xm-times"><span>0:00</span><span>4:04</span></div><p class="xm-err" role="status" hidden>The song didn\u2019t load. Please refresh the page and try again.</p><audio preload="metadata"></audio></div></section>' +
    '<section class="ct-sec" style="padding-top:0"><div class="ct-in xm-ep"><div class="xm-cover"><img src="' + ART + 'ep.jpg" width="480" height="480" alt="Cover of this is the acoustic version of a breakup album"><span class="ct-tape" style="top:-18px;left:32%"></span></div>' +
      '<div style="flex:2 1 320px;min-width:0"><p class="ct-hand" style="font-size:42px;color:var(--ct-red);transform:rotate(-2deg);margin-bottom:16px">want the rest?</p><h2 class="ct-air">this is the acoustic version of a breakup album</h2>' +
      (OUT ? '<p class="xm-date">The acoustic EP is out now</p>' : '<p class="xm-date">The acoustic EP comes out January 22</p>') +
      '<a class="ct-btn ct-red" style="margin-top:28px" href="' + PRESAVE + '" target="_blank" rel="noopener">' + (OUT ? 'Listen to' : 'Pre-save') + ' the acoustic EP \u2197</a></div></div></section>' +
    '<section class="xm-merch"><div class="ct-in"><div style="flex:1 1 320px;min-width:0"><h2 class="ct-air">Looking for merch?</h2><p style="margin-top:22px;font-size:18px;line-height:1.5">Shirts, CDs and bundles are all in one place.</p><a class="ct-btn ct-white" style="margin-top:26px;color:var(--ct-red)" href="/merch">Shop merch \u2192</a></div>' +
      '<div class="xm-items">' + item('shop-breakup.webp', 'This Is A Breakup Album shirt') + item('shop-cd.webp', 'This Is A Breakup Album CD') + item('shop-best.webp', 'Best Days T-shirt') + '</div></div></section>';

  function build() {
    if (document.getElementById('xm')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var main = document.querySelector('article') || document.querySelector('main') || document.body;
    var w = document.createElement('div'); w.id = 'xm'; w.className = 'ct-w'; w.innerHTML = html;
    main.insertBefore(w, main.firstChild);

    var $ = function (q) { return w.querySelector(q); };
    var au = $('audio'), btn = $('.xm-play'), wave = $('.xm-wave'), cv = $('canvas'), ts = w.querySelectorAll('.xm-times span');
    var fmt = function (t) { t = Math.max(0, t | 0); return (t / 60 | 0) + ':' + ('0' + t % 60).slice(-2); };
    var dur = function () { return isFinite(au.duration) && au.duration ? au.duration : SECS; };
    function draw() {
      var W = cv.clientWidth, H = cv.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!W) return;
      if (cv.width !== Math.round(W * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); }
      var c = cv.getContext('2d'); c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, W, H);
      var n = Math.floor(W / 6), p = au.currentTime / dur();
      for (var i = 0; i < n; i++) { var h = Math.max(4, PEAKS[Math.floor(i / n * PEAKS.length)] * H); c.fillStyle = i / n < p ? '#fff' : 'rgba(255,255,255,.42)'; c.fillRect(i * 6, (H - h) / 2, 4, h); }
    }
    function time() { ts[0].textContent = fmt(au.currentTime); wave.setAttribute('aria-valuenow', au.currentTime | 0); wave.setAttribute('aria-valuetext', fmt(au.currentTime)); draw(); }
    function icon() {
      var on = !au.paused; btn.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' Hand Me Down (Acoustic)');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + (on ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z') + '"/></svg>';
    }
    au.src = SONG;
    btn.addEventListener('click', function () { if (au.paused) { var q = au.play(); if (q && q.catch) q.catch(function () {}); } else au.pause(); });
    ['play', 'pause', 'ended'].forEach(function (e) { au.addEventListener(e, icon); });
    au.addEventListener('timeupdate', time); au.addEventListener('seeked', time);
    au.addEventListener('loadedmetadata', function () { ts[1].textContent = fmt(dur()); wave.setAttribute('aria-valuemax', dur() | 0); $('.xm-err').hidden = true; });
    au.addEventListener('error', function () { $('.xm-err').hidden = false; });
    function seek(e) { var b = wave.getBoundingClientRect(); au.currentTime = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)) * dur(); time(); }
    var drag = false;
    wave.addEventListener('pointerdown', function (e) { drag = true; wave.setPointerCapture(e.pointerId); seek(e); });
    wave.addEventListener('pointermove', function (e) { if (drag) seek(e); });
    ['pointerup', 'pointercancel'].forEach(function (n) { wave.addEventListener(n, function () { drag = false; }); });
    wave.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 5, ArrowLeft: -5 }[e.key];
      if (d) { au.currentTime = Math.min(dur(), Math.max(0, au.currentTime + d)); e.preventDefault(); }
      else if (e.key === ' ' || e.key === 'Enter') { btn.click(); e.preventDefault(); }
    });
    window.addEventListener('resize', draw); draw();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
