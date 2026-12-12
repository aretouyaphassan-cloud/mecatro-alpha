/* Panneau d'accueil : les pastilles « Catégories » changent la rangée de cartes (véhicules, services, pièces).
   Les cartes services et pièces reprennent les photos de js/images-pieces.js (crédits : credits.html). */
(() => {
  const chips = document.getElementById('ahChips'); if (!chips) return;
  const IMG = window.MA_PART_IMG || {}, L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const SERVICES = [
    ['mecanique', 'disques', 'Mécanique', 'Mechanical'], ['diagnostic', 'service-diagnostic', 'Diagnostic électronique', 'Electronic diagnostics'],
    ['electricite', 'batterie', 'Électricité', 'Auto electrics'], ['cles', 'cles', 'Programmation et clés', 'Programming and keys'],
    ['climatisation', 'radiateur', 'Climatisation', 'Air conditioning'], ['entretien', 'filtre-huile', 'Entretien et révision', 'Maintenance and service']];
  const FACE = { moteur: 'bougies', freinage: 'plaquettes', suspension: 'amortisseurs', electricite: 'alternateur', transmission: 'embrayage', climatisation: 'radiateur', cles: 'cles' };
  const card = (href, img, title) => '<a class="ah-card" href="' + href + '">' + (IMG[img] ? '<img src="assets/pieces/' + img + '.webp" alt="" loading="lazy">' : '') + '<div><strong>' + esc(title) + '</strong></div></a>';
  const fill = () => {
    const en = L() === 'en';
    document.getElementById('rowS').innerHTML = SERVICES.map(s => card('services.html#svc-' + s[0], s[1], en ? s[3] : s[2])).join('');
    document.getElementById('rowP').innerHTML = (window.MA_PARTS_CATEGORIES || []).map(c => card('pieces.html?cat=' + c.id + '#catalogue', FACE[c.id], c[L()])).join('');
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
