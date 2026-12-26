/* contheartist.com/merry-christmas
   The Squarespace page only loads this file (Page settings > Advanced). Edit the words here.
   Uses the site-wide "ct-" styles from the Squarespace header code. */
(function () {
  if (window.self !== window.top || document.getElementById('xm')) return;
  /* songs fans can play; "peaks" is the loudness of each song, drawn as bars */
  var SONGS = [
    { t: 'hand me down', n: 'Hand Me Down (Acoustic)', secs: 238, f: 'https://con-the-artist.github.io/interactive-stems/merry-christmas/hand-me-down.mp3',
      peaks: [.01,.35,.35,.36,.41,.3,.32,.38,.35,.31,.34,.32,.31,.47,.54,.51,.5,.43,.4,.47,.57,.5,.39,.67,.5,.41,.58,.75,.76,.55,.6,.65,.55,.6,.71,.49,.25,.19,.3,.61,.67,.78,.58,.66,.57,.42,.53,.54,.4,.24,.19,.38,.82,.68,.7,.32,.26,.32,.71,.7,.67,.36,.63,.76,.93,.87,.9,.81,.69,.64,.97,.86,.86,.9,.73,1,.84,.77,.96,.84,.82,.36,.84,.9,.8,.94,.73,.74,.83,.72,.54,.53,.63,.66,.79,.92,.81,.64,.89,.53,.45,.46,.69,.72,.51,.64,.66,.52,.6,.57,.63,.4,.21,.27,.59,.73,.82,.57,.67,.7,.6,.68,.74,.49,.24,.48,.78,.67,.63,.69,.72,.62,.49,.86,.66,.7,.71,.68,.71,.71,.78,.68,.65,.78,.41,.72,.7,.7,.77,.51,.71,.8,.88,.83,.86,.8,.53,.7,.94,.83,.88,.8,.71,.93,.81,.84,.92,.85,.73,.39,.85,.86,.86,.88,.58,.79,.81,.61,.53,.58,.53,.69,.81,.91,.74,.68,.78,.64,.79,.71,.55,.51,.58,.51,.86,.89,.93,.68,.92,.73,.46,.45,.57,.5,.52,.58,.4,.36,.61,.57,.42,.62,.5,.43,.56,.53,.55,.55,.46,.35,.52,.58,.53,.55,.61,.48,.39,.1,.05,.01,.01,.01,.01,.01] },
    { t: 'delete you.', n: 'Delete You. (Acoustic)', secs: 202, f: 'https://con-the-artist.github.io/interactive-stems/merry-christmas/delete-you.mp3',
      peaks: [.01,.01,.01,.32,.47,.47,.48,.42,.52,.51,.45,.38,.63,.59,.41,.51,.55,.53,.41,.44,.58,.42,.48,.53,.52,.39,.53,.57,.48,.52,.56,.43,.64,.78,.69,.85,.62,.45,.52,.66,.83,.81,.72,.43,.58,.62,.61,.85,.71,.8,.48,.49,.43,.62,.75,.68,.74,.41,.34,.38,.59,.73,.78,.67,.86,.72,.75,.7,.84,.7,.94,.93,.89,.63,.54,.69,.79,.62,.92,.78,.75,.66,.83,.87,.81,.54,.48,.77,.77,.75,.79,.74,.69,.64,.79,.93,.75,.94,.74,.55,.54,.75,.85,.64,.71,.84,.69,.71,.87,.93,.89,.8,.72,.83,.79,.6,.62,.7,.62,.53,.57,.63,.72,.65,.61,.57,.59,.58,.6,.5,.68,.88,.8,.63,.64,.45,.44,.53,.89,.81,.78,.52,.45,.53,.59,1,.88,.67,.77,.75,.6,.49,.97,.78,.71,.63,.4,.55,.65,.7,.63,.69,.63,.62,.7,.86,.74,.75,.81,.53,.59,.72,.65,.68,.71,.68,.64,.61,.78,.96,.89,.86,.83,.68,.84,.6,.62,.46,.42,.58,.58,.61,.59,.55,.48,.55,.64,.59,.64,.62,.68,.65,.46,.63,.52,.5,.6,.56,.67,.66,.66,.52,.67,.58,.39,.43,.14,.12,.15,.16,.18,.13,.13,.11,.16,.16,.21,.12,.13,.04,.01,.01,.01,.01,.01,.01,.01] },
    { t: 'dog catcher', n: 'Dog Catcher (Acoustic)', secs: 237, f: 'https://con-the-artist.github.io/interactive-stems/merry-christmas/dog-catcher.mp3',
      peaks: [.01,.01,.16,.19,.19,.24,.18,.18,.18,.18,.23,.54,.58,.48,.68,.56,.59,.55,.53,.59,.72,.6,.61,.8,.56,.73,.67,.71,.62,.76,.61,.7,.79,.65,.72,.57,.64,.66,.6,.62,.53,.91,.67,.78,.64,.67,.64,.75,.63,.41,.64,.61,.58,.46,.5,.56,.63,.74,.81,.84,.72,.9,.66,.72,.79,.61,.76,.77,.82,.68,.52,.52,.85,.66,.7,.59,.54,.67,.54,.54,.38,.58,.73,.81,.87,.71,.79,.75,.88,.64,.73,.76,.7,.75,.75,.81,.6,.56,.56,.78,.8,.62,.63,.76,.66,.71,.67,.71,.7,.66,.64,.69,.72,.67,.69,.61,.59,.71,.72,.7,.62,.81,.79,.75,.72,.72,.71,.7,.73,.7,.73,.71,.64,.53,.61,.53,.64,.89,.83,1,.9,.78,.82,.86,.88,.73,.83,.73,.93,.74,.94,.68,.83,.74,.72,.64,.54,.59,.65,.53,.49,.46,.7,.9,.89,.9,.86,.74,.82,.87,.83,.82,.86,.77,.88,.85,.77,.63,.58,.82,.77,.78,.62,.6,.76,.55,.69,.61,.67,.62,.69,.6,.67,.71,.64,.73,.58,.64,.64,.71,.62,.71,.84,.62,.72,.66,.71,.7,.71,.6,.79,.72,.73,.76,.64,.68,.67,.53,.45,.48,.41,.39,.31,.44,.44,.31,.26,.24,.27,.19,.2,.06,.03,.01,.01,.01,.01] }
  ];
  /* EP order and spelling from the final label copy, Dec 10 2026 */
  var EP = ['something beautiful', 'sorrwhy?', 'delete you.', 'dog catcher', 'hand me down', 'where\u2019s your girlfriend'];
  var PRESAVE = 'https://lnk.to/acousticbreakup';
  var CD = 'https://r6ayyk-9d.myshopify.com/products/this-is-a-breakup-album-cd';
  var CDPIC = 'https://cdn.shopify.com/s/files/1/0826/4479/5644/files/file_eaa93ec9-f348-4f6d-9326-f8d6303da091.jpg?width=900';
  var HERE = 'https://con-the-artist.github.io/interactive-stems/merry-christmas/';
  var ART = 'https://con-the-artist.github.io/interactive-stems/link/art/';
  var OUT = Date.now() >= Date.parse('2027-01-22T00:00:00-05:00'); /* EP release day, Toronto */

  var css = [
    '#xm{background:var(--ct-paper);overflow:hidden}',
    '#xm .xm-hero{padding:104px 48px 136px;text-align:center}',
    '#xm .xm-hero h1{font-size:clamp(40px,13vw,190px)!important;color:#fff;margin:18px 0 0}',
    '#xm .xm-hero .ct-hand{font-size:clamp(38px,5vw,60px);margin-top:28px;transform:rotate(-3deg)}',
    '#xm .xm-snow i{position:absolute;top:-12px;border-radius:50%;background:#fff;opacity:.85;animation:xm-fall linear infinite}',
    '@keyframes xm-fall{to{transform:translate(var(--dx),var(--fall))}}',
    /* soft headings, a little sharper than the rest of the site (Con's ask) */
    '#xm .ct-air{filter:blur(clamp(.6px,.016em,1.7px))!important}',
    '#xm .xm-video{text-align:center;padding-top:72px;padding-bottom:72px}',
    '#xm .xm-video h2{font-size:clamp(36px,6vw,78px)!important;color:var(--ct-red)}',
    '#xm .xm-frame{position:relative;width:min(400px,86%);margin:76px auto 0;background:#fff;padding:14px;box-shadow:0 24px 50px rgba(20,40,120,.18)}',
    '#xm .xm-frame video{display:block;width:100%;height:auto;aspect-ratio:9/16;background:#141414}',
    '#xm .xm-frame .xm-bow{width:150px;left:50%;top:-56px;margin-left:-75px;z-index:1}',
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
    '#xm .xm-song b{font-weight:400}',
    '#xm .xm-list{margin-top:22px;border-top:1.5px solid rgba(255,255,255,.5)}',
    "#xm .xm-list button{all:unset;box-sizing:border-box;display:flex;justify-content:space-between;gap:16px;width:100%;min-height:52px;align-items:center;padding:8px 14px;cursor:pointer;font:700 17px/1.2 'Helvetica Neue',Helvetica,Arial,sans-serif;font-variant-numeric:tabular-nums;border-bottom:1.5px solid rgba(255,255,255,.5)}",
    '#xm .xm-list button:hover{background:rgba(255,255,255,.14)}#xm .xm-list button:focus-visible{outline:3px solid #fff;outline-offset:-3px}',
    '#xm .xm-list button[aria-current=true]{background:#fff;color:var(--ct-red)}',
    '#xm .xm-tracks{list-style:none;margin:26px 0 0;padding:0;max-width:520px}',
    '#xm .xm-tracks li{display:flex;gap:16px;margin:0;padding:11px 0;border-bottom:1.5px solid rgba(20,20,20,.18);font-size:18px;line-height:1.3;font-weight:700;color:var(--ct-ink)}',
    '#xm .xm-tracks li::before{content:none}#xm .xm-tracks li span{width:18px;color:var(--ct-red)}',
    '#xm .xm-err{margin-top:12px;font-size:15px}#xm .xm-err a{text-decoration:underline!important}',
    '#xm .xm-ep{display:flex;flex-wrap:wrap;gap:56px;align-items:center;border-top:1.5px solid var(--ct-ink);padding-top:88px}',
    '#xm .xm-cover{position:relative;flex:1 1 300px;max-width:440px;transform:rotate(-2deg);box-shadow:0 24px 50px rgba(20,40,120,.16)}',
    '#xm .xm-cover img{display:block;width:100%;height:auto}',
    '#xm .xm-ep h2{font-size:clamp(34px,4.6vw,62px)!important;text-transform:lowercase!important;color:var(--ct-blue);line-height:.92!important}',
    "#xm .xm-date{margin-top:24px;font-family:'Archivo Black',sans-serif;font-size:clamp(24px,3vw,32px);line-height:1.1;color:var(--ct-red)}",
    '#xm .ct-btn{padding:19px 30px}',
    '#xm .xm-snow{position:absolute;inset:0;--fall:1000px;pointer-events:none;overflow:hidden}',
    '#xm .xm-lights{position:absolute;left:0;right:0;top:-4px;height:58px;pointer-events:none}',
    '#xm .xm-lights i{position:absolute;inset:0;background-repeat:repeat-x;background-position:50% 0}',
    '#xm .xm-lights i:nth-child(2){animation:xm-glow 2.4s ease-in-out infinite}#xm .xm-lights i:nth-child(3){animation:xm-glow 2.4s -1.2s ease-in-out infinite}',
    '@keyframes xm-glow{50%{opacity:.4}}',
    '#xm .xm-drift{position:absolute;left:0;bottom:-1px;width:100%;height:clamp(30px,5vw,64px)}',
    '#xm .xm-bow{position:absolute;pointer-events:none}',
    '#xm .xm-gift .xm-bow{width:120px;left:-26px;top:-46px;transform:rotate(-14deg)}',
    '#xm .xm-merch{position:relative;background:#0E5A36;color:#fff;padding:190px 48px 104px}',
    '#xm .xm-merch .xm-drift{top:-1px;bottom:auto;transform:scaleY(-1)}#xm .xm-merch .xm-lights{top:clamp(24px,4.4vw,56px)}',
    '#xm .xm-merch .ct-in{position:relative;display:flex;flex-wrap:wrap;gap:64px;align-items:center}',
    '#xm .xm-cd{position:relative;flex:1 1 380px;max-width:560px;background:#fff;padding:16px;transform:rotate(-2deg);box-shadow:0 26px 50px rgba(0,0,0,.3)}',
    '#xm .xm-cd img{display:block;width:100%;height:auto}#xm .xm-cd .xm-bow{width:170px;left:50%;top:-62px;margin-left:-85px}',
    '#xm .xm-shop{flex:1 1 400px;min-width:0}#xm .xm-shop .ct-hand{font-size:clamp(42px,4.6vw,58px);color:#FFD45E;transform:rotate(-2deg)}',
    '#xm .xm-shop h2{font-size:clamp(36px,4.8vw,66px)!important;line-height:.9!important;margin-top:14px}',
    '#xm .xm-say{margin:24px 0 28px;max-width:520px;font-size:18px;line-height:1.55}',
    '#xm .xm-all{display:inline-block;margin-left:26px;padding:14px 0;font-weight:700;text-decoration:underline!important;text-underline-offset:4px}',
    '@media (max-width:700px){#xm .ct-sec{padding:64px 22px}#xm .xm-hero{padding:88px 22px 88px}#xm .xm-video{padding-top:52px;padding-bottom:56px}#xm .xm-gift{padding:44px 22px 24px}#xm .xm-play{width:64px;height:64px}#xm .xm-top{gap:16px}#xm .xm-note{font-size:18px}#xm .xm-ep{gap:40px;padding-top:64px}#xm .xm-merch{padding:150px 22px 72px}#xm .xm-merch .ct-in{gap:44px}#xm .xm-cd{flex-basis:100%}#xm .xm-shop{flex-basis:100%}#xm .xm-gift .xm-bow{width:88px;left:-14px;top:-34px}#xm .xm-cd .xm-bow{width:130px;top:-48px;margin-left:-65px}#xm .ct-btn{display:block;text-align:center}#xm .xm-all{display:block;margin:8px 0 0;text-align:center}}',
    '@media (prefers-reduced-motion:reduce){#xm .xm-snow{display:none}#xm .xm-lights i{animation:none!important}}'
  ].join('\n');

  function snow() {
    var o = '';
    for (var i = 0; i < 34; i++) {
      var z = 3 + (i * 7 % 6), t = 9 + (i * 5 % 9);
      o += '<i style="left:' + (i * 37 % 100) + '%;width:' + z + 'px;height:' + z + 'px;--dx:' + ((i * 13 % 80) - 40) + 'px;animation-duration:' + t + 's;animation-delay:-' + (i * 11 % 18) + 's"></i>';
    }
    return '<div class="xm-snow" aria-hidden="true">' + o + '</div>';
  }
  /* string of Christmas lights: one wire and two sets of bulbs that take turns glowing */
  function svg(inner) { return "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="58">' + inner + '</svg>') + "\")"; }
  function bulb(x, y, c) { return '<circle cx="' + x + '" cy="' + (y + 13) + '" r="15" fill="' + c + '" opacity=".28"/><rect x="' + (x - 4) + '" y="' + (y - 1) + '" width="8" height="7" rx="2" fill="#10331f"/><path d="M' + (x - 6) + ' ' + (y + 6) + 'h12c3 8-2 16-6 18c-4-2-9-10-6-18z" fill="' + c + '"/>'; }
  var LIGHTS = '<div class="xm-lights" aria-hidden="true"><i style=\'background-image:' + svg('<path d="M0 6Q60 34 120 20T240 6" fill="none" stroke="#10331f" stroke-width="3"/>') + '\'></i><i style=\'background-image:' + svg(bulb(30, 16, '#FFD45E') + bulb(150, 14, '#FFFFFF')) + '\'></i><i style=\'background-image:' + svg(bulb(90, 23, '#FF4D6A') + bulb(210, 9, '#5BE08F')) + '\'></i></div>';
  function drift(c) { return '<svg class="xm-drift" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70V38C120 4 230 8 350 34S560 62 690 30S930 2 1040 28S1160 44 1200 30V70z" fill="' + c + '"/></svg>'; }
  var BOW = '<svg class="xm-bow" viewBox="0 0 160 110" aria-hidden="true"><path d="M74 48L44 106l22-8 14-44zM86 48l30 58-22-8-14-44z" fill="#B80F2F"/><path d="M78 44C52-2 6 0 6 40s46 40 72 8zM82 44c26-46 72-44 72-4s-46 40-72 8z" fill="#E8173F"/><path d="M66 42C48 22 26 22 26 40s22 16 40 6zM94 42c18-20 40-20 40-2s-22 16-40 6z" fill="#B80F2F"/><rect x="66" y="32" width="28" height="28" rx="9" fill="#FF4D6A"/></svg>';

  var html =
    '<header class="ct-sky xm-hero">' + snow() + LIGHTS +
      '<p class="ct-lbl" style="font-weight:700">A note from Con the Artist</p><h1 class="ct-air">Merry<br>Christmas</h1><p class="ct-hand">thank you for being a fan this year!!!</p>' + drift('#F7F6F2') + '</header>' +
    '<section class="ct-sec xm-video"><h2 class="ct-air">Special video from CON</h2><div class="xm-frame">' + BOW + '<video controls playsinline preload="none" width="864" height="1536" poster="' + HERE + 'video-3.jpg" src="' + HERE + 'video-2.mp4" aria-label="Special video from CON"></video></div></section>' +
    '<section class="ct-sec" style="padding-top:0"><div class="xm-note"><p>Thank you for listening, coming to shows, sending messages and singing along this year. It means so much to me.</p><p>As a thank you, here are three songs from my acoustic EP: <strong>Hand Me Down</strong>, <strong>Delete You</strong> and <strong>Dog Catcher</strong>.' + (OUT ? '' : ' They aren\u2019t out yet, so you get to hear them early.') + '</p></div>' +
      '<div class="xm-gift" role="group" aria-label="Song player">' + BOW + '<span class="ct-hand xm-tag">to: you, from: Con</span><div class="xm-top"><button type="button" class="xm-play" aria-label="Play Hand Me Down (Acoustic)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button><p class="xm-song"><b>' + SONGS[0].t + '</b><span>acoustic version \u00b7 CON THE ARTIST</span></p></div>' +
      '<div class="xm-wave" tabindex="0" role="slider" aria-label="Song position" aria-valuemin="0" aria-valuemax="' + SONGS[0].secs + '" aria-valuenow="0" aria-valuetext="0:00"><canvas></canvas></div><div class="xm-times"><span>0:00</span><span>3:58</span></div><div class="xm-list" role="group" aria-label="Songs">' + SONGS.map(function (g, i) { return '<button type="button" data-i="' + i + '"><span>' + g.t + '</span><span>' + (g.secs / 60 | 0) + ':' + ('0' + g.secs % 60).slice(-2) + '</span></button>'; }).join('') + '</div><p class="xm-err" role="status" hidden>The song didn\u2019t load. Please refresh the page and try again.</p><audio preload="metadata"></audio></div></section>' +
    '<section class="ct-sec" style="padding-top:0"><div class="ct-in xm-ep"><div class="xm-cover"><img src="' + ART + 'ep.jpg" width="480" height="480" alt="Cover of this is the acoustic version of a breakup album"><span class="ct-tape" style="top:-18px;left:32%"></span></div>' +
      '<div style="flex:2 1 320px;min-width:0"><p class="ct-hand" style="font-size:42px;color:var(--ct-red);transform:rotate(-2deg);margin-bottom:16px">want the rest?</p><h2 class="ct-air">this is the acoustic version of a breakup album</h2>' +
      '<ol class="xm-tracks">' + EP.map(function (g, i) { return '<li><span>' + (i + 1) + '</span>' + g + '</li>'; }).join('') + '</ol>' +
      (OUT ? '<p class="xm-date">The acoustic EP is out now</p>' : '<p class="xm-date">The acoustic EP comes out January 22</p>') +
      '<a class="ct-btn ct-red" style="margin-top:28px" href="' + PRESAVE + '" target="_blank" rel="noopener">' + (OUT ? 'Listen to' : 'Pre-save') + ' the acoustic EP \u2197</a></div></div></section>' +
    '<section class="xm-merch">' + drift('#F7F6F2') + snow() + LIGHTS + '<div class="ct-in"><a class="xm-cd" href="' + CD + '" target="_blank" rel="noopener">' + BOW + '<img src="' + CDPIC + '" alt="THIS IS A BREAKUP ALBUM on CD" loading="lazy"></a>' +
      '<div class="xm-shop"><p class="ct-hand">new CDs are here!!!</p><h2 class="ct-air">Looking for merch this holiday season?</h2><p class="xm-say">My debut album THIS IS A BREAKUP ALBUM is now on CD, with the lyric booklet. Get a regular or a signed copy.</p>' +
      '<a class="ct-btn ct-red" href="' + CD + '" target="_blank" rel="noopener">Get the CD \u2197</a><a class="xm-all" href="/merch">See all my merch \u2192</a></div></div></section>';

  function build() {
    if (document.getElementById('xm')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var main = document.querySelector('article') || document.querySelector('main') || document.body;
    var w = document.createElement('div'); w.id = 'xm'; w.className = 'ct-w'; w.innerHTML = html;
    main.insertBefore(w, main.firstChild);

    var $ = function (q) { return w.querySelector(q); };
    var au = $('audio'), btn = $('.xm-play'), wave = $('.xm-wave'), cv = $('canvas'), ts = w.querySelectorAll('.xm-times span');
    var fmt = function (t) { t = Math.max(0, t | 0); return (t / 60 | 0) + ':' + ('0' + t % 60).slice(-2); };
    var cur = 0, list = w.querySelectorAll('.xm-list button');
    var dur = function () { return isFinite(au.duration) && au.duration ? au.duration : SONGS[cur].secs; };
    function draw() {
      var W = cv.clientWidth, H = cv.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!W) return;
      if (cv.width !== Math.round(W * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); }
      var c = cv.getContext('2d'); c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, W, H);
      var pk = SONGS[cur].peaks, n = Math.floor(W / 6), p = au.currentTime / dur();
      for (var i = 0; i < n; i++) { var h = Math.max(4, pk[Math.floor(i / n * pk.length)] * H); c.fillStyle = i / n < p ? '#fff' : 'rgba(255,255,255,.42)'; c.fillRect(i * 6, (H - h) / 2, 4, h); }
    }
    function time() { ts[0].textContent = fmt(au.currentTime); wave.setAttribute('aria-valuenow', au.currentTime | 0); wave.setAttribute('aria-valuetext', fmt(au.currentTime)); draw(); }
    function icon() {
      var on = !au.paused; btn.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + SONGS[cur].n);
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + (on ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z') + '"/></svg>';
    }
    function play() { var q = au.play(); if (q && q.catch) q.catch(function () {}); }
    function load(i) {
      cur = i; au.src = SONGS[i].f; $('.xm-err').hidden = true; $('.xm-song b').textContent = SONGS[i].t; ts[1].textContent = fmt(SONGS[i].secs);
      list.forEach(function (b, j) { b.setAttribute('aria-current', j === i); b.setAttribute('aria-label', 'Play ' + SONGS[j].n); });
      wave.setAttribute('aria-valuemax', SONGS[i].secs); time(); icon();
    }
    btn.addEventListener('click', function () { if (au.paused) play(); else au.pause(); });
    list.forEach(function (b, i) { b.addEventListener('click', function () { if (i !== cur) { load(i); play(); } else btn.click(); }); });
    au.addEventListener('ended', function () { if (cur < SONGS.length - 1) { load(cur + 1); play(); } });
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
    /* the video and the songs never play at the same time */
    var vid = $('video');
    vid.addEventListener('play', function () { au.pause(); }); au.addEventListener('play', function () { vid.pause(); });
    window.addEventListener('resize', draw); load(0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
