/* Bannière d'accueil MECATRO ALPHA (module)
   1. Intro (une fois par visite) : la bâche s'envole et découvre le logo et le slogan ; le logo glisse ensuite
      en grand dans le fond, discret, et y reste (il ne disparaît jamais).
   2. Véhicules prioritaires (Mercedes-AMG GLE 63, BMW X5, Prado 70e anniversaire, Tundra) : vraies photos détourées,
      au moins 3 angles chacun, qui défilent seuls (10 s par véhicule) ou au choix du visiteur ;
      caractéristiques présentées d'un seul côté ; textes animés.
   3. Mercedes : la vidéo de montage, en pleine largeur.
   4. La bannière tourne en boucle, sans bordure, et se rétrécit quand on fait défiler la page.
   Caractéristiques indicatives (selon génération, version et marché) : à faire valider par le garage. */
const hero = document.getElementById('home');
if (hero) init();

function init() {
  const $ = (s, r = hero) => r.querySelector(s);
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = (fr, en) => ({ fr, en });
  const SA = 'CC BY-SA 4.0';
  const A = { front: S('Face', 'Front'), front34: S('3/4 avant', 'Front 3/4'), side: S('Profil', 'Side'), rear34: S('3/4 arrière', 'Rear 3/4'), rear: S('Arrière', 'Rear') };
  const W = f => 'https://commons.wikimedia.org/wiki/File:' + f;

  const MODELS = [
    { brand: 'mercedes', model: 'GLE 63 S AMG', word: 'AMG', tab: 'GLE 63 AMG',
      kind: S('SUV hautes performances · génération W167 (2019–)', 'High-performance SUV · W167 generation (2019–)'),
      angles: [
        { src: 'assets/voitures/gle-a.webp', face: 'r', label: A.front34, by: 'Alexander Migl', page: W('Mercedes-AMG_GLE_63_S_4MATIC_IMG_3430.jpg') },
        { src: 'assets/voitures/gle-b.webp', face: 'r', label: A.front, by: 'Alexander Migl', page: W('Mercedes-AMG_GLE_63_S_4MATIC_IMG_3427.jpg') },
        { src: 'assets/voitures/gle-c.webp', face: 'l', label: A.rear34, by: 'Alexander-93', page: W('2023_Mercedes-AMG_GLE_63_S_4MATIC_IMG_9842.jpg') }],
      specs: [[S('Moteur', 'Engine'), S('V8 4.0 biturbo · hybridation légère EQ Boost', '4.0 V8 biturbo · EQ Boost mild hybrid')],
        [S('Boîte', 'Gearbox'), S('AMG Speedshift 9 rapports', 'AMG Speedshift 9-speed')],
        [S('Transmission', 'Drivetrain'), S('Intégrale 4MATIC+', '4MATIC+ all-wheel drive')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, suspension pneumatique, électronique', 'Diagnostics, air suspension, electronics')]] },
    { brand: 'bmw', model: 'X5', word: 'X5', tab: 'X5',
      kind: S('SUV premium · génération G05 (2018–)', 'Premium SUV · G05 generation (2018–)'),
      angles: [
        { src: 'assets/voitures/bmw-a.webp', face: 'r', label: A.front, by: 'Dinkun Chen', page: W('BMW_X5_(G05)_China_(15).jpg') },
        { src: 'assets/voitures/bmw-b.webp', face: 'r', label: A.front34, by: 'Dinkun Chen', page: W('BMW_X5_(G05)_China_(21).jpg') },
        { src: 'assets/voitures/bmw-c.webp', face: 'l', label: A.rear34, by: 'Alexander-93', page: W('BMW_X5_M_(G05)_1X7A7047.jpg') }],
      specs: [[S('Moteur', 'Engine'), S('Essence 6 cyl. 3.0 / V8 4.4 · Diesel 3.0', 'Petrol 3.0 six / 4.4 V8 · Diesel 3.0')],
        [S('Boîte', 'Gearbox'), S('Automatique Steptronic 8 rapports', '8-speed Steptronic automatic')],
        [S('Transmission', 'Drivetrain'), S('Intégrale xDrive', 'xDrive all-wheel drive')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, codage, électricité', 'Diagnostics, coding, electrics')]] },
    { brand: 'toyota', model: 'Land Cruiser Prado', word: 'Prado', tab: 'Prado 70th',
      kind: S('Série « 70e anniversaire » · génération J150 (2021)', '"70th Anniversary" edition · J150 generation (2021)'),
      angles: [
        { src: 'assets/voitures/prado70-a.webp', face: 'r', label: A.front, by: 'Tokumeigakarinoaoshima', page: W('Toyota_LAND_CRUISER_PRADO_TX_L_Package_70th_Anniversary_Limited_(3BA-TRJ150W)_front.jpg') },
        { src: 'assets/voitures/prado70-b.webp', face: 'r', label: A.side, by: 'Tokumeigakarinoaoshima', page: W('Toyota_LAND_CRUISER_PRADO_TX_L_Package_70th_Anniversary_Limited_(3BA-TRJ150W).jpg') },
        { src: 'assets/voitures/prado70-c.webp', face: 'l', label: A.rear, by: 'Tokumeigakarinoaoshima', page: W('Toyota_LAND_CRUISER_PRADO_TX_L_Package_70th_Anniversary_Limited_(3BA-TRJ150W)_rear.jpg') }],
      specs: [[S('Moteur', 'Engine'), S('Essence 2.7 · Diesel 2.8', 'Petrol 2.7 · Diesel 2.8')],
        [S('Boîte', 'Gearbox'), S('Automatique 6 rapports', '6-speed automatic')],
        [S('Transmission', 'Drivetrain'), S('4x4 permanent', 'Full-time 4WD')],
        [S('Chez nous', 'In our workshop'), S('Injection diesel, train roulant', 'Diesel injection, running gear')]] },
    { brand: 'toyota', model: 'Tundra', word: 'Tundra', tab: 'Tundra',
      kind: S('Pick-up full-size · 3e génération (2022–)', 'Full-size pickup · 3rd generation (2022–)'),
      angles: [
        { src: 'assets/voitures/tundra-a.webp', face: 'r', label: A.front34, by: 'Kevauto', page: W('2022_Toyota_Tundra_CrewMax_SR5,_front_6.7.22.jpg') },
        { src: 'assets/voitures/tundra-b.webp', face: 'l', label: S('Profil avant', 'Front side'), by: 'Kevauto', page: W('2022_Toyota_Tundra_CrewMax_Limited,_front_6.30.22.jpg') },
        { src: 'assets/voitures/tundra-c.webp', face: 'l', label: A.rear34, by: 'Kevauto', page: W('2022_Toyota_Tundra_CrewMax_SR5,_rear_6.7.22.jpg') }],
      specs: [[S('Moteur', 'Engine'), S('V6 3.4 biturbo i-FORCE · hybride i-FORCE MAX', '3.4 V6 twin-turbo i-FORCE · i-FORCE MAX hybrid')],
        [S('Boîte', 'Gearbox'), S('Automatique 10 rapports', '10-speed automatic')],
        [S('Transmission', 'Drivetrain'), S('Propulsion ou 4x4', 'RWD or 4WD')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, électricité, entretien', 'Diagnostics, electrics, servicing')]] },
    { brand: 'mercedes', model: 'GLC', word: 'GLC', tab: S('Montage', 'Assembly'), film: 'assets/videos/montage-mercedes-glc.mp4',
      kind: S('Vidéo de montage · génération X253 (2015–2022)', 'Assembly video · X253 generation (2015–2022)'),
      specs: [[S('Moteurs courants', 'Common engines'), S('Essence 2.0 turbo · Diesel 2.0 / 2.1', 'Petrol 2.0 turbo · Diesel 2.0 / 2.1')],
        [S('Boîte', 'Gearbox'), S('Automatique 9G-TRONIC', '9G-TRONIC automatic')],
        [S('Transmission', 'Drivetrain'), S('Intégrale 4MATIC', '4MATIC all-wheel drive')],
        [S('Chez nous', 'In our workshop'), S('Diagnostic, boîte auto, clés', 'Diagnostics, gearbox, keys')]] }
  ];
  const T = {
    diag: S('Diagnostic pour ma ', 'Diagnose my '), parts: S('Pièces ', 'Parts · '),
    pause: S('Mettre en pause', 'Pause'), play: S('Reprendre', 'Resume'), angle: S('Choisir l\'angle', 'Choose the angle'),
    note: S('Caractéristiques indicatives, selon génération, version et marché.', 'Indicative specifications; they vary by generation, trim and market.')
  };
  const ICONS = [
    '<svg viewBox="0 0 24 24"><path d="M4 10h2V8h4V6h4v2h3l2 3h1v5h-1l-2 3H8l-2-2H4z"/><path d="M10 6V4h4v2"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><path d="M6 7.6v8.8M12 7.6v8.8M18 7.6V12H6"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 8.5v7M18 8.5v7M8.5 12h7M12 6v12"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>'
  ];
  const SLIDE_MS = 10000;                    // durée de présentation d'un véhicule
  const brandName = id => (window.MA_BRANDS && MA_BRANDS[id] ? MA_BRANDS[id].name : ({ bmw: 'BMW' }[id] || id));
  const svg = (id, cls) => (window.MA_brandSvg ? MA_brandSvg(id, cls) : '');
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const txt = v => (typeof v === 'string' ? v : v[lang()]);

  // ------------------------------------------------------------------ construction
  const frameEl = $('#srFrame'), slidesBox = $('#showcaseSlides'), tabsBox = $('#showcaseTabs'), pauseBtn = $('#showcasePause');
  const filmBox = $('#srFilm'), stageBox = $('#srStage'), cardsBox = $('#srCards'), linesSvg = $('#srLines'), credit = $('#srClay');
  if (linesSvg) linesSvg.remove();
  const film = filmBox.querySelector('video');
  const wordBox = $('#srWord'), word = wordBox.querySelector('span');
  function fitWord() {
    word.style.fontSize = '100px';
    const k = (wordBox.clientWidth * 0.94) / Math.max(1, word.scrollWidth);
    word.style.fontSize = Math.min(100 * k, wordBox.clientHeight * 0.62) + 'px';
  }
  function showWord(m) {
    word.textContent = m.word || m.model; fitWord();
    wordBox.classList.remove('in'); void wordBox.offsetWidth; wordBox.classList.add('in');
  }
  addEventListener('resize', () => { if (word.textContent) fitWord(); });

  // Titre animé : chaque lettre monte à son tour.
  // Lettres animées une à une, regroupées par mot pour que le titre ne se coupe jamais au milieu d'un mot.
  const splitTitle = (h, t) => { h.setAttribute('aria-label', t); let k = 0; h.innerHTML = t.split(' ').map(w => '<span class="wd" aria-hidden="true">' + [...w].map(c => '<span class="ch" style="--k:' + (k++) + '">' + c + '</span>').join('') + '</span>').join(' '); };
  const slides = MODELS.map((m, i) => {
    const s = el('article', 'slide' + (m.film ? ' is-film' : ' is-3d'));
    s.setAttribute('role', 'group'); s.setAttribute('aria-roledescription', 'diapositive');
    s.innerHTML =
      '<div class="slide-brand">' + svg(m.brand, 'slide-logo') + '<span>' + brandName(m.brand).toUpperCase() + '</span></div>' +
      '<h2 class="slide-model"></h2><p class="slide-kind"></p>' + (m.film ? '<dl class="slide-specs"></dl>' : '') +
      '<div class="slide-actions"><a class="btn btn-red" href="#diagnostic"></a><a class="btn btn-ghost" href="pieces.html?marque=' + m.brand + '"></a></div>';
    splitTitle(s.querySelector('.slide-model'), m.model);
    slidesBox.append(s);
    const tab = el('button', 'show-tab', svg(m.brand, 'tab-logo') + '<span></span><i><b></b></i>');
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
      s.setAttribute('aria-label', (i + 1) + ' / ' + MODELS.length + ' — ' + brandName(m.brand) + ' ' + m.model);
      s.querySelector('.slide-kind').textContent = m.kind[L];
      const dl = s.querySelector('.slide-specs');
      if (dl) dl.replaceChildren(...m.specs.map(([k, v], n) => { const r = el('div', 'spec', '<span class="sr-ic">' + ICONS[n] + '</span><div><dt></dt><dd></dd></div>'); r.querySelector('dt').textContent = k[L]; r.querySelector('dd').textContent = v[L]; return r; }));
      const [a1, a2] = s.querySelectorAll('.slide-actions a');
      a1.textContent = T.diag[L] + m.model + ' ↗'; a2.textContent = T.parts[L] + brandName(m.brand);
      tabs[i].querySelector('span').textContent = txt(m.tab);
    });
    if (current >= 0 && !MODELS[current].film) { fillCards(MODELS[current]); [...angleBar.children].forEach((b, k) => { b.querySelector('span').textContent = MODELS[current].angles[k].label[L]; }); setCredit(); }
    $('#showcaseNote').textContent = T.note[L];
    pauseBtn.setAttribute('aria-label', paused ? T.play[L] : T.pause[L]);
  }

  // Crédit obligatoire (licence CC BY-SA 4.0) de la photo affichée.
  function setCredit() {
    const m = MODELS[current]; if (!m || m.film) return;
    const a = m.angles[angle], L = lang();
    credit.innerHTML = (L === 'fr' ? 'Photo : ' : 'Photo: ') + '<a href="' + a.page + '" target="_blank" rel="noopener">' + a.by + '</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">' + SA + '</a>' + (L === 'fr' ? ' · détourée, plaque floutée' : ' · cut out, plate blurred');
  }

  // ------------------------------------------------------------------ studio photo : vraie photo détourée, animée en relief
  function createPhotoStage(host) {
    const rig = el('div', 'ph-rig'); host.prepend(rig);
    const cache = {};
    let cur = null, running = false, raf = 0, px = 0, py = 0, tx = 0, ty = 0;
    const load = p => cache[p.src] || (cache[p.src] = new Promise((res, rej) => {
      const car = el('div', 'ph-car face-' + (p.face || 'r'));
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
    const start = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
    return {
      // soft : simple changement d'angle (fondu tournant) ; sinon entrée d'un nouveau véhicule
      show(p, soft) {
        start();
        return load(p).then(car => {
          if (cur && cur !== car) { const old = cur; old.classList.remove('on', 'on-soft'); old.classList.add(soft ? 'off-soft' : 'off'); setTimeout(() => old.classList.remove('off', 'off-soft'), 800); }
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
    m.angles.forEach(a => studio.preload(a));
    clearTimeout(angleTimer);
    if (!angleLocked && !paused && visible && angle < m.angles.length - 1) angleTimer = setTimeout(() => setAngle(angle + 1), SLIDE_MS / m.angles.length);
    if (angleLocked && !paused && visible) schedule(SLIDE_MS); // le visiteur regarde : on lui laisse le temps
  }

  // ------------------------------------------------------------------ défilement des véhicules (en boucle)
  let current = -1, timer = null, paused = reduce, visible = true, started = false;
  function setProgress(i, ms) {
    tabs.forEach((t, k) => {
      const bar = t.querySelector('b'); bar.style.transition = 'none'; bar.style.width = k < i ? '100%' : '0%';
      t.classList.toggle('on', k === i); t.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
    if (ms && !paused) { const bar = tabs[i].querySelector('b'); bar.getBoundingClientRect(); bar.style.transition = 'width ' + ms + 'ms linear'; bar.style.width = '100%'; }
  }
  const schedule = ms => { clearTimeout(timer); timer = setTimeout(() => go(current + 1), ms); setProgress(current, ms); };
  function go(i) {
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
      film.currentTime = 0;
      const ms = Math.round((film.duration || 10) * 1000);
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
    const nx = MODELS[(current + 1) % MODELS.length]; if (nx.angles && studio) studio.preload(nx.angles[0]);
  }
  film.addEventListener('ended', () => { if (MODELS[current].film && !paused) go(current + 1); });
  film.addEventListener('playing', () => { clearTimeout(timer); setProgress(current, Math.round((film.duration - film.currentTime) * 1000)); });
  function setPaused(p) {
    paused = p;
    hero.classList.toggle('is-paused', p);
    pauseBtn.innerHTML = p ? '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
    translate();
    if (!started) return;
    if (p) { clearTimeout(timer); clearTimeout(angleTimer); film.pause(); if (studio) studio.stop(); setProgress(current, 0); } else go(current);
  }
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  const setVisible = v => {
    if (v === visible) return;
    visible = v;
    if (!started || paused) return;
    if (!v) { clearTimeout(timer); clearTimeout(angleTimer); film.pause(); if (studio) studio.stop(); } else go(current);
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => setVisible(es[0].isIntersecting), { threshold: 0.15 }).observe(frameEl);
    new IntersectionObserver(es => document.body.classList.toggle('hero-on', es[0].intersectionRatio > 0.6), { threshold: [0.6] }).observe(frameEl);
  }
  document.addEventListener('visibilitychange', () => setVisible(!document.hidden));
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  // ------------------------------------------------------------------ rétrécissement au défilement (sans bordure)
  let ticking = false;
  const shrink = () => {
    ticking = false;
    const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.42)));
    frameEl.style.setProperty('--p', p.toFixed(4));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(shrink); } }, { passive: true });
  shrink();
  translate();
  setPaused(paused);
  // Les cartes « Véhicules à l'honneur » affichent leur véhicule dans la bannière.
  document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); if (started) go(+a.dataset.go); else first = +a.dataset.go; }));

  // ------------------------------------------------------------------ intro : la bâche s'envole et découvre le logo
  const intro = $('#intro'), stage = $('#introStage'), introVideo = $('#introVideo'), reveal = $('#introReveal');
  const backLogo = $('.showroom-backdrop img');
  const EDGE = [[2.0, 144], [2.1, 154], [2.2, 162], [2.3, 174], [2.4, 196], [2.5, 210], [2.6, 234], [2.7, 260], [2.8, 288], [2.9, 310], [3.0, 344], [3.1, 364],
    [3.2, 394], [3.3, 429], [3.4, 462], [3.5, 497], [3.6, 528], [3.7, 562], [3.8, 586], [3.9, 610], [4.0, 628], [4.1, 656], [4.2, 686], [4.3, 717], [4.4, 760]];
  function fit() { // la scène garde les proportions de la vidéo : remplit l'écran large ; sur téléphone, bords coupés mais logo entier
    const w = intro.clientWidth, h = intro.clientHeight, r = 736 / 414;
    const sw = w / h > 1 ? Math.max(w, h * r) : Math.min(w * 1.4, h * r);
    stage.style.width = sw + 'px'; stage.style.height = sw / r + 'px';
  }
  const qs = new URLSearchParams(location.search); let first = Math.max(0, Math.min(MODELS.length - 1, (+qs.get('modele') || 1) - 1));
  const seen = (() => { try { return sessionStorage.getItem('ma_intro_vue'); } catch { return null; } })();
  if (reduce || (seen && !qs.has('intro')) || qs.has('sans-intro') || !introVideo) {
    if (intro) intro.remove(); hero.dataset.state = 'show'; started = true; go(first); return;
  }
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
  function start() {
    if (started) return;
    started = true;
    flyLogo();
    hero.dataset.state = 'show';
    try { sessionStorage.setItem('ma_intro_vue', '1'); } catch {}
    setTimeout(() => { if (intro) intro.remove(); hero.classList.remove('logo-fly'); }, 1800);
    setTimeout(() => go(first), 700);
  }
  hero.dataset.state = 'intro';
  fit(); addEventListener('resize', fit);
  $('#introSkip').addEventListener('click', start);
  introVideo.addEventListener('ended', () => setTimeout(start, 700));
  introVideo.addEventListener('error', start);
  introVideo.play().catch(start);
  setTimeout(start, 12000); // filet de sécurité : la bannière ne reste jamais bloquée
  if (studio) MODELS.forEach(m => m.angles && studio.preload(m.angles[0])); // prépare les photos pendant l'intro
}
