/* Section Carte de la page Contact & Localisation : vidéo du trajet, carte Google Maps intégrée (consultation),
   QR code de localisation et photo de l'entrée dans des fenêtres modales.
   L'itinéraire se fait dans Google Maps (bouton « ITINÉRAIRE VERS LE GARAGE ») : aucun tracé maison, aucune position demandée ici. */
(() => {
  // Vidéo du trajet : version verticale sur téléphone, 16:9 sur ordinateur ; lecture seulement quand elle est visible.
  document.querySelectorAll('.iti-film-v').forEach(v => {
    const mq = matchMedia('(min-width:821px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
    const pick = () => {
      const src = mq.matches ? v.dataset.desktop : v.dataset.mobile;
      if (mq.matches && v.dataset.desktopPoster) v.poster = v.dataset.desktopPoster;
      if (v.getAttribute('src') !== src) { v.src = src; v.load(); }
    };
    // La vidéo n'est téléchargée qu'à l'approche de l'écran (iPhone : mémoire et données mobiles).
    let armed = false; const arm = () => { if (!armed) { armed = true; pick(); } };
    if ('IntersectionObserver' in window) { const near = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { arm(); near.disconnect(); } }, { rootMargin: '300px' }); near.observe(v); } else arm();
    const turn = () => { if (!armed) return; pick(); if (!calm.matches && v.dataset.on) v.play().catch(() => {}); };
    if (mq.addEventListener) mq.addEventListener('change', turn); else mq.addListener(turn);   // iOS 13 et avant
    if (calm.matches) return;                         // mouvement réduit : l'affiche reste fixe
    new IntersectionObserver(e => e.forEach(x => {
      v.dataset.on = x.isIntersecting ? '1' : '';
      if (x.isIntersecting) { arm(); v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.25 }).observe(v);
  });
  // Bouton de son : les navigateurs imposent un départ muet ; au clic, la vidéo reprend du début avec la voix, jusqu'à la fin.
  document.querySelectorAll('.vson').forEach(w => {
    const v = w.querySelector('video'), b = w.querySelector('.vson-b'), t = b.querySelector('span');
    const set = on => {
      v.muted = !on; v.loop = !on; b.setAttribute('aria-pressed', on);
      t.dataset.fr = on ? 'Couper le son' : 'Écouter'; t.dataset.en = on ? 'Mute' : 'Play sound';
      t.textContent = document.documentElement.lang === 'en' ? t.dataset.en : t.dataset.fr;
    };
    b.addEventListener('click', () => { const on = v.muted; set(on); if (on) { v.currentTime = 0; v.play().catch(() => {}); } });
    v.addEventListener('ended', () => { set(false); v.play().catch(() => {}); });
  });
  const root = document.getElementById('itineraire');
  if (!root) return;
  // Point exact du garage (zone coloriée par le garage sur la vue satellite) = Plus Code VGW8+2RJ. VGV8+XV2 est la fiche de l'ancienne Ambassade de Suisse : ne pas l'utiliser.
  const DEST = '3.895077,11.517027';
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const map = root.querySelector('#itiMap');
  const placeUrl = () => 'https://maps.google.com/maps?q=' + encodeURIComponent(DEST) + '&z=18&hl=' + L() + '&output=embed';
  // La carte n'est chargée que lorsque la section approche de l'écran (économie de données mobiles).
  const start = () => { if (!map.getAttribute('src')) map.src = placeUrl(); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { start(); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(root);
  } else start();
  // Changement de langue : la carte suit (seulement si elle est déjà chargée).
  new MutationObserver(() => { if (map.getAttribute('src')) map.src = placeUrl(); })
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
