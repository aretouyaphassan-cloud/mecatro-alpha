/* Page Contact & Localisation : anciennes ancres, et secours de la carte Google Maps.
   La demande de rendez-vous a sa propre page (rendez-vous.html). */
(() => {
  // Anciennes ancres de la page : #contact, #carte → sections actuelles ; #rdv → page Rendez-vous.
  if (location.hash === '#rdv') { location.replace('rendez-vous.html'); return; }
  const OLD = { '#contact': 'coordonnees', '#carte': 'itineraire' };
  if (OLD[location.hash]) { const t = document.getElementById(OLD[location.hash]); history.replaceState(null, '', '#' + OLD[location.hash]); if (t) addEventListener('load', () => t.scrollIntoView()); }

  /* Carte : un fond neutre « Chargement de la carte… » reste derrière l'iframe pendant le chargement.
     Le message de secours n'apparaît que si la carte, VISIBLE à l'écran depuis 30 s, n'a toujours pas signalé
     son chargement, ou tout de suite si le navigateur est hors ligne. Il disparaît dès que la carte arrive.
     (Mesure de la phase 0 : la carte Google met 23 à 26 s à signaler son chargement en 4G / 3G lente.) */
  const map = document.getElementById('itiMap'), fall = document.getElementById('itiFallback'), wait = document.getElementById('itiWait');
  if (!map || !fall) return;
  const WAIT_MS = 30000;
  let loaded = false, timer = 0, visible = false;
  const arm = () => { clearTimeout(timer); if (!loaded && visible && map.getAttribute('src')) timer = setTimeout(() => { if (!loaded) fall.hidden = false; }, WAIT_MS); };
  map.addEventListener('load', () => {
    if (!map.getAttribute('src')) return;
    loaded = true; clearTimeout(timer); fall.hidden = true; if (wait) wait.hidden = true;
  });
  new MutationObserver(() => { loaded = false; if (wait) wait.hidden = false; arm(); }).observe(map, { attributes: true, attributeFilter: ['src'] });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(e => { visible = e.some(x => x.isIntersecting); if (visible) arm(); else clearTimeout(timer); }, { threshold: 0.2 }).observe(map);
  } else { visible = true; }
  addEventListener('offline', () => { if (!loaded) fall.hidden = false; });
  if (navigator.onLine === false) fall.hidden = false;
})();
