/* Rubrique publique « Avis clients ». N'affiche que les avis publiés par le garage ET consentis
   par le client (fonction public_reviews). Sans avis ou sans backend, la rubrique reste masquée :
   aucun avis fictif n'est jamais affiché. */
(() => {
  const section = document.getElementById('avis');
  const list = document.getElementById('reviewsList');
  if (!section || !list || !window.MA || !MA.configured) return;
  const navLinks = document.querySelectorAll('[data-reviews-link]');
  let reviews = [];
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text; // texte brut : jamais interprété comme HTML
    return n;
  };

  function render() {
    const fr = lang() === 'fr';
    const avg = reviews.reduce((s, r) => s + r.overall_score, 0) / reviews.length;
    document.getElementById('reviewsAverage').textContent = avg.toFixed(1).replace('.', fr ? ',' : '.') + ' / 10';
    document.getElementById('reviewsCount').textContent = fr
      ? reviews.length + ' avis vérifié' + (reviews.length > 1 ? 's' : '')
      : reviews.length + ' verified review' + (reviews.length > 1 ? 's' : '');
    list.replaceChildren(...reviews.map(r => {
      const card = el('article', 'review-card');
      const head = el('div', 'review-head');
      head.append(el('strong', 'review-score', r.overall_score + '/10'));
      const who = el('div', 'review-who');
      who.append(el('b', null, r.display_name || (fr ? 'Client vérifié' : 'Verified customer')));
      if (/^\d{4}-\d{2}$/.test(r.month || '')) {
        const [y, m] = r.month.split('-').map(Number);
        who.append(el('span', null, new Date(y, m - 1, 1).toLocaleDateString(fr ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric' })));
      }
      head.append(who);
      card.append(head);
      if (r.comment) card.append(el('p', 'review-text', r.comment));
      if (r.reply) {
        const reply = el('div', 'review-reply');
        reply.append(el('small', null, fr ? 'RÉPONSE DU GARAGE MODERNE MECATRO ALPHA' : 'REPLY FROM GARAGE MODERNE MECATRO ALPHA'), el('p', null, r.reply));
        card.append(reply);
      }
      return card;
    }));
  }

  MA.rpc('public_reviews', { p_limit: 12, p_offset: 0 }).then(rows => {
    if (!Array.isArray(rows) || !rows.length) return;
    reviews = rows;
    render();
    section.hidden = false;
    navLinks.forEach(a => { a.hidden = false; });
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }).catch(() => {});
})();
