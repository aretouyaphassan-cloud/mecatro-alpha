/* Navigation générale de MECATRO ALPHA (toutes les pages publiques) :
   1. barre fixe en bas (mobile) : Accueil · Diagnostic · Rendez-vous · Localisation ;
      l'entrée de la page affichée s'allume, et sur une même page la section visible prend le relais
      (ex. Diagnostic sur l'accueil, Rendez-vous sur Contact & Localisation). Aucune entrée allumée ailleurs.
   2. repère de position : « 02 / 04 · Coordonnées » + barre de progression, d'après les sections [data-step-fr].
   3. bouton flottant « Contact », distinct du bouton WhatsApp : les deux numéros officiels et l'e-mail.
   4. barre des 5 services (.svc-chips, accueil) : défilement doux jusqu'au service, mis en évidence. */
(() => {
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const page = document.body.dataset.page || (file === 'index.html' || file === '' ? 'index' : file.replace('.html', ''));
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const I = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20"/></svg>',
    diag: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 10h2l1.5-3 2 6 1.5-3h3M8 20h8M12 16v4"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    tel: '<svg viewBox="0 0 24 24"><path d="M5 3.5h3.2l1.6 4.2-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4.2 1.6V17a2.5 2.5 0 0 1-2.7 2.5A15 15 0 0 1 2.5 6.2 2.5 2.5 0 0 1 5 3.5z"/></svg>'
  };
  const T = (fr, en) => '<span data-fr="' + fr + '" data-en="' + en + '">' + (L() === 'en' ? en : fr) + '</span>';
  const label = root => root.querySelectorAll('[data-fr]').forEach(el => { el.innerHTML = el.dataset[L()]; });

  /* ---------- 1. Barre générale ---------- */
  const here = (p, id) => page === p ? '#' + id : (p === 'index' ? 'index.html' : p + '.html') + '#' + id;
  const NAV = [
    { key: 'home', href: page === 'index' ? '#home' : 'index.html', icon: I.home, fr: 'Accueil', en: 'Home', pageOf: 'index' },
    { key: 'diag', href: here('index', 'diagnostic'), icon: I.diag, fr: 'Diagnostic', en: 'Diagnostics', section: 'diagnostic', pageOf: 'index' },
    { key: 'rdv', href: here('localisation', 'rdv'), icon: I.cal, fr: 'Rendez-vous', en: 'Booking', section: 'rdv', pageOf: 'localisation' },
    { key: 'loc', href: page === 'localisation' ? '#banniere' : 'localisation.html', icon: I.pin, fr: 'Localisation', en: 'Location', pageOf: 'localisation', aria: 'Contact & Localisation' }
  ];
  const nav = document.createElement('nav');
  nav.className = 'gnav'; nav.setAttribute('aria-label', 'Navigation générale');
  nav.innerHTML = '<span class="gnav-progress" aria-hidden="true"><i></i></span>' + NAV.map(n =>
    '<a href="' + n.href + '" data-key="' + n.key + '"' + (n.aria ? ' aria-label="' + n.aria + '"' : '') + '><i>' + n.icon + '</i>' + T(n.fr, n.en) + '</a>').join('');
  document.body.append(nav);
  document.body.classList.add('has-gnav');
  const links = [...nav.querySelectorAll('a')];
  // Page de référence : l'entrée « page » (Accueil ou Localisation) ; la section visible peut la remplacer.
  const base = NAV.find(n => n.pageOf === page && !n.section);
  const sectionItems = NAV.filter(n => n.section && n.pageOf === page).map(n => ({ n, el: document.getElementById(n.section) })).filter(x => x.el);
  const setOn = key => links.forEach(a => { const on = a.dataset.key === key; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });

  /* ---------- 2. Repère de position ---------- */
  const steps = [...document.querySelectorAll('[data-step-fr]')];
  let pill = null;
  if (steps.length > 1) {
    pill = document.createElement('div');
    pill.className = 'gstep'; pill.setAttribute('aria-hidden', 'true');
    pill.innerHTML = '<b class="gstep-n"></b><span class="gstep-t"></span><span class="gstep-dots">' + steps.map(() => '<i></i>').join('') + '</span>';
    document.body.append(pill);
  }
  const bar = nav.querySelector('.gnav-progress i');

  /* ---------- défilement doux pour les liens internes de la barre ---------- */
  let lock = 0;
  links.forEach(a => {
    const h = a.getAttribute('href'); if (!h.startsWith('#')) return;
    a.addEventListener('click', e => {
      const t = document.getElementById(h.slice(1)); if (!t) return;
      e.preventDefault(); history.replaceState(null, '', h);
      t.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      setOn(a.dataset.key); lock = performance.now() + 900;
    });
  });

  let raf = 0;
  const update = () => {
    raf = 0;
    const line = innerHeight * 0.4, doc = document.documentElement;
    const atEnd = innerHeight + scrollY >= doc.scrollHeight - 4;
    // entrée active
    if (performance.now() >= lock) {
      let key = base ? base.key : null;
      for (const s of sectionItems) {
        const r = s.el.getBoundingClientRect();
        if ((r.top <= line && r.bottom > line) || (atEnd && r.bottom <= innerHeight + 2 && r.bottom > 0)) key = s.n.key;
      }
      setOn(key);
    }
    // progression de lecture
    const max = doc.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(3) + ')';
    // section en cours (numérotée)
    if (pill) {
      let i = 0;
      steps.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) i = k; });
      if (atEnd) i = steps.length - 1;
      pill.querySelector('.gstep-n').textContent = String(i + 1).padStart(2, '0') + ' / ' + String(steps.length).padStart(2, '0');
      pill.querySelector('.gstep-t').textContent = steps[i].dataset['step' + (L() === 'en' ? 'En' : 'Fr')];
      pill.querySelectorAll('.gstep-dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      pill.classList.toggle('show', scrollY > 120);
    }
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  addEventListener('scrollend', () => { lock = 0; ask(); });

  /* ---------- 3. Bouton flottant « Contact » ---------- */
  const PHONES = [['+237 695 82 15 12', '237695821512'], ['+237 676 11 59 03', '237676115903']];
  const fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'contact-fab'; fab.setAttribute('aria-haspopup', 'dialog'); fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = '<i>' + I.tel + '</i>' + T('Contact', 'Contact');
  const sheet = document.createElement('div');
  sheet.className = 'contact-sheet'; sheet.hidden = true; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Contact MECATRO ALPHA');
  sheet.innerHTML = '<div class="cs-head"><strong>MECATRO ALPHA</strong><button type="button" class="cs-close" aria-label="Fermer / Close">×</button></div>' +
    '<p class="cs-sub">' + T('Appels &amp; WhatsApp · lun–sam, 08h00–19h00', 'Calls &amp; WhatsApp · Mon–Sat, 8 am–7 pm') + '</p>' +
    PHONES.map(p => '<div class="cs-row"><b>' + p[0] + '</b><a href="tel:+' + p[1] + '">' + T('Appeler', 'Call') + '</a><a class="cs-wa" href="https://wa.me/' + p[1] + '" target="_blank" rel="noopener">WhatsApp</a></div>').join('') +
    '<a class="cs-mail" href="mailto:mecatroalpha@gmail.com">mecatroalpha@gmail.com</a>' +
    '<a class="cs-page" href="localisation.html">' + T('Contact &amp; Localisation →', 'Contact &amp; Location →') + '</a>';
  document.body.append(fab, sheet);
  const close = () => { sheet.hidden = true; fab.setAttribute('aria-expanded', 'false'); };
  fab.addEventListener('click', () => { const open = sheet.hidden; sheet.hidden = !open; fab.setAttribute('aria-expanded', String(open)); if (open) sheet.querySelector('a').focus(); });
  sheet.querySelector('.cs-close').addEventListener('click', () => { close(); fab.focus(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) { close(); fab.focus(); } });
  addEventListener('click', e => { if (!sheet.hidden && !sheet.contains(e.target) && !fab.contains(e.target)) close(); });
  new MutationObserver(() => { label(nav); label(sheet); label(fab); ask(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- 4. Barre des services (accueil) ---------- */
  document.querySelectorAll('.svc-chips a').forEach(a => a.addEventListener('click', e => {
    const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
    t.classList.remove('svc-flash'); void t.offsetWidth; t.classList.add('svc-flash');
  }));

  update();
})();
