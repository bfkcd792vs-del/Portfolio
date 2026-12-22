import * as T from "three";

// Montre dessinée pour ce site, aux proportions d'une Reverso Tribute Chronograph (boîte 29,9 mm, godrons, attaches, poussoirs),
// sans logo ni nom de marque. Mouvement squelette au recto, portrait au verso.
export function createWatch(canvas, { photo, still = false }) {
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  R.toneMapping = T.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.08;
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(24, 1, 0.1, 60);

  // Studio : grandes boîtes à lumière et drapeaux noirs, pour des reflets d'acier poli
  const studio = new T.Scene();
  const panel = (w, h, x, y, z, c) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c, c, c), side: T.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
  };
  // fond dégradé : sans lui, les faces planes de l'acier paraissent grises et mates
  studio.add(new T.Mesh(new T.SphereGeometry(30, 48, 32), new T.ShaderMaterial({ side: T.BackSide,
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec3 d; void main(){ vec3 n = normalize(d); float v = .33 + .33 * sin(n.y * 7. + 1.1) + .27 * sin(n.x * 13. - .6); gl_FragColor = vec4(vec3(.98, .99, 1.02) * max(v, .035), 1.); }' })));
  panel(9, 5, 0, 9, 3, 4.2); panel(3, 10, -9, 1, 4, 3.4); panel(2.4, 9, 9, 2, 2, 2.6);
  panel(1.1, 9, -2.2, 0, 10, 2.6); panel(0.5, 9, -6.4, 0, 8, 5); panel(1.3, 9, -5, 0, 9, 0.03); panel(1.6, 9, 4.6, 0, 9, 0.04); panel(8, 2, 0, -7, 5, 0.1); panel(3, 3, 1, 3, 11, 1.7);
  const pm = new T.PMREMGenerator(R);
  scene.environment = pm.fromScene(studio, 0.04).texture;

  const key = new T.DirectionalLight(0xfff8f2, 1.7);
  key.position.set(-2.5, 4, 6); key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536); key.shadow.radius = 4; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.012;
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.6, bottom: -3.6, near: 1, far: 14 });
  scene.add(key);

  const metal = (color, roughness, o = {}) => new T.MeshPhysicalMaterial({ color, roughness, metalness: 1, ...o });
  const steel = metal(0xf3f4f6, 0.07), brushed = metal(0xcfd1d4, 0.34), bridgeM = metal(0xe2e3e5, 0.2);
  // acier légèrement bombé : la normale tourne avec la position, le reflet file d'un bord à l'autre
  const curved = (bx, by, cy = 0) => {
    const m = metal(0xf3f4f6, 0.07);
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBend;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvBend = normalMatrix * vec3(position.x * ${bx.toFixed(3)}, (position.y - ${cy.toFixed(3)}) * ${by.toFixed(3)}, 0.);`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBend;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + vBend);');
    };
    m.customProgramCacheKey = () => `curved${bx},${by},${cy}`; return m;
  };
  const endM = curved(0.07, 1.1, 0.2), pushM = curved(0, 0.35), plateSteel = curved(0.16, 0.05), flankM = curved(0.19, 0.04);
  const gold = metal(0xd09a6e, 0.22), rose = metal(0xd2d3d6, 0.22), blued = metal(0x10235e, 0.2), handM = metal(0xf6f7f9, 0.14, { flatShading: true }), secondM = metal(0x1c5fb0, 0.25);
  const ruby = new T.MeshPhysicalMaterial({ color: 0x9c0f31, roughness: 0.06, clearcoat: 1, emissive: 0x22000a });
  // platine perlée : petits cercles brossés qui se chevauchent
  const perl = document.createElement('canvas'); perl.width = 768; perl.height = 980;
  { const c = perl.getContext('2d'); c.fillStyle = '#55575b'; c.fillRect(0, 0, 768, 980);
    for (let y = 0; y < 27; y++) for (let x = 0; x < 21; x++) { const cx = x * 38 + (y & 1 ? 19 : 0), cy = y * 38, g = c.createConicGradient((x * 7 + y * 3) % 6, cx, cy);
      ['#54565a', '#4b4d51', '#5b5d61', '#4d4f53', '#54565a'].forEach((k, i) => g.addColorStop(i / 4, k)); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 25, 0, 7); c.fill(); c.strokeStyle = '#55575b18'; c.stroke(); } }
  const perlT = new T.CanvasTexture(perl); perlT.colorSpace = T.SRGBColorSpace; perlT.anisotropy = 8;
  const plateM = metal(0x55585e, 0.42);
  // veau noir grainé, mat et souple
  const hide = document.createElement('canvas'); hide.width = hide.height = 512;
  { const c = hide.getContext('2d'); c.fillStyle = '#808080'; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) { const v = 90 + Math.random() * 110 | 0; c.fillStyle = `rgb(${v} ${v} ${v} / .5)`; c.beginPath(); c.ellipse(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 4, 1.5 + Math.random() * 3, Math.random() * 3, 0, 7); c.fill(); } }
  const hideT = new T.CanvasTexture(hide); hideT.wrapS = hideT.wrapT = T.RepeatWrapping; hideT.repeat.set(2, 5); hideT.anisotropy = 8;
  const leather = new T.MeshPhysicalMaterial({ color: 0x17181b, roughness: 0.6, envMapIntensity: 0.42, bumpMap: hideT, bumpScale: 0.7 });
  const thread = new T.MeshStandardMaterial({ color: 0x4b4d52, roughness: 0.85 });

  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
  };
  const rr = (C, w, h, r) => {
    const s = new C(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
  };
  const ext = (s, depth, bevel = 0.02, seg = 3) => {
    const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 28 });
    g.translate(0, 0, -depth / 2); return g;
  };
  const cyl = (r, h, n = 40) => new T.CylinderGeometry(r, r, h, n).rotateX(Math.PI / 2);

  const watch = new T.Group(), turn = new T.Group();
  scene.add(watch); watch.add(turn);
  const W = 3.11, H = 3.76, IW = 2.24, IH = 2.86;
  const T2 = 0.36, F = 0.13; // demi-épaisseur de la boîte, avancée du cadran vers la glace

  // Ombre portée très douce sur le fond nacré
  const veil = document.createElement('canvas'); veil.width = 512; veil.height = 1024;
  { const c = veil.getContext('2d'); c.scale(2, 2); c.filter = 'blur(52px)'; c.fillStyle = '#3a1c1c'; c.fillRect(74, 84, 108, 344); c.fillRect(90, -40, 76, 600);
    // grain léger, pour un dégradé sans paliers
    const px = c.getImageData(0, 0, 512, 1024); for (let i = 3; i < px.data.length; i += 4) if (px.data[i]) px.data[i] += (Math.random() - 0.5) * 14; c.putImageData(px, 0, 0); }
  const veilT = new T.CanvasTexture(veil);
  const shade = new T.Mesh(new T.PlaneGeometry(6.4, 12.8), new T.MeshBasicMaterial({ map: veilT, transparent: true, opacity: 0.34, depthWrite: false, toneMapped: false }));
  shade.position.set(0.55, -0.45, -2.4); scene.add(shade);

  // Berceau fixe : platine gravée de filets, visible quand la boîte coulisse
  add(watch, ext(rr(T.Shape, W - 0.03, H - 0.02, 0.06), 0.12, 0.015), plateSteel, 0, 0, -0.5);
  const rib = new T.CapsuleGeometry(0.016, W - 0.62, 3, 8).rotateZ(Math.PI / 2 + 0.1), ribs = new T.InstancedMesh(rib, brushed, 46), at = new T.Matrix4();
  for (let i = 0; i < 46; i++) ribs.setMatrixAt(i, at.makeTranslation(0, (i - 22.5) * 0.071, -0.425));
  watch.add(ribs);
  // Attaches : capot plein au ras des godrons, cornes effilées qui plongent vers le poignet
  for (const s of [-1, 1]) {
    const o = new T.Shape(); [[-1.54, 0], [1.54, 0], [1.33, 0.6], [1.19, 0.6], [1.17, 0.33], [-1.17, 0.33], [-1.19, 0.6], [-1.33, 0.6]].forEach(([x, y], i) => i ? o.lineTo(x, y) : o.moveTo(x, y)); o.closePath();
    const g = new T.ExtrudeGeometry(o, { depth: 1, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.03, bevelSegments: 2 }), v = g.attributes.position;
    for (let i = 0; i < v.count; i++) { const y = Math.max(0, v.getY(i)), low = -0.56 - 0.3 * y, high = 0.2 - 0.62 * y; v.setZ(i, low + (high - low) * v.getZ(i)); }
    g.computeVertexNormals();
    const end = new T.Group(); end.position.y = s * (H / 2 + 0.025); if (s < 0) end.rotation.z = Math.PI;
    watch.add(end); add(end, g, endM);
  }
  // Bracelet : bombé près de la boîte, piqûre sur le pourtour et double rang en travers
  for (const s of [-1, 1]) {
    const g = new T.BoxGeometry(2.28, 6, 0.2, 40, 120, 2), p = g.attributes.position, top = s > 0 ? 0.62 : 0.86;
    const bend = (y) => -0.24 * y * 0.6 - 0.05 * y * y;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 3, x = p.getX(i), edge = Math.min(1, Math.max(0, (0.95 - Math.abs(x)) / 0.22)), len = Math.min(1, Math.max(0, (top - y) / 0.22));
      const puff = p.getZ(i) > 0 ? 0.085 * Math.sin(edge * Math.PI / 2) * Math.sin(len * Math.PI / 2) : 0;
      p.setX(i, x * (1 - 0.014 * y)); p.setZ(i, p.getZ(i) + puff + bend(y) - 0.05 * Math.pow(Math.abs(x) / 1.14, 6)); p.setY(i, y);
    }
    g.computeVertexNormals();
    const b = new T.Group(); b.position.set(0, s * (H / 2 + 0.24), -0.18); if (s < 0) b.rotation.z = Math.PI; watch.add(b);
    add(b, g, leather);
    const spots = [];
    for (let y = 0.16; y < top + 0.18; y += 0.1) for (const x of [-1, 1]) spots.push([x * 0.98 * (1 - 0.014 * y), y, 0]);
    for (const y of [top + 0.02, top + 0.2]) for (let x = -0.92; x <= 0.93; x += 0.1) spots.push([x, y, 1]);
    const im = new T.InstancedMesh(new T.CapsuleGeometry(0.0125, 0.055, 3, 6), thread, spots.length), M = new T.Matrix4(), E = new T.Euler();
    spots.forEach(([x, y, across], i) => { E.set(-0.14 - 0.1 * y, 0, across ? Math.PI / 2 - 0.12 : 0.08); M.makeRotationFromEuler(E); M.setPosition(x, y, bend(y) + (across ? 0.104 : 0.088)); im.setMatrixAt(i, M); });
    b.add(im);
  }

  // Boîte : flancs polis très arrondis, trois godrons qui en font tout le tour
  const profile = (x0, x1, h, round, both) => { // section vue de dessus, extrudée sur la hauteur
    const s = new T.Shape(), t = T2;
    if (both) { s.moveTo(x0 + round, -t); s.lineTo(x1 - round, -t); } else { s.moveTo(x0, -t); s.lineTo(x1 - round, -t); }
    s.absellipse(x1 - round, 0, round, t, -Math.PI / 2, Math.PI / 2, false);
    if (both) s.absellipse(x0 + round, 0, round, t, Math.PI / 2, Math.PI * 1.5, false); else s.lineTo(x0, t);
    s.closePath();
    const b = Math.min(0.028, h * 0.3), g = new T.ExtrudeGeometry(s, { depth: h - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 4, curveSegments: 24 });
    g.translate(0, 0, -(h - b * 2) / 2); g.rotateX(-Math.PI / 2); return g;
  };
  const flank = profile(IW / 2 - 0.02, W / 2, IH, 0.2, false);
  add(turn, flank, flankM); add(turn, flank.clone().rotateZ(Math.PI), flankM);
  const groove = metal(0x3a3c40, 0.4);
  for (const s of [-1, 1]) {
    add(turn, profile(-W / 2, W / 2, 0.075, 0.2, true), steel, 0, s * (IH / 2 + 0.035), 0);
    add(turn, profile(-W / 2 + 0.035, W / 2 - 0.035, 0.36, 0.2, true).scale(1, 1, 0.92), groove, 0, s * (H / 2 - 0.19), 0);
    for (let i = 0; i < 3; i++) add(turn, profile(-W / 2, W / 2, 0.112, 0.2, true), steel, 0, s * (H / 2 - 0.058 - i * 0.125), 0);
  }
  // Lunette intérieure, une par face
  const lip = rr(T.Shape, IW + 0.03, IH + 0.03, 0.02); lip.holes.push(rr(T.Path, IW - 0.03, IH - 0.03, 0.015));
  for (const z of [T2 - 0.03, 0.03 - T2]) add(turn, ext(lip, 0.05, 0.008, 2), steel, 0, 0, z);
  const well = rr(T.Shape, IW + 0.02, IH + 0.02, 0.02); well.holes.push(rr(T.Path, IW, IH, 0.02));
  add(turn, ext(well, T2 * 2 - 0.1, 0), brushed);
  // Couronne cannelée et poussoirs du chronographe
  const crown = new T.Shape(); for (let i = 0; i <= 144; i++) { const a = i / 144 * Math.PI * 2, d = 0.285 + 0.014 * Math.cos(a * 36); i ? crown.lineTo(Math.cos(a) * d, Math.sin(a) * d) : crown.moveTo(d, 0); }
  add(turn, ext(crown, 0.17, 0.03, 4).rotateY(Math.PI / 2), steel, W / 2 + 0.17, 0, 0);
  add(turn, new T.SphereGeometry(0.27, 40, 16).scale(0.16, 1, 1), steel, W / 2 + 0.27, 0, 0);
  add(turn, new T.CylinderGeometry(0.2, 0.2, 0.16, 40).rotateZ(Math.PI / 2), brushed, W / 2 + 0.02, 0, 0);
  for (const s of [-1, 1]) add(turn, ext(rr(T.Shape, 0.36, 0.62, 0.035), 0.16, 0.03, 4).rotateY(Math.PI / 2), pushM, W / 2 + 0.045, s * 0.9, 0);

  // Verso : fond avec photo
  const back = new T.Group(); back.rotation.y = Math.PI; back.position.z = -T2 + 0.12; turn.add(back);
  add(back, ext(rr(T.Shape, IW + 0.04, IH + 0.04, 0.05), 0.04, 0), steel);
  const tex = new T.TextureLoader().load(photo, () => { api.dirty = true; });
  tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const pw = IW - 0.44, ph = IH - 0.44, pg = new T.PlaneGeometry(pw, ph);
  const pic = add(back, pg, new T.MeshPhysicalMaterial({ map: tex, metalness: 0.55, roughness: 0.38, envMapIntensity: 0.9 }), 0, 0, 0.026);
  pic.castShadow = false;
  // Cadran bleu soleillé autour du portrait
  const sun = document.createElement('canvas'); sun.width = 896; sun.height = 1144;
  { const c = sun.getContext('2d'), g = c.createConicGradient(0, 448, 572), n = 48;
    for (let i = 0; i <= n; i++) g.addColorStop(i / n, `hsl(203 ${44 + (i * 7) % 9}% ${27 + 11 * Math.pow(Math.abs(Math.cos(i / n * Math.PI * 2 + 0.6)), 2) + (i % 2)}%)`);
    c.fillStyle = g; c.fillRect(0, 0, 896, 1144); }
  const sunT = new T.CanvasTexture(sun); sunT.colorSpace = T.SRGBColorSpace;
  add(back, new T.PlaneGeometry(IW + 0.02, IH + 0.02), new T.MeshPhysicalMaterial({ map: sunT, metalness: 0.35, roughness: 0.42, envMapIntensity: 0.7 }), 0, 0, 0.0225);
  const edge = rr(T.Shape, pw + 0.05, ph + 0.05, 0.02); edge.holes.push(rr(T.Path, pw, ph, 0.01));
  add(back, ext(edge, 0.02, 0.008, 2), steel, 0, 0, 0.03);

  // Mouvement
  const mv = new T.Group(); mv.position.z = F; turn.add(mv);
  add(mv, new T.PlaneGeometry(IW + 0.04, IH + 0.04), new T.MeshPhysicalMaterial({ map: perlT, metalness: 0.75, roughness: 0.4, envMapIntensity: 0.8 }), 0, 0, -0.11);
  const pieces = [];
  const drop = (m, d) => { m.userData = { z: m.position.z, d }; pieces.push(m); return m; };
  const gearShape = (r, n, spokes, depth) => {
    const s = new T.Shape(), st = Math.PI * 2 / n;
    for (let i = 0; i < n; i++) {
      const a = i * st, q = [[0, r - depth], [0.22, r], [0.48, r], [0.7, r - depth]];
      q.forEach(([k, rad], j) => { const x = Math.cos(a + k * st) * rad, y = Math.sin(a + k * st) * rad; i || j ? s.lineTo(x, y) : s.moveTo(x, y); });
    }
    s.closePath();
    const ro = r - depth - r * 0.085, ri = r * 0.2, g = 0.075;
    for (let i = 0; i < spokes; i++) {
      const a0 = i / spokes * Math.PI * 2, a1 = (i + 1) / spokes * Math.PI * 2, h = new T.Path();
      h.absarc(0, 0, ro, a0 + g * 0.55, a1 - g * 0.55, false); h.absarc(0, 0, ri, a1 - g * 2, a0 + g * 2, true); h.closePath(); s.holes.push(h);
    }
    return s;
  };
  const wheel = (x, y, z, r, n, sp, mat, d) => {
    const g = new T.Group(); g.position.set(x, y, z); mv.add(g);
    add(g, ext(gearShape(r, n, sp, Math.min(0.026, r * 0.12)), 0.03, 0.006, 1), mat);
    add(g, ext(gearShape(r * 0.24, 10, 0, 0.02), 0.09, 0.004, 1), steel, 0, 0, 0.03);
    return drop(g, d);
  };
  const barrel = wheel(-0.42, 0.78, -0.04, 0.6, 108, 6, gold, 0.1);
  const spiral = (r0, r1, turns, t, mat) => {
    const pts = []; for (let i = 0; i <= turns * 40; i++) { const k = i / (turns * 40), a = k * turns * Math.PI * 2, r = r0 + (r1 - r0) * k; pts.push(new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0)); }
    return new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), turns * 60, t, 5), mat);
  };
  const spring = spiral(0.14, 0.45, 10, 0.006, brushed); spring.position.z = -0.03; barrel.add(spring);
  const centre = wheel(0.08, 0.05, 0.0, 0.5, 96, 5, gold, 0.25);
  const third = wheel(0.62, 0.62, -0.05, 0.42, 84, 5, rose, 0.35);
  const fourth = wheel(0.68, -0.28, -0.03, 0.38, 76, 5, gold, 0.45);
  const escape = wheel(0.5, -0.92, -0.05, 0.23, 15, 4, steel, 0.55);
  const bal = new T.Group(); bal.position.set(-0.42, -0.78, 0.0); mv.add(bal); drop(bal, 0.65);
  const ring = new T.Shape(); ring.absarc(0, 0, 0.55, 0, Math.PI * 2); const rh = new T.Path(); rh.absarc(0, 0, 0.5, 0, Math.PI * 2, true); ring.holes.push(rh);
  add(bal, ext(ring, 0.05, 0.01), gold); add(bal, ext(rr(T.Shape, 1.02, 0.036, 0.015), 0.03, 0.006), gold);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(bal, new T.CylinderGeometry(0.016, 0.016, 0.05, 12).rotateZ(a + Math.PI / 2), gold, Math.cos(a) * 0.572, Math.sin(a) * 0.572); }
  const hair = spiral(0.06, 0.3, 6, 0.006, blued); hair.position.z = 0.05; bal.add(hair);

  // Ponts squelettés, rubis et vis bleuies
  const arm = (a, c, b, w) => {
    const N = 36, L = [], Rr = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t, x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1];
      const dx = 2 * u * (c[0] - a[0]) + 2 * t * (b[0] - c[0]), dy = 2 * u * (c[1] - a[1]) + 2 * t * (b[1] - c[1]), l = Math.hypot(dx, dy) || 1, k = w * (0.42 + 0.58 * Math.pow(Math.abs(2 * t - 1), 2.2)) / 2;
      L.push([x - dy / l * k, y + dx / l * k]); Rr.push([x + dy / l * k, y - dx / l * k]);
    }
    const s = new T.Shape(); [...L, ...Rr.reverse()].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s;
  };
  const bridge = (arms, w, z, d) => {
    const g = new T.Group(); g.position.z = z; mv.add(g);
    arms.forEach(([a, c, b], i) => { add(g, ext(arm(a, c, b, w), 0.04, 0.011, 2), bridgeM, 0, 0, i * 0.0015); for (const p of [a, b]) add(g, cyl(w * 0.56, 0.05), bridgeM, p[0], p[1], 0.001); });
    return drop(g, d);
  };
  const jewel = (g, x, y, r = 0.055) => {
    add(g, ext(new T.Shape().absarc(0, 0, r * 1.75, 0, Math.PI * 2), 0.05, 0.01), bridgeM, x, y, 0.005);
    add(g, cyl(r * 1.3, 0.03), gold, x, y, 0.035); add(g, new T.SphereGeometry(r, 24, 12).scale(1, 1, 0.45), ruby, x, y, 0.05);
  };
  const screw = (g, x, y, a = 0.6) => { add(g, cyl(0.034, 0.035, 24), blued, x, y, 0.035); add(g, new T.BoxGeometry(0.056, 0.009, 0.006), bridgeM, x, y, 0.053).rotation.z = a; };
  const b1 = bridge([[[-1.02, 1.3], [-0.5, 1.2], [-0.42, 0.78]], [[-0.42, 0.78], [-0.5, 0.3], [-1.02, 0.24]]], 0.1, 0.07, 0.75);
  jewel(b1, -0.42, 0.78, 0.052); screw(b1, -1.02, 1.3); screw(b1, -1.02, 0.24, 1.4);
  const b2 = bridge([[[1.02, 1.26], [0.66, 1.1], [0.62, 0.62]], [[0.62, 0.62], [0.95, 0.2], [0.68, -0.28]], [[0.68, -0.28], [0.72, -0.6], [1.02, -0.66]]], 0.085, 0.07, 0.85);
  jewel(b2, 0.62, 0.62, 0.042); jewel(b2, 0.68, -0.28, 0.042); screw(b2, 1.02, 1.26, 0.2); screw(b2, 1.02, -0.66, 1.1);
  const b3 = bridge([[[-1.02, -0.3], [-0.5, -0.36], [-0.42, -0.78]], [[-0.42, -0.78], [-0.42, -1.15], [-0.1, -1.32]]], 0.095, 0.1, 0.95);
  jewel(b3, -0.42, -0.78, 0.05); screw(b3, -1.02, -0.3, 0.9); screw(b3, -0.1, -1.32, 0.1);
  const b4 = bridge([[[0.24, -1.3], [0.46, -1.2], [0.5, -0.92]], [[0.5, -0.92], [0.64, -1.22], [1.02, -1.26]]], 0.07, 0.06, 0.9);
  jewel(b4, 0.5, -0.92, 0.034); screw(b4, 0.24, -1.3, 1.3); screw(b4, 1.02, -1.26, 0.4);

  // Réhaut noir, chemin de fer blanc, index appliqués et aiguilles dauphine
  const black = new T.MeshPhysicalMaterial({ color: 0x0b0c0e, roughness: 0.35, clearcoat: 0.6 }), white = new T.MeshBasicMaterial({ color: 0xe9ebee });
  const track = (parent, z, ground) => {
    if (ground) { const b = rr(T.Shape, IW + 0.02, IH + 0.02, 0.02); b.holes.push(rr(T.Path, IW - 0.2, IH - 0.2, 0.01)); add(parent, ext(b, 0.02, 0.004), ground, 0, 0, z); }
    const line = rr(T.Shape, IW - 0.13, IH - 0.13, 0.004); line.holes.push(rr(T.Path, IW - 0.144, IH - 0.144, 0.002));
    add(parent, new T.ShapeGeometry(line), white, 0, 0, z + 0.016).castShadow = false;
    for (let i = 0; i < 60; i++) {
      const a = i / 60 * Math.PI * 2, dx = Math.sin(a), dy = Math.cos(a), kx = (IW - 0.095) / 2 / Math.abs(dx || 1e-6), ky = (IH - 0.095) / 2 / Math.abs(dy || 1e-6), side = kx < ky, k = Math.min(kx, ky);
      add(parent, new T.PlaneGeometry(side ? 0.05 : 0.01, side ? 0.01 : 0.05), white, dx * k, dy * k, z + 0.016).castShadow = false;
    }
  };
  const dial = new T.Group(); turn.add(dial); track(dial, 0.145, black); track(back, 0.0225 - 0.012, null);
  const baton = (len, w) => new T.CylinderGeometry(w, w, len, 4, 1).rotateY(Math.PI / 4).scale(1, 1, 0.55);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2, dx = Math.sin(a), dy = Math.cos(a), k = Math.min((IW / 2 - 0.1) / Math.abs(dx || 1e-6), (IH / 2 - 0.1) / Math.abs(dy || 1e-6)), len = i % 3 ? 0.3 : 0.25;
    for (const o of i ? [0] : [-0.045, 0.045]) add(dial, baton(len, 0.036), handM, dx * (k - len / 2) + o, dy * (k - len / 2), 0.17).rotation.z = -a;
  }
  const hand = (len, w, z) => { // deux pentes de part et d'autre d'une arête
    const q = [0, -0.2, 0, -w, 0, 0, 0, len, 0, w, 0, 0, 0, 0, 0.034], g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.setIndex([0, 4, 1, 1, 4, 2, 2, 4, 3, 3, 4, 0]);
    const flat = g.toNonIndexed(); flat.computeVertexNormals(); return add(turn, flat, handM, 0, 0, z);
  };
  handM.side = T.DoubleSide;
  const hh = hand(0.76, 0.1, 0.18), mh = hand(1.14, 0.08, 0.215), cap = add(turn, cyl(0.045, 0.07), secondM, 0, 0, 0.24);
  const sh = add(turn, new T.BoxGeometry(0.014, 1.5, 0.008).translate(0, 0.4, 0), secondM, 0, 0, 0.262);

  const glass = new T.Mesh(new T.PlaneGeometry(IW, IH), new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.05, roughness: 0, metalness: 0, envMapIntensity: 1.3 }));
  glass.position.z = T2 - 0.02; turn.add(glass);

  // Animation
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), clamp = (v) => Math.max(0, Math.min(1, v));
  let side = 0, from = 0, flipAt = -1e9, born = null, frames = 0, px = 0, py = 0, sx = 0, sy = 0, visible = true, narrow = false, ex = 0, sex = 0, dist = 14;
  const DUR = 2300;
  const api = {
    dirty: true,
    flip(to, now = performance.now()) { from = side; side = to; flipAt = still ? -1e9 : now; api.dirty = true; },
    explode(v) { ex = v; api.dirty = true; },
    point(x, y) { px = x; py = y; },
    resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false);
      cam.aspect = w / h; narrow = w / h < 1.15;
      const fitH = 6.5, fitW = narrow ? 4.1 : 9.7, t = Math.tan(cam.fov * Math.PI / 360);
      dist = Math.max(fitH / 2 / t, fitW / 2 / t / cam.aspect); cam.updateProjectionMatrix(); api.dirty = true;
    },
    draw(now) {
      if (frames++ < 3 || born === null) born = now; // l'ouverture part une fois les shaders compilés
      const t = still ? 0.4 : now / 1000, f = still ? 1 : clamp((now - flipAt) / DUR);
      // glisse hors du berceau, pivote, revient
      const slide = Math.sin(Math.PI * ease(f)), rot = ease(clamp((f - 0.18) / 0.64));
      const moving = from !== side && f < 1;
      const a = moving ? from + (side - from) * rot : side;
      turn.rotation.y = a * Math.PI;
      turn.position.x = moving ? slide * (narrow ? 0.45 : 1.45) : 0; turn.position.z = moving ? slide * (narrow ? 1.7 : 1.35) : 0;
      sx += (px - sx) * 0.06; sy += (py - sy) * 0.06;
      sex += (ex - sex) * (still ? 1 : 0.1);
      const e = moving || side ? sex * (1 - Math.max(side && !moving ? 1 : f, 0)) : sex;
      const it = still ? 1 : clamp((now - born) / 3400), q = 1 - Math.pow(1 - it, 4), macro = 1 - q;
      watch.rotation.set(-0.07 + sy * 0.1 + e * 0.17 - macro * 0.5, -0.2 + sx * 0.26 - e * 0.72 + macro * 0.55, macro * 0.25);
      watch.position.set(e * (narrow ? 0.8 : 0.95), 0, 0); shade.position.x = watch.position.x + 0.55 + e * 0.5; shade.material.opacity = 0.34 * q * (1 - e * 0.45); cam.position.set(-0.35 * macro, -0.7 * macro, dist * (1 + e * 0.3 - macro * 0.68));
      dial.position.z = F + e * 2.3; glass.visible = e < 0.02; hh.position.z = F + 0.17 + e * 2.75; mh.position.z = F + 0.195 + e * 2.95; cap.position.z = F + 0.2 + e * 3.1; sh.position.z = F + 0.225 + e * 3.2;
      for (const m of pieces) { const k = still ? 1 : 1 - Math.pow(1 - clamp((now - born) / 1000 / 1.5 - m.userData.d * 0.9), 4); m.position.z = m.userData.z + (1 - k) * 3.2 + e * (0.35 + m.userData.d * 1.55); m.visible = k > 0.001; }
      const beat = Math.floor(t * 6) / 6 + Math.min(1, (t * 6 % 1) * 5) / 6;
      escape.rotation.z = -beat * 1.4; fourth.rotation.z = beat * 0.42; third.rotation.z = -beat * 0.16; centre.rotation.z = beat * 0.07; barrel.rotation.z = -beat * 0.03;
      bal.rotation.z = Math.sin(t * Math.PI * 3) * 2.1; hair.scale.setScalar(1 + Math.sin(t * Math.PI * 3) * 0.05); hair.rotation.z = -bal.rotation.z * 0.7;
      const d = new Date(), mi = d.getMinutes() + d.getSeconds() / 60, se = d.getSeconds() + Math.floor(d.getMilliseconds() / 125) / 8;
      sh.rotation.z = -se / 60 * Math.PI * 2;
      mh.rotation.z = -mi / 60 * Math.PI * 2; hh.rotation.z = -((d.getHours() % 12) + mi / 60) / 12 * Math.PI * 2;
      R.render(scene, cam); api.dirty = false;
    },
    run() {
      let raf = 0;
      const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      const sized = new ResizeObserver(() => { api.resize(); api.draw(performance.now()); });
      seen.observe(canvas); sized.observe(canvas);
      const loop = (n) => { if (visible && (!still || api.dirty)) api.draw(n); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      return () => {
        cancelAnimationFrame(raf); seen.disconnect(); sized.disconnect();
        scene.traverse((o) => { o.geometry?.dispose(); if (o.material) o.material.dispose(); });
        tex.dispose(); perlT.dispose(); hideT.dispose(); sunT.dispose(); veilT.dispose(); pm.dispose(); R.dispose();
      };
    },
  };
  return api;
}
