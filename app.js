(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const cfg = window.MECATRO_CONFIG || {whatsappNumber:'237695821512'};
  // iPhone avec « Bloquer tous les cookies » : lire sessionStorage lève une erreur, on garde alors les valeurs en mémoire.
  const session = (() => { const m = {}; let st = null; try { st = window.sessionStorage; } catch (e) {}
    return { getItem: k => { try { return st.getItem(k); } catch (e) { return k in m ? m[k] : null; } }, setItem: (k, v) => { m[k] = String(v); try { st.setItem(k, v); } catch (e) {} } }; })();
  const STORE = 'mecatro_alpha_analytics_v1';
  const getStore = () => { try { return JSON.parse(localStorage.getItem(STORE) || '{"events":[],"diagnostics":[]}'); } catch { return {events:[],diagnostics:[]}; } };
  try { const old = getStore(); if (old.diagnostics && old.diagnostics.length) { old.diagnostics = []; localStorage.setItem(STORE, JSON.stringify(old)); } } catch {}
  const saveStore = data => { try { localStorage.setItem(STORE, JSON.stringify(data)); } catch {} };
  const track = (event, detail={}) => {
    const db=getStore(); db.events.push({event,detail,at:new Date().toISOString(),page:location.pathname,session:session.getItem('ma_session') || (session.setItem('ma_session',(window.crypto && crypto.randomUUID && crypto.randomUUID()) || String(Date.now())),session.getItem('ma_session'))});
    if(db.events.length>3000) db.events=db.events.slice(-3000); saveStore(db);
    // V3 : plus d'écriture directe en table. Le serveur valide le nom d'événement et limite le débit.
    if(window.MA && MA.configured) MA.rpc('track_event',{p_name:event,p_path:location.pathname,p_session:session.getItem('ma_session'),p_details:detail}).catch(()=>{});
  };
  const firstVisitKey='ma_first_visit'; if(!session.getItem(firstVisitKey)){track('page_visit',{language:document.documentElement.lang,referrer:document.referrer || 'direct'});session.setItem(firstVisitKey,'1');}
  if($('#year'))$('#year').textContent=new Date().getFullYear();
  // Langue : choisie une fois, conservée d'une page à l'autre (stockage local du navigateur).
  const langBtn=$('#langToggle'); let language='fr';
  const applyLang=l=>{language=l;document.documentElement.lang=l;$$('[data-fr][data-en]').forEach(el=>{el.innerHTML=el.dataset[l];});$$('[data-fr-placeholder]').forEach(el=>{el.placeholder=el.getAttribute('data-'+l+'-placeholder')||el.placeholder;});langBtn.textContent=l==='fr'?'EN':'FR';};
  try{if(localStorage.getItem('ma_lang')==='en')applyLang('en');}catch{}
  langBtn.addEventListener('click',()=>{applyLang(language==='fr'?'en':'fr');try{localStorage.setItem('ma_lang',language);}catch{}track('language_changed',{language});});
  const menuBtn=$('#menuToggle'), navEl=$('#nav');
  const setMenu=open=>{navEl.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',String(open));};
  menuBtn.addEventListener('click',()=>setMenu(!navEl.classList.contains('open')));
  $$('#nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&navEl.classList.contains('open')){setMenu(false);menuBtn.focus();}});
  const form=$('#diagnosticForm');
  if(!form)return; // pages sans formulaire de diagnostic (ex. Pièces)
  const checks=$$('input[name="symptom"]',form), count=$('#progressCount'), bar=$('#progressBar'), feedback=$('#formFeedback'); let started=false;
  const updateProgress=()=>{if(!count)return;const n=checks.filter(c=>c.checked).length;count.textContent=language==='fr'?`${n} symptôme${n>1?'s':''} sélectionné${n>1?'s':''}`:`${n} symptom${n===1?'':'s'} selected`;bar.style.width=Math.min(100,n/12*100)+'%';if(n>0&&!started){started=true;track('diagnostic_started',{trigger:'first_symptom_selected'});feedback.textContent=language==='fr'?'Votre pré-diagnostic a commencé. Complétez les informations puis envoyez votre demande.':'Your preliminary diagnosis has started. Complete the details and submit your request.';}};
  checks.forEach(c=>c.addEventListener('change',updateProgress));
  // Événement distinct demandé par le cahier des charges : la section diagnostic a été vue (une fois par session).
  if('IntersectionObserver' in window && !session.getItem('ma_diag_view')){const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){track('diagnostic_page_view',{});session.setItem('ma_diag_view','1');io.disconnect();}},{threshold:.25});io.observe($('#diagnostic'));}
  form.addEventListener('submit',e=>{e.preventDefault();feedback.textContent='';const data=new FormData(form);const symptoms=data.getAll('symptom');if(!symptoms.length){feedback.textContent=language==='fr'?'Cochez au moins un symptôme.':'Please select at least one symptom.';return;}if(!form.reportValidity())return;
    const record={id:MA.newReference('MA'),brand:data.get('brand'),model:data.get('model'),year:data.get('year'),engine:data.get('engine')||'',mileage:data.get('mileage')||'',lights:(data.get('lights')||'').trim(),symptoms,description:data.get('description'),customer:data.get('customer'),phone:data.get('phone'),createdAt:new Date().toISOString(),status:'submitted'};
    const extra=fr=>[record.engine?(fr?'Motorisation : ':'Engine: ')+record.engine:'',record.mileage?(fr?'Kilométrage : ':'Mileage: ')+Number(record.mileage).toLocaleString(fr?'fr-FR':'en-GB')+' km':'',record.lights?(fr?'Voyants : ':'Warning lights: ')+record.lights:''].filter(Boolean).map(x=>x+'\n').join('');
    // Aucune donnée du client n'est gardée dans le navigateur (téléphone partagé, cybercafé).
    track('diagnostic_submitted',{brand:record.brand,symptom_count:symptoms.length});
    // Enregistrement par fonction serveur (validation, anti-robot, limite de débit). WhatsApp s'ouvre dans le même geste, sans attendre.
    const save=()=>MA.saveRequest('submit_diagnostic',{p_reference:record.id,p_brand:record.brand,p_model:record.model,p_year:record.year?Number(record.year):null,p_symptoms:record.symptoms,p_description:record.description,p_name:record.customer,p_phone:record.phone,p_consent:data.get('consent')==='on',p_website:data.get('website')||null,p_engine:record.engine||null,p_mileage:record.mileage?Number(record.mileage):null,p_lights:record.lights||null},$('#formRef'),record.id);
    const fr=`Bonjour Garage Moderne Mecatro Alpha, je souhaite demander un pré-diagnostic.\n\nRéférence : ${record.id}\nVéhicule : ${record.brand} ${record.model} (${record.year||'année non précisée'})\n${extra(true)}Symptômes : ${symptoms.join(', ')}\nDescription : ${record.description}\nNom : ${record.customer}\nTéléphone : ${record.phone}\n\nMerci de me recontacter.`;
    const en=`Hello Garage Moderne Mecatro Alpha, I would like to request a preliminary diagnosis.\n\nReference: ${record.id}\nVehicle: ${record.brand} ${record.model} (${record.year||'year not specified'})\n${extra(false)}Symptoms: ${symptoms.join(', ')}\nDescription: ${record.description}\nName: ${record.customer}\nPhone: ${record.phone}\n\nPlease contact me.`;
    const text=language==='fr'?fr:en, media=window.MA_media, nFiles=media?media.files().length:0;
    const done=()=>{form.reset();started=false;updateProgress();if(media)media.clear();};
    const openWa=()=>{const url='https://wa.me/'+(cfg.whatsappNumber||'237695821512')+'?text='+encodeURIComponent(text);window.open(url,'_blank','noopener');save();
      feedback.textContent=nFiles?(language==='fr'?`Votre demande est prête dans WhatsApp. Joignez-y vos ${nFiles} photo(s)/vidéo(s) (trombone 📎), puis appuyez sur Envoyer.`:`Your request is ready in WhatsApp. Attach your ${nFiles} photo(s)/video(s) (paperclip 📎), then press Send.`):(language==='fr'?'Votre demande est prête. Confirmez son envoi dans WhatsApp.':'Your request is ready. Confirm sending it in WhatsApp.');done();};
    // Avec des photos : partage natif du téléphone (le client choisit WhatsApp, les fichiers sont joints). Sinon : lien WhatsApp classique.
    if(media&&media.canShareFiles()){navigator.share({files:media.files(),text}).then(()=>{save();feedback.textContent=language==='fr'?'Partage ouvert : choisissez WhatsApp et confirmez l\'envoi au Garage Moderne Mecatro Alpha (+237 695 82 15 12).':'Share sheet opened: choose WhatsApp and confirm sending to Garage Moderne Mecatro Alpha (+237 695 82 15 12).';done();}).catch(err=>{if(err&&err.name==='AbortError'){feedback.textContent=language==='fr'?'Partage annulé. Vos informations sont conservées.':'Sharing cancelled. Your details are kept.';}else openWa();});}
    else openWa();
  });
})();
