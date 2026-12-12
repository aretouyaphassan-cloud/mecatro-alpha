/* Accès au backend : uniquement des appels de fonctions (RPC). Aucune écriture directe en table. */
(() => {
  const cfg = window.MECATRO_CONFIG || {};
  const configured = Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey);

  async function post(path, body, token, timeoutMs, keepalive) {
    if (!configured) throw Object.assign(new Error('backend_not_configured'), { status: 0 });
    const headers = { apikey: cfg.supabaseAnonKey, 'Content-Type': 'application/json' };
    // Les nouvelles clés « sb_publishable_… » ne sont pas des jetons : elles ne vont que dans l'en-tête apikey.
    const bearer = token || (cfg.supabaseAnonKey.startsWith('eyJ') ? cfg.supabaseAnonKey : null);
    if (bearer) headers.Authorization = 'Bearer ' + bearer;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs || 8000);
    try {
      const res = await fetch(cfg.supabaseUrl + path, {
        method: 'POST',
        headers,
        body: JSON.stringify(body || {}),
        signal: ctrl.signal,
        keepalive: keepalive === true, // la requête se termine même si WhatsApp prend l'écran
        referrerPolicy: 'no-referrer',
        cache: 'no-store'
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw Object.assign(new Error((data && (data.message || data.error_description || data.error)) || 'http_' + res.status), { status: res.status });
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  // Racine du site = dossier parent de js/api.js (ex. https://….github.io/mecatro-alpha). Pas de location.origin seul.
  const here = document.currentScript && document.currentScript.src;
  const root = (here ? new URL('../', here).href : location.origin + '/').replace(/\/$/, '');
  const finalUrl = cfg.siteUrlIsFinal === true && /^https:\/\/[^/]+$/.test(cfg.siteUrl || '');

  /* Numéro de dossier : préfixe + horodatage + hasard, généré avant l'ouverture de WhatsApp pour figurer dans le message. */
  const newReference = prefix => {
    const r = crypto.getRandomValues(new Uint8Array(3));
    return prefix + '-' + Date.now().toString(36).toUpperCase() + [...r].map(x => (x % 36).toString(36)).join('').toUpperCase();
  };
  /* Enregistre une demande et affiche le résultat RÉEL dans `out`.
     Sans base configurée, rien n'est annoncé : la demande part seulement par WhatsApp. */
  async function saveRequest(fn, args, out, ref) {
    const t = (fr, en) => { if (out) { out.hidden = false; out.textContent = document.documentElement.lang === 'en' ? en : fr; } };
    if (!configured) {
      t('Référence de votre demande : ' + ref + '. Elle figure dans votre message WhatsApp : rappelez-la au garage.',
        'Your request reference: ' + ref + '. It is included in your WhatsApp message: quote it to the garage.');
      return 'off';
    }
    t('Enregistrement de la demande ' + ref + '…', 'Saving request ' + ref + '…');
    let status = 'error';
    try { status = (await post('/rest/v1/rpc/' + fn, args, null, 15000, true)).status; } catch {}
    if (status === 'ok') {
      t('Demande enregistrée au garage. Numéro de dossier : ' + ref + '. Envoyez aussi le message WhatsApp pour être recontacté plus vite.',
        'Request saved at the garage. File number: ' + ref + '. Please also send the WhatsApp message to be contacted sooner.');
    } else {
      t('La demande n\'a pas pu être enregistrée en ligne. Envoyez bien le message WhatsApp : il contient toutes vos informations (référence ' + ref + ').',
        'The request could not be saved online. Please send the WhatsApp message: it contains all your details (reference ' + ref + ').');
    }
    return status;
  }

  window.MA = {
    newReference,
    saveRequest,
    cfg,
    configured,
    rpc: (fn, args, opts) => post('/rest/v1/rpc/' + fn, args, opts && opts.token, opts && opts.timeoutMs),
    signIn: (email, password) => post('/auth/v1/token?grant_type=password', { email, password }),
    /* Base des liens encodés dans les QR. */
    siteBase: () => (finalUrl ? cfg.siteUrl : root),
    /* Adresses encodées dans les QR : format q.html?c= / avis.html#t=, valable sur tout hébergeur statique. */
    cardQrUrl: code => (finalUrl ? cfg.siteUrl : root) + '/q.html?c=' + encodeURIComponent(code),
    reviewQrUrl: token => (finalUrl ? cfg.siteUrl : root) + '/avis.html#t=' + token,
    siteUrlIsFinal: () => finalUrl
  };
})();
