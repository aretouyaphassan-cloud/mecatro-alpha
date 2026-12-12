/* Diagnostic : photos ou vidéo du véhicule (prise directe avec l'appareil photo, ou import depuis la galerie).
   Les fichiers ne quittent pas le téléphone : à l'envoi, le partage natif du téléphone propose WhatsApp avec les
   fichiers joints ; si le navigateur ne sait pas partager des fichiers, WhatsApp s'ouvre avec le texte et le client
   joint lui-même ses photos dans la conversation. Rien n'est envoyé automatiquement. */
(() => {
  const grid = document.getElementById('mediaGrid');
  if (!grid) return;
  const MAX = 6, MAX_MB = 64;
  const files = [];
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const msg = {
    tooMany: { fr: '6 fichiers maximum.', en: 'Up to 6 files.' },
    tooBig: { fr: 'Fichier trop lourd (64 Mo maximum) : ', en: 'File too large (64 MB max): ' },
    remove: { fr: 'Retirer', en: 'Remove' }
  };
  const feedback = () => document.getElementById('formFeedback');
  function render() {
    grid.replaceChildren(...files.map((f, i) => {
      const cell = document.createElement('div');
      cell.className = 'media-item';
      const url = URL.createObjectURL(f);
      const media = f.type.startsWith('video/') ? Object.assign(document.createElement('video'), { src: url, muted: true, playsInline: true, preload: 'metadata' }) : Object.assign(document.createElement('img'), { src: url, alt: f.name });
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'media-del'; del.textContent = '×'; del.setAttribute('aria-label', msg.remove[L()] + ' ' + f.name);
      del.addEventListener('click', () => { files.splice(i, 1); URL.revokeObjectURL(url); render(); });
      if (f.type.startsWith('video/')) { const tag = document.createElement('span'); tag.className = 'media-tag'; tag.textContent = 'VIDÉO'; cell.append(tag); }
      cell.prepend(media); cell.append(del);
      return cell;
    }));
    grid.classList.toggle('has', files.length > 0);
  }
  function add(list) {
    for (const f of list) {
      if (!/^(image|video)\//.test(f.type)) continue;
      if (files.length >= MAX) { if (feedback()) feedback().textContent = msg.tooMany[L()]; break; }
      if (f.size > MAX_MB * 1048576) { if (feedback()) feedback().textContent = msg.tooBig[L()] + f.name; continue; }
      files.push(f);
    }
    render();
  }
  for (const id of ['mediaCapture', 'mediaImport']) {
    const input = document.getElementById(id);
    input.addEventListener('change', () => { add(input.files); input.value = ''; });
  }
  window.MA_media = {
    files: () => files.slice(),
    canShareFiles: () => files.length > 0 && !!(navigator.canShare && navigator.canShare({ files })),
    clear: () => { files.length = 0; render(); }
  };
})();
