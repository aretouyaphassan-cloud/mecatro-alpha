/* Rendu des QR codes DANS le navigateur (bibliothèque locale vendor/qrcode-generator.js).
   Aucun service externe : un jeton d'avis ne doit jamais être envoyé à une API de QR tierce. */
(() => {
  const QUIET = 4; // zone de silence réglementaire : 4 modules

  function matrix(text, level) {
    const qr = window.qrcode(0, level || 'M'); // 0 = plus petite version possible
    qr.addData(text, 'Byte');
    qr.make();
    return qr;
  }

  /* SVG vectoriel : noir sur blanc, jamais aux couleurs de la marque (contraste de lecture).
     `caption` ajoute une ligne de texte sous le code (ex. mention PROVISOIRE). */
  function toSvg(text, { level = 'M', caption = '', captionColor = '#c21f12' } = {}) {
    const qr = matrix(text, level);
    const n = qr.getModuleCount();
    const size = n + QUIET * 2;
    const capH = caption ? Math.max(3, Math.round(size * 0.09)) : 0;
    let d = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!qr.isDark(r, c)) continue;
        let w = 1;
        while (c + w < n && qr.isDark(r, c + w)) w++;
        d += `M${c + QUIET} ${r + QUIET}h${w}v1h-${w}z`;
        c += w - 1;
      }
    }
    const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const cap = caption
      ? `<text x="${size / 2}" y="${size + capH * 0.68}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${(capH * 0.62).toFixed(2)}" fill="${captionColor}" textLength="${size - 4}" lengthAdjust="spacingAndGlyphs">${esc(caption)}</text>`
      : '';
    return {
      modules: n,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size + capH}" width="${size * 8}" height="${(size + capH) * 8}" shape-rendering="crispEdges"><rect width="${size}" height="${size + capH}" fill="#ffffff"/><path d="${d}" fill="#000000"/>${cap}</svg>`
    };
  }

  function download(filename, blob) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function downloadSvg(filename, svg) {
    download(filename, new Blob([svg], { type: 'image/svg+xml' }));
  }

  function downloadPng(filename, svg, pixels) {
    const img = new Image();
    img.onload = () => {
      const ratio = img.height / img.width;
      const canvas = document.createElement('canvas');
      canvas.width = pixels || 1200;
      canvas.height = Math.round(canvas.width * ratio);
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(b => download(filename, b), 'image/png');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* Affiche un SVG produit par toSvg dans un élément (contenu généré localement, pas de donnée externe). */
  function mount(el, svg) {
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    el.replaceChildren(document.importNode(doc.documentElement, true));
  }

  window.MAQR = { toSvg, downloadSvg, downloadPng, mount };
})();
