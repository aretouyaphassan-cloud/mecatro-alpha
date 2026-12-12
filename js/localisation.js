/* Page Localisation : carte chargée seulement à la demande, et demande de rendez-vous préparée dans WhatsApp.
   Rien n'est réservé ni envoyé automatiquement : le client appuie lui-même sur Envoyer, le garage confirme. */
(() => {
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const cfg = window.MECATRO_CONFIG || {};
  // anciennes ancres de la page (#contact, #carte) : redirigées vers les sections actuelles
  const OLD = { '#contact': 'coordonnees', '#carte': 'itineraire' };
  if (OLD[location.hash]) { const t = document.getElementById(OLD[location.hash]); history.replaceState(null, '', '#' + OLD[location.hash]); if (t) addEventListener('load', () => t.scrollIntoView()); }
  const btn = document.getElementById('loadMap');
  if (btn) btn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.title = 'Carte — MECATRO ALPHA, Bastos';
    f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent('VGV8+XV2, Yaoundé') + '&output=embed';
    document.getElementById('locMap').replaceChildren(f);
  });
  // « Me guider vers le garage » : la position n'est demandée qu'au clic. Acceptée, elle sert de départ ;
  // refusée ou indisponible, Google Maps s'ouvre quand même avec le garage pour destination (place ID de la fiche officielle).
  const guide = document.getElementById('btnGuider');
  if (guide) guide.addEventListener('click', e => {
    if (!navigator.geolocation) return;               // le lien s'ouvre normalement
    e.preventDefault();
    const st = document.getElementById('guideStatus');
    const w = window.open('about:blank', '_blank');   // ouvert tout de suite pour ne pas être bloqué
    const go = url => { if (w) { w.opener = null; w.location.href = url; } else location.href = url; };
    if (st) st.textContent = L() === 'fr' ? 'Autorisez l\'accès à votre position pour partir de là où vous êtes…' : 'Allow access to your location to start from where you are…';
    navigator.geolocation.getCurrentPosition(p => {
      go(guide.href + '&origin=' + p.coords.latitude.toFixed(6) + ',' + p.coords.longitude.toFixed(6));
      if (st) st.textContent = L() === 'fr' ? 'Google Maps est ouvert avec votre position comme départ.' : 'Google Maps is open with your location as the start.';
    }, () => {
      go(guide.href);
      if (st) st.textContent = L() === 'fr' ? 'Position non partagée : Google Maps s\'ouvre avec le garage comme destination.' : 'Location not shared: Google Maps opens with the garage as destination.';
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  });

  // Secours si la carte Google ne se charge pas (réseau faible, bloqueur) : lien direct vers la fiche Google Maps.
  const map = document.getElementById('itiMap'), fall = document.getElementById('itiFallback');
  if (map && fall) {
    let ok = false, timer = 0;
    map.addEventListener('load', () => { if (map.getAttribute('src')) { ok = true; clearTimeout(timer); fall.hidden = true; } });
    new MutationObserver(() => { if (!map.getAttribute('src')) return; ok = false; clearTimeout(timer); timer = setTimeout(() => { if (!ok) fall.hidden = false; }, 12000); })
      .observe(map, { attributes: true, attributeFilter: ['src'] });
  }

  const form = document.getElementById('rdvForm');
  if (!form) return;
  const day = form.elements.jour;
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  day.min = today.toISOString().slice(0, 10);
  const fb = document.getElementById('rdvFeedback');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = n => form.elements[n].value.trim();
    if (!form.checkValidity() || v('jour') < day.min) {
      fb.textContent = L() === 'fr' ? 'Indiquez votre nom, votre téléphone, le véhicule et un jour à venir.' : 'Please give your name, phone, vehicle and an upcoming day.';
      form.reportValidity(); return;
    }
    const d = new Date(v('jour') + 'T12:00:00').toLocaleDateString(L() === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const opt = n => form.elements[n].selectedOptions[0].textContent;
    const text = L() === 'fr'
      ? `Bonjour MECATRO ALPHA, je souhaite prendre rendez-vous.\n\nNom : ${v('nom')}\nTéléphone : ${v('tel')}\nVéhicule : ${v('vehicule')}\nMotif : ${opt('motif')}\nJour souhaité : ${d} (${opt('moment')})` + (v('note') ? `\nPrécisions : ${v('note')}` : '') + '\n\nMerci de me confirmer le créneau.'
      : `Hello MECATRO ALPHA, I would like to book an appointment.\n\nName: ${v('nom')}\nPhone: ${v('tel')}\nVehicle: ${v('vehicule')}\nReason: ${opt('motif')}\nPreferred day: ${d} (${opt('moment')})` + (v('note') ? `\nDetails: ${v('note')}` : '') + '\n\nPlease confirm the slot.';
    window.open('https://wa.me/' + (cfg.whatsappNumber || '237695821512') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    fb.textContent = L() === 'fr' ? 'Votre demande est prête dans WhatsApp : appuyez sur Envoyer. Le garage vous confirmera le créneau.' : 'Your request is ready in WhatsApp: press Send. The garage will confirm the slot.';
  });
})();