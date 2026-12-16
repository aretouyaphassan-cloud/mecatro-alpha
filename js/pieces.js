/* Page Pièces : filtres (catégorie, marque, recherche), cartes bilingues, bouton « En savoir plus » → WhatsApp.
   Aucun prix, aucun envoi automatique : le lien wa.me ouvre WhatsApp, le client appuie lui-même sur Envoyer. */
(() => {
  const parts = window.MA_PARTS || [], cats = window.MA_PARTS_CATEGORIES || [], brands = window.MA_BRANDS || {};
  const grid = document.getElementById('partGrid');
  if (!grid) return;
  const chips = document.getElementById('partChips'), sel = document.getElementById('partBrand'),
    search = document.getElementById('partSearch'), count = document.getElementById('partCount');
  const number = ((window.MECATRO_CONFIG || {}).whatsappNumber || '237695821512').replace(/\D/g, '');
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const bname = id => (brands[id] ? brands[id].name : id);
  const brandIds = [...new Set(parts.flatMap(p => (p.brands === 'all' ? [] : p.brands)))].sort((a, b) => bname(a).localeCompare(bname(b)));

  const T = {
    all: { fr: 'Toutes', en: 'All' },
    anyBrand: { fr: 'Filtrer par marque', en: 'Filter by make' },
    avail: { fr: 'Disponible pour', en: 'Available for' },
    everyMake: { fr: 'Selon le véhicule', en: 'Depends on the vehicle' },
    more: { fr: 'En savoir plus', en: 'Learn more' },
    search: { fr: 'Rechercher : plaquettes, batterie, clé…', en: 'Search: pads, battery, key…' },
    close: { fr: 'Retour', en: 'Back' },
    details: { fr: 'Détails de la pièce', en: 'Part details' },
    price: { fr: 'Prix et disponibilité', en: 'Price and availability' },
    onWa: { fr: 'Sur WhatsApp', en: 'On WhatsApp' },
    illus: { fr: 'Photo d\'illustration :', en: 'Illustration photo:' },
    none: { fr: 'Aucune pièce ne correspond. Écrivez-nous : nous la cherchons pour vous.', en: 'No matching part. Message us: we will look for it.' },
    count: { fr: n => n + ' pièce' + (n > 1 ? 's' : ''), en: n => n + ' part' + (n > 1 ? 's' : '') },
    msg: {
      fr: (p, b) => 'Bonjour Garage Moderne Mecatro Alpha, je souhaite en savoir plus sur : ' + p + (b ? ' (' + b + ')' : '') + '. Mon véhicule (modèle, année) : ',
      en: (p, b) => 'Hello Garage Moderne Mecatro Alpha, I would like to know more about: ' + p + (b ? ' (' + b + ')' : '') + '. My vehicle (model, year): '
    }
  };
  const ICON = {
    moteur: 'M7 9h3l1-2h4l1 2h2v3h2v-2h2v6h-2v-2h-2v3h-3l-2 2H9l-2-2H5v-3H3v-3h2V9z',
    freinage: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM5.5 7.5l2 2M18.5 7.5l-2 2',
    suspension: 'M12 2v3m0 14v3M8 5h8l-8 3h8l-8 3h8l-8 3h8l-8 3h8',
    electricite: 'M13 2 4 14h7l-1 8 9-12h-7z',
    transmission: 'M5 4v16M12 4v16M19 4v8H5',
    climatisation: 'M12 2v20M4 7l16 10M20 7 4 17M9 4l3 2 3-2M9 20l3-2 3 2',
    cles: 'M8 14a5 5 0 1 1 4.6-7H22v3h-2v3h-3v-3h-4.4A5 5 0 0 1 8 14zm-1.5-5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z'
  };
  const icon = c => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICON[c] || ICON.moteur) + '"/></svg>';

  const params = new URLSearchParams(location.search);
  let cat = cats.some(c => c.id === params.get('cat')) ? params.get('cat') : 'all', brand = brands[params.get('marque')] ? params.get('marque') : '', query = params.get('q') || '';

  function renderControls() {
    const l = L();
    chips.innerHTML = [{ id: 'all', fr: T.all.fr, en: T.all.en }, ...cats].map(c =>
      '<button type="button" class="parts-chip' + (c.id === cat ? ' on' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (c.id === cat) + '">' + esc(c[l]) + '</button>').join('');
    sel.innerHTML = '<option value="">' + T.anyBrand[l] + '</option>' + brandIds.map(id => '<option value="' + id + '"' + (id === brand ? ' selected' : '') + '>' + esc(bname(id)) + '</option>').join('');
    search.placeholder = T.search[l];
  }

  function render() {
    const l = L(), q = norm(query);
    const list = parts.filter(p =>
      (cat === 'all' || p.cat === cat) &&
      (!brand || p.brands === 'all' || p.brands.includes(brand)) &&
      (!q || norm(p.fr + ' ' + p.en + ' ' + p.dfr + ' ' + p.den).includes(q)));
    count.textContent = T.count[l](list.length);
    if (!list.length) { grid.innerHTML = '<p class="parts-empty">' + T.none[l] + '</p>'; return; }
    grid.innerHTML = list.map((p, i) =>
      '<button type="button" class="pcard" data-id="' + p.id + '" style="--i:' + i + '"><span class="pcard-ph' + (IMG[p.id] && IMG[p.id].cut ? ' cut' : '') + '">' + pic(p) +
      '</span><span class="pcard-b"><b>' + esc(p[l]) + '</b><small>' + esc(catName(p.cat)) + '</small></span></button>').join('');
  }

  // Fiche d'une pièce (feuille blanche sur la photo). Aucun prix : le bouton ouvre WhatsApp, le client envoie lui-même.
  const IMG = window.MA_PART_IMG || {};
  const pic = p => (IMG[p.id] ? '<img src="assets/pieces/' + p.id + '.webp" alt="" loading="lazy" decoding="async">' : icon(p.cat));
  const catName = c => (cats.find(x => x.id === c) || {})[L()] || '';
  const sheet = document.getElementById('partSheet');
  let openId = '';
  function showSheet(id) {
    const p = parts.find(x => x.id === id), l = L(), m = IMG[id]; if (!p) return;
    openId = id;
    const href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(T.msg[l](p[l], brand ? bname(brand) : ''));
    const order = p.brands === 'all' ? [] : brand ? [brand, ...p.brands.filter(b => b !== brand)] : p.brands;
    sheet.innerHTML = '<div class="pd-ph' + (m && m.cut ? ' cut' : '') + '">' + pic(p) + '<button class="pd-x" type="button" aria-label="' + T.close[l] + '">←</button></div><div class="pd-s">' +
      '<h2 id="pdTitle">' + esc(p[l]) + '</h2><p>' + esc(catName(p.cat)) + '</p><h3>' + T.details[l] + '</h3><p>' + esc(l === 'en' ? p.den : p.dfr) + '</p>' +
      '<h3>' + T.avail[l] + '</h3>' + (order.length ? '<div class="pd-brands">' + order.map(b => '<span class="pd-m" title="' + esc(bname(b)) + '">' + ((window.MA_brand3d && MA_brand3d(b)) || esc(bname(b))) + '</span>').join('') + '</div>' : '<p>' + T.everyMake[l] + '</p>') +
      '<div class="pd-foot"><div><small>' + T.price[l] + '</small>' + T.onWa[l] + '</div><a class="btn btn-red" target="_blank" rel="noopener" href="' + href + '">' + T.more[l] + '</a></div>' +
      (m ? '<small class="pd-cr">' + T.illus[l] + ' <a href="credits.html">' + esc(m.by) + ', ' + esc(m.lic) + '</a></small>' : '') + '</div>';
    if (!sheet.open) { if (sheet.showModal) sheet.showModal(); else sheet.setAttribute('open', ''); }   // iOS < 15.4 : pas de showModal
    sheet.scrollTop = 0;
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.pcard'); if (c) showSheet(c.dataset.id); });
  sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('.pd-x')) { if (sheet.close) sheet.close(); else sheet.removeAttribute('open'); } });
  const filterBtn = document.getElementById('partFilter'), tools = filterBtn.closest('.parts-tools');
  const setFilter = o => { tools.classList.toggle('open', o); filterBtn.setAttribute('aria-expanded', o); };
  filterBtn.addEventListener('click', () => setFilter(!tools.classList.contains('open')));

  chips.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; renderControls(); render(); });
  sel.addEventListener('change', () => { brand = sel.value; const u = new URL(location.href); brand ? u.searchParams.set('marque', brand) : u.searchParams.delete('marque'); history.replaceState(null, '', u); render(); });
  search.addEventListener('input', () => { query = search.value; render(); });
  new MutationObserver(() => { renderControls(); render(); if (sheet.open) showSheet(openId); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const sp = document.getElementById('statParts'), sb = document.getElementById('statBrands');
  if (sp) sp.textContent = parts.length;
  if (sb) sb.textContent = brandIds.length + '+';

  // Les deux films ne tournent que lorsqu'ils sont visibles (économie de données mobiles).
  const vids = document.querySelectorAll('.parts-films video');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: 0.35 });
    vids.forEach(v => io.observe(v));
  }

  search.value = query; setFilter(params.has('filtres') || !!brand);
  renderControls(); render();
  if (query || cat !== 'all' || params.has('filtres') || params.has('marque')) document.getElementById('catalogue').scrollIntoView();
  if (params.get('piece')) showSheet(params.get('piece'));
})();
