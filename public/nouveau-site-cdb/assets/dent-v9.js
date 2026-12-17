/* Version 9 — Techno 3D : une seule molaire, quatre technologies, pilotées par le défilement.
   La couronne sort du générateur des capsules de salle d'attente (crownGeo / MOLAR, forme approuvée par la clinique).
   Sans WebGL, la photo CEREC reste affichée. Si l'appareil demande moins d'animations, la dent ne tourne pas toute seule. */
(() => {
  'use strict';
  const stage = document.querySelector('[data-stage]'); if (!stage) return;
  const view = stage.querySelector('.n9-view');
  const chapters = [...stage.querySelectorAll('[data-mode]')];
  const tabs = [...stage.querySelectorAll('[data-tab]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ease = t => t * t * (3 - 2 * t);
  const seg = (t, a, b) => ease(clamp((t - a) / (b - a)));
  const lerp = (a, b, t) => a + (b - a) * t;
  const T = window.THREE; if (!T) return;
  let R;
  try { R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return; }
  stage.classList.add('is-3d');
  R.setClearColor(0, 0); R.localClippingEnabled = true; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.2;
  view.append(R.domElement);

  // ---------- la couronne (générateur des capsules) ----------
  const SH = .88, SIDE = .5;
  const superR = (th, c) => Math.pow(Math.pow(Math.abs(Math.cos(th)) / c.a, c.n) + Math.pow(Math.abs(Math.sin(th)) / c.b, c.n), -1 / c.n);
  const topY = (c, x, z) => { const rr = Math.hypot(x, z) / superR(Math.atan2(z, x), c); let y = c.H0 - c.edge * rr * rr * rr; for (const k of c.cusps) y += k[2] * Math.exp(-(((x - k[0]) / k[3]) ** 2) - (((z - k[1]) / k[4]) ** 2)); return y; };
  const crownPt = (c, th, t) => {
    const r = superR(th, c), cs = Math.cos(th), sn = Math.sin(th);
    if (t <= SIDE) { const s = t / SIDE, k = s < .6 ? c.cerv + (1 - c.cerv) * Math.sin(Math.PI / 2 * s / .6) : 1 - (1 - SH) * ((s - .6) / .4) ** 2; return [r * k * cs, topY(c, r * SH * cs, r * SH * sn) * s, r * k * sn]; }
    const u = (t - SIDE) / (1 - SIDE), x = r * SH * (1 - u) * cs, z = r * SH * (1 - u) * sn; return [x, topY(c, x, z), z];
  };
  const MOLAR = { a: 1.25, b: 1.15, n: 3.2, cerv: .82, H0: 1.22, edge: .22, cusps: [[-.62, -.55, .52, .42, .5], [.62, -.55, .52, .42, .5], [-.62, .55, .52, .42, .5], [.62, .55, .46, .42, .5]] };
  const grid = (f, NT, NS) => {                       // surface fermée en tour; normales recousues à la jonction
    const pos = [], idx = [];
    for (let i = 0; i <= NT; i++) for (let j = 0; j <= NS; j++) pos.push(...f(i / NT * Math.PI * 2, j / NS));
    for (let i = 0; i < NT; i++) for (let j = 0; j < NS; j++) { const a = i * (NS + 1) + j, b = a + NS + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal; let dot = 0;
    for (let i = 0; i < p.count; i++) dot += n.getX(i) * p.getX(i) + n.getZ(i) * p.getZ(i);
    if (dot < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]]; g.setIndex(idx); g.computeVertexNormals(); }
    const m = g.attributes.normal, L = NT * (NS + 1);
    for (let j = 0; j <= NS; j++) { const v = new T.Vector3(m.getX(j) + m.getX(L + j), m.getY(j) + m.getY(L + j), m.getZ(j) + m.getZ(L + j)).normalize(); m.setXYZ(j, v.x, v.y, v.z); m.setXYZ(L + j, v.x, v.y, v.z); }
    return g;
  };
  const small = innerWidth < 760;
  const crownG = grid((th, t) => crownPt(MOLAR, th, t), small ? 96 : 140, small ? 48 : 68);

  // ---------- les racines : deux cônes courbes + tronc, d'après le tracé des capsules ----------
  const tab = (k, y) => { if (y >= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (y >= k[i][0]) return lerp(k[i - 1][1], k[i][1], (k[i - 1][0] - y) / (k[i - 1][0] - k[i][0])); return k[k.length - 1][1]; };
  const ROOTS = [
    { tip: -3.12, out: [[0, -1.0], [-.5, -1.03], [-1.2, -1.0], [-2, -.95], [-2.7, -.88], [-3.12, -.72]], inn: [[0, .02], [-.6, 0], [-.95, -.17], [-1.5, -.34], [-2.2, -.47], [-2.9, -.57], [-3.12, -.68]] },
    { tip: -2.93, out: [[0, 1.0], [-.5, 1.03], [-1.2, 1.02], [-1.9, .97], [-2.6, .9], [-2.93, .78]], inn: [[0, -.02], [-.6, 0], [-.95, .17], [-1.5, .36], [-2.1, .48], [-2.7, .59], [-2.93, .72]] },
  ];
  const depth = [[0, .943], [-.5, .9], [-1.2, .78], [-2, .58], [-2.7, .36], [-3.12, .2]];
  const inSup = (x, z, a, b, n) => Math.pow(Math.abs(x) / a, n) + Math.pow(Math.abs(z) / b, n) < 1;
  // chaque racine part d'une demi-couronne et s'arrondit en descendant : la furcation se creuse toute seule
  const rootG = ROOTS.map((r, side) => grid((th, t) => {
    const y = r.tip * Math.sin(t * Math.PI / 2), cap = Math.sqrt(Math.max(0, 1 - Math.max(0, (t - .84) / .16) ** 2));
    const o = tab(r.out, y), i = tab(r.inn, y), cx = (o + i) / 2, cs = Math.cos(th), sn = Math.sin(th), k = clamp(-y / 1.5);
    const a = Math.abs(o), b = tab(depth, y), n = lerp(3.2, 2.1, k); let lo = 0, hi = 2.4;
    for (let q = 0; q < 22; q++) { const m = (lo + hi) / 2; if (inSup(cx + cs * m, sn * m, a, b, n)) lo = m; else hi = m; }
    const toIn = side ? cs < 0 : cs > 0, d = toIn ? Math.abs(i - cx) / Math.max(1e-4, Math.abs(cs)) : 1e4, pw = lerp(14, 2.6, Math.pow(k, .55));
    const q = Math.pow(Math.pow(lo, -pw) + Math.pow(d, -pw), -1 / pw) * cap;
    return [cx + q * cs, y, q * sn];
  }, 84, 60));
  const cervix = { a: MOLAR.a * MOLAR.cerv, b: MOLAR.b * MOLAR.cerv, n: MOLAR.n };
  rootG.push(grid((th, t) => { const q = superR(th, cervix), k = t < .16 ? t / .16 : t < .62 ? 1 - (t - .16) * .07 : .968 * Math.sqrt(Math.max(0, 1 - ((t - .62) / .38) ** 2)), y = t < .16 ? .02 : .02 - (t - .16) * .86; return [q * k * Math.cos(th) * .996, y, q * k * Math.sin(th) * .996]; }, 96, 30));
  // pulpe : chambre + canaux (mêmes tracés que les capsules)
  const CANALS = [[[-.45, .3], [-.5, .08], [-.58, -.6], [-.66, -1.3], [-.71, -2.0], [-.74, -2.95]], [[.45, .3], [.5, .08], [.6, -.6], [.68, -1.3], [.72, -2.0], [.75, -2.78]]];
  const pulpG = CANALS.map(c => { const cv = new T.CatmullRomCurve3(c.map(p => new T.Vector3(p[0], p[1], 0))); return grid((th, t) => { const p = cv.getPoint(t), r = lerp(.17, .03, Math.pow(t, .7)); return [p.x + r * Math.cos(th), p.y, p.z + r * 1.2 * Math.sin(th)]; }, 20, 40); });
  const CHAMBER = { a: .6, b: .5, n: 3, cerv: .8, H0: .62, edge: .12, cusps: [[-.34, -.26, .2, .2, .2], [.34, -.26, .2, .2, .2], [-.34, .26, .2, .2, .2], [.34, .26, .18, .2, .2]] };
  pulpG.push(grid((th, t) => { if (t < .12) { const k = t / .12, q = superR(th, CHAMBER) * CHAMBER.cerv * k; return [q * Math.cos(th), .22, q * Math.sin(th)]; } const p = crownPt(CHAMBER, th, (t - .12) / .88); return [p[0], p[1] + .22, p[2]]; }, 60, 44));

  // ---------- scène, lumière de studio ----------
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .5, 60);
  const envS = new T.Scene(); envS.background = new T.Color(0x7fa9a8);
  const panel = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envS.add(m); };
  panel(0xffffff, 7, 4, 7, 5, 6, 5); panel(0xffffff, 3.2, -7, 3, 3, 3, 8); panel(0x4fd1c9, 3, 0, 1, -9, 14, 6); panel(0x0b3b3a, .6, 0, -8, 0, 18, 18);
  const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(envS, .03).texture;
  scene.add(new T.HemisphereLight(0xffffff, 0x1c4745, .55));
  const key = new T.DirectionalLight(0xffffff, 1.9); key.position.set(4, 8, 7); scene.add(key);
  const rim = new T.DirectionalLight(0x7ff0e6, 1.4); rim.position.set(-6, 2, -6); scene.add(rim);

  const tooth = new T.Group(), crown = new T.Group(); tooth.add(crown); scene.add(tooth);
  const pXs = new T.Plane(), pXr = new T.Plane(), pMs = new T.Plane(), pMw = new T.Plane();
  const enamel = new T.MeshPhysicalMaterial({ color: 0xffffff, vertexColors: true, roughness: .24, clearcoat: .9, clearcoatRoughness: .16, envMapIntensity: .75, side: T.DoubleSide, clippingPlanes: [pXs, pMs] });
  const cement = new T.MeshPhysicalMaterial({ color: 0xf3e2bd, roughness: .46, clearcoat: .3, envMapIntensity: .7, side: T.DoubleSide, clippingPlanes: [pXs] });
  const dentin = new T.MeshPhysicalMaterial({ color: 0xf2d58f, roughness: .42, clearcoat: .3, envMapIntensity: .6, clippingPlanes: [pXs] });
  const crownM = new T.Mesh(crownG, enamel); crown.add(crownM);
  rootG.forEach(g => tooth.add(new T.Mesh(g, cement)));
  const stump = new T.Mesh(crownG, dentin); stump.scale.set(.76, .7, .76); tooth.add(stump);
  const wire = new T.LineSegments(new T.WireframeGeometry(grid((th, t) => crownPt(MOLAR, th, t), 44, 22)), new T.LineBasicMaterial({ color: 0x8ff3ea, transparent: true, opacity: .75, clippingPlanes: [pMw] })); crown.add(wire);

  // rayons X : coquille lumineuse + pulpe visible
  const xray = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, clipping: true, clippingPlanes: [pXr], uniforms: { c: { value: new T.Color(0x8fe9ff) }, k: { value: 1 } },
    vertexShader: `#include <clipping_planes_pars_vertex>
      varying vec3 vN, vV; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
      #include <clipping_planes_vertex>
      }`,
    fragmentShader: `#include <clipping_planes_pars_fragment>
      uniform vec3 c; uniform float k; varying vec3 vN, vV; void main(){
      #include <clipping_planes_fragment>
      float f = 1. - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(c, (.07 + .85 * pow(f, 2.3)) * k); }` });
  [crownG, ...rootG.slice(0, 2)].forEach(g => { const m = new T.Mesh(g, xray); m.userData.x = 1; tooth.add(m); });
  const pulpM = new T.MeshBasicMaterial({ color: 0xff8a5c, transparent: true, opacity: .95, clippingPlanes: [pXr] });
  pulpG.forEach(g => { const m = new T.Mesh(g, pulpM); m.userData.x = 1; tooth.add(m); });
  const sheetT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(160,240,255,.55)'); g.addColorStop(.5, 'rgba(120,230,250,.2)'); g.addColorStop(1, 'rgba(120,230,250,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
  const glow = (o) => new T.MeshBasicMaterial({ map: sheetT, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, ...o });
  const sheet = new T.Mesh(new T.PlaneGeometry(6.4, 6.4), glow({})); sheet.rotation.x = -Math.PI / 2; scene.add(sheet);

  // laser : faisceau + point d'impact + étincelles
  const SPOT = new T.Vector3(.04, topY(MOLAR, .04, .06), .06), FROM = new T.Vector3(2.6, 6.4, 2.2);
  const beam = new T.Group(); tooth.add(beam);
  { const len = FROM.distanceTo(SPOT), mk = (r, o, c) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, len, 16, 1, true), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: T.AdditiveBlending })); m.position.copy(FROM).add(SPOT).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), FROM.clone().sub(SPOT).normalize()); beam.add(m); return m; };
    mk(.028, 1, 0xffffff); mk(.075, .55, 0x58f0ff); mk(.19, .16, 0x58f0ff); }
  const hit = new T.Sprite(new T.SpriteMaterial({ map: sheetT, color: 0xc9fbff, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending })); hit.position.copy(SPOT); beam.add(hit);

  // particules (étincelles du laser, poudre et eau de l'EMS) : fonction pure du temps
  const NP = small ? 260 : 420, rnd = i => { const s = Math.sin(i * 91.7 + 13.1) * 43758.5; return s - Math.floor(s); };
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(NP * 3), 3));
  const pts = new T.Points(pg, new T.PointsMaterial({ map: sheetT, color: 0xffffff, size: .2, transparent: true, depthWrite: false, opacity: 0 })); pts.frustumCulled = false; tooth.add(pts);

  // ---------- couleurs par sommet : carie (laser) et révélateur mauve (EMS) ----------
  const P = crownG.attributes.position, nV = P.count, cols = new Float32Array(nV * 3); crownG.setAttribute('color', new T.BufferAttribute(cols, 3));
  const E0 = new T.Color(0xf8f6ef), MAU = new T.Color(0x8e3f9e), CAR = new T.Color(0x3a2413), stainW = new Float32Array(nV), spotD = new Float32Array(nV);
  for (let i = 0; i < nV; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), n = Math.sin(x * 7 + z * 3) * .5 + Math.sin(z * 9 - x * 4 + y * 6) * .5;
    stainW[i] = clamp(1.15 - y / 1.15 + n * .28 + (Math.abs(x) > .95 ? .35 : 0)) * .92 + clamp(.9 - Math.hypot(x * .9, z) * 1.8 + n * .3) * (y > 1 ? .7 : 0);
    spotD[i] = Math.hypot(x - SPOT.x, (z - SPOT.z) * 1.25) + n * .05 + (y < .9 ? 9 : 0);
  }
  let lastKey = '';
  const paint = (stain, wash, car) => {
    const k = stain.toFixed(3) + wash.toFixed(3) + car.toFixed(3); if (k === lastKey) return; lastKey = k;
    const front = lerp(-1.9, 1.9, wash);
    for (let i = 0; i < nV; i++) {
      const s = clamp(stainW[i]) * stain * clamp((P.getX(i) + Math.sin(P.getY(i) * 5) * .12 - front) / .28), q = clamp((car - spotD[i]) / .11);
      let r = lerp(E0.r, MAU.r, s), g = lerp(E0.g, MAU.g, s), b = lerp(E0.b, MAU.b, s);
      cols[i * 3] = lerp(r, CAR.r, q); cols[i * 3 + 1] = lerp(g, CAR.g, q); cols[i * 3 + 2] = lerp(b, CAR.b, q);
    }
    crownG.attributes.color.needsUpdate = true;
  };

  // ---------- état visé selon le chapitre, lissé à chaque image ----------
  const REST = { lift: 0, mill: 3, hx: 3, stain: 0, wash: 0, car: 0, beam: 0, spray: 0, rx: .2, ry: -.5, side: 1, up: 0, z: 0, spin: 1 };
  const S = { ...REST }, G = { ...REST };
  let mode = '', prog = 0, drag = 0, dragV = 0, W = 1, H = 1, wide = true;
  function target() {
    Object.assign(G, REST); const p = prog;
    if (mode === 'cerec') { G.lift = (small ? .78 : 1.12) * seg(p, .02, .16) * (1 - seg(p, .74, .92)); G.mill = p < .2 ? lerp(3, -.1, seg(p, .1, .2)) : lerp(-.1, 2.1, seg(p, .42, .7)); if (p > .7) G.mill = 3; G.rx = .16; G.ry = -.9 + p * 1.3; G.spin = 0; G.z = -1.2; G.up = .55; }
    if (mode === 'solea') { G.rx = .78; G.ry = .25 + p * .5; G.car = .42 * (1 - seg(p, .25, .72)); G.beam = seg(p, .16, .24) * (1 - seg(p, .74, .8)); G.spin = 0; G.z = 1.6; G.up = .55; }
    if (mode === 'ems') { G.rx = .3; G.ry = -.35 + p * .5; G.stain = seg(p, .0, .12); G.wash = seg(p, .3, .84); G.spray = seg(p, .27, .33) * (1 - seg(p, .84, .9)); G.spin = 0; G.z = 1.2; G.up = .5; }
    if (mode === 'radio') { G.rx = .06; G.ry = p * 2.2; G.hx = lerp(2.6, -3.6, seg(p, .1, .55)); G.spin = 0; G.z = -.4; }
  }
  const plane = (pl, n, h) => { pl.normal.set(0, n, 0); pl.constant = -n * h; pl.applyMatrix4(tooth.matrixWorld); };
  function readScroll() {
    const mid = innerHeight * .5; let m = '', p = 0;
    for (const c of chapters) { const r = c.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { m = c.dataset.mode; p = clamp((innerHeight * .35 - r.top) / Math.max(1, r.height - innerHeight * .75)); c.classList.add('on'); [...c.querySelectorAll('.nch-steps li')].forEach((li, i, a) => li.classList.toggle('on', p >= i / a.length * .88)); } else c.classList.remove('on'); }
    const last = chapters[chapters.length - 1].getBoundingClientRect(); if (!m && last.bottom <= mid) { m = 'radio'; p = 1; }
    if (m !== mode) { stage.dataset.now = m; tabs.forEach(t => { const cur = t.dataset.tab === m; t.setAttribute('aria-current', String(cur)); if (cur) t.parentNode.scrollTo({ left: t.offsetLeft - 60, behavior: 'smooth' }); }); }
    mode = m; prog = p;
  }
  function size() {
    W = view.clientWidth; H = view.clientHeight; wide = W > 900;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.75 : 2)); R.setSize(W, H, false);
    cam.aspect = W / H; cam.position.set(0, .1, wide ? 14.2 : small ? 23.5 : 19.5); cam.lookAt(0, 0, 0);
    if (wide) cam.setViewOffset(W, H, -W * .2, 0, W, H); else cam.setViewOffset(W, H, 0, H * (small ? .25 : .19), W, H);
    cam.updateProjectionMatrix();
  }
  let on = true, t0 = performance.now(), spinA = 0;
  function frame(now) {
    if (!on) return;
    const dt = Math.min(.05, (now - t0) / 1000), t = now / 1000; t0 = now;
    readScroll(); target();
    const k = 1 - Math.exp(-dt * 7); for (const q in S) S[q] = lerp(S[q], G[q], k);
    if (!reduce) spinA += dt * .28 * S.spin; drag += dragV; dragV *= .93; if (mode) drag *= .97;
    tooth.rotation.set(S.rx, S.ry + spinA * S.spin + drag, 0); tooth.position.set(0, .75 - S.up + (reduce ? 0 : Math.sin(t * .9) * .05), S.z);
    crown.position.y = S.lift; tooth.updateMatrixWorld(true);
    plane(pXs, -1, S.hx); plane(pXr, 1, S.hx); plane(pMs, -1, S.mill + S.lift); plane(pMw, 1, S.mill + S.lift);
    stump.visible = S.lift > .02; wire.visible = S.mill < 2; const xr = S.hx < 2.4; tooth.children.forEach(m => { if (m.userData.x) m.visible = xr; });
    sheet.visible = xr && S.hx > -3.3; sheet.position.set(tooth.position.x, tooth.position.y + S.hx, tooth.position.z);
    beam.visible = S.beam > .02; if (beam.visible) { const f = .8 + .2 * Math.sin(t * 46); beam.children.forEach((m, i) => { m.material.opacity = [1, .55, .16, 1][i] * S.beam * f; }); hit.scale.setScalar((1.1 + .25 * Math.sin(t * 31)) * S.beam); }
    paint(S.stain, S.wash, S.car);
    // particules
    const a = pg.attributes.position.array, lz = S.beam > .05, sp = S.spray > .05; pts.visible = lz || sp;
    if (pts.visible) {
      const fx = lerp(-1.5, 1.5, S.wash);
      for (let i = 0; i < NP; i++) {
        const u = (t * (lz ? 1.1 : 1.5) + rnd(i)) % 1, b = rnd(i + 900), c = rnd(i + 1800), j = i * 3;
        if (lz) { const an = b * 6.283, v = .3 + c * 1.5; a[j] = SPOT.x + Math.cos(an) * v * u; a[j + 1] = SPOT.y + (1.5 + c) * u - 2.2 * u * u; a[j + 2] = SPOT.z + Math.sin(an) * v * u; }
        else if (u < .5) { const q = u * 2; a[j] = lerp(fx - 1.1, fx + (b - .5) * .7, q); a[j + 1] = lerp(1.9, .25 + c * .95, q); a[j + 2] = lerp(4.2, 1.1, q); }
        else { const q = (u - .5) * 2; a[j] = fx + (b - .5) * (.7 + q * 2.6); a[j + 1] = .25 + c * .95 + q * .9 * (c - .3) - q * q * 1.1; a[j + 2] = 1.1 + q * 1.3 * b; }
      }
      pg.attributes.position.needsUpdate = true; pts.material.opacity = (lz ? S.beam : S.spray) * .95; pts.material.size = lz ? .13 : .24;
      pts.material.color.set(lz ? 0xbffcff : 0xffffff); pts.material.blending = lz ? T.AdditiveBlending : T.NormalBlending;
    }
    R.render(scene, cam); requestAnimationFrame(frame);
  }
  // faire tourner la dent
  let px = 0, down = false; const el = view; el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', e => { down = true; px = e.clientX; el.setPointerCapture(e.pointerId); stage.classList.add('held'); });
  el.addEventListener('pointermove', e => { if (!down) return; dragV = (e.clientX - px) * .006; px = e.clientX; });
  const up = () => { down = false; stage.classList.remove('held'); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  tabs.forEach(b => b.addEventListener('click', e => { e.preventDefault(); const c = document.getElementById(b.dataset.tab); scrollTo({ top: c.getBoundingClientRect().top + scrollY - innerHeight * .3, behavior: reduce ? 'auto' : 'smooth' }); }));
  new ResizeObserver(size).observe(view); size();
  new IntersectionObserver(([en]) => { const was = on; on = en.isIntersecting; if (on && !was) { t0 = performance.now(); requestAnimationFrame(frame); } }).observe(stage);
  requestAnimationFrame(frame);
})();
