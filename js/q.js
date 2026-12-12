/* QR A — carte de visite. Le QR imprimé encode q.html?c=<code> (ou /q/<code> avec réécriture) : la destination se change
   dans le back-office sans jamais réimprimer la carte. Une carte ne doit jamais mener à une impasse :
   en cas d'erreur ou de backend indisponible, on redirige quand même vers l'accueil. */
(() => {
  const m = location.pathname.match(/\/q\/([a-z0-9-]{1,24})$/);
  const here = document.currentScript && document.currentScript.src;
  const ROOT = here ? new URL('../', here).href : location.origin + '/'; // racine du site, avec / final
  const code = m ? m[1] : (new URLSearchParams(location.search).get('c') || '');
  const lang = (navigator.language || 'fr').slice(0, 2).toLowerCase() === 'en' ? 'en' : 'fr';
  const INTERNAL = /^\/([A-Za-z0-9_-][A-Za-z0-9/_.-]*)?(#[A-Za-z0-9_-]*)?$/;

  function go(path, campaign) {
    const safe = INTERNAL.test(path || '') ? path : '/'; // jamais de redirection hors du site
    const [p, hash] = safe.split('#');
    const qs = campaign ? '?utm_source=business_card&utm_medium=qr&utm_campaign=' + encodeURIComponent(campaign) : '';
    location.replace(ROOT + p.slice(1) + qs + (hash ? '#' + hash : ''));
  }

  if (!window.MA || !MA.configured || !/^[a-z0-9][a-z0-9-]{0,23}$/.test(code)) return go('/', '');
  MA.rpc('qr_resolve', { p_code: code, p_lang: lang }, { timeoutMs: 2500 })
    .then(r => (r && r.status === 'ok' ? go(r.target_path, r.campaign) : go('/', '')))
    .catch(() => go('/', ''));
})();
