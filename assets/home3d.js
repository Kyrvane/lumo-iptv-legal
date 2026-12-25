/* Lumo IPTV home: parallax, tilt, reveal, interactive cast demo, canvases. No trackers, no network requests. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Reveal on scroll.
  var rev = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rev.forEach(function (el) { io.observe(el); });
  } else rev.forEach(function (el) { el.classList.add('in'); });

  // Hero parallax (mouse and scroll), one rAF per frame.
  var stage = $('[data-parallax]');
  if (stage && !reduce) {
    var tv = $('.tv3d', stage), ph = $('.phone3d', stage), tx = 0, ty = 0, pending = false;
    var apply = function () {
      pending = false;
      var sy = Math.min(window.scrollY, 600) / 600;
      tv.style.transform = 'rotateY(' + (-16 + tx * 8) + 'deg) rotateX(' + (6 - ty * 6 + sy * 4) + 'deg)';
      ph.style.transform = 'rotateY(' + (-22 + tx * 12) + 'deg) rotateX(' + (8 - ty * 8) + 'deg) translateZ(80px) translateY(' + (-sy * 30) + 'px)';
    };
    var req = function () { if (!pending) { pending = true; requestAnimationFrame(apply); } };
    window.addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; req(); }, { passive: true });
    window.addEventListener('scroll', req, { passive: true });
  }

  // Tilt cards with a specular highlight that follows the pointer.
  if (!reduce) $$('.tilt').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((x - .5) * 12) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * 10) + 'deg');
      el.style.setProperty('--mx', (x * 100) + '%'); el.style.setProperty('--my', (y * 100) + '%'); el.style.setProperty('--spec', 1);
    });
    el.addEventListener('pointerleave', function () { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--spec', 0); });
  });

  // Gallery tabs.
  var tabs = $$('.tabs [role="tab"]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) { o.setAttribute('aria-selected', o === t ? 'true' : 'false'); });
      $$('.gal-frame img').forEach(function (im) { im.classList.toggle('on', im.getAttribute('data-g') === t.getAttribute('data-tab')); });
    });
  });

  // Animated, rights-free "live TV" picture: an invented channel (Velocity 4K) with a moving landscape.
  var live = $('#castScreen canvas');
  var liveOn = false;
  function drawLive(t) {
    if (!live) return;
    var c = live.getContext('2d'), w = live.width, h = live.height;
    var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04111f'); g.addColorStop(.55, '#0b3b63'); g.addColorStop(1, '#020409');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    var sx = w * .5 + Math.sin(t / 3000) * w * .15, sy = h * .42;
    var sg = c.createRadialGradient(sx, sy, 5, sx, sy, 160); sg.addColorStop(0, 'rgba(255,214,120,1)'); sg.addColorStop(.25, 'rgba(255,140,60,.6)'); sg.addColorStop(1, 'rgba(255,120,40,0)');
    c.fillStyle = sg; c.fillRect(0, 0, w, h);
    for (var k = 0; k < 3; k++) {
      c.fillStyle = ['#0a2236', '#071827', '#030b13'][k]; c.beginPath(); c.moveTo(0, h);
      for (var x = 0; x <= w; x += 16) {
        var y = h * (.58 + k * .1) + Math.sin((x + t * (0.03 + k * 0.03)) / (90 - k * 18)) * (26 - k * 6) + Math.sin((x - t * .02) / 37) * 6;
        c.lineTo(x, y);
      }
      c.lineTo(w, h); c.closePath(); c.fill();
    }
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(24, h - 64, 300, 40);
    c.fillStyle = '#22d3ee'; c.font = '700 18px system-ui, sans-serif'; c.fillText('VELOCITY 4K', 36, h - 38);
    c.fillStyle = '#e2e8f0'; c.font = '500 14px system-ui, sans-serif'; c.fillText('Nordic Peak · live demo', 160, h - 38);
    c.fillStyle = '#ef4444'; c.beginPath(); c.arc(w - 40, 34, 7, 0, 6.3); c.fill();
    c.fillStyle = '#fff'; c.font = '800 14px system-ui, sans-serif'; c.fillText('LIVE', w - 86, 39);
  }
  function liveLoop(t) { if (!liveOn) return; drawLive(t); requestAnimationFrame(liveLoop); }

  // Cast demo: the phone remote drives the TV.
  var screenEl = $('#castScreen'), ring = $('.focus-ring'), osd = $('#castOsd'), pulse = $('.pulse');
  if (screenEl) {
    var cur = 'home', col = 0, row = 0, vol = 24, ch = 1, last = 0, osdTimer = 0;
    var show = function (name) {
      cur = name; $$('.scr', screenEl).forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-scr') === name); });
      ring.style.opacity = name === 'live' ? '0' : '.9';
      liveOn = name === 'live' && !reduce; if (liveOn) requestAnimationFrame(liveLoop); else drawLive(0);
      col = GRID[name] ? GRID[name].col : 0; row = 0; place();
    };
    // Where the posters are on each screen (percent of the picture), so the ring always sits on a poster.
    var GRID = { home: { x: 9.7, y: 59.3, w: 11.9, h: 31.5, sx: 13.07, sy: 0, cols: 6, rows: 1, col: 3 },
      films: { x: 3, y: 15.4, w: 17.7, h: 34.5, sx: 19.06, sy: 40, cols: 5, rows: 2, col: 1 },
      series: { x: 3, y: 15.4, w: 17.7, h: 34.5, sx: 19.06, sy: 40, cols: 5, rows: 2, col: 1 } };
    var place = function () { var g = GRID[cur]; if (!g) return; col = Math.min(col, g.cols - 1); row = Math.min(row, g.rows - 1);
      ring.style.width = g.w + '%'; ring.style.height = g.h + '%'; ring.style.left = (g.x + col * g.sx) + '%'; ring.style.top = (g.y + row * g.sy) + '%'; };
    var say = function (txt) { osd.textContent = txt; osd.classList.add('on'); clearTimeout(osdTimer); osdTimer = setTimeout(function () { osd.classList.remove('on'); }, 1200); };
    var press = function (k, btn) {
      if (btn) { btn.classList.add('press'); setTimeout(function () { btn.classList.remove('press'); }, 160); }
      if (pulse && !reduce) { pulse.classList.remove('go'); void pulse.offsetWidth; pulse.classList.add('go'); }
      switch (k) {
        case 'films': show('films'); say('Films'); break;
        case 'series': show('series'); say('Series'); break;
        case 'live': show('live'); say('Live TV · CH ' + ch); break;
        case 'home': show('home'); say('Home'); break;
        case 'right': col = col + 1; place(); break;
        case 'left': col = Math.max(0, col - 1); place(); break;
        case 'down': row = row + 1; place(); break;
        case 'up': row = Math.max(0, row - 1); place(); break;
        case 'ok': if (cur === 'home') { show('live'); say('Live TV · CH ' + ch); } else say('OK'); break;
        case 'ch': ch++; if (cur !== 'live') show('live'); say('CH ' + ch + ' · Velocity 4K'); break;
        case 'vol': vol = Math.min(100, vol + 1); say('Volume ' + vol); break;
      }
    };
    $$('.remote button').forEach(function (b) {
      b.addEventListener('click', function () { last = Date.now(); press(b.getAttribute('data-k'), b); });
    });
    // Automatic demo loop while nobody touches the remote (and the section is on screen).
    var script = ['right', 'right', 'films', 'right', 'down', 'series', 'right', 'home', 'ok', 'ch', 'vol', 'home'], step = 0, visible = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(screenEl);
    if (!reduce) setInterval(function () {
      if (!visible || Date.now() - last < 6000) return;
      var k = script[step++ % script.length];
      press(k, $('.remote button[data-k="' + k + '"]'));
    }, 1600);
    col = GRID.home.col; place();
    drawLive(0);
  }

  // FSR before/after: a generated scene, soft on the left, sharp on the right.
  var sc = $('#sruCanvas'), sr = $('#sruRange');
  if (sc) {
    var scene = document.createElement('canvas'); scene.width = sc.width; scene.height = sc.height;
    (function () {
      var c = scene.getContext('2d'), w = scene.width, h = scene.height;
      var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1d33'); g.addColorStop(1, '#02060b'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (var i = 0; i < 60; i++) { c.fillStyle = 'rgba(255,255,255,' + (Math.random() * .8) + ')'; c.fillRect(Math.random() * w, Math.random() * h * .5, 1.5, 1.5); }
      var x = 0; while (x < w) {
        var bw = 30 + Math.random() * 40, bh = 60 + Math.random() * 150; c.fillStyle = '#050b14'; c.fillRect(x, h - bh, bw - 4, bh);
        for (var yy = h - bh + 8; yy < h - 6; yy += 10) for (var xx = x + 5; xx < x + bw - 9; xx += 8) if (Math.random() < .4) { c.fillStyle = Math.random() < .5 ? '#67e8f9' : '#f0abfc'; c.fillRect(xx, yy, 3, 4); }
        x += bw;
      }
      c.fillStyle = '#e2e8f0'; c.font = '800 30px system-ui, sans-serif'; c.fillText('NEON HARBOR', 24, 46);
    })();
    var soft = document.createElement('canvas'); soft.width = sc.width; soft.height = sc.height;
    var sctx = soft.getContext('2d'); sctx.filter = 'blur(2.2px)'; sctx.drawImage(scene, 0, 0);
    var drawBA = function () {
      var c = sc.getContext('2d'), p = (sr ? +sr.value : 50) / 100, cut = Math.round(sc.width * p);
      c.drawImage(scene, 0, 0); c.drawImage(soft, 0, 0, cut, sc.height, 0, 0, cut, sc.height);
      c.fillStyle = '#22d3ee'; c.fillRect(cut - 1, 0, 3, sc.height);
    };
    drawBA(); if (sr) sr.addEventListener('input', drawBA);
  }

  // Loudness: uneven waves settle into one level.
  var lc = $('#loudCanvas');
  if (lc) {
    var lctx = lc.getContext('2d'), lon = false;
    var drawLoud = function (t) {
      var w = lc.width, h = lc.height; lctx.clearRect(0, 0, w, h);
      var phase = reduce ? 1 : (Math.sin(t / 2200) + 1) / 2;
      for (var x = 0; x < w; x += 6) {
        var raw = (Math.sin(x / 9 + t / 160) * .5 + .5) * (x < w * .33 ? 1 : x < w * .66 ? .3 : .85);
        var level = raw * (1 - phase) + (.45 + Math.sin(x / 9 + t / 160) * .12) * phase;
        var bh = Math.max(4, level * h * .9);
        lctx.fillStyle = 'rgba(34,211,238,' + (.35 + level * .6) + ')'; lctx.fillRect(x, (h - bh) / 2, 4, bh);
      }
      if (lon) requestAnimationFrame(drawLoud);
    };
    if ('IntersectionObserver' in window && !reduce) new IntersectionObserver(function (es) {
      lon = es[0].isIntersecting; if (lon) requestAnimationFrame(drawLoud);
    }).observe(lc);
    drawLoud(0);
  }
})();
