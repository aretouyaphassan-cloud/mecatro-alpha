/* Bandeau défilant des marques (logos + noms), mosaïque de logos du bloc Clés,
   et liens WhatsApp « En savoir plus » construits avec le numéro de config.js. */
(() => {
  if (!window.MA_BRANDS) return;
  const ids = Object.keys(MA_BRANDS);
  // Marque sans logo vectoriel libre : on affiche seulement son nom en cartouche (pas de doublon).
  const item = id => '<span class="rb-item">' + (MA_BRANDS[id].d ? MA_brandSvg(id, 'rb-logo') + '<span>' + MA_BRANDS[id].name.toUpperCase() + '</span>' : MA_brandSvg(id, 'rb-word')) + '</span>';
  const track = document.getElementById('brandTrack');
  if (track) {
    // Deux copies identiques : l'animation glisse de -50 % et boucle sans saut.
    track.innerHTML = ids.map(item).join('') + ids.map(item).join('');
    track.querySelectorAll('.rb-item').forEach((n, i) => { if (i >= ids.length) n.setAttribute('aria-hidden', 'true'); });
  }
  const keys = document.getElementById('keysLogos');
  if (keys) keys.innerHTML = ids.filter(id => MA_BRANDS[id].d).slice(0, 20).map(id => '<span title="' + MA_BRANDS[id].name + '">' + MA_brandSvg(id, 'kl') + '</span>').join('');

  const number = ((window.MECATRO_CONFIG && MECATRO_CONFIG.whatsappNumber) || '237695821512').replace(/\D/g, '');
  document.querySelectorAll('[data-wa-text]').forEach(a => { a.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(a.dataset.waText); });
})();
