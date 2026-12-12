/* Section « Localisation & Itinéraire » : carte Google Maps intégrée, tracé d'itinéraire dans la page
   (départ saisi ou position actuelle), et QR code de localisation dans une fenêtre modale.
   Rien ne quitte la page : la carte est un <iframe> dont on change seulement l'adresse. */
(() => {
  // Vidéo du trajet : version verticale sur téléphone, 16:9 sur ordinateur ; lecture seulement quand elle est visible.
  document.querySelectorAll('.iti-film-v').forEach(v => {
    const mq = matchMedia('(min-width:821px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
    const pick = () => {
      const src = mq.matches ? v.dataset.desktop : v.dataset.mobile;
      if (mq.matches && v.dataset.desktopPoster) v.poster = v.dataset.desktopPoster;
      if (v.getAttribute('src') !== src) { v.src = src; v.load(); }
    };
    pick(); mq.addEventListener('change', () => { pick(); if (!calm.matches && v.dataset.on) v.play().catch(() => {}); });
    if (calm.matches) return;                         // mouvement réduit : l'affiche reste fixe
    new IntersectionObserver(e => e.forEach(x => {
      v.dataset.on = x.isIntersecting ? '1' : '';
      if (x.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.25 }).observe(v);
  });
  const root = document.getElementById('itineraire');
  if (!root) return;
  const DEST = 'VGV8+XV2, Yaoundé';
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const T = {
    fr: { route: 'Itinéraire affiché depuis', here: 'votre position actuelle', locating: 'Recherche de votre position…',
      denied: 'Position refusée ou indisponible. Saisissez votre point de départ.', nogeo: 'Votre navigateur ne permet pas la géolocalisation.',
      empty: 'Indiquez un point de départ (quartier, rue, repère).', reset: 'Carte recentrée sur le garage.' },
    en: { route: 'Route shown from', here: 'your current location', locating: 'Finding your location…',
      denied: 'Location refused or unavailable. Type your starting point.', nogeo: 'Your browser does not support geolocation.',
      empty: 'Enter a starting point (district, street, landmark).', reset: 'Map centred on the garage.' }
  };
  const map = root.querySelector('#itiMap'), form = root.querySelector('#itiForm'), input = form.elements.depart;
  const status = root.querySelector('#itiStatus'), reset = root.querySelector('#itiReset');
  const say = (msg, busy) => { status.textContent = msg; status.classList.toggle('busy', !!busy); };
  const hl = () => (L() === 'en' ? 'en' : 'fr');
  const placeUrl = () => 'https://maps.google.com/maps?q=' + encodeURIComponent(DEST) + '&z=16&hl=' + hl() + '&output=embed';
  // Format « embed » de Google Maps avec trajet en voiture (!3e0) : départ texte ou coordonnées, arrivée = Plus Code.
  const enc = s => encodeURIComponent(s).replace(/!/g, '%21').replace(/\*/g, '%2A');
  const routeUrl = from => {
    const o = '!4m1!2s' + enc(from); // les coordonnées « lat,lng » passent aussi en texte
    const inner = '!3e0' + o + '!4m1!2s' + enc(DEST);
    const n = 5;
    return 'https://www.google.com/maps/embed?origin=mfe&pb=!1m' + (n + 1) + '!4m' + n + inner + '!3m1!1s' + hl();
  };
  const show = url => { map.classList.add('loading'); map.src = url; };
  map.addEventListener('load', () => map.classList.remove('loading'));

  // Chargement différé : la carte ne se charge que lorsque la section approche de l'écran.
  const start = () => { if (!map.src) show(placeUrl()); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { start(); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(root);
  } else start();

  let lastFrom = '';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const from = input.value.trim();
    if (!from) { say(T[L()].empty); input.focus(); return; }
    lastFrom = from; show(routeUrl(from.includes('Yaound') ? from : from + ', Yaoundé'));
    say(T[L()].route + ' « ' + from + ' ».'); reset.hidden = false;
  });
  root.querySelector('#itiGeo').addEventListener('click', () => {
    if (!navigator.geolocation) { say(T[L()].nogeo); return; }
    say(T[L()].locating, true);
    navigator.geolocation.getCurrentPosition(p => {
      const c = p.coords.latitude.toFixed(6) + ',' + p.coords.longitude.toFixed(6);
      lastFrom = c; input.value = ''; show(routeUrl(c));
      say(T[L()].route + ' ' + T[L()].here + '.'); reset.hidden = false;
    }, () => say(T[L()].denied), { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  });
  reset.addEventListener('click', () => { lastFrom = ''; show(placeUrl()); say(T[L()].reset); reset.hidden = true; });
  // Changement de langue : la carte suit.
  new MutationObserver(() => {
    input.placeholder = input.getAttribute('data-' + L() + '-placeholder') || input.placeholder;
    if (map.src) show(lastFrom ? routeUrl(lastFrom.includes(',') || lastFrom.includes('Yaound') ? lastFrom : lastFrom + ', Yaoundé') : placeUrl());
  })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  // Fenêtres modales : QR code de localisation et photo agrandie de la façade.
  let opened = null, opener = null;
  const close = () => { if (!opened) return; opened.hidden = true; opened = null; document.body.classList.remove('iti-lock'); if (opener) opener.focus(); };
  const bind = (btnId, modalId) => {
    const btn = document.getElementById(btnId), modal = document.getElementById(modalId);
    if (!btn || !modal) return;
    btn.addEventListener('click', () => { opened = modal; opener = btn; modal.hidden = false; document.body.classList.add('iti-lock'); modal.querySelector('.iti-close').focus(); });
    modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.iti-close')) close(); });
  };
  bind('itiQrBtn', 'itiQr');
  bind('itiFacadeBtn', 'itiPhoto');
  document.addEventListener('keydown', e => {
    if (!opened) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'Tab') { e.preventDefault(); opened.querySelector('.iti-close').focus(); } // focus gardé dans la fenêtre
  });
})();
