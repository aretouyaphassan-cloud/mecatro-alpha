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
    confirm: { fr: 'Disponibilité à confirmer sur WhatsApp', en: 'Availability confirmed on WhatsApp' },
    search: { fr: 'Rechercher : plaquettes, batterie, clé…', en: 'Search: pads, battery, key…' },
    none: { fr: 'Aucune pièce ne correspond. Écrivez-nous : nous la cherchons pour vous.', en: 'No matching part. Message us: we will look for it.' },
    count: { fr: n => n + ' pièce' + (n > 1 ? 's' : ''), en: n => n + ' part' + (n > 1 ? 's' : '') },
    msg: {
      fr: (p, b) => 'Bonjour MECATRO ALPHA, je souhaite en savoir plus sur : ' + p + (b ? ' (' + b + ')' : '') + '. Mon véhicule (modèle, année) : ',
      en: (p, b) => 'Hello MECATRO ALPHA, I would like to know more about: ' + p + (b ? ' (' + b + ')' : '') + '. My vehicle (model, year): '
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
  let cat = 'all', brand = brands[params.get('marque')] ? params.get('marque') : '', query = '';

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
    grid.innerHTML = list.map((p, i) => {
      const catName = (cats.find(c => c.id === p.cat) || {})[l] || '';
      let chipsHtml;
      if (p.brands === 'all') chipsHtml = '<span class="pb pb-all">' + T.everyMake[l] + '</span>';
      else {
        const order = brand ? [brand, ...p.brands.filter(b => b !== brand)] : p.brands, shown = order.slice(0, 8);
        chipsHtml = shown.map(b => '<span class="pb' + (b === brand ? ' on' : '') + '">' + esc(bname(b)) + '</span>').join('') +
          (order.length > 8 ? '<span class="pb pb-more">+' + (order.length - 8) + '</span>' : '');
      }
      const href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(T.msg[l](p[l], brand ? bname(brand) : ''));
      return '<article class="part-card" style="--i:' + i + '">' +
        '<div class="part-top"><span class="part-icon">' + icon(p.cat) + '</span><span class="part-cat">' + esc(catName) + '</span></div>' +
        '<h3>' + esc(p[l]) + '</h3><p>' + esc(l === 'en' ? p.den : p.dfr) + '</p>' +
        '<div class="part-brands"><span class="part-label">' + T.avail[l] + '</span><div class="pbs">' + chipsHtml + '</div></div>' +
        '<a class="btn btn-red part-btn" target="_blank" rel="noopener" href="' + href + '">' + T.more[l] + ' ↗</a>' +
        '<small class="part-note">' + T.confirm[l] + '</small></article>';
    }).join('');
  }

  chips.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; renderControls(); render(); });
  sel.addEventListener('change', () => { brand = sel.value; const u = new URL(location.href); brand ? u.searchParams.set('marque', brand) : u.searchParams.delete('marque'); history.replaceState(null, '', u); render(); });
  search.addEventListener('input', () => { query = search.value; render(); });
  new MutationObserver(() => { renderControls(); render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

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

  renderControls(); render();
})();
