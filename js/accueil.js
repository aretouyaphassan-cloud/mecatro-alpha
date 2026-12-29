/* Panneau d'accueil : les pastilles « Catégories » changent la rangée de cartes (véhicules, services, pièces).
   Les cartes services et pièces reprennent les photos de assets/atelier : vraies photos et images de vidéos du garage, aucune photo d'illustration. */
(() => {
  const chips = document.getElementById('ahChips'); if (!chips) return;
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const SERVICES = [
    ['mecanique', 'Mécanique', 'Mechanical'], ['diagnostic', 'Diagnostic électronique', 'Electronic diagnostics'],
    ['electricite', 'Électricité', 'Auto electrics'], ['cles', 'Programmation et clés', 'Programming and keys'],
    ['climatisation', 'Climatisation', 'Air conditioning'], ['entretien', 'Entretien et révision', 'Maintenance and service']];
  const FACE = { suspension: 'mecanique' }; // les autres catégories portent le nom de leur photo
  const card = (href, img, title) => '<a class="ah-card" href="' + href + '">' + '<img src="assets/atelier/' + img + '-h.webp" alt="" loading="lazy">' + '<div><strong>' + esc(title) + '</strong></div></a>';
  const fill = () => {
    const en = L() === 'en';
    document.getElementById('rowS').innerHTML = SERVICES.map(s => card('services.html#svc-' + s[0], s[0], en ? s[2] : s[1])).join('');
    document.getElementById('rowP').innerHTML = (window.MA_PARTS_CATEGORIES || []).map(c => card('pieces.html?cat=' + c.id + '#catalogue', FACE[c.id] || c.id, c[L()])).join('');
    const q = document.querySelector('.ah-search input'); q.placeholder = q.dataset['ph' + (en ? 'En' : 'Fr')];
  };
  fill();
  document.querySelectorAll('[data-b3d]').forEach(a => a.insertAdjacentHTML('afterbegin', window.MA_brand3d ? MA_brand3d(a.dataset.b3d) : ''));
  const tabs = [...chips.querySelectorAll('button')];
  const pick = b => { tabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.dataset.row).hidden = !on; }); };
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b); });
  chips.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const n = tabs[(tabs.indexOf(document.activeElement) + d + tabs.length) % tabs.length]; pick(n); n.focus(); });
  pick(tabs[0]);
  new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
