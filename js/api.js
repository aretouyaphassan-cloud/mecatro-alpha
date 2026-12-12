/* Accès au backend : uniquement des appels de fonctions (RPC). Aucune écriture directe en table. */
(() => {
  const cfg = window.MECATRO_CONFIG || {};
  const configured = Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey);

  async function post(path, body, token, timeoutMs) {
    if (!configured) throw Object.assign(new Error('backend_not_configured'), { status: 0 });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs || 8000);
    try {
      const res = await fetch(cfg.supabaseUrl + path, {
        method: 'POST',
        headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + (token || cfg.supabaseAnonKey), 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {}),
        signal: ctrl.signal,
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

  const finalUrl = cfg.siteUrlIsFinal === true && /^https:\/\/[^/]+$/.test(cfg.siteUrl || '');

  window.MA = {
    cfg,
    configured,
    rpc: (fn, args, opts) => post('/rest/v1/rpc/' + fn, args, opts && opts.token, opts && opts.timeoutMs),
    signIn: (email, password) => post('/auth/v1/token?grant_type=password', { email, password }),
    /* Base des liens encodés dans les QR. */
    siteBase: () => (finalUrl ? cfg.siteUrl : location.origin),
    siteUrlIsFinal: () => finalUrl
  };
})();
