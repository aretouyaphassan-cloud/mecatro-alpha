/* Navigation générale du Garage Moderne Mecatro Alpha (toutes les pages publiques) :
   1. barre fixe en bas (mobile et tablette) : Accueil · Diagnostic · Rendez-vous · Localisation.
      Chaque entrée mène à sa page ; seule l'entrée de la page affichée est allumée (aucune sur Services ou Pièces).
      Une fine barre de progression indique la position de lecture dans la page.
   2. barre des catégories (.svc-chips, page Services) : défilement doux jusqu'au service, mis en évidence.
   Le bouton WhatsApp reste indépendant (élément .whatsapp-float de chaque page). */
(() => {
  const page = document.body.dataset.page || 'index';
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const I = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20"/></svg>',
    diag: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 10h2l1.5-3 2 6 1.5-3h3M8 20h8M12 16v4"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>'
  };
  const T = (fr, en) => '<span data-fr="' + fr + '" data-en="' + en + '">' + (L() === 'en' ? en : fr) + '</span>';
  const NAV = [
    { page: 'index', href: 'index.html', icon: I.home, fr: 'Accueil', en: 'Home' },
    { page: 'diagnostic', href: 'diagnostic.html', icon: I.diag, fr: 'Diagnostic', en: 'Diagnostics' },
    { page: 'rendez-vous', href: 'rendez-vous.html', icon: I.cal, fr: 'Rendez-vous', en: 'Booking' },
    { page: 'localisation', href: 'localisation.html', icon: I.pin, fr: 'Localisation', en: 'Location', aria: 'Contact & Localisation' }
  ];
  const nav = document.createElement('nav');
  nav.className = 'gnav'; nav.setAttribute('aria-label', 'Navigation générale');
  nav.innerHTML = '<span class="gnav-progress" aria-hidden="true"><i></i></span>' + NAV.map(n =>
    '<a href="' + n.href + '"' + (n.page === page ? ' class="on" aria-current="page"' : '') + (n.aria ? ' aria-label="' + n.aria + '"' : '') + '><i>' + n.icon + '</i>' + T(n.fr, n.en) + '</a>').join('');
  document.body.append(nav);
  document.body.classList.add('has-gnav');
  // Sur sa propre page, l'entrée ramène en haut de page au lieu de recharger.
  const self = nav.querySelector('a.on');
  if (self) self.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); });

  const bar = nav.querySelector('.gnav-progress i');
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(3) + ')';
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  new MutationObserver(() => nav.querySelectorAll('[data-fr]').forEach(el => { el.innerHTML = el.dataset[L()]; }))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  document.querySelectorAll('.svc-chips a').forEach(a => a.addEventListener('click', e => {
    const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
    e.preventDefault(); history.replaceState(null, '', a.getAttribute('href'));
    t.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
    t.classList.remove('svc-flash'); void t.offsetWidth; t.classList.add('svc-flash');
  }));
  update();
})();
