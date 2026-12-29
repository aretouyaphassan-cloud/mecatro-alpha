/* Bannière d'accueil Mecatro Alpha (module). Ordre de lecture, en boucle :
   1. la vidéo de montage, en entier ;
   2. le film « Gros véhicules » (vraies vidéos et photos du garage), en entier ;
   3. cinq véhicules, une seule fois chacun (Mercedes, Toyota, BMW, Audi, Volkswagen, les marques de la carte de visite ; rendus Blender détourés, 3 angles, logo 3D fin) ;
   4. la publicité de la marque (la bâche s'envole et découvre le logo), en entier ; puis la boucle reprend en 1.
   Un clic sur « Accueil » (menu, barre du bas, logo) relance la bannière au début (le montage).
   Hors écran ou onglet masqué : la vidéo se met en pause et reprend où elle en était, elle n'est jamais coupée.
   Caractéristiques indicatives (selon génération, version et marché) : à faire valider par le garage. */
const hero = document.getElementById('home');
if (hero) init();

function init() {
  const $ = (s, r = hero) => r.querySelector(s);
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Téléphones et tablettes : version légère (petites photos, une seule voiture en mémoire, pas d'effet continu). Même condition dans photo.css.
  const lite = matchMedia('(hover:none), (max-width:850px)').matches;
  const pic = src => (lite ? src.replace('voitures/', 'voitures/m/') : src);
  const S = (fr, en) => ({ fr, en });
  const A = { front: S('Face', 'Front'), front34: S('3/4 avant', 'Front 3/4'), side: S('Profil', 'Side'), rear34: S('3/4 arrière', 'Rear 3/4'), rear: S('Arrière', 'Rear') };
  const SK = id => 'https://sketchfab.com/3d-models/' + id;

  const MODELS = [
    { brand: '', model: S('Le montage', 'The assembly'), word: '', tab: S('Montage', 'Assembly'), film: true,
      kind: S('De la structure au véhicule fini', 'From bare structure to finished vehicle') },
    { brand: '', model: S('Les gros véhicules', 'Big vehicles'), word: '', tab: S('Atelier', 'Workshop'), film: true, atelier: true,
      kind: S('Classe G, GLE, Audi Q7, RAV4 : notre équipe au travail', 'G-Class, GLE, Audi Q7, RAV4: our team at work') },
    { brand: 'mercedes', model: 'GLE 63 S AMG', word: 'AMG', tab: 'GLE 63',
      kind: S('SUV hautes performances · génération W167 (2019–)', 'High-performance SUV · W167 generation (2019–)'),
      angles: [
        { src: 'assets/voitures/3d-gle-a.webp', face: 'r', label: A.front34, by: 'Nieve5677', page: SK('6c9cb81cdc7045c58382c2caae597abd') },
        { src: 'assets/voitures/3d-gle-b.webp', face: 'r', label: A.side, by: 'Nieve5677', page: SK('6c9cb81cdc7045c58382c2caae597abd') },
        { src: 'assets/voitures/3d-gle-c.webp', face: 'l', label: A.rear34, by: 'Nieve5677', page: SK('6c9cb81cdc7045c58382c2caae597abd') }],
      specs: [[S('Moteur', 'Engine'), S('V8 4.0 biturbo · hybridation légère EQ Boost', '4.0 V8 biturbo · EQ Boost mild hybrid')],
        [S('Boîte', 'Gearbox'), S('AMG Speedshift 9 rapports', 'AMG Speedshift 9-speed')],
        [S('Transmission', 'Drivetrain'), S('Intégrale 4MATIC+', '4MATIC+ all-wheel drive')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, suspension pneumatique, électronique', 'Diagnostics, air suspension, electronics')]] },
    { brand: 'toyota', masc: true, model: 'Land Cruiser Prado', word: 'Prado', tab: 'Prado',
      kind: S('SUV tout-terrain · génération J150 restylée', 'Off-road SUV · facelifted J150 generation'),
      angles: [
        { src: 'assets/voitures/3d-prado-a.webp', face: 'r', label: A.front34, by: 'Nieve5677', page: SK('0c1c34fbe0064dbeb2176803c9249542') },
        { src: 'assets/voitures/3d-prado-b.webp', face: 'r', label: A.side, by: 'Nieve5677', page: SK('0c1c34fbe0064dbeb2176803c9249542') },
        { src: 'assets/voitures/3d-prado-c.webp', face: 'l', label: A.rear34, by: 'Nieve5677', page: SK('0c1c34fbe0064dbeb2176803c9249542') }],
      specs: [[S('Moteur', 'Engine'), S('Essence 2.7 · Diesel 2.8', 'Petrol 2.7 · Diesel 2.8')],
        [S('Boîte', 'Gearbox'), S('Automatique 6 rapports', '6-speed automatic')],
        [S('Transmission', 'Drivetrain'), S('4x4 permanent', 'Full-time 4WD')],
        [S('Chez nous', 'In our workshop'), S('Injection diesel, train roulant', 'Diesel injection, running gear')]] },
    { brand: 'bmw', masc: true, ask: true, model: 'X5 M', word: 'X5 M', tab: 'X5 M',
      kind: S('SUV hautes performances · génération G05/F95 (2020–)', 'High-performance SUV · G05/F95 generation (2020–)'),
      angles: [
        { src: 'assets/voitures/3d-x5-a.webp', face: 'r', label: A.front34, by: 'Mona x Supercars', page: SK('4abeaa4dfee24ae5a49e12b624882e1b') },
        { src: 'assets/voitures/3d-x5-b.webp', face: 'r', label: A.side, by: 'Mona x Supercars', page: SK('4abeaa4dfee24ae5a49e12b624882e1b') },
        { src: 'assets/voitures/3d-x5-c.webp', face: 'l', label: A.rear34, by: 'Mona x Supercars', page: SK('4abeaa4dfee24ae5a49e12b624882e1b') }],
      specs: [[S('Moteur', 'Engine'), S('V8 4.4 biturbo', '4.4 V8 biturbo')],
        [S('Boîte', 'Gearbox'), S('M Steptronic 8 rapports', '8-speed M Steptronic')],
        [S('Transmission', 'Drivetrain'), S('Intégrale M xDrive', 'M xDrive all-wheel drive')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, codage, électricité', 'Diagnostics, coding, electrics')]] },
    { brand: 'audi', masc: true, ask: true, model: 'Q7', word: 'Q7', tab: 'Q7',
      kind: S('Grand SUV · génération 4M restylée (2019–)', 'Large SUV · facelifted 4M generation (2019–)'),
      angles: [
        { src: 'assets/voitures/3d-q7-a.webp', face: 'r', label: A.front34, by: 'Nieve5677', page: SK('8dcf5aa9359b495c986ca7bac09f31b4') },
        { src: 'assets/voitures/3d-q7-b.webp', face: 'r', label: A.side, by: 'Nieve5677', page: SK('8dcf5aa9359b495c986ca7bac09f31b4') },
        { src: 'assets/voitures/3d-q7-c.webp', face: 'l', label: A.rear34, by: 'Nieve5677', page: SK('8dcf5aa9359b495c986ca7bac09f31b4') }],
      specs: [[S('Moteur', 'Engine'), S('Essence V6 3.0 TFSI · Diesel V6 3.0 TDI', 'Petrol 3.0 V6 TFSI · Diesel 3.0 V6 TDI')],
        [S('Boîte', 'Gearbox'), S('Tiptronic 8 rapports', '8-speed tiptronic')],
        [S('Transmission', 'Drivetrain'), S('Intégrale quattro', 'quattro all-wheel drive')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, électricité, électronique', 'Diagnostics, electrics, electronics')]] },
    { brand: 'volkswagen', masc: true, model: 'Touareg', word: 'Touareg', tab: 'Touareg',
      kind: S('Grand SUV · 3e génération (2018–)', 'Large SUV · third generation (2018–)'),
      angles: [
        { src: 'assets/voitures/3d-touareg-a.webp', face: 'r', label: A.front34, by: 'Nieve5677', page: SK('a8789ac8069441068533d76a8dda367f') },
        { src: 'assets/voitures/3d-touareg-b.webp', face: 'r', label: A.side, by: 'Nieve5677', page: SK('a8789ac8069441068533d76a8dda367f') },
        { src: 'assets/voitures/3d-touareg-c.webp', face: 'l', label: A.rear34, by: 'Nieve5677', page: SK('a8789ac8069441068533d76a8dda367f') }],
      specs: [[S('Moteur', 'Engine'), S('Essence V6 3.0 TSI · Diesel V6 3.0 TDI', 'Petrol 3.0 V6 TSI · Diesel 3.0 V6 TDI')],
        [S('Boîte', 'Gearbox'), S('Automatique 8 rapports', '8-speed automatic')],
        [S('Transmission', 'Drivetrain'), S('Intégrale 4MOTION', '4MOTION all-wheel drive')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, électricité, programmation', 'Diagnostics, electrics, programming')]] }
  ];
  const T = {
    diag: S('Diagnostic pour ma ', 'Diagnose my '), diagM: S('Diagnostic pour mon ', 'Diagnose my '), parts: S('Pièces ', 'Parts · '),
    pause: S('Mettre en pause', 'Pause'), play: S('Reprendre', 'Resume'), angle: S('Choisir l\'angle', 'Choose the angle'),
    note: S('Caractéristiques indicatives, selon génération, version et marché.', 'Indicative specifications; they vary by generation, trim and market.')
  };
  const ICONS = [
    '<svg viewBox="0 0 24 24"><path d="M4 10h2V8h4V6h4v2h3l2 3h1v5h-1l-2 3H8l-2-2H4z"/><path d="M10 6V4h4v2"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><path d="M6 7.6v8.8M12 7.6v8.8M18 7.6V12H6"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5v7M18 8.5v7M8.5 12h7M12 6v12"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>'
  ];
  const FILM_ICON = '<svg class="tab-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>';
  const SLIDE_MS = 10000;                    // durée de présentation d'un véhicule
  const brandName = id => (window.MA_BRANDS && MA_BRANDS[id] ? MA_BRANDS[id].name : ({ bmw: 'BMW' }[id] || id));
  const svg = (id, cls) => (window.MA_brandSvg ? MA_brandSvg(id, cls) : '');
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const txt = v => (typeof v === 'string' ? v : v[lang()]);

  // ------------------------------------------------------------------ construction
  const frameEl = $('#srFrame'), slidesBox = $('#showcaseSlides'), tabsBox = $('#showcaseTabs'), pauseBtn = $('#showcasePause');
  const filmBox = $('#srFilm'), stageBox = $('#srStage'), cardsBox = $('#srCards'), linesSvg = $('#srLines'), credit = $('#srClay');
  if (linesSvg) linesSvg.remove();
  const montage = filmBox.querySelector('video');
  // Second film : fichier vertical sur téléphone, large sur ordinateur ; chargé seulement quand le montage est lancé.
  const chantier = montage.cloneNode(false), fichier = 'assets/videos/chantier-' + (innerWidth < 850 && innerHeight > innerWidth ? 'tel' : 'ordi');
  chantier.muted = true; chantier.preload = 'none'; chantier.poster = fichier + '.jpg'; chantier.src = fichier + '.mp4';
  chantier.style.backgroundImage = 'url(' + fichier + '.jpg)'; chantier.style.objectPosition = '50% 30%'; chantier.hidden = true;
  filmBox.append(chantier);
  const films = [montage, chantier];
  let film = montage;
  const setFilm = m => { film = m.atelier ? chantier : montage; films.forEach(v => { v.hidden = v !== film; if (v !== film) v.pause(); }); };
  const wordBox = $('#srWord'), word = wordBox.querySelector('span');
  function fitWord() {
    word.style.fontSize = '100px';
    const k = (wordBox.clientWidth * 0.94) / Math.max(1, word.scrollWidth);
    word.style.fontSize = Math.min(100 * k, wordBox.clientHeight * 0.62) + 'px';
  }
  function showWord(m) {
    word.textContent = m.word || ''; if (m.word) fitWord();
    wordBox.classList.remove('in'); void wordBox.offsetWidth; wordBox.classList.add('in');
  }
  addEventListener('resize', () => { if (word.textContent) fitWord(); });

  // Titre animé : chaque lettre monte à son tour.
  // Lettres animées une à une, regroupées par mot pour que le titre ne se coupe jamais au milieu d'un mot.
  const splitTitle = (h, t) => { t = txt(t); h.setAttribute('aria-label', t); let k = 0; h.innerHTML = t.split(' ').map(w => '<span class="wd" aria-hidden="true">' + [...w].map(c => '<span class="ch" style="--k:' + (k++) + '">' + c + '</span>').join('') + '</span>').join(' '); };
  const slides = MODELS.map((m, i) => {
    const s = el('article', 'slide' + (m.film ? ' is-film' : ' is-3d'));
    s.setAttribute('role', 'group'); s.setAttribute('aria-roledescription', 'diapositive');
    s.innerHTML =
      (m.film ? '' : '<div class="slide-brand">' + (window.MA_brand3d ? MA_brand3d(m.brand) : svg(m.brand, 'slide-logo')) + '<span>' + brandName(m.brand) + '</span></div>') +
      '<h2 class="slide-model"></h2><p class="slide-kind"></p>' +
      (m.film ? '' : '<div class="slide-actions"><a class="btn btn-red" href="diagnostic.html"></a><a class="btn btn-ghost" href="pieces.html?marque=' + m.brand + '"></a></div>');
    splitTitle(s.querySelector('.slide-model'), m.model);
    slidesBox.append(s);
    const tab = el('button', 'show-tab', (m.atelier ? ICONS[3].replace('<svg ', '<svg class="tab-logo" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" ') : m.film ? FILM_ICON : svg(m.brand, 'tab-logo')) + '<span></span><i><b></b></i>');
    tab.type = 'button'; tab.addEventListener('click', () => go(i));
    tabsBox.append(tab);
    return s;
  });
  const tabs = [...tabsBox.children];

  // Caractéristiques : une colonne, d'un seul côté de la voiture.
  cardsBox.classList.add('one-side');
  const cards = ICONS.map((ic, k) => { const c = el('div', 'sr-card sr-card-' + k, '<span class="sr-ic">' + ic + '</span><div><small></small><b></b></div>'); cardsBox.append(c); return c; });
  function fillCards(m) {
    const L = lang();
    cards.forEach((c, k) => { c.querySelector('small').textContent = m.specs[k][0][L]; c.querySelector('b').textContent = m.specs[k][1][L]; });
  }

  // Sélecteur d'angle (au moins 3 par véhicule)
  const angleBar = el('div', 'sr-angles'); angleBar.setAttribute('role', 'group');
  stageBox.append(angleBar);
  let angle = 0, angleTimer = null, angleLocked = false;
  function buildAngles(m) {
    angleBar.replaceChildren(...m.angles.map((a, k) => {
      const b = el('button', 'sr-angle', '<i></i><span></span>'); b.type = 'button';
      b.querySelector('span').textContent = a.label[lang()];
      b.addEventListener('click', () => { angleLocked = true; setAngle(k); });
      return b;
    }));
    angleBar.setAttribute('aria-label', T.angle[lang()]);
  }

  function translate() {
    const L = lang();
    slides.forEach((s, i) => {
      const m = MODELS[i];
      s.setAttribute('aria-label', (i + 1) + ' / ' + MODELS.length + ' — ' + (m.film ? txt(m.model) : brandName(m.brand) + ' ' + m.model));
      s.querySelector('.slide-kind').textContent = m.kind[L];
      tabs[i].querySelector('span').textContent = txt(m.tab); tabs[i].setAttribute('aria-label', txt(m.tab));
      if (m.film) { splitTitle(s.querySelector('.slide-model'), m.model); return; }
      const [a1, a2] = s.querySelectorAll('.slide-actions a');
      a1.textContent = (m.masc ? T.diagM : T.diag)[L] + m.model.replace(/ /g, '\u00a0') + '\u00a0↗'; a2.textContent = T.parts[L] + brandName(m.brand);
      if (m.ask) { // marque absente du catalogue de pièces : la demande part sur WhatsApp
        a2.href = 'https://wa.me/237695821512?text=' + encodeURIComponent((L === 'fr' ? 'Bonjour Mecatro Alpha, je cherche une pièce pour mon ' : 'Hello Mecatro Alpha, I am looking for a part for my ') + brandName(m.brand) + ' ' + m.model + '.');
        a2.target = '_blank'; a2.rel = 'noopener';
      }
    });
    if (current >= 0 && !MODELS[current].film) { fillCards(MODELS[current]); [...angleBar.children].forEach((b, k) => { b.querySelector('span').textContent = MODELS[current].angles[k].label[L]; }); setCredit(); }
    $('#showcaseNote').textContent = T.note[L];
    pauseBtn.setAttribute('aria-label', paused ? T.play[L] : T.pause[L]);
  }

  // Crédit obligatoire (licence CC BY 4.0) du modèle 3D affiché.
  function setCredit() {
    const m = MODELS[current]; if (!m || m.film) return;
    const a = m.angles[angle], L = lang();
    credit.innerHTML = (L === 'fr' ? 'Modèle 3D : ' : '3D model: ') + '<a href="' + a.page + '" target="_blank" rel="noopener">' + a.by + '</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>' + (L === 'fr' ? ' · image de synthèse, couleurs modifiées' : ' · computer-generated image, colours changed');
  }

  // ------------------------------------------------------------------ studio photo : vraie photo détourée, animée en relief
  function createPhotoStage(host) {
    const rig = el('div', 'ph-rig'); host.prepend(rig);
    const cache = {};
    let want = null, cur = null, running = false, raf = 0, px = 0, py = 0, tx = 0, ty = 0;
    const load = p => cache[p.src] || (cache[p.src] = new Promise((res, rej) => {
      const car = el('div', 'ph-car face-' + (p.face || 'r'));
      if (lite) {
        car.innerHTML = '<div class="ph-shadow"></div><div class="ph-body"><img class="ph-img" alt=""></div>';
        const im = car.querySelector('.ph-img'); im.onload = () => res(car); im.onerror = e => { delete cache[p.src]; rej(e); }; im.src = pic(p.src); return;
      }
      car.innerHTML = '<div class="ph-shadow"></div><div class="ph-body"><img class="ph-img" alt=""><i class="ph-sheen"></i><img class="ph-refl" alt=""></div>';
      const img = car.querySelector('.ph-img'), refl = car.querySelector('.ph-refl'), sheen = car.querySelector('.ph-sheen');
      sheen.style.webkitMaskImage = sheen.style.maskImage = 'url(' + p.src + ')';
      img.onload = () => res(car); img.onerror = rej; img.src = refl.src = p.src;
    }));
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; });
    hero.addEventListener('pointerleave', () => { tx = ty = 0; });
    function frame() {
      raf = running ? requestAnimationFrame(frame) : 0;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      rig.style.transform = 'rotateY(' + (px * 10).toFixed(2) + 'deg) rotateX(' + (-py * 5).toFixed(2) + 'deg)';
    }
    const start = () => { if (!running && !lite) { running = true; raf = requestAnimationFrame(frame); } };
    return {
      // soft : simple changement d'angle (fondu tournant) ; sinon entrée d'un nouveau véhicule
      show(p, soft) {
        start();
        const job = want = load(p);
        return job.then(car => {
          job.car = car;
          if (want !== job) return true; // photo arrivée en retard : une autre voiture a été demandée entre-temps
          if (cur && cur !== car) { const old = cur; old.classList.remove('on', 'on-soft'); old.classList.add(soft ? 'off-soft' : 'off'); setTimeout(() => { old.classList.remove('off', 'off-soft'); if (lite && old !== cur) { old.remove(); for (const k in cache) if (cache[k].car === old) delete cache[k]; } }, 800); }
          if (!car.parentNode) rig.append(car);
          car.classList.remove('on', 'on-soft', 'off', 'off-soft'); void car.offsetWidth; car.classList.add(soft ? 'on-soft' : 'on'); cur = car;
          return true;
        }).catch(() => false);
      },
      preload(p) { load(p).catch(() => {}); },
      stop() { running = false; cancelAnimationFrame(raf); raf = 0; hero.classList.add('ph-paused'); },
      resume() { hero.classList.remove('ph-paused'); start(); }
    };
  }
  let studio = null;
  try { studio = createPhotoStage(stageBox); } catch (e) { hero.classList.add('no-3d'); }

  function setAngle(k, first) {
    const m = MODELS[current]; if (!m || m.film || !studio) return;
    angle = (k + m.angles.length) % m.angles.length;
    [...angleBar.children].forEach((b, n) => { b.classList.toggle('on', n === angle); b.setAttribute('aria-pressed', n === angle ? 'true' : 'false'); });
    studio.show(m.angles[angle], !first);
    setCredit();
    if (lite) { const n = m.angles[angle + 1]; if (n) studio.preload(n); } else m.angles.forEach(a => studio.preload(a));
    clearTimeout(angleTimer);
    if (!angleLocked && !paused && visible && angle < m.angles.length - 1) angleTimer = setTimeout(() => setAngle(angle + 1), SLIDE_MS / m.angles.length);
    if (angleLocked && !paused && visible) schedule(SLIDE_MS); // le visiteur regarde : on lui laisse le temps
  }

  // ------------------------------------------------------------------ défilement des véhicules (en boucle)
  let current = -1, timer = null, paused = reduce, visible = true, started = false, phase = 'show';
  const intro = $('#intro'), stage = $('#introStage'), introVideo = $('#introVideo'), reveal = $('#introReveal');
  function setProgress(i, ms) {
    tabs.forEach((t, k) => {
      const bar = t.querySelector('b'); bar.style.transition = 'none'; bar.style.transform = k < i ? 'none' : 'scaleX(0)';
      t.classList.toggle('on', k === i); t.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
    if (ms && !paused) { const bar = tabs[i].querySelector('b'); bar.getBoundingClientRect(); bar.style.transition = 'transform ' + ms + 'ms linear'; bar.style.transform = 'scaleX(1)'; }
  }
  const schedule = ms => { clearTimeout(timer); timer = setTimeout(next, ms); setProgress(current, ms); };
  const next = () => (current + 1 >= MODELS.length && !reduce ? playIntro() : go(current + 1)); // fin de boucle : publicité de la marque, puis retour au montage
  function go(i, resume) {
    if (phase === 'intro') endIntro();
    clearTimeout(timer); clearTimeout(angleTimer);
    const changed = current !== (i + MODELS.length) % MODELS.length;
    if (current >= 0) slides[current].classList.remove('active');
    current = (i + MODELS.length) % MODELS.length;
    const m = MODELS[current], s = slides[current];
    void s.offsetWidth; s.classList.add('active');
    hero.dataset.mode = m.film ? 'film' : '3d';
    showWord(m);
    if (m.film) {
      if (studio) studio.stop();
      setFilm(m);
      if (!m.atelier) setTimeout(() => { chantier.preload = 'auto'; }, 3000);
      if (!resume) film.currentTime = 0;
      const ms = Math.round((film.duration || (m.atelier ? 12 : 10)) * 1000);
      setProgress(current, ms);
      if (!paused && visible) film.play().catch(() => schedule(ms));
      return; // la suite part à la fin de la vidéo (« ended »)
    }
    film.pause();
    fillCards(m);
    cardsBox.classList.remove('on'); void cardsBox.offsetWidth; cardsBox.classList.add('on');
    if (changed) { angle = 0; angleLocked = false; buildAngles(m); }
    if (studio) { if (paused || !visible) studio.stop(); else studio.resume(); }
    setAngle(angle, changed);
    if (!paused && visible) schedule(SLIDE_MS); else setProgress(current, 0);
    const nx = MODELS[(current + 1) % MODELS.length]; if (nx.angles && studio && !lite) studio.preload(nx.angles[0]);
  }
  films.forEach(v => {
    v.addEventListener('ended', () => { if (v === film && current >= 0 && MODELS[current].film && !paused && phase === 'show') next(); });
    v.addEventListener('error', () => { if (v === film && current >= 0 && MODELS[current].film && phase === 'show') schedule(4000); });
    v.addEventListener('playing', () => { if (v !== film) return; clearTimeout(timer); setProgress(current, Math.round((film.duration - film.currentTime) * 1000)); });
  });
  // Pause (bouton, bannière hors écran, onglet masqué) puis reprise au même endroit : une vidéo n'est jamais coupée ni relancée.
  function halt() {
    clearTimeout(timer); clearTimeout(angleTimer);
    if (phase === 'intro') { introVideo.pause(); return; }
    film.pause(); if (studio) studio.stop(); if (current >= 0) setProgress(current, 0);
  }
  function resumeAll() {
    if (phase === 'intro') { introVideo.play().catch(() => {}); return; }
    go(Math.max(0, current), true);
  }
  function setPaused(p) {
    paused = p;
    hero.classList.toggle('is-paused', p);
    pauseBtn.innerHTML = p ? '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
    translate();
    if (!started) return;
    p ? halt() : resumeAll();
  }
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  const setVisible = v => {
    if (v === visible) return;
    visible = v;
    if (!started || paused) return;
    v ? resumeAll() : halt();
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => setVisible(es[0].isIntersecting), { threshold: 0.15 }).observe(frameEl);
    new IntersectionObserver(es => document.body.classList.toggle('hero-on', es[0].intersectionRatio > 0.6), { threshold: [0.6] }).observe(frameEl);
  }
  document.addEventListener('visibilitychange', () => setVisible(!document.hidden));
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  translate();
  setPaused(paused);
  // Les cartes « Véhicules à l'honneur » affichent leur véhicule dans la bannière.
  document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); go(+a.dataset.go); }));

  // ------------------------------------------------------------------ intro : la bâche s'envole et découvre le logo
  const backLogo = $('.showroom-backdrop img');
  const EDGE = [[2.0, 144], [2.1, 154], [2.2, 162], [2.3, 174], [2.4, 196], [2.5, 210], [2.6, 234], [2.7, 260], [2.8, 288], [2.9, 310], [3.0, 344], [3.1, 364],
    [3.2, 394], [3.3, 429], [3.4, 462], [3.5, 497], [3.6, 528], [3.7, 562], [3.8, 586], [3.9, 610], [4.0, 628], [4.1, 656], [4.2, 686], [4.3, 717], [4.4, 760]];
  function fit() { // la scène garde les proportions de la vidéo : remplit l'écran large ; sur téléphone, bords coupés mais logo entier
    const w = intro.clientWidth, h = intro.clientHeight, r = 736 / 414;
    const sw = w / h > 1 ? Math.max(w, h * r) : Math.min(w * 1.4, h * r);
    stage.style.width = sw + 'px'; stage.style.height = sw / r + 'px';
  }
  const qs = new URLSearchParams(location.search), asked = +qs.get('modele') || 0;
  const T0 = EDGE[0][0], SPAN = EDGE[EDGE.length - 1][0] - T0, LEAD = 22;
  const wipe = reveal.animate(EDGE.map(([t, x]) => ({ offset: (t - T0) / SPAN, clipPath: 'inset(0 ' + Math.max(0, 100 - (x + LEAD) / 736 * 100).toFixed(2) + '% 0 0)' })),
    { duration: SPAN * 1000, fill: 'both', easing: 'linear' });
  wipe.pause();
  const sync = () => {
    const target = (introVideo.currentTime - T0) * 1000;
    if (Math.abs((wipe.currentTime || 0) - target) > 60) wipe.currentTime = target;
    if (introVideo.currentTime > 4.5) intro.classList.add('slogan-on');
  };
  introVideo.addEventListener('playing', () => { sync(); wipe.play(); });
  introVideo.addEventListener('timeupdate', sync);
  ['waiting', 'pause', 'seeking'].forEach(ev => introVideo.addEventListener(ev, () => { wipe.pause(); sync(); }));

  // Le logo de l'intro glisse jusqu'à sa place dans le fond (technique FLIP) : il ne disparaît jamais.
  function flyLogo() {
    const from = $('.unveil-logo').getBoundingClientRect(), to = backLogo.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const dx = from.left + from.width / 2 - (to.left + to.width / 2), dy = from.top + from.height / 2 - (to.top + to.height / 2), sc = from.width / to.width;
    hero.classList.add('logo-fly');
    backLogo.animate([
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ')', opacity: 1, filter: 'saturate(1)' },
      { transform: 'none', opacity: getComputedStyle(backLogo).opacity, filter: getComputedStyle(backLogo).filter }
    ], { duration: 1700, easing: 'cubic-bezier(.65,0,.2,1)' });
  }
  function playIntro() { // toujours depuis la première image
    clearTimeout(timer); clearTimeout(angleTimer); clearTimeout(outro); film.pause(); if (studio) studio.stop();
    phase = 'intro'; started = true; hero.classList.remove('logo-fly');
    tabs.forEach(t => { t.classList.remove('on'); const b = t.querySelector('b'); b.style.transition = 'none'; b.style.transform = 'scaleX(0)'; });
    intro.classList.remove('slogan-on'); wipe.pause(); wipe.currentTime = 0;
    hero.dataset.state = 'intro'; fit();
    introVideo.currentTime = 0;
    if (!paused && visible) introVideo.play().catch(() => { if (phase === 'intro' && !document.hidden && visible) go(0); });
  }
  function endIntro() { // le logo rejoint le fond, la suite apparaît
    clearTimeout(outro); phase = 'show'; introVideo.pause();
    flyLogo(); hero.dataset.state = 'show';
    setTimeout(() => { if (phase === 'show') hero.classList.remove('logo-fly'); }, 1800);
  }
  let outro = 0;
  addEventListener('resize', fit);
  $('#introSkip').addEventListener('click', () => go(0));
  introVideo.addEventListener('ended', () => { outro = setTimeout(() => { if (phase === 'intro') go(0); }, 700); });
  introVideo.addEventListener('error', () => { if (phase === 'intro') go(0); });
  // « Accueil » depuis la page d'accueil : retour en haut et vidéo de la bannière à zéro.
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.hash || u.search || u.pathname.replace(/index\.html$/, '') !== location.pathname.replace(/index\.html$/, '')) return;
    e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    if (!reduce) { if (paused) setPaused(false); visible = true; hero.dataset.state = 'show'; started = true; go(0); }
  });
  // Sécurité réseau : si la vidéo en cours n'avance plus du tout pendant 8 s, la bannière passe à la suite au lieu de rester figée.
  let seen = -1, since = 0;
  setInterval(() => {
    const v = phase === 'intro' ? introVideo : MODELS[current] && MODELS[current].film ? film : null;
    if (!v || paused || !visible || document.hidden || v.ended) { since = 0; return; }
    if (v.currentTime !== seen) { seen = v.currentTime; since = 0; return; }
    if (++since >= 8) { since = 0; phase === 'intro' ? go(0) : next(); }
  }, 1000);
  // La bannière commence par le montage ; la publicité de la marque vient en fin de boucle.
  hero.dataset.state = 'show'; started = true; go(asked ? Math.min(MODELS.length - 1, asked - 1) : 0);
  if (studio && lite) studio.preload(MODELS.find(m => m.angles).angles[0]);
  else if (studio) MODELS.forEach(m => m.angles && studio.preload(m.angles[0])); // prépare les images pendant le montage
}
