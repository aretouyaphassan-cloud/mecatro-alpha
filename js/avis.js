/* QR B — page d'avis liée à une facture.
   Le jeton arrive dans le FRAGMENT de l'URL (/avis#t=...) : il n'est donc envoyé ni au serveur web
   (journaux d'accès), ni dans l'en-tête Referer. Il est retiré de la barre d'adresse dès la lecture. */
(() => {
  const $ = id => document.getElementById(id);
  const KEY = 'ma_review_token';
  let lang = (navigator.language || 'fr').slice(0, 2).toLowerCase() === 'en' ? 'en' : 'fr';
  let errorKey = null;

  const T = {
    invalid: { fr: ['LIEN NON VALIDE', 'Ce lien d\'avis n\'est pas reconnu. Scannez à nouveau le QR code de votre facture ou contactez le garage.'], en: ['INVALID LINK', 'This feedback link is not recognised. Scan the QR code on your invoice again or contact the garage.'] },
    expired: { fr: ['LIEN EXPIRÉ', 'Ce lien d\'avis a expiré. Le garage peut vous en fournir un nouveau.'], en: ['LINK EXPIRED', 'This feedback link has expired. The garage can give you a new one.'] },
    used: { fr: ['AVIS DÉJÀ ENVOYÉ', 'Un avis a déjà été déposé avec ce lien. Merci de votre retour.'], en: ['FEEDBACK ALREADY SENT', 'Feedback has already been submitted with this link. Thank you.'] },
    rate_limited: { fr: ['TROP DE TENTATIVES', 'Merci de réessayer dans quelques minutes.'], en: ['TOO MANY ATTEMPTS', 'Please try again in a few minutes.'] },
    unavailable: { fr: ['SERVICE INDISPONIBLE', 'Le service d\'avis ne répond pas pour le moment. Réessayez plus tard.'], en: ['SERVICE UNAVAILABLE', 'The feedback service is not responding right now. Please try again later.'] }
  };
  const CATEGORIES = {
    mecanique: ['Mécanique', 'Mechanical'], diagnostic: ['Diagnostic électronique', 'Electronic diagnostics'],
    electricite: ['Électricité', 'Auto electrics'], programmation: ['Programmation', 'Programming'],
    climatisation: ['Climatisation', 'Air conditioning'], entretien: ['Entretien et révision', 'Maintenance and service'],
    autre: ['Intervention', 'Service']
  };
  const MSG = {
    score: ['Choisissez une note générale de 1 à 10.', 'Please choose an overall score from 1 to 10.'],
    input: ['Certaines valeurs ne sont pas valides. Vérifiez votre saisie.', 'Some values are not valid. Please check your input.'],
    sending: ['Envoi…', 'Sending…']
  };
  const tr = pair => pair[lang === 'fr' ? 0 : 1];

  // Jeton : fragment d'abord, sinon session (rechargement de page).
  let token = null;
  const m = location.hash.match(/^#t=([A-Za-z0-9_-]{32})$/);
  try {
    if (m) { token = m[1]; sessionStorage.setItem(KEY, token); }
    else token = sessionStorage.getItem(KEY);
  } catch { if (m) token = m[1]; }
  if (location.hash) history.replaceState(null, '', location.pathname);
  // Nouveau scan alors que la page est déjà ouverte : seul le fragment change, on recharge pour le traiter.
  window.addEventListener('hashchange', () => { if (/^#t=/.test(location.hash)) location.reload(); });

  let context = null;
  function show(id) {
    for (const s of ['stateLoading', 'stateError', 'stateDone', 'stateForm']) $(s).hidden = s !== id;
  }
  function showError(key) {
    errorKey = T[key] ? key : 'unavailable';
    $('errorTitle').textContent = T[errorKey][lang][0];
    $('errorText').textContent = T[errorKey][lang][1];
    show('stateError');
  }
  function renderContext() {
    const box = $('context');
    box.replaceChildren();
    if (!context) return;
    const items = [context.brand, tr(CATEGORIES[context.service_category] || CATEGORIES.autre)];
    if (/^\d{4}-\d{2}$/.test(context.service_month || '')) {
      const [y, mo] = context.service_month.split('-').map(Number);
      items.push(new Date(y, mo - 1, 1).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric' }));
    }
    for (const t of items.filter(Boolean)) {
      const s = document.createElement('span');
      s.textContent = t; // texte brut : jamais interprété comme HTML
      box.appendChild(s);
    }
  }
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-fr][data-en]').forEach(el => { el.textContent = el.dataset[lang]; });
    $('langToggle').textContent = lang === 'fr' ? 'EN' : 'FR';
    document.title = (lang === 'fr' ? 'Votre avis' : 'Your feedback') + ' — Garage Moderne Mecatro Alpha';
    renderContext();
    if (errorKey && !$('stateError').hidden) showError(errorKey);
  }

  // Construction des échelles de note.
  const scale = $('overallScale');
  for (let i = 1; i <= 10; i++) {
    const label = document.createElement('label');
    const input = Object.assign(document.createElement('input'), { type: 'radio', name: 'overall', value: String(i) });
    const span = document.createElement('span');
    span.textContent = String(i);
    label.append(input, span);
    scale.appendChild(label);
  }
  document.querySelectorAll('select[data-score]').forEach(sel => {
    sel.appendChild(new Option('—', ''));
    for (let i = 1; i <= 10; i++) sel.appendChild(new Option(String(i), String(i)));
  });

  $('langToggle').addEventListener('click', () => { lang = lang === 'fr' ? 'en' : 'fr'; applyLang(); });
  $('consent').addEventListener('change', e => { $('nameField').hidden = !e.target.checked; });

  const form = $('reviewForm');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    const num = k => (data.get(k) ? Number(data.get(k)) : null);
    $('formMsg').textContent = '';
    if (!data.get('overall')) { $('formMsg').textContent = tr(MSG.score); scale.querySelector('input').focus(); return; }
    const btn = $('submitBtn');
    btn.disabled = true;
    $('formMsg').textContent = tr(MSG.sending);
    try {
      const r = await MA.rpc('review_submit', {
        p_token: token, p_overall: num('overall'), p_repair: num('repair'), p_communication: num('communication'),
        p_deadline: num('deadline'), p_value: num('value'), p_comment: data.get('comment') || null,
        p_publication_consent: data.get('consent') === 'on', p_display_name: data.get('display_name') || null,
        p_lang: lang, p_website: data.get('website') || null
      });
      $('formMsg').textContent = '';
      if (r.status === 'ok') { try { sessionStorage.removeItem(KEY); } catch {} token = null; show('stateDone'); }
      else if (r.status === 'invalid_input') $('formMsg').textContent = tr(MSG.input);
      else showError(r.status);
    } catch {
      $('formMsg').textContent = T.unavailable[lang][1];
    } finally {
      btn.disabled = false;
    }
  });

  applyLang();
  if (!token) return showError('invalid');
  if (!MA.configured) return showError('unavailable');
  MA.rpc('review_open', { p_token: token, p_lang: lang })
    .then(r => {
      if (r.status !== 'ok') return showError(r.status);
      context = r.context;
      renderContext();
      show('stateForm');
    })
    .catch(() => showError('unavailable'));
})();
