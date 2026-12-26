/* Lumo IPTV: the 3D connection guide. Plays the steps of the chosen situation; drag to look around. No network requests. */
(function () {
  'use strict';
  var root = document.querySelector('[data-g3]'); if (!root) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || root).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
  var view = $('.g3-view'), world = $('.g3-world'), tabs = $$('.g3-tabs button'), lists = $$('.g3-steps'), btn = $('.g3-play'), bar = $('.g3-prog i'), tap = $('.g3-tap');
  var tab = 0, step = 0, playing = !reduce, seen = false, at = 0, STEP = 5200, last = 0, yaw = 0, pitch = 0, hand = 0, drag = null;
  // Camera (turn, tilt, distance, shift) for what a step is about.
  var CAM = { tv: [8, -6, -40, -30, 0], phone: [-24, -5, 190, -150, -10], both: [-12, -8, -20, -28, 0], far: [-30, -10, -60, 0, 0] }, now = CAM.both.slice(), goal = CAM.both;

  var dots = $$('.g3-link i');
  function link(t, dir) {   // small lights along a curve between the phone and the tv
    dots.forEach(function (d, i) {
      if (!dir) { d.style.opacity = 0; return; }
      var p = ((t / 1500) + i / dots.length) % 1, q = dir > 0 ? p : 1 - p;
      var x = 250 + (-70 - 250) * q, y = 30 - 150 * Math.sin(Math.PI * q) - 90 * q, z = 215 - 150 * q;
      d.style.transform = 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px) scale(' + (.55 + .6 * Math.sin(Math.PI * p)) + ')'; d.style.opacity = Math.sin(Math.PI * p);
    });
  }
  var live = $('canvas'), ctx = live && live.getContext('2d');
  function film(t) {   // a drawn, rights-free picture: hills, a sun and stars
    if (!ctx) return; var w = live.width, h = live.height, g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0b1030'); g.addColorStop(.6, '#5b2a6e'); g.addColorStop(1, '#f0915a'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    var sx = w * (.5 + .2 * Math.sin(t / 5200)), s = ctx.createRadialGradient(sx, h * .56, 4, sx, h * .56, 120); s.addColorStop(0, '#fff2c4'); s.addColorStop(.2, 'rgba(255,196,110,.9)'); s.addColorStop(1, 'rgba(255,140,80,0)'); ctx.fillStyle = s; ctx.fillRect(0, 0, w, h);
    for (var k = 0; k < 3; k++) { ctx.fillStyle = ['#432155', '#24123a', '#0a0616'][k]; ctx.beginPath(); ctx.moveTo(0, h); for (var x = 0; x <= w; x += 12) ctx.lineTo(x, h * (.62 + k * .11) + Math.sin((x + t * (.012 + k * .02)) / (70 - k * 14)) * (22 - k * 5)); ctx.lineTo(w, h); ctx.fill(); }
  }
  function lis() { return $$('button', lists[tab]); }
  function show(n, user) {
    var b = lis(); step = (n + b.length) % b.length; at = 0;
    b.forEach(function (x, i) { if (i === step) x.setAttribute('aria-current', 'step'); else x.removeAttribute('aria-current'); });
    var d = b[step].dataset;
    $$('.g3-tv .g3-s').forEach(function (s) { s.classList.toggle('on', s.dataset.s === d.tv); });
    $$('.g3-ph .g3-s').forEach(function (s) { s.classList.toggle('on', s.dataset.s === d.ph); });
    goal = CAM[d.cam] || CAM.both; root.dataset.link = d.link || '0';
    tap.classList.remove('on'); if (d.tap) { var p = d.tap.split(','); tap.style.left = p[0] + '%'; tap.style.top = p[1] + '%'; void tap.offsetWidth; tap.classList.add('on'); }
    var u = $('.g3-br .url'); if (u) u.dataset.n = 0;
    if (user) { hand = 0; yaw = pitch = 0; } if (reduce) draw(0, true);
  }
  function pick(n) { tab = n; tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; }); lists.forEach(function (l, i) { l.hidden = i !== n; }); show(0, true); }
  function label() { btn.textContent = playing ? btn.dataset.pause : btn.dataset.play; btn.setAttribute('aria-pressed', !playing); }
  function draw(t, once) {
    var w = view.clientWidth, h = view.clientHeight, fit = Math.min(w / 800, h / 500) * 1.08;
    for (var i = 0; i < 5; i++) now[i] += (goal[i] - now[i]) * (once ? 1 : .045);
    var sway = once ? 0 : Math.sin(t / 4200) * 5;
    world.style.transform = 'scale(' + fit + ') translate3d(' + now[3] + 'px,' + (now[4] + 6) + 'px,' + now[2] + 'px) rotateX(' + (now[1] + pitch) + 'deg) rotateY(' + (now[0] + sway + yaw) + 'deg)';
    link(t, once ? 0 : +root.dataset.link); film(t);
    var u = $('.g3-br .url'); if (u) { var full = u.dataset.url, n = once ? full.length : Math.min(full.length, Math.floor(at / 130)); if (u.textContent.length !== n) u.textContent = full.slice(0, n); }
  }
  function loop(t) {
    requestAnimationFrame(loop); if (!seen || document.hidden) { last = t; return; }
    var dt = Math.min(60, t - last); last = t; at += dt;
    if (playing && !drag) { bar.style.transform = 'scaleX(' + Math.min(1, at / STEP) + ')'; if (at > STEP) show(step + 1); }
    if (!drag && (yaw || pitch)) { hand += dt; if (hand > 2500) { yaw *= .96; pitch *= .96; if (Math.abs(yaw) < .1) yaw = pitch = 0; } }
    draw(t);
  }
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { pick(i); }); t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); var n = (i + d + tabs.length) % tabs.length; pick(n); tabs[n].focus(); } }); });
  lists.forEach(function (l) { $$('button', l).forEach(function (b, i) { b.addEventListener('click', function () { show(i, true); }); }); });
  btn.addEventListener('click', function () { playing = !playing; label(); });
  view.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; drag = [e.clientX, e.clientY, yaw, pitch]; view.setPointerCapture(e.pointerId); });
  view.addEventListener('pointermove', function (e) { if (!drag) return; yaw = Math.max(-75, Math.min(75, drag[2] + (e.clientX - drag[0]) * .35)); pitch = Math.max(-24, Math.min(14, drag[3] - (e.clientY - drag[1]) * .2)); hand = 0; if (reduce) draw(0, true); });
  ['pointerup', 'pointercancel'].forEach(function (n) { view.addEventListener(n, function () { drag = null; }); });
  label(); pick(0);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(view); else seen = true;
  if (reduce) { btn.hidden = true; draw(0, true); addEventListener('resize', function () { draw(0, true); }); } else requestAnimationFrame(loop);
  window.lumoGuide = { pick: pick, show: show, draw: draw, pause: function () { playing = false; label(); } };
})();
