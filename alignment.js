/* Alignment page: design layer (white look, ripples, real faces, live declarations strip, motion,
   phone margins, video placeholder). Loaded by the GoHighLevel page at join.worldofpurpose.com/alignment.
   It only adds to the page. The checkout, Whop and the settings block are not touched. */
(function () {
  if (window.__wopAlignUp) return; window.__wopAlignUp = true;
  // Scholarship applications go to the Make scenario "Alignment Scholarship, auto accept (LIVE)".
  // The settings block on the GoHighLevel page still has SCHOLARSHIP_URL blank, so this fills it in until it is set there.
  var SCH_URL = "https://hook.us2.make.com/2axp3qt5kkhgvq9p5pwofe4rbykybxq5";
  function setSch() { if (window.ALIGN && !window.ALIGN.SCHOLARSHIP_URL) window.ALIGN.SCHOLARSHIP_URL = SCH_URL; }
  setSch(); document.addEventListener('DOMContentLoaded', setSch); addEventListener('load', setSch);

  /* The duration question. The standalone form at /scholarship asks how long someone needs the
     scholarship; the inline form on this page did not, so most applicants were never asked.
     The question is injected here and appended to the submission by wrapping fetch, because the
     GoHighLevel page builds its own query string inside a handler this file cannot reach.
     The answer is never binding and never cuts access. It only prompts a warm check in. */
  var HOWLONG_ID = 'wop-howlong';
  function howlongValue() {
    var picked = document.querySelector('input[name="wop_howlong"]:checked');
    return picked ? picked.value : "I'm not sure yet";
  }
  function addHowlong() {
    if (document.getElementById(HOWLONG_ID)) return;
    var sch = document.getElementById('scholar');
    var after = document.getElementById('sch2');
    if (!sch || !after) return;
    var holder = after.closest('.field') || after.parentNode;
    if (!holder || !holder.parentNode) return;
    var opts = [['1 month', ''], ['3 months', ''], ['6 months', ''], ["I'm not sure yet", ' checked']];
    var html = '';
    for (var i = 0; i < opts.length; i++) {
      html += '<label class="opt"><input type="radio" name="wop_howlong" value="' + opts[i][0] + '"' + opts[i][1] + '> ' + opts[i][0] + '</label>';
    }
    var fs = document.createElement('fieldset');
    fs.className = 'field opts';
    fs.id = HOWLONG_ID;
    fs.innerHTML = '<legend><b>3.</b> How long would you need a free seat?</legend>' + html +
      '<p class="sch-intro" style="margin-top:10px">Whatever you pick, you can extend it by just asking. No reapplying, no explaining yourself.</p>';
    holder.parentNode.insertBefore(fs, holder.nextSibling);
    renumber();
  }
  /* Number every question in the block in document order, so the injected one does not
     leave a gap and the page's own numbering stays correct whatever order things render in. */
  function renumber() {
    var sch = document.getElementById('scholar');
    if (!sch) return;
    var tags = sch.querySelectorAll('legend b, label b');
    var n = 1;
    for (var i = 0; i < tags.length; i++) {
      if (/^\s*[0-9]+\.\s*$/.test(tags[i].textContent)) { tags[i].textContent = (n++) + '.'; }
    }
  }
  /* Append howlong to the scholarship submission without touching the page's own handler. */
  var nativeFetch = window.fetch;
  window.fetch = function (input, init) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      if (url.indexOf(SCH_URL) === 0 && url.indexOf('howlong=') === -1) {
        var joiner = url.indexOf('?') === -1 ? '?' : '&';
        var next = url + joiner + 'howlong=' + encodeURIComponent(howlongValue());
        if (typeof input === 'string') input = next; else input = new Request(next, input);
      }
    } catch (e) { /* never block a submission over this */ }
    return nativeFetch.apply(this, arguments.length > 1 ? [input, init] : [input]);
  };
  function watchScholar() {
    addHowlong();
    var sch = document.getElementById('scholar');
    if (sch && window.MutationObserver) {
      new MutationObserver(function () { addHowlong(); }).observe(sch, { childList: true, subtree: true });
    }
  }
  document.addEventListener('DOMContentLoaded', watchScholar); addEventListener('load', watchScholar); watchScholar();
  // Copy fixes until the GoHighLevel page text is edited: refunds are 7 days (first payment back), lives are Thursdays at 8pm Eastern.
  var COPY = [
    ["If it isn't for you, ask within 30 days and get your first month back. One email. No call, no back and forth.",
     "If it isn't for you, ask within 7 days and get your first payment back. One email. No call, no back and forth."],
    ["Try it for 30 days. Full refund if it is not for you.", "Try it. Ask within 7 days and get your first payment back."],
    ["Try the room for 30 days.", "Try the room."],
    ["30 day refund", "7 day refund"],
    ["In here, I'm live with you twice a month. Teaching, hot seats, and your questions answered.",
     "In here, I'm live with you twice a month, Thursdays at 8pm Eastern. Teaching, hot seats, and your questions answered."],
    ["Two live sessions a month, and every one is recorded.", "Two live sessions a month, Thursdays at 8pm Eastern, and every one is recorded."],
    ["You're live with Kusudi twice a month, not once a year at an event.", "You're live with Kusudi twice a month on Thursdays, not once a year at an event."],
    ["If you're approved, you'll get an email titled Access Granted.", "If you're approved, you'll get an email titled Your scholarship is approved."],
    ["Doors open Wednesday, November 11 at 7pm ET", "We start Thursday, December 3 at 8pm ET"],
    ["with the Alignment Kickoff. We open with The Power of a Vision.", "with the Alignment Kickoff and 30 Days of Alignment. Walk into the new year aligned."]
  ];
  function fixCopy() {
    if (!document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue; if (!v || !v.trim()) continue;
      var tag = n.parentNode && n.parentNode.nodeName; if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
      for (var i = 0; i < COPY.length; i++) if (v.indexOf(COPY[i][0]) > -1) v = v.split(COPY[i][0]).join(COPY[i][1]);
      if (v !== n.nodeValue) n.nodeValue = v;
    }
  }
  fixCopy(); document.addEventListener('DOMContentLoaded', fixCopy); addEventListener('load', fixCopy);
  setTimeout(fixCopy, 1500); setTimeout(fixCopy, 4000);
  var CSS = "/* ===== v18: motion and depth ===== */\nbody{background-image:radial-gradient(900px 520px at 88% -6%, rgba(157,179,156,.30), transparent 62%),radial-gradient(700px 520px at -8% 38%, rgba(211,207,200,.55), transparent 60%);background-attachment:scroll}\nbody::before{content:\"\";position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:.07;mix-blend-mode:multiply;\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n\n/* Ripples: the brand mark, moving */\n.ripples{position:absolute;right:-260px;top:-300px;width:1000px;height:1000px;pointer-events:none;z-index:0}\n.ripples span{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(78,106,83,.42);transform:scale(.06);opacity:0;animation:ripple 12s cubic-bezier(.2,.6,.35,1) infinite}\n.ripples span:nth-child(2){animation-delay:2.4s}.ripples span:nth-child(3){animation-delay:4.8s}.ripples span:nth-child(4){animation-delay:7.2s}.ripples span:nth-child(5){animation-delay:9.6s}\n@keyframes ripple{0%{transform:scale(.06);opacity:0}8%{opacity:.95}100%{transform:scale(1);opacity:0}}\n\n.hero-card{box-shadow:0 0 0 1px rgba(157,179,156,.35),0 2px 0 rgba(255,255,255,.04) inset,0 50px 90px -40px rgba(28,42,32,.75),0 18px 40px -24px rgba(28,42,32,.5)}\n\n/* Real faces */\n.faces{display:flex;align-items:center}\n.faces img{width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid var(--paper);margin-left:-10px;box-shadow:0 2px 6px rgba(28,42,32,.25)}\n.faces img:first-child{margin-left:0}\n.faces .live{position:relative;width:10px;height:10px;margin-left:8px;border-radius:50%;background:#3F8F5A}\n.faces .live::after{content:\"\";position:absolute;inset:-5px;border-radius:50%;border:2px solid #3F8F5A;animation:ping 2.2s ease-out infinite}\n@keyframes ping{0%{transform:scale(.5);opacity:.9}100%{transform:scale(1.6);opacity:0}}\nbody .proofpill{padding:5px 16px 5px 5px;box-shadow:0 10px 24px -16px rgba(28,42,32,.45)}\n\n/* Video: ripples around the play button */\n.vsl .play{z-index:2}\n.vsl .play::before,.vsl .play::after{content:\"\";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(247,245,241,.7);animation:playring 2.8s ease-out infinite}\n.vsl .play::after{animation-delay:1.4s}\n@keyframes playring{0%{transform:scale(1);opacity:.8}100%{transform:scale(2.1);opacity:0}}\n.vsl .play{transition:transform .25s ease}\n.vsl .play:hover{transform:translate(-50%,-50%) scale(1.07)}\n\n/* Live strip */\n.pulse{background:var(--forest);color:var(--paper);padding:22px 0 24px;overflow:hidden;border:0}\n.pulse-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 28px;max-width:1120px;margin:0 auto 16px;padding:0 16px;font-family:var(--ui);color:#CFE0CE}\n.pulse-lead{display:flex;align-items:center;gap:12px;margin:0;font-size:16px}\n.pulse-head b{font-family:var(--display);font-weight:400;color:var(--paper);line-height:1;font-variant-numeric:tabular-nums}\n.pulse-lead b{font-size:24px}\n.pulse-stats{display:flex;list-style:none;margin:0;padding:0;font-size:14px}\n.pulse-stats li{display:flex;align-items:baseline;gap:6px;padding:0 18px;margin:0}\n.pulse-stats li + li{border-left:1px solid rgba(157,179,156,.35)}\n.pulse-stats b{font-size:20px}\n.pulse-head i{position:relative;flex:none;width:8px;height:8px;border-radius:50%;background:#7CC18F}\n.pulse-head i::after{content:\"\";position:absolute;inset:-5px;border-radius:50%;border:2px solid #7CC18F;animation:ping 2.2s ease-out infinite}\n.pulse-view{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}\n.pulse-track{display:flex;width:max-content;animation:pulsemarq 90s linear infinite}\n.pulse-view:hover .pulse-track{animation-play-state:paused}\n@keyframes pulsemarq{to{transform:translateX(-50%)}}\n.pulse-set{display:flex;align-items:baseline;flex:none}\n.pulse-item{display:inline-flex;align-items:baseline;gap:8px;white-space:nowrap;font-family:var(--body);font-size:16px;color:#E4ECE3;padding-right:26px}\n.pulse-item b{font-family:var(--ui);font-size:15px;font-weight:600;color:var(--paper)}\n.pulse-item small{font-family:var(--ui);font-size:13px;color:#9DB39C;margin-left:-4px}\n.pulse-item q{font-style:italic;quotes:\"\\201C\" \"\\201D\"}\n.pulse-item::after{content:\"\";width:7px;height:7px;border-radius:50%;border:1.5px solid #9DB39C;margin-left:18px;align-self:center;flex:none}\n\n/* Buttons respond to touch */\n.btn{transition:transform .2s ease,box-shadow .2s ease,background .2s ease}\n.btn:hover{transform:translateY(-2px);box-shadow:0 14px 28px -14px rgba(28,42,32,.6)}\n.btn span[aria-hidden]{transition:transform .2s ease;display:inline-block}\n.btn:hover span[aria-hidden]{transform:translateX(4px)}\n.hero-card .btn{position:relative;overflow:hidden}\n.hero-card .btn::after{content:\"\";position:absolute;top:0;bottom:0;width:60px;left:-80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);transform:skewX(-18deg);animation:shine 5s ease-in-out 2.2s infinite}\n@keyframes shine{0%{left:-80px}22%,100%{left:calc(100% + 40px)}}\n\n/* Step photos come alive */\n.path img{transition:transform .6s cubic-bezier(.2,.7,.2,1)}\n.path > li{overflow:hidden;transition:transform .3s ease,box-shadow .3s ease}\n.path > li:hover img{transform:scale(1.06)}\n.path > li:hover{box-shadow:0 30px 60px -34px rgba(28,42,32,.8)}\n\n/* Things arrive as you scroll */\n.rv{opacity:0;transform:translateY(26px);transition:opacity .8s cubic-bezier(.2,.75,.2,1),transform .8s cubic-bezier(.2,.75,.2,1)}\n.rv.from-l{transform:translateX(-36px)}.rv.from-r{transform:translateX(36px)}\n.rv.in{opacity:1;transform:none}\n\n@media (max-width:700px){\n  .ripples{width:620px;height:620px;right:-430px;top:-260px}\n  .ripples span{border-color:rgba(78,106,83,.3)}\n  body .proofpill{border-radius:16px;padding:10px 14px 12px;gap:8px;line-height:1.45}\n  .pulse{padding:26px 0 22px}\n  .pulse-head{flex-direction:column;gap:18px;margin-bottom:20px}\n  .pulse-lead{display:block;max-width:300px;text-align:center;font-size:16px;line-height:1.5;text-wrap:balance}\n  .pulse-lead b{font-size:26px;vertical-align:-2px}\n  .pulse-head i{display:none}\n  .pulse-stats{display:grid;grid-template-columns:repeat(3,1fr);width:100%;max-width:340px;font-size:12px;letter-spacing:.02em}\n  .pulse-stats li{flex-direction:column;align-items:center;gap:6px;padding:0 6px;text-align:center}\n  .pulse-stats b{font-size:24px}\n  .hero-card{box-shadow:0 0 0 1px rgba(157,179,156,.35),0 16px 24px -18px rgba(28,42,32,.55)}\n  .pulse-item{font-size:14px;gap:6px;padding-right:20px}\n  .pulse-item b{font-size:14px}\n  .pulse-item small{font-size:12px}\n  .pulse-item::after{margin-left:14px}\n}\n@media (prefers-reduced-motion:reduce){\n  .ripples span,.faces .live::after,.pulse-head i::after,.vsl .play::before,.vsl .play::after,.hero-card .btn::after{animation:none!important}\n  .ripples span{opacity:.5;transform:scale(calc(.2 * var(--i,1)))}\n  .pulse-track{animation:none}.pulse-view{overflow-x:auto}\n  .rv{opacity:1;transform:none;transition:none}\n}\n\n/* Steps: depth and a big step number */\n.path{counter-reset:step}\nbody .path > li{counter-increment:step;position:relative;background:radial-gradient(520px 260px at 100% 0%, rgba(157,179,156,.16), transparent 70%),linear-gradient(160deg,#364B3C,#25352A);border-color:rgba(157,179,156,.22);box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 24px 50px -32px rgba(28,42,32,.75)}\nbody .path > li::after{content:counter(step);position:absolute;right:22px;top:4px;font-family:var(--display);font-size:110px;line-height:1;color:transparent;-webkit-text-stroke:1.5px rgba(157,179,156,.28);pointer-events:none}\n.path > li > div{position:relative;z-index:1}\n.path img{box-shadow:0 14px 30px -16px rgba(0,0,0,.7)}\n@media (max-width:700px){body .path > li::after{font-size:84px;right:14px;top:-6px}}\n\nhtml,body{overflow-x:clip}\n.hero{overflow:hidden}\n\n/* White look (locked in Nov 11) */\nbody{--beige:#F3F6F2;--panel:#EEF2EC;background:#FFFFFF;background-image:radial-gradient(900px 520px at 88% -6%, rgba(157,179,156,.22), transparent 62%),radial-gradient(700px 520px at -8% 38%, rgba(157,179,156,.10), transparent 60%)}\nbody::before{opacity:.035}\nbody .declared,body .who article,body .quote,body .promise,body .so .opens,body .proofpill{background:#F5F7F4;border-color:rgba(46,63,50,.10)}\nbody .logos{background:#F5F7F4;box-shadow:0 0 0 100vmax #F5F7F4}\nbody .who article,body .proofpill,body .declared{box-shadow:0 18px 40px -30px rgba(28,42,32,.35)}\nbody .faces img{border-color:#FFFFFF}\n\n/* Side margins on phones (GoHighLevel removes the page padding) */\n@media (max-width:1072px){.alignment-page .wrap{padding-left:max(16px, env(safe-area-inset-left, 0px));padding-right:max(16px, env(safe-area-inset-right, 0px))}}\n\n/* Strip runs edge to edge; page stays white over the GoHighLevel background */\n.alignment-page .pulse{margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw)}\nhtml body,html body .alignment-page{background-color:#FFFFFF!important}\n\n/* VSL video with a click to unmute button */\n.alignment-page .vsl video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#1C2A20;border:0;display:block;cursor:pointer}\n.alignment-page .vsl.vsl-on video{object-fit:contain;cursor:auto}\n.alignment-page .vsl .vsl-unmute{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border:0;border-radius:999px;background:rgba(247,245,241,.96);color:#1C2A20;font-family:var(--ui);font-size:17px;font-weight:600;white-space:nowrap;cursor:pointer;box-shadow:0 18px 40px -16px rgba(0,0,0,.6);animation:vuPulse 2.4s ease-in-out infinite}\n.alignment-page .vsl .vsl-unmute svg{width:22px;height:22px;fill:currentColor}\n.alignment-page .vsl .vsl-unmute::after{content:\"\";position:absolute;inset:0;border-radius:999px;border:2px solid rgba(247,245,241,.75);animation:playring 2.4s ease-out infinite}\n.alignment-page .vsl .vu-tap{display:none}\n@media (hover:none){.alignment-page .vsl .vu-click{display:none}.alignment-page .vsl .vu-tap{display:inline}}\n.alignment-page .vsl.vsl-on .vsl-unmute{display:none}\n@keyframes vuPulse{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.04)}}\n@media (max-width:700px){.alignment-page .vsl .vsl-unmute{font-size:15px;padding:12px 18px}}\n@media (prefers-reduced-motion:reduce){.alignment-page .vsl .vsl-unmute,.alignment-page .vsl .vsl-unmute::after{animation:none}}\n\n/* Name is asked before paying too (the page only showed it for scholarships) */\n.alignment-page #payForm .field.al-name{display:grid!important}\n\n/* After payment: invite sends on its own */\n.al-confirm .al-sending{display:none}\n.al-confirm.al-auto .al-sending{display:block;font-size:18px}\n.al-confirm.al-auto form, .al-confirm.al-auto h3 + p{display:none!important}\n\n/* Full value, crossed out, above the chosen amount */\n.alignment-page .fullval{display:flex;align-items:baseline;gap:10px;margin:14px 0 0;font-family:var(--ui);font-size:14px;color:#9DB39C}\n.alignment-page .fullval s{font-family:var(--display);font-size:26px;line-height:1;color:#B9C7B8;text-decoration-thickness:2px;text-decoration-color:#E8846B}\n\n/* Sticky join bar: price and button on one line */\n.bar .t .bt-from{display:none}\n.alignment-page .bar .btn[href=\"#join\"]{white-space:nowrap;text-align:center;justify-content:center;flex:none}\n@media (max-width:700px){\n  .bar .in{gap:10px}\n  .bar .t{white-space:nowrap;font-size:13px;min-width:0}\n  .bar .t b{font-size:15px}\n  .bar .t .bt-mo{display:none}\n  .alignment-page .bar .btn[href=\"#join\"]{padding:11px 16px;font-size:14px}\n}\n@media (max-width:389px){.bar .t .bt-range{display:none}.bar .t .bt-from{display:inline}}\n@media (max-width:364px){.bar .t .bt-dot,.bar .t .bt-from{display:none!important}.bar .t{font-size:15px;color:var(--paper)}}\n";
  var FACES = "<img src=\"data:image/webp;base64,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\" alt=\"\"><img src=\"data:image/webp;base64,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\" alt=\"\"><img src=\"data:image/webp;base64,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\" alt=\"\"><img src=\"data:image/webp;base64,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\" alt=\"\"><img src=\"data:image/webp;base64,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\" alt=\"\"><i class=\"live\"></i>";
  var STRIP = "  <section class=\"pulse\" aria-label=\"Recent purpose declarations\">\n    <div class=\"pulse-head\">\n      <p class=\"pulse-lead\"><i aria-hidden=\"true\"></i><span>Join over <b data-wop=\"declared\">502</b> people who have declared their purpose.</span></p>\n      <ul class=\"pulse-stats\"><li><b data-wop=\"countries\">40</b> countries</li><li><b data-wop=\"states\">39</b> US states</li><li><b data-wop=\"cities\">222</b> cities</li></ul>\n    </div>\n    <div class=\"pulse-view\"><div class=\"pulse-track\" id=\"pulseTrack\"></div></div>\n  </section>";
  var FEEDS = ['https://kusudi-hub.github.io/wop-pages/data.json',
               'https://script.google.com/macros/s/AKfycbzi98yaZhJXp2e9ynxOlj9KSGyVtNxiM-W_R50A6ko2cEglRBHm8h5pWBl5loCAzbjj0w/exec'];

  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function stats(rows) {
    var c = {}, p = {}, st = {};
    rows.forEach(function (r) {
      if (!r.country) return;
      c[r.country] = 1;
      if (r.city) p[[r.city, r.region, r.country].join('|')] = 1;
      if (r.cc === 'US' && r.region) st[r.region] = 1;
    });
    return { declared: rows.length, countries: Object.keys(c).length, cities: Object.keys(p).length, states: Object.keys(st).length };
  }
  function applyStats(d) {
    document.querySelectorAll('.alignment-page [data-wop]').forEach(function (el) {
      var v = d[el.getAttribute('data-wop')];
      if (v != null) el.textContent = fmt(v);
    });
  }

  function run() {
    var page = document.querySelector('.alignment-page');
    if (!page) return;
    var st = document.createElement('style'); st.id = 'wop-align-design'; st.textContent = CSS; document.body.appendChild(st);

    // Moving ripples behind the top of the page
    var hero = page.querySelector('.hero');
    if (hero && !hero.querySelector('.ripples')) {
      var rp = document.createElement('div'); rp.className = 'ripples'; rp.setAttribute('aria-hidden', 'true');
      rp.innerHTML = '<span></span><span></span><span></span><span></span><span></span>';
      var rings = hero.querySelector('svg.rings'); if (rings) rings.parentNode.replaceChild(rp, rings); else hero.insertBefore(rp, hero.firstChild);
    }
    // Real faces next to the count
    var faces = page.querySelector('.proofpill .faces'); if (faces) faces.innerHTML = FACES;
    // Client photos and titles, matched to the coaching page
    var PEOPLE = [{"first": "Regina", "label": "Regina Hill \u00b7 Travel RN", "img": "data:image/webp;base64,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"}, {"first": "Ryan", "label": "Ryan Saxman \u00b7 CEO, Saxman Realty", "img": "data:image/webp;base64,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"}, {"first": "Leah", "label": "Leah Gooch \u00b7 Yoga and Reiki teacher", "img": "data:image/webp;base64,UklGRtQKAABXRUJQVlA4IMgKAADwSgCdASqgAKAAPkUcikQioaEcyuWYKAREsoBiaBzMAbocFL7mUA23+fN5++VkE6OED01dRG3YHquuQwwMsEAz92kXAd4v+F/N/SJUqWkTuk7GQjj+xZpX9ZCY5MhReuU2RD38DQhp1WxiZZ3mCV/9SuwcGF6ixDFVr6QpbERzSFR2W4Hp2HG4c/yZ0TP5DNJu2K9VnfpaCCEko415wZYRvBzmjMWbcUCROctHLl0+x/2T/s4y4szOCxIB1ABFpzstySdyRqWwgtqLnb0d799PZu+1umtPzG0al4+x5g08FRDBHWXn5G/vxTivKIPltT3ODAZzv/bAQ5V1Aupm7qPACLcb/pnLEuyG1O2cygjg7rfjOIpUxqt4xMTw3Cb3FzNuinkv5BXm/d7G471zTQbwPSAClUGWnaNpIRPH5Rk7Tvq3CU5EILORHbi/rTrKgILU9D5Tie+3TnfLUXLMTLE6cMtmNhokwcblo3o/Wfm9/afrIVBxY5LYfmT1GHuBOcQgr0jptOzu0q4tKefZ6QfCPKBQtZZ9bXIm/AWG3xADt8h9OZGisdb6OaM3iLU9wXKTjVKXf6vFXnP0xvbChvjGsn0niFp0MKSjN0zGHsqlkpjlMahYVcHXTs56IP1sXneig9D+QrQVE+p9JvxJSY3CCH2QOAb/M6fWDFYXU16mlR9SH5q1WOuXVBaWxwpe1Y1xqwJDDZFk1OsU6sGbXMFPjVYsqUMnaPlgFjoKmqHpqxTWQH3kLspJGJATqeS/6AJDYaj5q46e/yCvSplpUuk3Sx/G2JoLAiAgqe+yK7q1AAD9xxjMqxXtt7+etBvrakFM8tweU1P2tXlq8GyUdjISs3/8FOhXAhBkKrvijBs64GVtdWN2bo1oH4mK16PHbdZXcuj47O/+NF7EY1K/NnSB23+IZF1MC4yEyP5PWHB3oen3gODLdjuy+FqPdugL9im+vnM6Gi+w+YNKeRoGlZin0m9a327k7CrHPfwJYUS/JKvi81EJlZ2YYYInDLqUcdkBFnxJ6qK0Lmjdi3yK3lBjVsPgjoRriMjP4WSmW6yuwigdIjjTQs5XQzypol+5LIwy1Ft4mrzq2BXl4+WUN5zjH52G5R6nYXbtVnFHjcnM87DYxQMxj4s6Agjh2MMXWxUuLjByXGrhb+PljqqpAwY2vqAGP33SSbSFd12spQMjkX8yPKllPQDVPdFDR5SYtSBQOduV+2IDSowqZAJoWwj6FEvH2bVBQB70QjMS8ndCPv3A7pUxkUjwjttWW24SRH1eii2MtSyhCZs1MqIp4oT8T251ROeg/UJnFKEJINsgH7tfmQ+S0ak6TvUtuKntg9K3ZWqPxuvC71IyvVK9/k6vXywaz8MSi/92cWQ4t4Pn2TtJmRjkHQhhhIkyvSKTZtvNvW1uVgW5UoZYuruV37lc5p+Q3regUzhTSrc1CxEbCOC/ko0eD0IF+m4rq1W/q4tM0Vx4KHSpTq0zyOO3vXiTPZ3/sGWV+mgGTPrZIA3LIWRNwBttZYSAZuJgPYM/ZeXeKygmU5JdnJRjBYpLl2NZ4tM4rNcKJqSqE1mOuWkZWQFfW1lITElPnkylwhZy5iv/09e7Tm5u4Tf19qG+tYb0vN3t7XtmVm+vJ6YKMNXmGh80bQqXxgAqI/0pIk8szBNQ0JbbAFBVYw3iNFYBADf+o4PWfi3rFNW/p9ywD8Q5wKV+doARwjOlJyITnXzZY8xPqMze6L0zQjMeZaQyH9kvBdj8UlJQpKhCR/AB1hUaNssBzfK+S53YaPL8CiltzsVSPszWyA02iluOWLgiMtKQs/o9d/ZfWA4G9BaDjFfYHFe0gN0wfKtgxx06EAEFpq0AOgAIfCy6ST0k+qWk/BwhG5DCYt80NxVfpDAFZISXvrb/AVr01uqPDqZGXPlaYd1jwYO6tEPSXG+k414684VDQTsIngsNizVMfk6BKLbGwUgOe1dl5iixW23c2VUHLvH4bUlbEeDBZYB+4jIezjbhLmH2VnMOImJGm4e82M8IKBw4Zcz1I1hwl2qNgRO7YTk72dBfUR50Y1r7Aej9lPtapZaxTJeL+Z4SwCn67uC6W9vEdHuVAQoZqU8aZlYFxJGiLEyxSncLLTIYXEPIqQ4IgzDDQ4AU+2Vd0kRNCSvyFSMlgFrvqXzzKlsSwhy2dm2oF4tnUsFEzvAY8S63wGKf9ksrdywq6eOuDo6/Hf1trirmr1NMlayBqOIQy3MfsM7Fnq2IeZStPmirmL2D4/ZLdPg4iXz+jNUm+sj+JTEJIKHSCIPgyuTypyaDqrBMi/sa9EA9oG2GSh4YjzQ3oDMwX6cyUnBgDEVLvqZFCjUPoOzGyF2Zi6sUz5epQltmE1f2uY6OMX/3latdFem09j8LVTPIRq8ioXbmWNW5IOXqDHSJy6ndywzuIPhefuUJzs6moWWixKMWQymyoKXiZ8J8gP+Wt0eyr6kdlilzEjFujGkIstGWs5YQEQ0RwOUORgZNfW7QVhlNUR5VWpRJ/i4nOQlWQxUPcxfPPNsoXLExDGW4n1HW+00OsGdR+cMqyZ+RqXUFML0pLX8/ndRYYvBzOXGuZph3BDO4niqZsqA/U0E42nQgyAlqtLPqiJz6zlY5Ym6xx9p2xblbS0sTRACHlbOtM0m+JyG6n/wkJyb8h3KoDePhQtqWnuAAmXIMvFI3cppoTUyBlEQfdAosSBfudQZ6CIXX4psakDe8dsYt40NohswlJ0NEg9LikINRviLgXuM/trUd1PYTa3lfot2eidmzjK8tPWHolRzVa/Dl2gmt0U6TYlIkkKVvaQnlI7FR+cI0J8pgNG+AOlPga0RXGpqYEKL2e6vPAsAm/yoGBdD25QiAjhkun/lDJV9PXfG10nusJ6hCAcA1euLvQO8XcLmFjMvEeoev3LEsqvm/gfhPCqWxteDCzj8Irpu8g+/rEOZZanFiUPr6+7k/pnZQVZLNnjiEUG+4jx/YwkWIwNu5RDnld07N4eNILrOTQPsUvgpTzz9ZqlIEVB/rdeMrLfqImo6ryHb3J0KVOSLc7lrp+HNmDDR3H6Vo7zCGLCEPdzy4MeFbqV+5NiWUJ5ylonvKZnQscK2rbddOP1RhvH3qX2Jvft8NMchlFiqnBR2iKXnHCy5/GnvIoKlRTZKd/DOC+UBkTKgoQGS+xjfUsIwWjlZQfTTCNM8eVRlTEaXYdVMuGc+HlvxFnaPUnqBwsOZ/JqNEzN4fU9ZiJJyPyEuWYKosOXySYoqWQ7NXVqQ1XIlpFjXdD61z9sFoP2vkYoCHxX6aUtE2ltWcjvwTBUE9rgmC7sbYSQR53m2VBeBt4iaMGVs/pMX9mSUzbv7/f38ImuHRQc+RUXKb2dr0mdv6YG3vV6hH+icX1LxXi/lJUKC/ABcHKAcxTP427AxvWGhh8Wd0GRKmEWikfc+MNJ2eWSbrKJnbJCGCl+d3VqJoYCa4HnfnlXez2vkCSexVBG0CY9TtPKeA56ODX5UmwA9UJIt5lpMYt0Q/3BogfYyIHPALmj/X6UTrQtsn2px2SwE/DHuHcbusT3LM4p2x/vD+keAOkdfJWTEK4qRRRiXPjpSHHgzrsphGVoSVAZZ89VVSwa0UEm3qLb+xhbc22r2/6On184fkWlcenl9lqdwA4m0/P3Y07XRDzuvck2YRbivhhQtoAAA="}];
    page.querySelectorAll('.pq').forEach(function (q) {
      var img = q.querySelector('img.av, .av'), w = q.querySelector('.w');
      if (!w) return;
      PEOPLE.forEach(function (p) {
        if (w.textContent.indexOf(p.first) !== 0) return;
        w.textContent = p.label;
        if (img && img.tagName === 'IMG') img.src = p.img;
        else if (img) { var n = document.createElement('img'); n.className = 'av'; n.alt = p.first; n.src = p.img; img.parentNode.replaceChild(n, img); }
      });
    });
    // Sticky join bar: one line on phones, shorter price text on narrow screens
    var bt = page.querySelector('#bar .t');
    if (bt) bt.innerHTML = '<span>Pay what you can</span><span class="bt-dot"> \u00b7 </span><b class="bt-range">$5.11 to $511</b><b class="bt-from">from $5.11</b><span class="bt-mo"> a month</span>';
    // Full value, crossed out, right above the amount they choose (read from the value stack so it stays in sync)
    var amount = page.querySelector('#payForm .amount');
    if (amount && !page.querySelector('.fullval')) {
      var tot = page.querySelector('.valuebox .vb-total b'), fv = document.createElement('p');
      fv.className = 'fullval';
      fv.innerHTML = 'Full value <s>' + ((tot && tot.textContent.trim()) || '$14,679') + '</s>';
      amount.parentNode.insertBefore(fv, amount);
    }
    // Declaration wording: "The purpose of my life is"
    function wording() {
      // After payment nobody is asked to declare a purpose: drop that step, keep the email confirm that sends the Skool invite.
      // (The old GoHighLevel script that required it now just logs a harmless error on submit and lets the invite go through.)
      var ap = page.querySelector('#alPurpose');
      if (ap) {
        var row = ap.closest('.row'); if (row) row.remove(); else ap.remove();
        var ac = page.querySelector('#alCount'); if (ac) ac.remove();
        var cb = page.querySelector('#alConfirm'), cp = cb && cb.querySelector('h3 + p');
        if (cp) cp.textContent = 'Your invite into the community goes to this email. Check it is right, then send it.';
      }
      // Their declaration at the top reads as one full sentence
      var dq = page.querySelector('#declared q'), dt = dq && dq.textContent.trim();
      if (dt && !/^the purpose of my life is/i.test(dt)) {
        dt = dt.replace(/^my purpose is\s*/i, '');
        dq.textContent = 'The purpose of my life is ' + dt.replace(/^To\s/, 'to ') + (/[.!?]$/.test(dt) ? '' : '.');
      }
    }
    wording();
    new MutationObserver(wording).observe(page, { childList: true, subtree: true });

    // Name is asked once, before paying (prefilled from the Discover page when they came from there)
    var pn = page.querySelector('#payForm #name'), pnf = pn && pn.closest('.field');
    if (pnf) pnf.classList.add('al-name');
    var qn = new URLSearchParams(location.search).get('name');
    if (pn && qn && !pn.value && qn.indexOf('{{') < 0) { pn.value = qn; pn.dispatchEvent(new Event('change')); }

    // After payment: send the Skool invite to the email they paid with, no retyping.
    // Waits a few seconds and tries again if Whop has not told us about the payment yet.
    // Shows the short form only if something is missing or it still fails.
    var tries = 0, sending = false;
    function el(id) { return document.getElementById(id); }
    function showForm(msg) {
      sending = false;
      var b = el('alConfirm'); if (b) b.classList.remove('al-auto');
      if (msg && el('alNote')) el('alNote').textContent = msg;
    }
    function autoSend() {
      var box = el('alConfirm'), f = el('alConfirmForm'), done = el('alDone');
      if (sending || !box || box.hidden || !f || f.hidden || (done && !done.hidden)) return;
      var em = el('alEmail'), nm = el('alName');
      if (!em || !nm) return;
      if (!nm.value && pn && pn.value) nm.value = pn.value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim()) || !nm.value.trim()) return showForm();
      sending = true;
      var st = box.querySelector('.al-sending');
      if (!st) { st = document.createElement('p'); st.className = 'al-sending'; f.parentNode.insertBefore(st, f); }
      st.textContent = 'Sending your invite into the community to ' + em.value.trim() + '.';
      box.classList.add('al-auto');
      el('alSend').click();
    }
    function watchConfirm() {
      var box = el('alConfirm'), note = el('alNote'), done = el('alDone');
      if (!box || box.__wopWatch) return; box.__wopWatch = true;
      new MutationObserver(function () { if (!box.hidden) setTimeout(autoSend, 300); }).observe(box, { attributes: true, attributeFilter: ['hidden'] });
      if (done) new MutationObserver(function () { if (!done.hidden) { sending = false; box.classList.remove('al-auto'); } }).observe(done, { attributes: true, attributeFilter: ['hidden'] });
      if (note) new MutationObserver(function () {
        var t = note.textContent || '';
        if (!sending || !t) return;
        if (/could not match/i.test(t) && tries < 10) {
          tries++; note.textContent = '';
          setTimeout(function () { var b = el('alSend'); if (b && sending) b.click(); }, 4000);
        } else if (!/sending/i.test(t)) showForm();
      }).observe(note, { childList: true, characterData: true, subtree: true });
      var fix = el('alFix'); if (fix) fix.addEventListener('click', function () { showForm(); });
      if (!box.hidden) setTimeout(autoSend, 300);
    }
    watchConfirm();
    new MutationObserver(watchConfirm).observe(page, { childList: true, subtree: true });
    // Show the video box even before the real video is added
    var vsl = page.querySelector('#vsl');
    if (vsl && vsl.hidden && !(window.ALIGN && window.ALIGN.VIDEO_EMBED)) vsl.hidden = false;
    // The VSL: starts on its own with no sound (browsers only allow that), with a big "Click to unmute" button.
    // Unmuting starts it over from the beginning with sound.
    if (vsl && !(window.ALIGN && window.ALIGN.VIDEO_EMBED) && !vsl.querySelector('video')) {
      var MEDIA = 'https://kusudi-hub.github.io/wop-pages/media/';
      vsl.innerHTML = '<video id="vslVid" playsinline muted autoplay preload="auto" poster="' + MEDIA + 'alignment-vsl-poster.jpg">' +
        '<source media="(max-width: 700px)" src="' + MEDIA + 'alignment-vsl-720.mp4" type="video/mp4">' +
        '<source src="' + MEDIA + 'alignment-vsl.mp4" type="video/mp4"></video>' +
        '<button type="button" class="vsl-unmute" aria-label="Unmute and play from the start">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '<span class="vu-click">Click to unmute</span><span class="vu-tap">Tap to unmute</span></button>';
      var vv = vsl.querySelector('video'), vu = vsl.querySelector('.vsl-unmute');
      vv.muted = true; vv.defaultMuted = true;
      var tryPlay = function () { var p = vv.play(); if (p && p.catch) p.catch(function () {}); };
      tryPlay();
      vv.addEventListener('canplay', function once() { vv.removeEventListener('canplay', once); if (vv.paused && vv.muted) tryPlay(); });
      var unmute = function () {
        vv.currentTime = 0; vv.muted = false; vv.controls = true;
        vsl.classList.add('vsl-on'); tryPlay();
      };
      vu.addEventListener('click', unmute);
      vv.addEventListener('click', function () { if (vv.muted) unmute(); });
    }
    // Live strip right under the top section
    if (hero && !page.querySelector('.pulse')) {
      var tmp = document.createElement('div'); tmp.innerHTML = STRIP;
      hero.parentNode.insertBefore(tmp.firstElementChild, hero.nextSibling);
    }
    // Live numbers and purposes from the Discover My Purpose feed
    (function next(i) {
      if (i >= FEEDS.length) return;
      fetch(FEEDS[i], { cache: i ? 'no-store' : 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var rows = j && Array.isArray(j.declarations) ? j.declarations : null;
        if (!rows || !rows.length) return next(i + 1);
        applyStats(stats(rows));
        if (window.wopPulse) window.wopPulse(rows);
        if (i === 0) next(1);
      }).catch(function () { next(i + 1); });
    })(0);

    /* strip, count ups, things arriving as you scroll */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEED = [["Kay", "to help others experience freedom", "Indianapolis"], ["Zalika M.", "My purpose is to help others access their inner power in order for them to be empowered to make progress in their life.", "Atlanta"], ["Datrice M.", "to help others be the best version of themselves while leaving a positive impact on the world.", "Champlin"], ["Nicole P.", "My purpose is to give others words of encouragement in order for them to feel cared about and motivated.", "Hampton"], ["Justean W.", "To help people heal their heart so they can align closer with God.", "Norman"], ["Melissa B.", "my purpose is to help others heal their internal trauma in order for them to fully embrace their unique superpower", "Miami"], ["Jennifer B.", "My purpose is to encourage others to push forward in order for them to confidently walk in their purpose.", "McKinney"], ["Fiyinfoluwa O.", "to help others build confidence in themselves, recognize their capabilities, and believe in the value they bring to the world", "Lagos"], ["Shamia B.", "to create a clean space for others to be mentally clear", ""], ["Pamela B.", "my purpose is to help others navigate through all the dark and light tunnels of being an Alzheimer's dementia caregiver", "Bristol"]];
  function clean(t) {
    t = String(t || '').trim().replace(/^(?:the purpose of my life is|my purpose is)\s*/i, '');
    if (!t) return '';
    t = t.charAt(0).toUpperCase() + t.slice(1);
    return /[.!?]$/.test(t) ? t : t + '.';
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function build(list) {
    var track = document.getElementById('pulseTrack');
    if (!track || !list.length) return;
    var html = list.map(function (r) {
      return '<span class="pulse-item"><b>' + esc(r[0]) + '</b>' + (r[2] ? '<small> in ' + esc(r[2]) + '</small>' : '') + '<q>' + esc(clean(r[1])) + '</q></span>';
    }).join('');
    track.innerHTML = '<span class="pulse-set">' + html + '</span><span class="pulse-set" aria-hidden="true">' + html + '</span>';
    pace();
  }
  // Same reading speed on every screen: about 50 pixels a second (35 on phones)
  function pace() {
    var track = document.getElementById('pulseTrack'), set = track && track.firstElementChild;
    if (!set) return;
    var w = set.getBoundingClientRect().width, v = innerWidth < 700 ? 35 : 50;
    if (w) track.style.animationDuration = Math.round(w / v) + 's';
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pace);
  addEventListener('resize', pace);
  build(SEED);
  // Called by the count script once the live feed loads
  window.wopPulse = function (rows) {
    var list = (rows || []).filter(function (r) { return r.first && r.purpose && r.purpose.length < 150; })
      .sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); })
      .slice(0, 18).map(function (r) { return [r.first, r.purpose, r.city || '']; });
    if (list.length >= 6) build(list);
  };

  // Count a number up from zero
  function tween(el, to, prefix) {
    if (still || !to) return;
    var t0 = performance.now(), dur = 1600;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = (prefix || '') + Math.round(to * e).toLocaleString('en-US');
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  if (!('IntersectionObserver' in window)) return;
  var countOnce = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      countOnce.unobserve(e.target);
      e.target.querySelectorAll('[data-wop]').forEach(function (n) { tween(n, parseInt(n.textContent.replace(/\D/g, ''), 10)); });
      var vb = e.target.querySelector('.vb-total b');
      if (vb) tween(vb, parseInt(vb.textContent.replace(/\D/g, ''), 10), '$');
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.proofpill, .valuebox, .pulse-head').forEach(function (el) { countOnce.observe(el); });

  // Sections arrive as you reach them
  var sel = 'section:not(.hero):not(.pulse):not(.logos) h2, .path > li, .valuebox, section[aria-labelledby] article, .so > *, .promise, .host, .quote, .commits li, details';
  var els = [].slice.call(document.querySelectorAll(sel)).filter(function (el) { return !el.closest('.hero') && !el.closest('form'); });
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el, i) {
    if (el.getBoundingClientRect().top < innerHeight * 0.9) return;
    el.classList.add('rv');
    if (el.matches('.path > li')) el.classList.add([].indexOf.call(el.parentNode.children, el) % 2 ? 'from-r' : 'from-l');
    var sib = el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0;
    el.style.transitionDelay = Math.min(sib, 4) * 90 + 'ms';
    seen.observe(el);
  });
  // Backup: never leave anything hidden after a fast scroll
  var tick = 0;
  function sweep() {
    tick = 0;
    document.querySelectorAll('.rv:not(.in)').forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
    });
  }
  addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(sweep); }, { passive: true });
})();

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* Checkout hardening, Nov 14. The page's own card form script rebuilds the Whop card
   form whenever the email or phone field changes, to attach them to the checkout. The
   form mounts early, so for most people the rebuild fires right as they move from the
   contact fields into the card fields, and anything already typed into the card form is
   wiped. The first real member hit this and had to pay twice. Two guards:
   1. A first fill of email or phone no longer rebuilds the form. The member types their
      email inside Whop's own card form instead, which is the address the access pipeline
      uses anyway. Correcting an already filled email still rebuilds, so the checkout is
      never locked to a wrong address. Phone never rebuilds; it only prefills.
   2. When the card form fails to load, it quietly retries twice before asking anyone
      to refresh the page. */
(function () {
  if (window.__wopPayGuard) return; window.__wopPayGuard = true;

  var prevEmail = null;
  function initPrev() {
    if (prevEmail !== null) return;
    var em = document.getElementById('email');
    if (em) prevEmail = em.value || '';
  }
  initPrev(); document.addEventListener('DOMContentLoaded', initPrev); addEventListener('load', initPrev);

  document.addEventListener('change', function (e) {
    var t = e.target; if (!t || !t.id) return;
    if (t.id === 'phone') { e.stopPropagation(); return; }
    if (t.id === 'email') {
      initPrev();
      var was = prevEmail || '';
      prevEmail = t.value || '';
      if (!was) e.stopPropagation();
    }
  }, true);

  /* Retry a failed card form mount by nudging the amount text, which the page's own
     script watches. Capped at two quiet retries per visit; after that the page's own
     "please refresh" message stands. */
  var tries = 0;
  function watch() {
    var txt = document.getElementById('secureTxt');
    var amt = document.getElementById('lineAmt');
    if (!txt || !amt || !('MutationObserver' in window)) return;
    new MutationObserver(function () {
      if ((txt.textContent || '').indexOf('could not load') === -1) return;
      if (tries >= 2) return;
      tries++;
      txt.textContent = 'Reconnecting to the secure card form...';
      setTimeout(function () {
        var t = amt.textContent;
        amt.textContent = t + '​';
        setTimeout(function () { amt.textContent = t; }, 60);
      }, 1200);
    }).observe(txt, { childList: true, characterData: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();

/* Scholarship copy and confirmation, Nov 14. Approval is instant and staying instant, so
   the 48 hour review copy comes down, and a submitted inline application now swaps the
   form for a clear confirmation card naming the exact email to watch for, so nobody
   submits twice or waits for a review that already happened. */
(function () {
  if (window.__wopScholarUx) return; window.__wopScholarUx = true;
  var FINE_NEW = 'No card needed. Every application gets an answer fast, most within minutes.';
  function fixFine() {
    var el = document.getElementById('fineTxt');
    if (el && el.textContent.indexOf('48 hours') > -1) el.textContent = FINE_NEW;
  }
  function confirmCard() {
    var sch = document.getElementById('scholar');
    if (!sch || document.getElementById('wop-sch-done')) return;
    var card = document.createElement('div');
    card.id = 'wop-sch-done';
    card.setAttribute('role', 'status');
    card.style.cssText = 'border:1px solid rgba(46,63,50,.3);border-radius:16px;padding:22px;margin:14px 0;background:rgba(157,179,156,.14)';
    card.innerHTML = '<h3 style="margin:0 0 8px;font-size:20px">Application received.</h3>' +
      '<p style="margin:0">Check your email. Your answer is on its way, usually within minutes. The email is titled <b>Your scholarship is approved</b>. Look in your spam folder too.</p>';
    sch.parentNode.insertBefore(card, sch);
    sch.hidden = true;
    var btn = document.getElementById('payBtn'); if (btn) btn.hidden = true;
    var fine = document.getElementById('fineTxt'); if (fine) fine.hidden = true;
    var note = document.getElementById('preview'); if (note) note.hidden = true;
    card.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function clearCard() {
    var card = document.getElementById('wop-sch-done');
    if (!card) return;
    card.remove();
    var btn = document.getElementById('payBtn'); if (btn) btn.hidden = false;
    var fine = document.getElementById('fineTxt'); if (fine) fine.hidden = false;
  }
  function watch() {
    if (!('MutationObserver' in window)) return;
    var note = document.getElementById('preview');
    if (note) new MutationObserver(function () {
      fixFine();
      var t = note.textContent || '';
      if (t.indexOf('Application received') === 0) confirmCard();
    }).observe(note, { childList: true, characterData: true, subtree: true });
    var fine = document.getElementById('fineTxt');
    if (fine) new MutationObserver(fixFine).observe(fine, { childList: true, characterData: true, subtree: true });
    var s = document.getElementById('slider');
    if (s) s.addEventListener('input', clearCard);
    fixFine();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();

/* Payment return fix (Nov 15): phones that leave the page to pay (Apple Pay,
   bank verification) come back to a plain reload with no payment signal, so
   the confirm step never appears and no welcome goes out. Three nets:
   1. rewrite Whop's return address so it carries ?status=succeeded and no
      #fragment that could swallow it (the page's own resume code handles it)
   2. detect the marker even when it lands inside the #fragment
   3. a resume banner when someone returns within 45 minutes of starting */
(function () {
  if (window.__wopReturnFix) return; window.__wopReturnFix = true;
  var MARK = 'status=succeeded';
  function lsGet(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e){ return null; } }
  function lsSet(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function lsDel(k){ try { localStorage.removeItem(k); } catch(e){} }
  function fireComplete(tries){
    if (typeof window.__alignOnComplete === 'function') {
      try { window.__alignOnComplete({ result: 'payment' }); } catch(e){}
      lsDel('al_paystart');
      return;
    }
    if ((tries||0) < 100) setTimeout(function(){ fireComplete((tries||0)+1); }, 150);
  }
  /* net 1: wrap whichever global owns checkout.create so the return address is query safe */
  var wrapped = false, t0 = Date.now();
  function wrap(){
    if (wrapped) return true;
    try {
      for (var k in window) {
        var o;
        try { o = window[k]; } catch(e){ continue; }
        if (o && o.checkout && typeof o.checkout.create === 'function' && !o.checkout.__wopWrapped) {
          (function(co){
            var orig = co.create;
            co.create = function(src){
              try { if (src && typeof src === 'object' && 'returnUrl' in src) src.returnUrl = location.origin + location.pathname + '?' + MARK; } catch(e){}
              return orig.apply(this, arguments);
            };
            co.__wopWrapped = true;
          })(o.checkout);
          wrapped = true;
        }
      }
    } catch(e){}
    return wrapped;
  }
  var wi = setInterval(function(){ if (wrap() || Date.now() - t0 > 20000) clearInterval(wi); }, 250);
  /* net 2: find the marker wherever it landed */
  function marked(){
    try {
      var s = location.search || '', h = location.hash || '';
      if (s.indexOf(MARK) !== -1) return 'search';
      if (h.indexOf(MARK) !== -1) return 'hash';
      var sp = new URLSearchParams(s.replace(/^\?/, ''));
      if (sp.has('receipt_id') || sp.has('payment_id')) return 'search';
    } catch(e){}
    return '';
  }
  function onReady(fn){ if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  onReady(function(){
    var m = marked();
    if (m === 'hash') { fireComplete(0); return; }
    if (m === 'search') { lsDel('al_paystart'); return; }
    /* net 3: they were mid checkout in this browser less than 45 minutes ago */
    var ps = lsGet('al_paystart'), st = lsGet('al_enroll') || {};
    if (!ps || !ps.t || Date.now() - ps.t > 45 * 60000 || st.confirmed) return;
    var pf = document.getElementById('payForm');
    if (!pf || !pf.parentNode) return;
    var b = document.createElement('div');
    b.id = 'wop-resume';
    b.style.cssText = 'margin:0 0 14px;padding:12px 14px;border:1px solid rgba(232,217,168,.6);border-radius:10px;background:rgba(232,217,168,.14);font-size:14px;line-height:1.5;';
    b.innerHTML = 'Just finished your payment? <a href="#" style="text-decoration:underline;font-weight:600;color:inherit;">Tap here to finish your enrollment</a> and get your community invite.';
    b.querySelector('a').addEventListener('click', function(e){ e.preventDefault(); b.remove(); fireComplete(0); });
    pf.parentNode.insertBefore(b, pf);
  });
  /* remember that a checkout was started in this browser */
  document.addEventListener('change', function(e){
    var t = e.target;
    if (t && t.id === 'email' && t.value && t.value.indexOf('@') > 0) lsSet('al_paystart', { t: Date.now(), email: t.value });
  }, true);
})();

/* Scholarship check (Nov 23): the moment someone picks the free scholarship (the link, the Free stop,
   or sliding to the bottom), a box asks first. "I can do $5.11" puts the slider on $5.11.
   "I truly can't right now" opens the scholarship questions. Closing the box counts as $5.11. */
(function () {
  if (window.__wopSchCheck) return; window.__wopSchCheck = true;
  var IMG = 'https://kusudi-hub.github.io/wop-pages/media/god-is-watching.jpg';
  var passed = false, open = false, box = null;
  try { var pre = new Image(); pre.src = IMG; } catch (e) {}
  var css = document.createElement('style');
  css.textContent =
    '.wop-schk{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(17,25,19,.62);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:wopSchkIn .2s ease-out}' +
    '.wop-schk[hidden]{display:none}' +
    '.wop-schk-card{position:relative;width:100%;max-width:420px;max-height:calc(100vh - 32px);overflow:auto;background:#1F2B22;color:#F7F5F1;border-radius:22px;padding:22px 22px 20px;text-align:center;box-shadow:0 40px 80px -30px rgba(0,0,0,.7);animation:wopSchkUp .28s cubic-bezier(.2,.75,.2,1)}' +
    '.wop-schk-card img{display:block;width:100%;max-width:240px;aspect-ratio:1;object-fit:cover;margin:0 auto 16px;border-radius:16px;background:#F7F7F7}' +
    '.wop-schk-card h3{font-family:var(--display,"Alfa Slab One",Georgia,serif);font-weight:400;font-size:22px;line-height:1.25;margin:0 0 10px;color:#F7F5F1}' +
    '.wop-schk-card p{font-family:var(--body,"Source Serif 4",Georgia,serif);font-size:16px;line-height:1.5;color:#D9E2D8;margin:0 0 18px}' +
    '.wop-schk-card .wop-schk-btns{display:grid;gap:10px}' +
    '.wop-schk-card button.wb{font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:16px;font-weight:600;border-radius:999px;padding:14px 18px;cursor:pointer;border:0}' +
    '.wop-schk-card .wb-yes{background:#F7F5F1;color:#1C2A20}' +
    '.wop-schk-card .wb-no{background:transparent;color:#F7F5F1;box-shadow:inset 0 0 0 1.5px rgba(157,179,156,.6)}' +
    '.wop-schk-card button.wb:focus-visible,.wop-schk-x:focus-visible{outline:3px solid #9DB39C;outline-offset:3px}' +
    '.wop-schk-card .wop-schk-foot{font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:14px;color:#9DB39C;margin:14px 0 0}' +
    '.wop-schk-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(247,245,241,.12);color:#F7F5F1;font-size:20px;line-height:1;cursor:pointer}' +
    '@keyframes wopSchkIn{from{opacity:0}to{opacity:1}}@keyframes wopSchkUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.wop-schk,.wop-schk-card{animation:none}}';
  function build() {
    if (box) return box;
    document.head.appendChild(css);
    box = document.createElement('div');
    box.className = 'wop-schk'; box.hidden = true;
    box.innerHTML =
      '<div class="wop-schk-card" role="dialog" aria-modal="true" aria-labelledby="wopSchkH">' +
        '<button type="button" class="wop-schk-x" aria-label="Close">×</button>' +
        '<img src="' + IMG + '" alt="I\'m watching you" width="240" height="240">' +
        '<h3 id="wopSchkH">Please don\'t take this just because it\'s free. God is watching 👀</h3>' +
        '<p>Scholarships are for people who really can\'t afford $5.11 a month right now. Members who give more pay for these seats.</p>' +
        '<div class="wop-schk-btns"><button type="button" class="wb wb-yes">I can do $5.11</button><button type="button" class="wb wb-no">I truly can\'t right now</button></div>' +
        '<p class="wop-schk-foot">Remember, God is watching 👀</p>' +
      '</div>';
    document.body.appendChild(box);
    box.querySelector('.wb-yes').addEventListener('click', canPay);
    box.querySelector('.wb-no').addEventListener('click', cannotPay);
    box.querySelector('.wop-schk-x').addEventListener('click', canPay);
    box.addEventListener('click', function (e) { if (e.target === box) canPay(); });
    document.addEventListener('keydown', function (e) { if (open && e.key === 'Escape') canPay(); });
    return box;
  }
  function show() {
    build(); open = true; box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { var b = box.querySelector('.wb-yes'); if (b) b.focus(); }, 50);
  }
  function hide() {
    open = false; if (box) box.hidden = true;
    document.documentElement.style.overflow = '';
  }
  function canPay() {
    hide();
    var stop = [].filter.call(document.querySelectorAll('#stops .stop'), function (b) { return b.textContent.trim() === '$5.11'; })[0];
    if (stop) stop.click();
    var s = document.getElementById('slider'); if (s) s.dispatchEvent(new Event('input', { bubbles: true }));
    var amt = document.getElementById('amt'); if (amt) amt.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function cannotPay() {
    passed = true; hide();
    var sch = document.getElementById('scholar'); if (sch) sch.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  function watch() {
    var form = document.getElementById('payForm');
    if (!form || form.__wopSchk) return; form.__wopSchk = true;
    new MutationObserver(function () {
      var free = form.classList.contains('is-free');
      if (free && !passed && !open) show();
      if (!free && open) hide();
    }).observe(form, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  addEventListener('load', watch);
})();

/* Slider (Nov 23): no "Free" spot. $5.11 sits at the far left, $51.10 in the middle, $511 at the far right.
   The page's slider runs 0 to 1000 with 0 to 110 meaning Free. This sets its minimum to 110 and moves the
   labels, the $51.10 mark and the filled part of the track to match. The "Need a free scholarship?" link
   still works: it lowers the minimum so the page can switch to the scholarship, and the minimum comes back
   only when the person moves the slider again. */
(function () {
  if (window.__wopFloor) return; window.__wopFloor = true;
  var MIN = 110, MAX = 1000;
  var st = document.createElement('style');
  st.textContent = '.alignment-page #stops .stop.free{display:none!important}';
  (document.head || document.documentElement).appendChild(st);
  function frac(p) { return Math.min(1, Math.max(0, (p - MIN) / (MAX - MIN))); }
  function at(p) { return 'calc(11px + (100% - 22px) * ' + frac(p).toFixed(4) + ')'; }
  function origP(el) {
    if (el.dataset.wopP) return +el.dataset.wopP;
    var m = /(-?[0-9.]+)%/.exec(el.style.left || '');
    if (!m) return null;
    var p = Math.round(parseFloat(m[1]) * 10);
    el.dataset.wopP = p; return p;
  }
  function placeStops() {
    var els = [].slice.call(document.querySelectorAll('#stops .stop'));
    var mark = document.getElementById('mark'); if (mark) els.push(mark);
    els.forEach(function (el) { var p = origP(el); if (p == null || (el.dataset.wopL && el.style.left === el.dataset.wopL)) return; el.style.left = at(p); el.dataset.wopL = el.style.left; });
  }
  function fill(s) {
    var want = (frac(parseInt(s.value, 10) || 0) * 100).toFixed(2) + '%';
    if (s.style.getPropertyValue('--fill') !== want) s.style.setProperty('--fill', want);
  }
  function setup() {
    var s = document.getElementById('slider');
    if (!s || s.__wopFloor) return !!s; s.__wopFloor = true;
    s.min = MIN; if (parseInt(s.value, 10) < MIN) s.value = MIN;
    placeStops(); fill(s);
    new MutationObserver(function () { fill(s); }).observe(s, { attributes: true, attributeFilter: ['style'] });
    var stops = document.getElementById('stops');
    if (stops) new MutationObserver(placeStops).observe(stops, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
    /* Fix (Nov 24): the scholarship links set the slider to 0 (Free). Putting the minimum straight back to
       110 made the browser move the value up to 110, which the page reads as $5.11, so a submitted
       scholarship form opened the card form instead of applying. Now the minimum stays at 0 while the
       scholarship is open, and goes back to 110 only when the person touches the slider themselves. */
    function toFree() { s.min = 0; }
    ['scholarLink', 'heroScholar'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && !el.__wopFree) { el.__wopFree = true; el.addEventListener('click', toFree, true); }
    });
    function backToFloor() {
      if (s.min === String(MIN)) return;
      s.min = MIN;
      if (parseInt(s.value, 10) < MIN) s.value = MIN;
      fill(s);
      s.dispatchEvent(new Event('input', { bubbles: true }));
    }
    s.addEventListener('pointerdown', backToFloor, true);
    s.addEventListener('touchstart', backToFloor, true);
    s.addEventListener('keydown', backToFloor, true);
    return true;
  }
  if (!setup()) {
    document.addEventListener('DOMContentLoaded', setup); addEventListener('load', setup);
  }
})();

/* Tab icon and title (Nov 24): the World of Purpose mark instead of the GoHighLevel default icon,
   and a real tab title. The same icon URL is set in the GoHighLevel funnel settings too. */
(function () {
  if (window.__wopIcon) return; window.__wopIcon = true;
  var BASE = 'https://kusudi-hub.github.io/wop-pages/icons/';
  var head = document.head || document.documentElement;
  [].forEach.call(document.querySelectorAll('link[rel~="icon"],link[rel="shortcut icon"],link[rel="apple-touch-icon"]'), function (l) { l.parentNode.removeChild(l); });
  [['icon', 'image/svg+xml', 'icon.svg', ''], ['icon', 'image/png', 'favicon-32.png', '32x32'], ['apple-touch-icon', '', 'apple-touch-icon.png', '180x180']].forEach(function (d) {
    var l = document.createElement('link'); l.rel = d[0]; if (d[1]) l.type = d[1]; if (d[3]) l.sizes = d[3]; l.href = BASE + d[2]; head.appendChild(l);
  });
  if (!document.title || !document.title.trim()) document.title = 'Alignment | World of Purpose';
  // The page framework adds its default icon back after load; take it out whenever it shows up
  function dropDefault() {
    [].forEach.call(document.querySelectorAll('link[rel~="icon"],link[rel="shortcut icon"]'), function (l) {
      if (l.href.indexOf(BASE) !== 0) l.parentNode.removeChild(l);
    });
    if (!document.title || !document.title.trim()) document.title = 'Alignment | World of Purpose';
  }
  dropDefault();
  new MutationObserver(dropDefault).observe(head, { childList: true });
})();

/* Phone required (Dec 3, revised): the card form stays open so people can pay right away.
   The Phone box is marked required. If someone starts on the card form with no phone, a note under the
   Phone box asks for it. If they finish paying with no phone, a box asks for their number before they
   move on to the welcome page, and it's saved with their details like any number typed on the page.
   Scholarship applications won't send without a phone number. A number counts once the page's own
   country picker accepts it (it fills the hidden #phone field only for a valid number). */
(function () {
  if (window.__wopPhoneReq) return; window.__wopPhoneReq = true;
  var st = document.createElement('style');
  st.textContent =
    '.wop-phreq{color:#E8846B;font-weight:600}' +
    '.wop-phmsg{margin:6px 0 0;font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:13px;color:#E8846B}' +
    '.wop-phmodal{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(17,25,19,.66);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}' +
    '.wop-phmodal-card{width:100%;max-width:420px;background:#1F2B22;color:#F7F5F1;border-radius:22px;padding:26px 22px 22px;text-align:center;box-shadow:0 40px 80px -30px rgba(0,0,0,.7)}' +
    '.wop-phmodal-card .k{margin:0 0 8px;font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#9DB39C}' +
    '.wop-phmodal-card h3{margin:0 0 8px;font-family:var(--display,"Alfa Slab One",Georgia,serif);font-weight:400;font-size:22px;line-height:1.25}' +
    '.wop-phmodal-card p.b{margin:0 0 16px;font-family:var(--body,"Source Serif 4",Georgia,serif);font-size:16px;line-height:1.5;color:#D9E2D8}' +
    '.wop-phmodal-card .iti{width:100%;display:block;text-align:left}' +
    '.wop-phmodal-card input{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:12px;border:1px solid rgba(157,179,156,.35);background:#152019;color:#F7F5F1;font-size:16px;font-family:var(--ui,"DM Sans",system-ui,sans-serif)}' +
    '.wop-phmodal-card button.go{margin-top:12px;width:100%;padding:14px 18px;border:0;border-radius:999px;background:#F7F5F1;color:#1C2A20;font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:16px;font-weight:600;cursor:pointer}' +
    '.wop-phmodal-card .err{min-height:18px;margin:8px 0 0;font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:13px;color:#E8846B}';
  (document.head || document.documentElement).appendChild(st);
  function $(id) { return document.getElementById(id); }
  function has() { var p = $('phone'); return !!(p && p.value && p.value.replace(/\D/g, '').length >= 7); }
  function isFree() { var f = $('payForm'); return !!(f && f.classList.contains('is-free')); }
  function vis() { return $('phoneVisible') || $('phone'); }
  function note(msg, jump) {
    var v = vis(); if (!v) return;
    var field = v.closest('.field');
    var m = field && field.querySelector('.wop-phmsg');
    if (field && !m) { m = document.createElement('p'); m.className = 'wop-phmsg'; field.appendChild(m); }
    if (m) m.textContent = msg;
    v.classList.add('al-phone-bad');
    if (jump) {
      v.scrollIntoView({ block: 'center', behavior: 'smooth' });
      setTimeout(function () { try { v.focus({ preventScroll: true }); } catch (e) { v.focus(); } }, 350);
    }
  }
  function update() {
    var lab = document.querySelector('#payForm label[for="phoneVisible"], #payForm label[for="phone"]');
    if (lab && !lab.querySelector('.wop-phreq')) lab.insertAdjacentHTML('beforeend', ' <span class="wop-phreq">*</span>');
    if (has()) { var m = document.querySelector('#payForm .wop-phmsg'); if (m) m.textContent = ''; }
  }
  // Starting on the card form with no phone: a gentle note, no jumping around
  window.addEventListener('blur', function () {
    setTimeout(function () {
      var a = document.activeElement, wc = $('whopCheckout');
      if (a && a.tagName === 'IFRAME' && wc && wc.contains(a) && !has() && !isFree()) note('Add your phone number. We text you before every live session.', false);
    }, 0);
  });
  // Scholarship applications need a phone number
  window.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.id === 'payForm' && isFree() && !has()) {
      e.preventDefault(); e.stopImmediatePropagation();
      note('Add your phone number to send your application.', true);
    }
  }, true);

  // Paid with no phone: ask for it before moving on to the welcome page
  function askPhone(done) {
    var wrap = document.createElement('div');
    wrap.className = 'wop-phmodal';
    wrap.innerHTML = '<div class="wop-phmodal-card" role="dialog" aria-modal="true" aria-labelledby="wopPhH">' +
      '<p class="k">Payment received</p>' +
      '<h3 id="wopPhH">One last thing. What\'s your phone number?</h3>' +
      '<p class="b">We text you before every live session so you never miss one.</p>' +
      '<input type="tel" id="wopPhIn" autocomplete="tel" placeholder="Your phone number">' +
      '<p class="err" aria-live="polite"></p>' +
      '<button type="button" class="go">Continue</button></div>';
    document.body.appendChild(wrap);
    document.documentElement.style.overflow = 'hidden';
    var inp = wrap.querySelector('#wopPhIn'), err = wrap.querySelector('.err'), iti = null;
    try {
      if (window.intlTelInput) {
        var c = (window.__alIti && window.__alIti.getSelectedCountryData && window.__alIti.getSelectedCountryData().iso2) || 'us';
        iti = window.intlTelInput(inp, { initialCountry: c, separateDialCode: true, autoPlaceholder: 'off', countryOrder: ['us', 'ng', 'gb', 'ca', 'ke', 'gh', 'za', 'au'] });
      }
    } catch (e) { iti = null; }
    setTimeout(function () { inp.focus(); }, 60);
    function number() {
      if (iti) { try { return iti.isValidNumber() ? iti.getNumber() : ''; } catch (e) { return ''; } }
      var d = inp.value.replace(/\D/g, '');
      if (d.length === 10) return '+1' + d;
      return d.length >= 8 ? '+' + d : '';
    }
    function go() {
      var n = number();
      if (!n) { err.textContent = 'Please enter a valid phone number.'; inp.focus(); return; }
      try { if (window.__alIti) window.__alIti.setNumber(n); } catch (e) {}
      var pv = $('phoneVisible'); if (pv) pv.dispatchEvent(new Event('input', { bubbles: true }));
      var p = $('phone');
      if (p && p.value !== n) { p.value = n; p.dispatchEvent(new Event('input', { bubbles: true })); }
      wrap.remove(); document.documentElement.style.overflow = '';
      done();
    }
    wrap.querySelector('.go').addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  }
  // Sit in front of the page's own "payment finished" step
  function wrapComplete() {
    var f = window.__alignOnComplete;
    if (typeof f !== 'function' || f.__wopPh) return;
    // the page's details script wraps this too; wait for it so this one stays in front
    if (!f.__alWrapped && window.__alignDetails) return;
    var w = function () {
      var self = this, args = arguments;
      if (has()) return f.apply(self, args);
      askPhone(function () { f.apply(self, args); });
    };
    w.__wopPh = true; w.__alWrapped = true;
    window.__alignOnComplete = w;
  }
  wrapComplete();
  setInterval(function () { update(); wrapComplete(); }, 700);
  update();
})();
