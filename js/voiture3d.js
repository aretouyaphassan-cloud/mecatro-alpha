/* Studio 3D de la bannière. Si un vrai modèle (.glb sous licence, dans assets/3d/) est fourni pour la marque, il est
   chargé et affiché avec ses matériaux réels ; en attendant (ou s'il manque), une maquette d'argile prend sa place.
   Maquette : silhouette générique SUV 4x4 ou SUV compact
   tourne sous les projecteurs ; des cartes de caractéristiques suivent des points d'ancrage sur la carrosserie.
   ⚠ Ce n'est PAS la reproduction d'un modèle précis : c'est une silhouette de catégorie. Pour un vrai modèle 3D,
   déposer un fichier .glb sous licence dans assets/3d/ (voir README).
   Un seul moteur WebGL pour toutes les diapositives ; il ne calcule rien quand la bannière est hors écran. */
import * as THREE from '../vendor/three/three.module.min.js';
import { RoomEnvironment } from '../vendor/three/RoomEnvironment.js';
import { GLTFLoader } from '../vendor/three/GLTFLoader.js';
import { MeshoptDecoder } from '../vendor/three/meshopt_decoder.module.js';

const PROFILES = {
  // Grand 4x4 : arrière vertical, toit plat, capot haut (Land Cruiser Prado, Pajero…)
  boxy: {
    wheelX: 1.42, wheelR: 0.42, archR: 0.5, roof: 1.9, belt: 1.2,
    lower(s) {
      s.moveTo(-2.30, 0.46); s.lineTo(-2.34, 0.98); s.quadraticCurveTo(-2.33, 1.19, -2.18, 1.2); s.lineTo(1.40, 1.23);
      s.lineTo(2.16, 1.14); s.quadraticCurveTo(2.36, 1.11, 2.37, 0.96);
      s.lineTo(2.35, 0.50); s.quadraticCurveTo(2.33, 0.38, 2.18, 0.38); s.lineTo(1.92, 0.38);
      s.absarc(1.42, 0.40, 0.5, 0, Math.PI, false); s.lineTo(-0.92, 0.38);
      s.absarc(-1.42, 0.40, 0.5, 0, Math.PI, false); s.lineTo(-2.16, 0.38); s.quadraticCurveTo(-2.29, 0.39, -2.30, 0.46);
    },
    cabin(s) {
      s.moveTo(-2.20, 1.12); s.lineTo(-2.15, 1.80); s.quadraticCurveTo(-2.11, 1.90, -1.97, 1.90); s.lineTo(0.70, 1.89);
      s.quadraticCurveTo(0.88, 1.88, 0.96, 1.80); s.lineTo(1.42, 1.14); s.lineTo(-2.20, 1.12);
    },
    windows: [[[-2.08, 1.24], [-2.05, 1.78], [-0.62, 1.78], [-0.62, 1.24]], [[-0.50, 1.24], [-0.50, 1.78], [0.70, 1.78], [1.28, 1.24]]],
    shield: [[0.97, 1.79], [1.40, 1.20]], rear: [[-2.16, 1.78], [-2.19, 1.28]],
    rails: true, anchors: { engine: [1.85, 1.17, 0], gearbox: [0.1, 0.62, 0.95], drive: [-1.42, 0.42, 0.98], workshop: [-0.6, 1.92, 0] }
  },
  // SUV compact : toit fuyant, lignes tendues (Tucson, Sportage…)
  modern: {
    wheelX: 1.36, wheelR: 0.41, archR: 0.47, roof: 1.72, belt: 1.12,
    lower(s) {
      s.moveTo(-2.20, 0.46); s.lineTo(-2.25, 0.96); s.quadraticCurveTo(-2.25, 1.12, -2.10, 1.14); s.lineTo(1.50, 1.13);
      s.quadraticCurveTo(2.10, 1.06, 2.28, 0.93); s.quadraticCurveTo(2.37, 0.83, 2.34, 0.50);
      s.quadraticCurveTo(2.31, 0.38, 2.16, 0.38); s.lineTo(1.83, 0.38);
      s.absarc(1.36, 0.40, 0.47, 0, Math.PI, false); s.lineTo(-0.89, 0.38);
      s.absarc(-1.36, 0.40, 0.47, 0, Math.PI, false); s.lineTo(-2.06, 0.38); s.quadraticCurveTo(-2.19, 0.39, -2.20, 0.46);
    },
    cabin(s) {
      s.moveTo(-2.14, 1.08); s.quadraticCurveTo(-2.10, 1.36, -1.96, 1.48); s.quadraticCurveTo(-1.78, 1.70, -1.34, 1.71);
      s.lineTo(0.50, 1.71); s.quadraticCurveTo(0.78, 1.70, 0.94, 1.58); s.lineTo(1.54, 1.08); s.lineTo(-2.14, 1.08);
    },
    windows: [[[-1.96, 1.20], [-1.80, 1.52], [-1.34, 1.62], [-0.58, 1.62], [-0.58, 1.20]], [[-0.46, 1.20], [-0.46, 1.62], [0.48, 1.62], [0.76, 1.55], [1.36, 1.17]]],
    shield: [[0.95, 1.57], [1.53, 1.10]], rear: [[-2.11, 1.30], [-1.92, 1.56]],
    rails: false, anchors: { engine: [1.80, 1.08, 0], gearbox: [0.1, 0.62, 0.95], drive: [-1.36, 0.42, 0.98], workshop: [-0.5, 1.74, 0] }
  }
};const WIDTH = 1.80, CABIN = 1.44;

export function create(host) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  const target = new THREE.Vector3(0.1, 1.15, 0);

  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(4, 8, 5); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
  scene.add(key, new THREE.HemisphereLight(0xffffff, 0x101114, 0.35));
  const rim = new THREE.DirectionalLight(0xff4a3a, 1.4); rim.position.set(-6, 2, -5); scene.add(rim);

  // Sol : ombre portée + halo doux
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.45 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 3.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.002; scene.add(blob);
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.05, 3.08, 128), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12 }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; scene.add(ring);

  const M = {
    clay: new THREE.MeshPhysicalMaterial({ color: 0xc9ccd1, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x0b0d10, roughness: 0.08, metalness: 0.2, clearcoat: 1 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: 0.9 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xc9cbd0, roughness: 0.28, metalness: 0.9 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.6 }),
    head: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.6 }),
    tail: new THREE.MeshStandardMaterial({ color: 0xef3b2d, emissive: 0xef3b2d, emissiveIntensity: 1.8 })
  };
  const cache = {};
  const pane = (a, b, w, mat, out = 0.012) => { // vitre fine entre deux points du profil
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.02, w), mat);
    m.position.set((a[0] + b[0]) / 2 - dy / len * out, (a[1] + b[1]) / 2 + dx / len * out, 0);
    m.rotation.z = Math.atan2(dy, dx); return m;
  };
  function build(kind) {
    if (cache[kind]) return cache[kind];
    const P = PROFILES[kind], car = new THREE.Group(), add = m => { m.castShadow = true; car.add(m); return m; };
    const vol = (fn, depth, bev) => {
      const s = new THREE.Shape(); fn(s);
      const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 6, curveSegments: 28 });
      geo.translate(0, 0, -depth / 2); geo.computeVertexNormals(); return add(new THREE.Mesh(geo, M.clay));
    };
    vol(P.lower, WIDTH, 0.1);      // caisse : épaules larges
    vol(P.cabin, CABIN, 0.14);     // habitacle plus étroit : donne le galbe d'une vraie voiture
    for (const w of P.windows) {
      const ws = new THREE.Shape(); ws.moveTo(...w[0]); w.slice(1).forEach(p => ws.lineTo(...p));
      const geo = new THREE.ExtrudeGeometry(ws, { depth: CABIN + 0.31, bevelEnabled: false }); geo.translate(0, 0, -(CABIN + 0.31) / 2);
      car.add(new THREE.Mesh(geo, M.glass));
    }    car.add(pane(P.shield[0], P.shield[1], CABIN + 0.1, M.glass, 0.05), pane(P.rear[1], P.rear[0], CABIN + 0.04, M.glass, 0.06));
    // optiques, calandre, rétroviseurs, barres de toit
    const front = 2.36, back = kind === 'boxy' ? -2.35 : -2.26, lightY = kind === 'boxy' ? 1.02 : 0.9;
    for (const z of [-0.62, 0.62]) {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.42), M.head); h.position.set(front + 0.02, lightY, z); car.add(h);
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.34), M.tail); t.position.set(back - 0.02, lightY + 0.05, z); car.add(t);
      const mir = add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.18), M.dark)); mir.position.set(P.shield[1][0] - 0.1, P.belt + 0.1, Math.sign(z) * (WIDTH / 2 + 0.12));
    }
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.86), M.dark); grille.position.set(front + 0.03, lightY - 0.2, 0); car.add(grille);
    for (const [x, y] of [[front + 0.01, 0.52], [back - 0.01, 0.52]]) { const bp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, WIDTH - 0.1), M.dark); bp.position.set(x, y, 0); car.add(bp); }
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.09, WIDTH + 0.16), M.dark); sill.position.set(0, 0.4, 0); car.add(sill);
    if (P.rails) for (const z of [-0.6, 0.6]) { const r = add(new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.05, 0.05), M.dark)); r.position.set(-0.7, P.roof + 0.08, z); }
    // roues
    const wheels = [];
    const tyreGeo = new THREE.CylinderGeometry(P.wheelR, P.wheelR, 0.3, 48); tyreGeo.rotateX(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(P.wheelR * 0.66, P.wheelR * 0.66, 0.06, 40); rimGeo.rotateX(Math.PI / 2);
    const spokeGeo = new THREE.BoxGeometry(P.wheelR * 1.2, 0.07, 0.04);
    const archGeo = new THREE.CylinderGeometry(P.archR - 0.03, P.archR - 0.03, WIDTH - 0.06, 40, 1, true, Math.PI / 2, Math.PI); archGeo.rotateX(Math.PI / 2);
    const archMat = new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 1, side: THREE.DoubleSide });
    for (const x of [P.wheelX, -P.wheelX]) { const a = new THREE.Mesh(archGeo, archMat); a.position.set(x, 0.40, 0); car.add(a); }
    for (const x of [P.wheelX, -P.wheelX]) for (const z of [-1, 1]) {
      const w = new THREE.Group(); w.position.set(x, P.wheelR, z * (WIDTH / 2 - 0.02));
      const t = new THREE.Mesh(tyreGeo, M.tyre); t.castShadow = true; w.add(t);
      const r = new THREE.Mesh(rimGeo, M.rim); r.position.z = z * 0.13; w.add(r);
      for (let k = 0; k < 5; k++) { const sp = new THREE.Mesh(spokeGeo, M.rim); sp.position.z = z * 0.17; sp.rotation.z = k * Math.PI * 2 / 5; w.add(sp); }
      car.add(w); wheels.push(w);
    }
    car.userData = { wheels, anchors: P.anchors };
    return (cache[kind] = car);
  }

  let car = null, running = false, t0 = 0, cards = null, raf = 0, size = [1, 1];
  const v = new THREE.Vector3();
  function resize() {
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    if (w === size[0] && h === size[1]) return;
    size = [w, h]; renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // recule la caméra sur les écrans étroits pour garder la voiture entière
    const dist = w / h < 0.9 ? 25 : w / h < 1.3 ? 20 : 17.5;
    camera.userData.dist = dist; camera.updateProjectionMatrix();
  }
  function frame(now) {
    raf = running ? requestAnimationFrame(frame) : 0;
    resize();
    const t = (now - t0) / 1000, ease = 1 - Math.pow(1 - Math.min(1, t / 1.6), 3);
    const dist = camera.userData.dist || 17.5, orbit = 0.62 + 0.38 * Math.sin(t * 0.42 - 0.5); // la caméra tourne lentement autour de la voiture
    camera.position.set(Math.sin(orbit) * dist, 1.75 + (1 - ease) * 1.2, Math.cos(orbit) * dist);
    camera.lookAt(target);
    if (car) {
      car.position.x = (1 - ease) * -3.2;            // entrée en roulant
      car.userData.wheels.forEach(w => { w.rotation.z = -t * 3 * (1 - ease * 0.8); });
      ring.material.opacity = 0;
    }
    renderer.render(scene, camera);
    if (cards && car) {
      const rect = [host.clientWidth, host.clientHeight];
      cards.forEach(cd => {
        v.set(...car.userData.anchors[cd.anchor]).add(car.position).project(camera);
        const x = (v.x + 1) / 2 * rect[0], y = (1 - v.y) / 2 * rect[1];
        cd.dot.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
        const b = cd.el.getBoundingClientRect(), hb = host.getBoundingClientRect();
        const cx = b.left - hb.left + (cd.side === 'l' ? b.width : 0), cy = b.top - hb.top + b.height / 2;
        cd.line.setAttribute('d', 'M' + cx.toFixed(1) + ' ' + cy.toFixed(1) + 'L' + x.toFixed(1) + ' ' + y.toFixed(1));
      });
    }
  }
  // ---------- vrais modèles (.glb) : chargés une seule fois, mis à l'échelle d'un SUV de 4,7 m, posés au sol
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const glbCache = {};
  function loadReal(m) {
    if (glbCache[m.src]) return glbCache[m.src];
    return (glbCache[m.src] = loader.loadAsync(m.src).then(gltf => {
      const model = gltf.scene;
      model.rotation.y = m.rotY || 0; model.updateMatrixWorld(true);
      let box = new THREE.Box3().setFromObject(model), s = box.getSize(new THREE.Vector3());
      if (s.z > s.x) { model.rotation.y += Math.PI / 2; model.updateMatrixWorld(true); box = new THREE.Box3().setFromObject(model); s = box.getSize(new THREE.Vector3()); }
      const k = 4.7 / s.x; model.scale.setScalar(k); model.updateMatrixWorld(true);
      box = new THREE.Box3().setFromObject(model); const c = box.getCenter(new THREE.Vector3());
      model.position.x -= c.x; model.position.z -= c.z; model.position.y -= box.min.y;
      model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; if (o.material) o.material.envMapIntensity = 1.15; } });
      const wrap = new THREE.Group(); wrap.add(model);
      const H = s.y * k, W = s.z * k;
      wrap.userData = { real: true, wheels: [], anchors: {
        engine: [1.72, H * 0.62, 0], gearbox: [0.15, H * 0.32, W / 2], drive: [-1.45, H * 0.2, W / 2], workshop: [-0.45, H * 0.97, 0] } };
      return wrap;
    }));
  }
  let token = 0;
  return {
    // kind : 'boxy' | 'modern' ; cardEls : [{el, dot, line, anchor, side}] ; real : {src, rotY} facultatif
    show(kind, cardEls, real) {
      const my = ++token;
      const put = obj => {
        if (car) scene.remove(car);
        car = obj; scene.add(car);
        scene.environmentIntensity = obj.userData.real ? 1 : 0.55;
      };
      cards = cardEls; t0 = performance.now(); size = [0, 0];
      if (!running) { running = true; raf = requestAnimationFrame(frame); }
      if (real && real.src) {
        if (car) { scene.remove(car); car = null; }
        return loadReal(real).then(obj => { if (my === token) { put(obj); t0 = performance.now(); } return true; })
          .catch(() => { if (my === token) put(build(kind)); return false; });   // fichier absent ou illisible : maquette
      }
      put(build(kind)); return Promise.resolve(false);
    },
    preload(real) { if (real && real.src) loadReal(real).catch(() => {}); },
    stop() { running = false; cancelAnimationFrame(raf); raf = 0; },
    resume() { if (!running && car) { running = true; raf = requestAnimationFrame(frame); } }
  };
}