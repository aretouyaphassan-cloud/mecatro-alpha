/* Page Rendez-vous : la demande est préparée dans WhatsApp, le client appuie lui-même sur Envoyer.
   Une demande n'est pas un rendez-vous : le garage confirme ou propose un autre créneau.
   Si la base est configurée, la demande est aussi enregistrée au garage avec un numéro de dossier (statut « nouveau »). */
(() => {
  const form = document.getElementById('rdvForm');
  if (!form) return;
  const L = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const cfg = window.MECATRO_CONFIG || {};
  const fb = document.getElementById('rdvFeedback');
  const day = form.elements.jour;
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  day.min = today.toISOString().slice(0, 10);
  day.max = new Date(today.getTime() + 180 * 86400000).toISOString().slice(0, 10); // même limite que la base

  // Service choisi depuis la page Services (rendez-vous.html?service=climatisation)
  const pre = new URLSearchParams(location.search).get('service');
  if (pre && [...form.elements.service.options].some(o => o.value === pre)) form.elements.service.value = pre;

  const MSG = {
    fr: { missing: 'Indiquez votre nom, un téléphone valide, le véhicule et une date à venir.', consent: 'Cochez la case d\'accord pour que le garage puisse traiter votre demande.', sunday: 'Le garage est fermé le dimanche : choisissez un jour du lundi au samedi.',
      email: 'L\'adresse e-mail n\'est pas valide.', ready: 'Votre demande est prête dans WhatsApp : appuyez sur Envoyer. Le garage vous confirmera le créneau.' },
    en: { missing: 'Please give your name, a valid phone number, the vehicle and an upcoming date.', consent: 'Please tick the agreement box so the garage can process your request.', sunday: 'The garage is closed on Sundays: choose a day from Monday to Saturday.',
      email: 'The e-mail address is not valid.', ready: 'Your request is ready in WhatsApp: press Send. The garage will confirm the slot.' }
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = n => form.elements[n].value.trim();
    const m = MSG[L()];
    fb.classList.remove('ok');
    if (!form.elements.email.checkValidity()) { fb.textContent = m.email; form.elements.email.focus(); return; }
    if (!form.elements.consent.checked && [...form.elements].every(x => x === form.elements.consent || x.checkValidity())) { fb.textContent = m.consent; form.elements.consent.focus(); return; }
    if (!form.checkValidity() || v('jour') < day.min) { fb.textContent = m.missing; form.reportValidity(); return; }
    const date = new Date(v('jour') + 'T12:00:00');
    if (date.getDay() === 0) { fb.textContent = m.sunday; day.focus(); return; }
    const d = date.toLocaleDateString(L() === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const ref = MA.newReference('RV');
    const opt = n => form.elements[n].selectedOptions[0].textContent;
    const fr = ['Bonjour Garage Moderne Mecatro Alpha, je souhaite prendre rendez-vous.', '',
      'Référence : ' + ref,
      'Nom : ' + v('nom'), 'Téléphone : ' + v('tel')].concat(v('email') ? ['E-mail : ' + v('email')] : [],
      ['Véhicule : ' + v('vehicule'), 'Service : ' + opt('service'), 'Date souhaitée : ' + d, 'Heure souhaitée : ' + opt('heure')],
      v('note') ? ['Description : ' + v('note')] : [], ['', 'Merci de me confirmer le créneau.']);
    const en = ['Hello Garage Moderne Mecatro Alpha, I would like to book an appointment.', '',
      'Reference: ' + ref,
      'Name: ' + v('nom'), 'Phone: ' + v('tel')].concat(v('email') ? ['E-mail: ' + v('email')] : [],
      ['Vehicle: ' + v('vehicule'), 'Service: ' + opt('service'), 'Preferred date: ' + d, 'Preferred time: ' + opt('heure')],
      v('note') ? ['Description: ' + v('note')] : [], ['', 'Please confirm the slot.']);
    const text = (L() === 'fr' ? fr : en).join('\n');
    window.open('https://wa.me/' + (cfg.whatsappNumber || '237695821512') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    fb.textContent = m.ready; fb.classList.add('ok');
    MA.saveRequest('submit_appointment', { p_reference: ref, p_name: v('nom'), p_phone: v('tel'), p_vehicle: v('vehicule'), p_service: v('service'), p_date: v('jour'),
      p_consent: form.elements.consent.checked, p_time: v('heure') ? v('heure').replace('h', ':') : null, p_email: v('email') || null, p_description: v('note') || null,
      p_website: v('website') || null }, document.getElementById('rdvRef'), ref);
  });
})();
