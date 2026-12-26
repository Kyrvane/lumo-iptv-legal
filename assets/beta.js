// Founding Beta pages: language (NL/EN), the live place counter, the sign-up form and the feedback form.
// Sends only what the visitor types to the Lumo server; no cookies, no trackers. Browser storage only remembers NL/EN.
(() => {
  const NL = {
    eyebrow: 'Founding Beta · max. 100 testers', h1a: 'Test Lumo IPTV als eerste.', h1b: 'Krijg 1 jaar gratis.',
    lead: 'We zoeken maximaal 100 Founding Beta Testers op Android TV, Google TV, Android-mediaboxen en tablets (telefoons ook welkom). Test minimaal 14 dagen, vertel wat je vindt, en na een geslaagde lancering krijg je 1 volledig jaar Lumo IPTV Premium gratis.',
    cta: 'Claim je plek', see: 'Bekijk Lumo IPTV', counterLabel: 'Founding Beta-plekken vrij', counterLoading: 'Plekken tellen…', regLabel: 'mensen hebben zich al aangemeld', regNote: 'Iedereen kan zich aanmelden. De eerste 100 krijgen een persoonlijke bèta-key; wie daarna komt, staat op de wachtlijst en krijgt een key zodra er een plek vrijkomt.',
    stepsH: 'Zo werkt het', s1h: 'Aanmelden', s1p: 'Vul het e-mailadres van het Google Play-account op je tv, box of tablet in, en je apparaat.',
    s2h: 'Code ontvangen', s2p: 'Je krijgt meteen per e-mail je persoonlijke bèta-code (1 maand gratis Lumo Premium) en de installatielink van Google Play. De link werkt zodra we je adres in de test hebben gezet.',
    s3h: '14 dagen testen', s3p: 'Open Lumo op minimaal 14 dagen en geef kort feedback. Na een geslaagde lancering krijg je automatisch 1 jaar Lumo IPTV Premium gratis.',
    formH: 'Claim je Founding Beta-plek', emailL: 'E-mailadres', emailHint: 'Gebruik het e-mailadres van het Google-account op je tv, box of tablet: dat adres zetten we in de test van Google Play. Een adres zonder Google-account kan niet meedoen.',
    devL: 'Hoofdapparaat', devBox: 'Android-mediabox', devTab: 'Android-tablet', devPhone: 'Android-telefoon', modelL: 'Merk en model', optional: '(optioneel)',
    mailLangL: 'Taal van de e-mails',
    agree: 'Ik test Lumo IPTV minimaal 14 dagen en ga akkoord met het <a href="https://kyrvane.github.io/lumo-iptv-legal/">privacybeleid</a> en de <a href="terms.html#beta">Founding Beta-voorwaarden</a>.',
    submit: 'Claim mijn plek', submitWait: 'Op de wachtlijst', sending: 'Bezig…', slow: 'Je aanmelding wordt verwerkt en de e-mail verstuurd. Dit kan tot 30 seconden duren; sluit deze pagina niet.',
    small: 'Eén plek per Google-account. Lumo IPTV is alleen een speler: er worden geen zenders, films, series of afspeellijsten meegeleverd. Je hebt Android 7.0 of nieuwer met Google Play en 2 GB geheugen nodig; zie <a href="connect-nl.html#device">alle eisen</a>.',
    doneH: 'Kijk in je mailbox', doneP: 'Bedankt voor je aanmelding! Je persoonlijke bèta-code (1 maand gratis Lumo Premium) en de installatielink staan in de e-mail die je nu krijgt. De link werkt zodra we je adres in de test van Google Play hebben gezet. Zijn alle plekken bezet, dan staat in de e-mail dat je op de wachtlijst staat. Na 10 minuten nog geen e-mail? Kijk in je spammap.',
    faqH: 'Vragen', q1: 'Wat telt als testdag?', a1: 'Een dag waarop je Lumo IPTV opent. Veertien verschillende dagen is genoeg; je hoeft niet urenlang te kijken.',
    q2: 'Wanneer krijg ik het gratis jaar?', a2: 'Na de publieke lancering op Google Play krijgt elke Founding Beta Tester die 14 testdagen haalde automatisch 365 dagen Lumo IPTV Premium op hetzelfde Google-account, met een bevestiging per e-mail.',
    q3: 'Wat gebeurt er met mijn e-mailadres?', a3: 'Het wordt alleen gebruikt voor de gesloten test op Google Play, om je code en de testmails te sturen en om de beloning toe te kennen. Vraag het ons en we verwijderen het.',
    left: (o, t) => `Nog ${o} van de ${t} Founding Beta-plekken vrij`, full: (t, w) => `Alle ${t} plekken zijn bezet. Meld je aan voor de wachtlijst${w ? ` (${w} wachtend)` : ''}.`,
    offline: 'De teller is even niet bereikbaar. Aanmelden kan wel.',
    errEmail: 'Vul een geldig e-mailadres in.', errDevice: 'Kies je apparaat.', errAgree: 'Vink aan dat je minimaal 14 dagen test en akkoord gaat.', errNet: 'Geen verbinding met de Lumo-server. Probeer het zo opnieuw.',
    fbH: 'Feedback in 30 seconden', fbRate: 'Hoe draait Lumo bij jou?', fbDev: 'Apparaat', fbVer: 'Versie (Instellingen › Over)', fbText: 'Wat valt op? Werkt iets niet, schrijf dan wat je deed.',
    mailH: 'Bijna klaar: verstuur de e-mail',
    mailP: 'De Lumo-server is even niet bereikbaar. Je e-mailprogramma opent nu met je aanmelding voor <b>lumoiptv.official@gmail.com</b>: druk op Verzenden. We zetten je e-mailadres in de test van Google Play en sturen je de installatielink en je bèta-code.',
    mailAlt: 'Opent er niets? Stuur dan zelf een e-mail naar lumoiptv.official@gmail.com met je Google Play-e-mailadres en je apparaat.',
    fbSend: 'Versturen', fbThanks: 'Dank je! Je feedback is binnen.', fbNoLink: 'Open deze pagina via de link in je e-mail.',
    what: 'Lumo IPTV is een snelle, moderne mediaspeler voor Android TV, Google TV en Android. Windows volgt later.',
    byoc: '<b>Breng je eigen content mee.</b> Lumo IPTV is alleen een speler: het levert of verkoopt geen zenders, afspeellijsten, films of series. Je voegt je eigen IPTV-dienst toe (M3U of Xtream Codes).',
    shotsH: 'Een blik op de app', shotsNote: 'Schermen van Lumo IPTV 4.2.0 op Android TV, met verzonnen democontent. Tik op een scherm om het te vergroten.',
    vidCap: 'Een rondje langs de schermen: Home, Live tv, de gids, Films, Landen, Series, Terugkijken en Instellingen (zonder geluid).',
    capLive: 'Live tv met beeld en programma\u2019s naast elkaar', capGuide: 'Een gids die je in één oogopslag leest', capLand: 'Kies een land en zie de films of series', capPlayer: 'Van zender wisselen terwijl het beeld doorspeelt', capBack: 'Terugkijken wat je miste, als je aanbieder dat heeft', capHome: 'Home: alles wat je kijkt op één plek', capFilms: 'Films met zoeken en filters', capSeries: 'Series, overzichtelijk gesorteerd',
    whyH: 'Waarom Lumo IPTV?',
    why1H: 'Geen reclame, licht en snel', why1P: 'Geen advertenties en geen rommel. Een rustige, OLED-zwarte interface die snel start en soepel blijft, ook op goedkope boxen met 2 GB geheugen.',
    why2H: 'Eén app voor tv en telefoon', why2P: 'Dezelfde Lumo op je tv, box, tablet en telefoon, en je telefoon werkt als afstandsbediening. Een Windows-versie volgt later.',
    why3H: 'Grote lijsten, duidelijke gids', why3P: 'Grote M3U- en Xtream Codes-lijsten lopen soepel, met een leesbare tv-gids en aparte onderdelen voor Live tv, Films en Series.',
    perks: '<li><b>Maar 100 plekken</b> voor Founding Beta Testers</li><li><b>1 maand Lumo Premium gratis</b> tijdens de test</li><li><b>1 volledig jaar gratis</b> na de lancering, als je 14 dagen test</li>',
    nospam: 'Geen spam. We mailen je alleen over de Founding Beta: je code, de start van de bèta en een paar korte testmomenten. Geen nieuwsbrief, en we delen je adres nooit.',
    nowH: 'De bèta is live: installeer Lumo IPTV via Google Play',
    nowP: 'Google heeft de bèta goedgekeurd. Meld je hieronder aan en je krijgt meteen per e-mail je persoonlijke bètacode en de installatielink. We zetten je adres met de hand in de test van Google Play; <b>zodra dat gedaan is, werkt de link</b>.',
    n1h: 'Aanmelden', n1p: 'De eerste 100 krijgen hun persoonlijke code en de installatielink meteen per e-mail.',
    n2h: 'Wij zetten je in de test', n2p: 'Tot die tijd zegt Google Play dat de app niet gevonden is. Probeer de link iets later opnieuw.',
    n3h: 'Installeren en activeren', n3p: 'Open de link met hetzelfde Google-account, installeer Lumo IPTV en vul je code in bij Instellingen › Abonnement.',
    keepH: 'Kan Google Play de app niet vinden?',
    keepP: 'Dan staat je adres nog niet in de test, of is op dat apparaat een ander Google-account actief. Kies in Google Play het account waarmee je je hebt aangemeld en open de link later opnieuw.',
    discord: 'Praat mee met de testers op Discord', close: 'Sluiten',
  };
  const EN_EXTRA = {
    left: (o, t) => `${o} of ${t} Founding Beta places left`, full: (t, w) => `All ${t} places are taken. Join the waitlist${w ? ` (${w} waiting)` : ''}.`,
    offline: 'The counter cannot be reached right now. You can still sign up.', submitWait: 'Join the waitlist', sending: 'Sending…', slow: 'Your sign-up is being processed and the e-mail sent. This can take up to 30 seconds; please keep this page open.',
    errEmail: 'Enter a valid e-mail address.', errDevice: 'Choose your device.', errAgree: 'Tick that you will test for 14 days and agree.', errNet: 'No connection to the Lumo server. Please try again shortly.',
    mailH: 'Almost done: send the e-mail',
    mailP: 'The Lumo server cannot be reached right now. Your e-mail app now opens with your sign-up for <b>lumoiptv.official@gmail.com</b>: press Send. We add your e-mail address to the Google Play test and send you the install link and your beta code.',
    mailAlt: 'Nothing opened? Then send an e-mail yourself to lumoiptv.official@gmail.com with your Google Play e-mail address and your device.',
    fbThanks: 'Thank you! Your feedback is in.', fbNoLink: 'Open this page through the link in your e-mail.',
  };
  // The server answers in Dutch; English visitors get the same meaning in English.
  const SERVER_EN = [[/geldig e-mailadres/, 'Enter a valid e-mail address.'], [/wegwerp/, 'Use the e-mail address of your Google Play account (no throwaway address).'],
    [/apparaat/, 'Choose your device.'], [/14 dagen/, 'Tick that you will test for 14 days and agree.'], [/rustig/, 'Please fill in the form calmly and try again.'],
    [/te veel/, 'Too many attempts. Please try again in an hour.'], [/niet ingesteld/, 'Sign-up opens soon.'], [/feedbacklink/, 'This feedback link is not valid; use the link from your e-mail.'],
    [/cijfer/, 'Give a rating or write something.']];

  const $ = (s) => document.querySelector(s);
  const EN = {};
  document.querySelectorAll('[data-i]').forEach((el) => { EN[el.dataset.i] = el.innerHTML; });
  let lang = 'en';
  const t = (k) => (lang === 'nl' ? NL[k] : (EN_EXTRA[k] ?? EN[k]));
  const store = { get() { try { return localStorage.getItem('lumo-lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('lumo-lang', v); } catch { /* private mode */ } } };
  let slots = null;
  // Mail mode: the Lumo server cannot be reached, so the page asks for the sign-up by e-mail (see mailSignUp).
  let mailMode = false;
  const MAIL = {
    nl: { counterLabel: 'Aanmelden is open', note: 'Eerste ronde: de gesloten test (Alpha) van Lumo IPTV op Google Play. Maximaal 100 plekken.',
      s2h: 'Uitnodiging ontvangen', s2p: 'We zetten je e-mailadres in de gesloten test op Google Play en mailen je de installatielink en je persoonlijke bèta-code (30 dagen gratis Premium tijdens de test).',
      n1h: 'Meld je nu aan', n1p: 'Meld je hieronder aan. Je persoonlijke code mailen we je later.',
      submit: 'Aanmelden per e-mail' },
    en: { counterLabel: 'Sign-up is open', note: 'First round: the closed test (Alpha) of Lumo IPTV on Google Play. Up to 100 places.',
      s2h: 'Get your invite', s2p: 'We add your e-mail address to the closed test on Google Play and e-mail you the install link and your personal beta code (30 days of free Premium during the test).',
      n1h: 'Sign up now', n1p: 'Sign up below. We e-mail you your personal code later.',
      submit: 'Sign up by e-mail' },
  };
  function applyMail() {
    const m = MAIL[lang];
    document.querySelectorAll('[data-i=counterLabel]').forEach((el) => { el.textContent = m.counterLabel; });
    document.querySelectorAll('[data-i=s2h]').forEach((el) => { el.textContent = m.s2h; });
    ['n1h', 'n1p'].forEach((k) => document.querySelectorAll(`[data-i=${k}]`).forEach((el) => { el.textContent = m[k]; }));
    document.querySelectorAll('[data-i=s2p]').forEach((el) => { el.textContent = m.s2p; });
    document.querySelectorAll('.bx-c-big, .bx-bar').forEach((el) => { el.hidden = true; });
    const note = document.querySelector('#bx-note'); if (note) note.textContent = m.note;
    const btn = document.querySelector('#bx-submit'); if (btn && !btn.disabled) btn.textContent = m.submit;
  }

  function apply(l) {
    lang = l === 'nl' ? 'nl' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i]').forEach((el) => { const v = lang === 'nl' ? NL[el.dataset.i] : EN[el.dataset.i]; if (v) el.innerHTML = v; });
    document.querySelectorAll('[data-setlang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setlang === lang)));
    const sel = $('#bx-lang'); if (sel && !sel.dataset.touched) sel.value = lang;
    showSlots();
    if (mailMode) applyMail();
  }
  const q = new URLSearchParams(location.search).get('lang');
  // English for everyone until the visitor chooses NL (button, or ?lang=nl); that choice is remembered.
  apply(q || store.get() || 'en');
  document.querySelectorAll('[data-setlang]').forEach((b) => b.addEventListener('click', () => { store.set(b.dataset.setlang); apply(b.dataset.setlang); }));
  $('#bx-lang')?.addEventListener('change', (e) => { e.target.dataset.touched = '1'; });

  const form = $('#bx-form') || $('#bx-fb');
  const api = form?.dataset.api || '';
  const serverText = (m) => (lang === 'nl' ? m : (SERVER_EN.find(([re]) => re.test(m))?.[1] || 'Something went wrong. Please try again.'));

  function showSlots() {
    const note = $('#bx-note'); if (!note) return;
    const submit = $('#bx-submit');
    if (slots === 'offline') { mailMode = true; applyMail(); return; }
    if (!slots) { note.textContent = t('counterLoading'); return; }
    $('#bx-open').textContent = slots.full ? '0' : String(slots.open);
    $('#bx-total').textContent = String(slots.total);
    $('#bx-fill').style.width = `${Math.round((slots.taken / slots.total) * 100)}%`;
    note.textContent = slots.full ? t('full')(slots.total, slots.waitlist) : t('left')(slots.open, slots.total);
    // Everyone who signed up: the 100 places plus the waitlist (the server only gives numbers, never names).
    const reg = $('#bx-reg'), box = $('#bx-reg-box');
    if (reg && box) { reg.textContent = String((slots.taken || 0) + (slots.waitlist || 0)); box.hidden = false; }
    if (submit && !submit.disabled) submit.textContent = slots.full ? t('submitWait') : t('submit');
  }
  if ($('#bx-note')) {
    fetch(api + '/beta/slots', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((s) => { slots = s; showSlots(); }).catch(() => { slots = 'offline'; showSlots(); });
  }

  // ---------------------------------------------------------------- sign-up
  const started = Date.now();
  $('#bx-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target, msg = $('#bx-msg'), btn = $('#bx-submit');
    msg.className = 'bx-msg'; msg.textContent = '';
    const email = f.email.value.trim();
    const device = f.querySelector('input[name=device]:checked')?.value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = t('errEmail'); f.email.focus(); return; }
    if (!device) { msg.textContent = t('errDevice'); f.querySelector('input[name=device]').focus(); return; }
    if (!f.agree.checked) { msg.textContent = t('errAgree'); f.agree.focus(); return; }
    if (mailMode) { mailSignUp(f, email, device); return; }
    btn.disabled = true; btn.textContent = t('sending');
    const slow = setTimeout(() => { msg.className = 'bx-msg'; msg.textContent = t('slow'); }, 2500);
    try {
      const r = await fetch(api + '/beta/register', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, device, model: f.model.value, lang: f.lang.value, agree: true, website: f.website.value, elapsed: Date.now() - started }) });
      const j = await r.json().catch(() => ({}));
      // Sign-up on the server not live yet (404) or broken (5xx): the same sign-up goes by e-mail instead.
      if (r.status === 404 || r.status >= 500) throw new TypeError('server');
      if (!r.ok) throw new Error(serverText(j.error || ''));
      clearTimeout(slow); msg.textContent = '';
      f.hidden = true; $('#bx-done').hidden = false; $('#bx-done').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
      clearTimeout(slow);
      if (err instanceof TypeError) { mailSignUp(f, email, device); return; }
      msg.textContent = err.message;
      btn.disabled = false; showSlots(); if (!slots || slots === 'offline') btn.textContent = t('submit');
    }
  });

  /** Until the Lumo server takes sign-ups: the visitor's own e-mail app sends the sign-up to the support address. */
  function mailSignUp(f, email, device) {
    const body = [`Google Play e-mail: ${email}`, `Device: ${device}`, `Model: ${f.model.value || '-'}`, `Language: ${f.lang.value}`,
      'I will test Lumo IPTV for at least 14 days and agree to the Privacy Policy and the Founding Beta terms.'].join('\n');
    const href = 'mailto:lumoiptv.official@gmail.com?subject=' + encodeURIComponent('Founding Beta sign-up') + '&body=' + encodeURIComponent(body);
    const done = $('#bx-done');
    done.querySelector('h2').innerHTML = t('mailH');
    done.querySelector('p').innerHTML = `${t('mailP')}<br><br><a class="btn btn-primary" href="${href}">${lang === 'nl' ? 'Open e-mail' : 'Open e-mail'}</a><br><br><span class="muted">${t('mailAlt')}</span>`;
    const keep = $('#bx-keep'); if (keep) keep.hidden = true; // no code yet in this fallback
    f.hidden = true; done.hidden = false; done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    location.href = href;
  }

  // ---------------------------------------------------------------- feedback (beta-feedback.html)
  const fb = $('#bx-fb');
  if (fb) {
    const token = new URLSearchParams(location.search).get('t');
    const msg = $('#bx-msg');
    if (!token) { fb.querySelector('fieldset').disabled = true; msg.textContent = t('fbNoLink'); }
    let rating = 0;
    fb.querySelectorAll('.bx-stars button').forEach((b) => b.addEventListener('click', () => {
      rating = Number(b.dataset.r);
      fb.querySelectorAll('.bx-stars button').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.dataset.r) <= rating)));
    }));
    fb.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = fb.querySelector('button[type=submit]');
      msg.className = 'bx-msg'; msg.textContent = '';
      btn.disabled = true;
      try {
        const r = await fetch(api + '/beta/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ t: token, rating, device: fb.device.value, version: fb.version.value, text: fb.text.value }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(serverText(j.error || ''));
        msg.className = 'bx-msg ok'; msg.textContent = t('fbThanks'); fb.querySelector('fieldset').disabled = true;
      } catch (err) { msg.textContent = err instanceof TypeError ? t('errNet') : err.message; btn.disabled = false; }
    });
  }

  // Screens: enlarge in a lightbox (a <dialog>; Esc and the Close button shut it, focus returns to the screen).
  const lb = $('#bx-lightbox');
  document.querySelectorAll('.bx-zoom').forEach((b) => b.addEventListener('click', () => {
    const img = b.querySelector('img'); const cap = b.closest('figure')?.querySelector('figcaption');
    if (!lb || typeof lb.showModal !== 'function') { window.open(img.currentSrc || img.src, '_blank', 'noopener'); return; }
    $('#bx-lb-img').src = img.currentSrc || img.src; $('#bx-lb-img').alt = img.alt;
    $('#bx-lb-cap').textContent = cap ? cap.textContent : '';
    lb.showModal(); lb.dataset.from = '1'; lb._from = b;
  }));
  if (lb) {
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('close', () => { lb._from?.focus(); });
  }

  // Demo video: no autoplay for people who ask for less motion; they get the controls instead.
  const vid = document.querySelector('.bx-video video');
  if (vid && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    vid.removeAttribute('autoplay'); vid.pause(); vid.controls = true;
  }

  // Thank-you state: a Discord link for testers, only when the owner has filled in data-discord on #bx-done.
  const discord = ($('#bx-done')?.dataset.discord || '').trim();
  if (/^https:\/\/(discord\.gg|discord\.com\/invite)\/[A-Za-z0-9-]+$/.test(discord)) { $('#bx-discord-a').href = discord; $('#bx-discord').hidden = false; }
})();
