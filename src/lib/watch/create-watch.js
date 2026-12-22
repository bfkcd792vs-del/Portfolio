import * as T from "three";

// Montre dessinée pour ce site : boîtier rectangulaire réversible, mouvement squelette au recto, photo au verso.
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
  studio.background = new T.Color(0.31, 0.31, 0.315);
  panel(9, 5, 0, 9, 3, 4.2); panel(3, 10, -9, 1, 4, 3.4); panel(2.4, 9, 9, 2, 2, 2.6);
  panel(1.1, 9, -2.2, 0, 10, 2.6); panel(0.5, 9, -6.4, 0, 8, 5); panel(1.3, 9, -5, 0, 9, 0.03); panel(1.6, 9, 4.6, 0, 9, 0.04); panel(8, 2, 0, -7, 5, 0.1); panel(3, 3, 1, 3, 11, 1.7);
  const pm = new T.PMREMGenerator(R);
  scene.environment = pm.fromScene(studio, 0.04).texture;

  const key = new T.DirectionalLight(0xfff1e6, 1.7);
  key.position.set(-2.5, 4, 6); key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536); key.shadow.radius = 4; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.012;
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.6, bottom: -3.6, near: 1, far: 14 });
  scene.add(key);

  const metal = (color, roughness, o = {}) => new T.MeshPhysicalMaterial({ color, roughness, metalness: 1, ...o });
  const steel = metal(0xf4f0ec, 0.1), brushed = metal(0xcfd1d4, 0.34), bridgeM = metal(0xe2e3e5, 0.2);
  const gold = metal(0xd09a6e, 0.22), rose = metal(0xd2d3d6, 0.22), blued = metal(0x10235e, 0.2), handM = metal(0x0d1c4d, 0.16), mark = new T.MeshStandardMaterial({ color: 0x15171c, roughness: 0.5 });
  const ruby = new T.MeshPhysicalMaterial({ color: 0x9c0f31, roughness: 0.06, clearcoat: 1, emissive: 0x22000a });
  // platine perlée : petits cercles brossés qui se chevauchent
  const perl = document.createElement('canvas'); perl.width = 768; perl.height = 980;
  { const c = perl.getContext('2d'); c.fillStyle = '#4d4746'; c.fillRect(0, 0, 768, 980);
    for (let y = 0; y < 27; y++) for (let x = 0; x < 21; x++) { const cx = x * 38 + (y & 1 ? 19 : 0), cy = y * 38, g = c.createConicGradient((x * 7 + y * 3) % 6, cx, cy);
      ['#544d4c', '#474140', '#5b5352', '#494342', '#544d4c'].forEach((k, i) => g.addColorStop(i / 4, k)); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 25, 0, 7); c.fill(); c.strokeStyle = '#4d474618'; c.stroke(); } }
  const perlT = new T.CanvasTexture(perl); perlT.colorSpace = T.SRGBColorSpace; perlT.anisotropy = 8;
  const plateM = metal(0x55585e, 0.42);
  // cuir bordeaux façon alligator : écailles bombées, larges au centre et fines sur les bords
  const hide = document.createElement('canvas'); hide.width = 512; hide.height = 1600;
  { const c = hide.getContext('2d'); c.fillStyle = '#6e6e6e'; c.fillRect(0, 0, 512, 1600);
    const rnd = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
    const cols = [[4, 58], [66, 74], [144, 108], [256, 108], [368, 74], [446, 60]];
    cols.forEach(([x, w], ci) => { const h = ci === 2 || ci === 3 ? 74 : ci === 1 || ci === 4 ? 50 : 34;
      for (let y = -h * rnd(ci), k = 0; y < 1600; k++) { const hh = h * (0.86 + rnd(ci * 91 + k) * 0.3), g = c.createRadialGradient(x + w / 2, y + hh * 0.45, 2, x + w / 2, y + hh / 2, Math.max(w, hh) * 0.72);
        g.addColorStop(0, '#f2f2f2'); g.addColorStop(0.7, '#cfcfcf'); g.addColorStop(1, '#9a9a9a'); c.fillStyle = g; c.beginPath(); c.roundRect(x - 1, y, w - 1, hh - 3, 15); c.fill(); y += hh; } }); }
  const hideT = new T.CanvasTexture(hide); hideT.anisotropy = 8;
  const leather = new T.MeshPhysicalMaterial({ color: 0x4b0f1b, roughness: 0.58, envMapIntensity: 0.32, bumpMap: hideT, bumpScale: 0.9, map: hideT, clearcoat: 0.1, clearcoatRoughness: 0.5 });
  const thread = new T.MeshStandardMaterial({ color: 0x8a5a55, roughness: 0.9 });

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
  const W = 2.7, H = 4.06, IW = 2.24, IH = 2.86;

  // Ombre portée très douce sur le fond nacré
  const veil = document.createElement('canvas'); veil.width = 512; veil.height = 1024;
  { const c = veil.getContext('2d'); c.scale(2, 2); c.filter = 'blur(52px)'; c.fillStyle = '#3a1c1c'; c.fillRect(74, 84, 108, 344); c.fillRect(90, -40, 76, 600);
    // grain léger, pour un dégradé sans paliers
    const px = c.getImageData(0, 0, 512, 1024); for (let i = 3; i < px.data.length; i += 4) if (px.data[i]) px.data[i] += (Math.random() - 0.5) * 14; c.putImageData(px, 0, 0); }
  const veilT = new T.CanvasTexture(veil);
  const shade = new T.Mesh(new T.PlaneGeometry(6.4, 12.8), new T.MeshBasicMaterial({ map: veilT, transparent: true, opacity: 0.34, depthWrite: false, toneMapped: false }));
  shade.position.set(0.55, -0.45, -2.4); scene.add(shade);

  // Berceau fixe, sous le boîtier
  add(watch, ext(rr(T.Shape, W - 0.1, H + 0.02, 0.14), 0.05), steel, 0, 0, -0.4);
  add(watch, ext(rr(T.Shape, W - 0.42, H - 0.5, 0.08), 0.02, 0.005), brushed, 0, 0, -0.36);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const l = new T.Shape(); l.moveTo(-0.13, -0.5); l.lineTo(0.13, -0.5); l.lineTo(0.13, 0.1); l.quadraticCurveTo(0.12, 0.42, -0.02, 0.5); l.lineTo(-0.11, 0.5); l.quadraticCurveTo(-0.13, 0.5, -0.13, 0.44); l.closePath(); const g = ext(l, 0.16, 0.045, 6); if (sx < 0) g.rotateY(Math.PI); if (sy < 0) g.rotateX(Math.PI); add(watch, g, steel, sx * (W / 2 - 0.2), sy * (H / 2 - 0.02), -0.33); }
  // Bracelet
  for (const s of [-1, 1]) {
    const g = new T.BoxGeometry(1.92, 6, 0.15, 14, 60, 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 3, x = p.getX(i);
      p.setX(i, x * (1 - 0.018 * y));
      p.setZ(i, p.getZ(i) - 0.045 * y * y - 0.05 * Math.pow(Math.abs(x) / 0.96, 4));
      p.setY(i, y);
    }
    g.computeVertexNormals();
    const b = new T.Group(); b.position.set(0, s * (H / 2 + 0.02), -0.33); if (s < 0) b.rotation.z = Math.PI; watch.add(b);
    add(b, g, leather);
    const st = new T.CapsuleGeometry(0.011, 0.075, 3, 6), im = new T.InstancedMesh(st, thread, 60), M = new T.Matrix4();
    for (let i = 0; i < 60; i++) { const y = 0.25 + (i >> 1) * 0.15, x = (i & 1 ? 1 : -1) * 0.82 * (1 - 0.018 * y); M.makeRotationX(-0.09 * y); M.setPosition(x, y, 0.062 - 0.045 * y * y); im.setMatrixAt(i, M); }
    b.add(im);
  }

  // Boîtier : cadre poli, trois godrons en haut et en bas
  const frame = rr(T.Shape, W, H, 0.12); frame.holes.push(rr(T.Path, IW, IH, 0.05));
  add(turn, ext(frame, 0.4, 0.045, 5), steel);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const g = new T.CapsuleGeometry(0.044, W - 0.16, 6, 20).rotateZ(Math.PI / 2);
    for (const z of [0.235, -0.235]) add(turn, g, steel, 0, s * (IH / 2 + 0.22 + i * 0.125), z);
  }
  add(turn, new T.CylinderGeometry(0.115, 0.115, 0.15, 40).rotateZ(Math.PI / 2), steel, W / 2 + 0.14, 0, 0);
  for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; add(turn, new T.BoxGeometry(0.12, 0.011, 0.016), brushed, W / 2 + 0.145, Math.cos(a) * 0.117, Math.sin(a) * 0.117).rotation.x = -a; }

  // Verso : fond avec photo
  const back = new T.Group(); back.rotation.y = Math.PI; back.position.z = -0.17; turn.add(back);
  add(back, ext(rr(T.Shape, IW + 0.04, IH + 0.04, 0.05), 0.04, 0), steel);
  const tex = new T.TextureLoader().load(photo, () => { api.dirty = true; });
  tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const pw = IW - 0.12, ph = IH - 0.12, pg = new T.PlaneGeometry(pw, ph);
  const pic = add(back, pg, new T.MeshPhysicalMaterial({ map: tex, metalness: 0.55, roughness: 0.38, envMapIntensity: 0.9 }), 0, 0, 0.026);
  pic.castShadow = false;

  // Mouvement
  const mv = new T.Group(); turn.add(mv);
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

  // Rehaut, index et aiguilles bleuies
  const rh2 = rr(T.Shape, IW + 0.02, IH + 0.02, 0.05); rh2.holes.push(rr(T.Path, IW - 0.2, IH - 0.2, 0.03));
  const dial = new T.Group(); turn.add(dial); add(dial, ext(rh2, 0.02, 0.004), brushed, 0, 0, 0.145);
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2, dx = Math.sin(a), dy = Math.cos(a), hx = (IW - 0.1) / 2, hy = (IH - 0.1) / 2, k = Math.min(hx / Math.abs(dx || 1e-6), hy / Math.abs(dy || 1e-6)), big = i % 5 === 0;
    const side = hx / Math.abs(dx || 1e-6) < hy / Math.abs(dy || 1e-6);
    add(dial, new T.BoxGeometry(side ? 0.07 : big ? 0.024 : 0.006, side ? (big ? 0.024 : 0.006) : 0.07, 0.014), mark, dx * k, dy * k, 0.162);
  }
  const hand = (len, w, z) => {
    const s = new T.Shape(); s.moveTo(0, -0.2); s.lineTo(w, 0); s.lineTo(0, len); s.lineTo(-w, 0); s.closePath();
    const h = new T.Path(); h.moveTo(0, 0.12); h.lineTo(-w * 0.45, 0.2); h.lineTo(0, len * 0.72); h.lineTo(w * 0.45, 0.2); h.closePath(); s.holes.push(h);
    return add(turn, ext(s, 0.014, 0.008, 2), handM, 0, 0, z);
  };
  const hh = hand(0.7, 0.07, 0.165), mh = hand(1.14, 0.052, 0.195), cap = add(turn, cyl(0.04, 0.07), steel, 0, 0, 0.19);

  const glass = new T.Mesh(new T.PlaneGeometry(IW, IH), new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.05, roughness: 0, metalness: 0, envMapIntensity: 1.3 }));
  glass.position.z = 0.235; turn.add(glass);

  // Animation
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), clamp = (v) => Math.max(0, Math.min(1, v));
  let side = 0, from = 0, flipAt = -1e9, born = null, frames = 0, px = 0, py = 0, sx = 0, sy = 0, visible = true, narrow = false, ex = 0, sex = 0, dist = 14;
  const DUR = 1900;
  const api = {
    dirty: true,
    flip(to, now = performance.now()) { from = side; side = to; flipAt = still ? -1e9 : now; api.dirty = true; },
    explode(v) { ex = v; api.dirty = true; },
    point(x, y) { px = x; py = y; },
    resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false);
      cam.aspect = w / h; narrow = w / h < 0.95;
      const fitH = narrow ? 6.1 : 5.9, fitW = 3.5, t = Math.tan(cam.fov * Math.PI / 360);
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
      turn.position.x = moving ? slide * (narrow ? 0.5 : 0.8) : 0; turn.position.z = moving ? slide * 1.7 : 0;
      sx += (px - sx) * 0.06; sy += (py - sy) * 0.06;
      sex += (ex - sex) * (still ? 1 : 0.1);
      const e = moving || side ? sex * (1 - Math.max(side && !moving ? 1 : f, 0)) : sex;
      const it = still ? 1 : clamp((now - born) / 3400), q = 1 - Math.pow(1 - it, 4), macro = 1 - q;
      watch.rotation.set(-0.07 + sy * 0.1 + e * 0.17 - macro * 0.5, -0.2 + sx * 0.26 - e * 0.72 + macro * 0.55, macro * 0.25);
      watch.position.set(e * (narrow ? 0.8 : 0.95), 0, 0); shade.position.x = watch.position.x + 0.55 + e * 0.5; shade.material.opacity = 0.34 * q * (1 - e * 0.45); cam.position.set(-0.35 * macro, -0.7 * macro, dist * (1 + e * 0.3 - macro * 0.68));
      dial.position.z = e * 2.3; glass.visible = e < 0.02; hh.position.z = 0.165 + e * 2.75; mh.position.z = 0.195 + e * 2.95; cap.position.z = 0.19 + e * 3.1;
      for (const m of pieces) { const k = still ? 1 : 1 - Math.pow(1 - clamp((now - born) / 1000 / 1.5 - m.userData.d * 0.9), 4); m.position.z = m.userData.z + (1 - k) * 3.2 + e * (0.35 + m.userData.d * 1.55); m.visible = k > 0.001; }
      const beat = Math.floor(t * 6) / 6 + Math.min(1, (t * 6 % 1) * 5) / 6;
      escape.rotation.z = -beat * 1.4; fourth.rotation.z = beat * 0.42; third.rotation.z = -beat * 0.16; centre.rotation.z = beat * 0.07; barrel.rotation.z = -beat * 0.03;
      bal.rotation.z = Math.sin(t * Math.PI * 3) * 2.1; hair.scale.setScalar(1 + Math.sin(t * Math.PI * 3) * 0.05); hair.rotation.z = -bal.rotation.z * 0.7;
      const d = new Date(), mi = d.getMinutes() + d.getSeconds() / 60;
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
        tex.dispose(); perlT.dispose(); hideT.dispose(); veilT.dispose(); pm.dispose(); R.dispose();
      };
    },
  };
  return api;
}
