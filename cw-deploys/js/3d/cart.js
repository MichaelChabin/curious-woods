/* cart.js — Leonardo's self-propelled cart, as a working model on a stone floor (the 3D shelf; 13 Dec 2026, for the
   story The Wrong Spring, card 1 of Leonardo's machines). Built from the bench experiments/leonardo-cart.html, which is
   the reference for how it looks and moves and is left as it was; this is the same model brought to
   Standard-Interactives: three.js r186 through scene.js, the tiers, the phone still, the postcard at full size.

     const cart = cwCart(view, { onChange })
       view      what cwScene returned, made with gesture: 'turntable'; the cart's world goes into view.ball
       onChange  called whenever something a page's words depend on has changed (running, wound, a path to keep)

   What it gives back:
     cart.go()           let it go (the brake off), or stop it if it is running
     cart.wind()         wind it up (as rolling it backwards would), about two seconds
     cart.state()        { running, winding, wound (0..1), ran (it has run once), path (enough line for a postcard) }
     cart.setBare(b)     the bowed springs off (true) or back on
     cart.setInside(b)   the drums and big gears made see-through, the coiled springs shown
     cart.setTurns(b)    the eight places for pegs shown on the left gear, the view over it; a tap on a place puts a peg
                         there or takes it away (the page passes cart.picks and cart.pick to cwScene)
     cart.setBig(b)      the measuring pole beside the cart, the view from the side
     cart.light(key)     one part lit on the model and the view sent to it ('springs', 'gears', 'pinions', 'wheel',
                         'steer'); null puts it out. cart.PARTS[key] is its caption, hedged where we are guessing.
     cart.setTier(t)     what the tier changes: shadows soft at full, hard at middle, none at the floor
     cart.step(dt)       the mechanism, once a frame; answers true while anything is moving
     cart.postcard(note) a canvas, 4,096 px wide: the path of the last run seen from above, a metre bar, the pegs that
                         drew it, her note, and the credit line (Standard-Interactives §8)

   The mechanism, as the bench has it. Two coiled springs in drums turn the two big gears; the gears turn small cage
   wheels on the front axle. Each big gear carries a shaft up to a small four-armed wheel; each time an arm comes
   round it bends the tip of a bowed spring aside, and that holds the cart to a walking pace and makes the tick. With
   the bowed springs off, nothing holds the coiled springs back: the cart shoots off and the winding is gone in a
   third of the distance. Pegs on the left gear push an arm, and a rod from the arm turns the little back wheel: right
   turns only, as Leonardo's. A full winding carries the model about 15 metres (the 2004 one-third model was said to go
   about 40; the model need not match). Units are centimetres; in the cart's own frame x is forward, y up, z right.

   Left turns, Keep it wound and How do we know? are the bench's and belong to the next card; they are not here. */
import * as THREE from 'three';

export function cwCart(view, { onChange = () => {} } = {}) {
  const S = (window.CW && window.CW.STYLE) || null;
  const SKY = view.ground || '#ece6d6';
  const world = new THREE.Group();   // the floor and everything on it; moved so the point she is looking at sits at the ball's centre
  view.ball.add(world);
  view.scene.fog = new THREE.Fog(new THREE.Color(SKY), 900, 3600);
  const renderer = view.renderer;
  renderer.shadowMap.enabled = true;

  world.add(new THREE.HemisphereLight(0xfffaf0, 0x8a7a60, 2.1));
  const sun = new THREE.DirectionalLight(0xfff6e2, 2.0);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -220; sc.right = 220; sc.top = 220; sc.bottom = -220; sc.near = 10; sc.far = 1200; sun.shadow.bias = -0.0006;
  world.add(sun); world.add(sun.target);

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), TAU = Math.PI * 2;
  const mat = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85, metalness: 0 }, o || {}));
  const OAK = mat(0xb08a5a), DARK = mat(0x8a6a42), IRON = mat(0x4a4744, { roughness: 0.55, metalness: 0.4 }),
    STEEL = mat(0x9aa4ab, { roughness: 0.4, metalness: 0.25 }), PEG = mat(0xe0cba0), GEARM = mat(0xcfb486, { transparent: true, opacity: 1 }),
    CAM = mat(0xa0442c, { roughness: 0.7 }), DRUM = mat(0x9c7a4c, { transparent: true, opacity: 1 }),
    SLOT = new THREE.MeshBasicMaterial({ color: 0x5a3a12, transparent: true, opacity: 0.8, depthWrite: false });

  // ---- the floor: stone squares half a metre across ----
  (function () {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#d6d0c4'; x.fillRect(0, 0, 256, 256);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;   // the same stone every visit
    for (let i = 0; i < 500; i++) { x.fillStyle = 'rgba(120,100,70,' + (rnd() * 0.06) + ')'; x.fillRect(rnd() * 256, rnd() * 256, 3 + rnd() * 10, 3 + rnd() * 10); }
    x.fillStyle = '#c2b9a8'; x.fillRect(0, 0, 256, 2); x.fillRect(0, 0, 2, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(160, 160); t.anisotropy = 8;
    const g = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
    g.rotation.x = -Math.PI / 2; g.receiveShadow = true; world.add(g);
  })();

  // ---- small helpers ----
  function box(p, m, sx, sy, sz, x, y, z) { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; p.add(b); return b; }
  function cyl(p, m, r1, r2, h, x, y, z, seg) { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg || 24), m); c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; p.add(c); return c; }
  function wheel(R, w, spokes) {   // a wooden wheel standing up, axle along z
    const g = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R - 2.5, 2.8, 10, 48), OAK); rim.scale.z = w / 5.6; rim.castShadow = true; g.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, w + 4, 16), DARK); hub.rotation.x = Math.PI / 2; hub.castShadow = true; g.add(hub);
    for (let i = 0; i < spokes; i++) {
      const a = i / spokes * TAU, s = new THREE.Mesh(new THREE.BoxGeometry(R - 4, 2.4, 2.4), OAK);
      s.position.set(Math.cos(a) * (R - 4) / 2, Math.sin(a) * (R - 4) / 2, 0); s.rotation.z = a; s.castShadow = true; g.add(s);
    }
    return g;
  }

  // ---- the cart ----
  const cart = new THREE.Group(); world.add(cart);
  const FRAME_Y = 40, GEAR_Y = 52, GX = 10, GZ = 30, GR = 30, WR = 35, AX = 38, WZ = 62, REAR_X = -82, RR = 18, WB = AX - REAR_X;
  // the frame: an open box of beams, a cross beam under the drums, and a tongue out to the back wheel
  box(cart, OAK, 124, 8, 8, 0, FRAME_Y, -50); box(cart, OAK, 124, 8, 8, 0, FRAME_Y, 50);
  box(cart, OAK, 8, 8, 108, -58, FRAME_Y, 0); box(cart, OAK, 8, 8, 108, 58, FRAME_Y, 0);
  box(cart, DARK, 10, 6, 108, GX, FRAME_Y - 1, 0);
  box(cart, OAK, 30, 7, 9, -74, FRAME_Y, 0);
  // the drums that hold the coiled springs
  const spirals = [];
  [-1, 1].forEach(s => {
    cyl(cart, DRUM, 18, 18, 10, GX, FRAME_Y + 8, s * GZ, 32);
    const sp = new THREE.Group(); sp.position.set(GX, FRAME_Y + 8, s * GZ); sp.visible = false; cart.add(sp); spirals.push(sp);
  });
  // the two big gear wheels, lying flat, meshing in the middle; pegs around the rim point down
  const gears = [];
  [-1, 1].forEach(s => {
    const g = new THREE.Group(); g.position.set(GX, GEAR_Y, s * GZ); cart.add(g);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(GR - 1, GR - 1, 4, 48), GEARM); disc.castShadow = true; disc.receiveShadow = true; g.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(GR - 1, 1.2, 8, 48), OAK); ring.rotation.x = Math.PI / 2; g.add(ring);
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(GR * 2 - 6, 1.2, 3), DARK); b.position.y = 2.4; b.rotation.y = i * Math.PI / 4; g.add(b); }
    for (let i = 0; i < 36; i++) {
      const a = i / 36 * TAU, p = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 7, 6), PEG);
      p.position.set(Math.cos(a) * (GR - 2), -4.5, -Math.sin(a) * (GR - 2)); p.castShadow = true; g.add(p);
      const q = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 2.2), PEG); q.position.set(Math.cos(a) * (GR + 0.6), 0, -Math.sin(a) * (GR + 0.6)); q.rotation.y = a; g.add(q);
    }
    gears.push(g);
  });
  // the regulators: a shaft up from each gear's centre, with a little four-armed wheel on top
  const REG_Y = 96, regs = [];
  [-1, 1].forEach(s => {
    cyl(cart, IRON, 1.4, 1.4, REG_Y - GEAR_Y, GX, (REG_Y + GEAR_Y) / 2, s * GZ, 10);
    const r = new THREE.Group(); r.position.set(GX, REG_Y, s * GZ); cart.add(r);
    cyl(r, DARK, 3, 3, 4, 0, 0, 0, 12);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU, b = new THREE.Mesh(new THREE.BoxGeometry(15, 2, 2), OAK); b.position.set(Math.cos(a) * 7.5, 0, -Math.sin(a) * 7.5); b.rotation.y = a; b.castShadow = true; r.add(b); }
    regs.push(r);
  });
  // a frame that holds the tops of the shafts
  [-1, 1].forEach(s => { box(cart, OAK, 4, REG_Y - FRAME_Y + 4, 4, GX + 22, (REG_Y + FRAME_Y) / 2, s * 48); });
  box(cart, OAK, 4, 4, 100, GX + 22, REG_Y + 4, 0);
  // the bowed springs: from a post at the back, arching forward to a tip beside each little wheel
  const leaves = [], leafGroup = new THREE.Group(); cart.add(leafGroup);
  [-1, 1].forEach(s => {
    box(leafGroup, OAK, 5, REG_Y - FRAME_Y + 10, 5, -54, (REG_Y + FRAME_Y) / 2 + 5, s * 42);
    const L = new THREE.Group(); L.position.set(-54, REG_Y + 10, s * 42); leafGroup.add(L);
    const pts = [[0, 0, 0], [14, 16, -s * 2], [34, 14, -s * 7], [50, 1, -s * 12], [56, -10, -s * 12]].map(p => new THREE.Vector3(p[0], p[1], p[2]));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 1.3, 8, false), STEEL); tube.castShadow = true; L.add(tube);
    leaves.push({ g: L, s });
  });
  // the brake: a bar that slides in between the two gears
  const brake = box(cart, IRON, 26, 3, 3, 0, GEAR_Y, 0);
  // a cross beam behind the gears (13 Dec, Michael: the steering arm's post and the brake stood on nothing): it carries the
  // arm's post, and a guide on it that the brake slides through
  const BEAM_X = -30;
  box(cart, OAK, 8, 8, 108, BEAM_X, FRAME_Y, 0);
  box(cart, DARK, 8, 6, 7, BEAM_X, FRAME_Y + 7, 0);                                   // the guide's foot, up to just under the brake
  [-1, 1].forEach(e => box(cart, DARK, 8, 10, 1.2, BEAM_X, GEAR_Y - 1, e * 2.4));    // its two cheeks, either side of the brake
  // front wheels on a divided axle, each with a small cage wheel under the gear's pegs
  const fw = [];
  [-1, 1].forEach(s => {
    const w = wheel(WR, 6, 8); w.position.set(AX, WR, s * WZ); cart.add(w); fw.push(w);
    const ax = cyl(cart, IRON, 1.6, 1.6, WZ - 12, AX, WR, s * (WZ + 12) / 2, 10); ax.rotation.x = Math.PI / 2;
    const lan = new THREE.Group(); lan.position.set(AX, WR, s * GZ); cart.add(lan);
    [-1, 1].forEach(e => { const d = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 1.5, 20), DARK); d.rotation.x = Math.PI / 2; d.position.z = e * 4; d.castShadow = true; lan.add(d); });
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, b = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 8, 6), PEG); b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * 6.5, Math.sin(a) * 6.5, 0); lan.add(b); }
    fw.push(lan);
  });
  // the back wheel, on a fork that turns, with a lever for the steering rod
  const fork = new THREE.Group(); fork.position.set(REAR_X, 0, 0); cart.add(fork);
  cyl(fork, IRON, 1.6, 1.6, FRAME_Y - RR + 8, 0, (FRAME_Y + RR) / 2 + 4, 0, 10);
  box(fork, DARK, 4, 4, 12, 0, RR, 0);
  const bw = wheel(RR, 5, 6); bw.position.set(0, RR, 0); fork.add(bw);
  box(fork, DARK, 3, 3, 16, 0, FRAME_Y + 8, 8);
  // the arm that rides on the pegs, and the rod down to the back wheel's lever
  const PIV = { x: -30, z: -14 }, FOL0 = { x: GX - 20, z: -GZ }, CAM_TOP = GEAR_Y + 6.5;
  const arm = new THREE.Group(); arm.position.set(PIV.x, CAM_TOP, PIV.z); cart.add(arm);
  cyl(cart, DARK, 2, 2, CAM_TOP - FRAME_Y, PIV.x, (CAM_TOP + FRAME_Y) / 2, PIV.z, 10);
  const av = { x: FOL0.x - PIV.x, z: FOL0.z - PIV.z }, aL = Math.hypot(av.x, av.z), aAng = Math.atan2(-av.z, av.x);
  (function () {
    const b = new THREE.Mesh(new THREE.BoxGeometry(aL * 1.6, 2.4, 2.4), OAK); b.position.x = aL * 0.2; b.castShadow = true; arm.add(b);
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 4, 12), IRON); roll.position.set(aL, -1.5, 0); arm.add(roll);
  })();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1, 8), IRON); rod.castShadow = true; cart.add(rod);
  // the eight places for pegs on the left gear
  const slots = [], cams = [];
  for (let k = 0; k < 8; k++) {
    const a = k / 8 * TAU;
    const m = new THREE.Mesh(new THREE.RingGeometry(3.4, 5.4, 24), SLOT); m.rotation.x = -Math.PI / 2; m.position.set(Math.cos(a) * 20, 3.8, -Math.sin(a) * 20); m.visible = false; m.userData.k = k; gears[0].add(m); slots.push(m);
    const c = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), CAM); c.scale.set(5.5, 2.2, 9); c.position.set(Math.cos(a) * 20, 3.5, -Math.sin(a) * 20); c.rotation.y = a; c.castShadow = true; c.visible = false; c.userData.k = k; gears[0].add(c); cams.push(c);
  }
  const on = [false, false, true, true, false, false, false, false];
  function showCams() { cams.forEach((c, k) => c.visible = on[k]); }
  showCams();

  // ---- the measuring pole ----
  const pole = new THREE.Group(); world.add(pole); pole.visible = false;
  (function () {
    const c = document.createElement('canvas'); c.width = 64; c.height = 1024; const x = c.getContext('2d');
    for (let i = 0; i < 20; i++) { x.fillStyle = i % 2 ? '#f3ecdc' : '#9c3b26'; x.fillRect(0, 1024 - (i + 1) * 1024 / 20, 64, 1024 / 20); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 200, 16), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 })); p.position.y = 100; p.castShadow = true; pole.add(p);
    [50, 100, 150, 200].forEach(h => {
      const cc = document.createElement('canvas'); cc.width = 256; cc.height = 96; const y = cc.getContext('2d');
      y.fillStyle = '#2a241b'; y.font = 'bold 64px Georgia,serif'; y.textAlign = 'left'; y.fillText(h + ' cm', 8, 70);
      const tt = new THREE.CanvasTexture(cc); tt.colorSpace = THREE.SRGBColorSpace;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tt, depthTest: false })); s.scale.set(32, 12, 1); s.position.set(20, h, 0); pole.add(s);
    });
  })();

  // ---- the chalk line the cart leaves ----
  const TRAIL_N = 6000;
  const trail = new THREE.InstancedMesh(new THREE.CircleGeometry(2.2, 10), new THREE.MeshBasicMaterial({ color: 0x8a4a2a, transparent: true, opacity: 0.75, depthWrite: false }), TRAIL_N);
  trail.count = 0; trail.frustumCulled = false; world.add(trail);
  const _o = new THREE.Object3D(); let trailNext = 0, lastDrop = null;
  const path = [];
  function drop(x, z) {
    if (lastDrop && Math.hypot(x - lastDrop.x, z - lastDrop.z) < 3) return; lastDrop = { x, z }; path.push(x, z); if (path.length > 40000) path.splice(0, 2);
    _o.position.set(x, 0.4, z); _o.rotation.set(-Math.PI / 2, 0, 0); _o.updateMatrix(); trail.setMatrixAt(trailNext % TRAIL_N, _o.matrix);
    trailNext++; trail.count = Math.min(TRAIL_N, trailNext); trail.instanceMatrix.needsUpdate = true;
  }
  function clearTrail() { trailNext = 0; trail.count = 0; lastDrop = null; path.length = 0; }

  // ---- sound: a soft tick each time a little arm passes a bowed spring ----
  let ac = null;
  function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === 'suspended') ac.resume(); }
  function tick() {
    if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(1500 + Math.random() * 300, t); g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.05);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.06);
  }

  // ---- the mechanism ----
  const D = 600;          // the cart rolls 6 metres for each turn of the big gears
  const RUN = 1500;       // a full winding carries it 15 metres
  const V = 55;           // steady speed with the bowed springs on, cm a second
  const DMAX = 0.72;      // how far the back wheel turns when a peg pushes the arm
  let E = 1, phi = 0, s = 0, running = false, winding = false, bare = false, brakeOn = true, delta = 0, psiLast = 0, ran = false;
  const P = { x: 0, z: 0, h: 0 };
  function bump(d) { const w = 0.62; if (d >= w) return 0; const u = d / w; return u < 0.45 ? 1 : 0.5 + 0.5 * Math.cos(Math.PI * (u - 0.45) / 0.55); }
  function camPush() {   // how hard a peg on the left gear is pushing its arm right now, 0 to 1
    let c = 0; for (let k = 0; k < 8; k++) { if (on[k]) c = Math.max(c, bump(Math.abs(wrap(k / 8 * TAU + phi - Math.PI)))); } return c;
  }
  let spiralE = -1, inside = false;
  function buildSpirals() {
    if (Math.abs(spiralE - E) < 0.01) return; spiralE = E;
    const turns = 4 + 9 * E, rOut = 16.5 - 7 * E, pts = [];
    for (let i = 0; i <= 360; i++) { const t = i / 360, r = 3 + (rOut - 3) * Math.pow(t, 1 - 0.35 * E), a = t * turns * TAU; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); }
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 360, 0.45, 5, false);
    spirals.forEach((sp, i) => {
      while (sp.children.length) { const c = sp.children.pop(); c.geometry.dispose(); }
      const m = new THREE.Mesh(g, STEEL); m.scale.y = 8; if (i === 1) m.scale.z = -1; sp.add(m);
    });
  }
  let windFrom = 0, windT = 0;
  function mech(dt) {
    let busy = winding || running;
    if (winding) {
      windT += dt; E = Math.min(1, windFrom + (1 - windFrom) * windT / 1.8);
      spirals.forEach((sp, i) => sp.rotation.y += (i ? 1 : -1) * dt * 4);
      if (E >= 1) { winding = false; onChange(); }
    }
    if (running) {
      const v = !bare ? V * Math.max(0.12, clamp(E / 0.03, 0, 1)) : 60 + 520 * Math.sqrt(E);
      const ds = v * dt; s += ds; E = Math.max(0, E - ds / (bare ? RUN * 0.45 : RUN));
      phi += ds / D * TAU;
      delta += (DMAX * camPush() - delta) * Math.min(1, dt * (bare ? 3 : 10));
      P.h += ds * Math.tan(delta) / WB;
      P.x += Math.cos(P.h) * ds; P.z += Math.sin(P.h) * ds;
      drop(P.x + Math.cos(P.h) * AX * 0.5, P.z + Math.sin(P.h) * AX * 0.5);
      const hadPath = path.length > 20;
      if (E <= 0) { running = false; brakeOn = true; onChange(); }
      else if (hadPath && path.length <= 22) onChange();   // the first stretch of line: there is something to keep
      // the little four-armed wheels turn twelve times for each turn of the big gears
      const psi = phi * 12, q = Math.PI / 2;
      if (!bare && Math.floor(psi / q) !== Math.floor(psiLast / q)) tick(); psiLast = psi;
      spirals.forEach((sp, i) => sp.rotation.y += (i ? -1 : 1) * ds / D * TAU);
    }
    return busy;
  }
  const V3 = new THREE.Vector3(), V3b = new THREE.Vector3(), UPY = new THREE.Vector3(0, 1, 0);
  function pose() {
    cart.position.set(P.x, 0, P.z); cart.rotation.y = -P.h;
    gears[0].rotation.y = phi; gears[1].rotation.y = -phi;
    const psi = phi * 12; regs[0].rotation.y = psi; regs[1].rotation.y = -psi;
    const wa = -s / WR; fw[0].rotation.z = wa; fw[2].rotation.z = wa; fw[1].rotation.z = -s / 8; fw[3].rotation.z = -s / 8; bw.rotation.z = -s / RR;
    fork.rotation.y = delta;
    // the bowed springs: bent a little as each arm comes round, then let go
    const u = ((psi % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2) / (Math.PI / 2), bend = u < 0.8 ? u / 0.8 : 1 - (u - 0.8) / 0.2;
    leaves.forEach(l => { l.g.rotation.y = l.s * 0.05 * bend; l.g.rotation.z = -0.015 * bend; });
    leafGroup.visible = !bare;
    // the arm and the rod
    const c = camPush(), a = 0.32 * c; arm.rotation.y = aAng + a;
    const tail = { x: PIV.x - Math.cos(aAng + a) * aL * 0.6, z: PIV.z + Math.sin(aAng + a) * aL * 0.6 };
    const tip = { x: REAR_X + 16 * Math.sin(delta), z: 16 * Math.cos(delta) };
    V3.set(tail.x, CAM_TOP, tail.z); V3b.set(tip.x, FRAME_Y + 8, tip.z);
    rod.position.copy(V3).add(V3b).multiplyScalar(0.5); const dir = V3b.sub(V3);
    rod.scale.set(1, dir.length(), 1); rod.quaternion.setFromUnitVectors(UPY, dir.normalize());
    brake.position.x += ((brakeOn ? GX - GR + 2 : -40) - brake.position.x) * 0.15;
    pole.position.set(P.x + Math.cos(P.h + Math.PI / 2) * -110, 0, P.z + Math.sin(P.h + Math.PI / 2) * -110);
    sun.position.set(P.x + 260, 700, P.z + 180); sun.target.position.set(P.x, 0, P.z);
    if (inside) buildSpirals();
  }

  // ---- where she is looking: a point on the cart, kept at the centre of the ball, so the view follows the cart ----
  let focusLocal = null;   // a point in the cart's own frame, or null for its middle
  const look = new THREE.Vector3(0, 45, 0), want = new THREE.Vector3();
  function follow(dt) {
    want.set(focusLocal ? focusLocal.x : 0, focusLocal ? focusLocal.y : 45, focusLocal ? focusLocal.z : 0);
    want.applyAxisAngle(UPY, cart.rotation.y).add(cart.position);
    const f = Math.min(1, dt * 3); look.lerp(want, f);
    world.position.set(-look.x, -look.y, -look.z);
  }

  // ---- what she can switch ----
  let turns = false, big = false;
  function setInside(v) {
    inside = !!v;
    DRUM.opacity = inside ? 0.22 : 1; DRUM.depthWrite = !inside; GEARM.opacity = inside ? 0.35 : 1; GEARM.depthWrite = !inside;
    spirals.forEach(sp => sp.visible = inside);
    if (inside) { spiralE = -1; buildSpirals(); const t = view.turnOf(); if (t) view.lookFrom({ dist: 320, el: Math.max(t.el, 0.75) }); }
  }
  function setTurns(v) {
    turns = !!v; slots.forEach(m => m.visible = turns);
    if (turns) { light(null); focusLocal = { x: GX - 28, y: GEAR_Y, z: -GZ }; view.lookFrom({ yaw: viewYaw(Math.PI), el: 1.38, dist: 340 }); }
    else { focusLocal = null; view.lookFrom({ el: 0.55, dist: 480 }); }
  }
  function setBig(v) {
    big = !!v; pole.visible = big;
    if (big) { light(null); if (turns) setTurns(false); focusLocal = null; view.lookFrom({ yaw: viewYaw(-Math.PI / 2 + 0.5), el: 0.25, dist: 560 }); }
  }
  // The stage's turn that puts the camera at azimuth P.h + a in the floor's frame (a = 0 straight ahead of the cart, π behind
  // it, −π/2 on its right). The ball's turn θ about the upright carries the camera's azimuth from homeAz (the opening view's,
  // in the scene) to homeAz + θ in the floor's frame.
  function viewYaw(a) { return wrap(P.h + a - homeAz); }
  let homeAz = 0;

  // ---- Leonardo's page: a part of his drawing lit on the model ----
  function meshesOf(list) { const out = []; list.forEach(o => o.traverse(m => { if (m.isMesh && !slots.includes(m) && !cams.includes(m)) out.push(m); })); return out; }
  const PARTS = {
    springs: { m: () => meshesOf(leaves.map(l => l.g)), f: { x: -20, y: 100, z: 0 }, d: 300,
      t: 'The two bowed springs. For five hundred years, people took these for the motor.' },
    gears: { m: () => meshesOf(gears), f: { x: GX, y: GEAR_Y, z: 0 }, d: 260,
      t: 'The two big gear wheels, side by side, with their teeth meeting in the middle. The coiled springs sit underneath them.' },
    pinions: { m: () => meshesOf([fw[1], fw[3]]), f: { x: AX, y: WR, z: 0 }, d: 260,
      t: 'Small wheels that the big gears turn. In this model they are the little cage-shaped gears that turn the cart’s wheels. Leonardo didn’t label them, so that is one reading.' },
    wheel: { m: () => meshesOf([fw[0], fw[2]]), f: { x: AX, y: WR, z: WZ }, d: 300,
      t: 'One of the cart’s wheels. Inside it Leonardo drew the little cage-shaped gear that turns it.' },
    steer: { m: () => meshesOf([fork, arm]).concat([rod]), f: { x: REAR_X, y: 30, z: 0 }, d: 280,
      t: 'Probably the little back wheel, on the long arm that steers it.' }
  };
  const HL = mat(0xd27a3a, { emissive: 0x9a3c08, emissiveIntensity: 0.5 });
  let lit = [], litKey = null;
  function light(k) {
    lit.forEach(([m, orig]) => m.material = orig); lit = []; litKey = null;
    if (!k || !PARTS[k]) { focusLocal = null; return; }
    litKey = k; const p = PARTS[k];
    p.m().forEach(m => { lit.push([m, m.material]); m.material = HL; });
    if (turns) setTurns(false);
    focusLocal = p.f; const t = view.turnOf(); view.lookFrom({ dist: p.d, el: t && t.el < 0.35 ? 0.6 : null });
  }

  // ---- tiers: soft shadows at full, hard at middle, none at the floor ----
  const allMats = () => { const out = new Set(); world.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => out.add(m)); }); return out; };
  function setTier(t) {
    const shadows = t !== 'floor';
    renderer.shadowMap.enabled = shadows;
    renderer.shadowMap.type = t === 'full' ? THREE.PCFShadowMap : THREE.BasicShadowMap;
    sun.castShadow = shadows;
    sun.shadow.radius = t === 'full' ? 3 : 1;
    sun.shadow.mapSize.set(t === 'full' ? 2048 : 1024, t === 'full' ? 2048 : 1024);
    if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    allMats().forEach(m => m.needsUpdate = true);
    HL.needsUpdate = true;
    view.redraw();
  }

  // ---- the postcard: the path of the last run seen from above, and the pegs that drew it ----
  function postcard(note = '', date = '') {
    const W = 4096, H = Math.round(4096 * 2 / 3), k = W / 1200;   // drawn on the bench's 1200 × 800 card, at full size
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const cx = cv.getContext('2d'); cx.scale(k, k);
    const w = 1200, h = 800, font = S ? S.font : 'Georgia, serif';
    cx.fillStyle = '#f4ecda'; cx.fillRect(0, 0, w, h);
    cx.strokeStyle = 'rgba(120,90,50,.25)'; cx.lineWidth = 2; cx.strokeRect(14, 14, w - 28, h - 28);
    const L = 20, T = 24, PW = 860, PH = 700;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i < path.length; i += 2) { x0 = Math.min(x0, path[i]); x1 = Math.max(x1, path[i]); z0 = Math.min(z0, path[i + 1]); z1 = Math.max(z1, path[i + 1]); }
    const span = Math.max(x1 - x0, z1 - z0, 200), sc = Math.min((PW - 80) / span, (PH - 80) / span), ox = L + PW / 2 - (x0 + x1) / 2 * sc, oy = T + PH / 2 - (z0 + z1) / 2 * sc;
    cx.strokeStyle = '#8a4a2a'; cx.lineWidth = 4; cx.lineJoin = cx.lineCap = 'round'; cx.beginPath();
    for (let i = 0; i < path.length; i += 2) { const X = ox + path[i] * sc, Y = oy + path[i + 1] * sc; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }
    cx.stroke();
    if (path.length) { cx.fillStyle = '#8a4a2a'; cx.beginPath(); cx.arc(ox + path[0] * sc, oy + path[1] * sc, 7, 0, TAU); cx.fill(); }
    // a metre bar, so the picture stays honest about size
    const m = 100 * sc, bx = L + 40, by = T + PH - 24;
    cx.fillStyle = '#4a3b28'; cx.fillRect(bx, by, m, 4); cx.fillRect(bx, by - 8, 3, 12); cx.fillRect(bx + m - 3, by - 8, 3, 12);
    cx.font = '18px ' + font; cx.textAlign = 'left'; cx.fillText('1 metre', bx, by - 14);
    // the pegs that drew it
    const rx = w - 170, r = 62;
    cx.fillStyle = '#2a241b'; cx.font = 'bold 26px ' + font; cx.textAlign = 'center'; cx.fillText('The pegs', rx, 90);
    cx.save(); cx.translate(rx, 180); cx.strokeStyle = '#7a5a32'; cx.lineWidth = 2; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.stroke();
    for (let q = 0; q < 8; q++) {
      const a = -q / 8 * TAU - Math.PI / 2, px = Math.cos(a) * r * 0.66, py = Math.sin(a) * r * 0.66; cx.beginPath(); cx.arc(px, py, r * 0.17, 0, TAU);
      if (on[q]) { cx.fillStyle = '#a0442c'; cx.fill(); } else { cx.strokeStyle = 'rgba(122,90,50,.5)'; cx.stroke(); }
    }
    cx.fillStyle = '#4a3b28'; cx.font = '20px ' + font; cx.textAlign = 'center'; cx.fillText('the left wheel', 0, r + 28); cx.restore();
    note = (note || '').trim();
    if (note) {
      cx.fillStyle = '#2a241b'; cx.font = 'italic 24px ' + font; cx.textAlign = 'left';
      let y = 400; const mw = 280; let line = '';
      note.split(/\s+/).forEach(word => { const t = line ? line + ' ' + word : word; if (cx.measureText(t).width > mw && line) { cx.fillText(line, rx - 140, y); y += 32; line = word; } else line = t; });
      if (line) cx.fillText(line, rx - 140, y);
    }
    cx.fillStyle = 'rgba(42,36,27,.75)'; cx.font = '17px ' + font; cx.textAlign = 'left';
    cx.fillText('Drawn by a model of Leonardo’s self-driving cart (about 1478)' + (date ? '  ·  ' + date : '') + '  ·  Curious Woods', L + 24, h - 30);
    return cv;
  }

  // ---- the frame ----
  function step(dt) {
    const busy = mech(dt);
    pose(); follow(dt);
    if (lit.length) HL.emissiveIntensity = 0.35 + 0.25 * Math.sin(performance.now() / 260);
    return busy || lit.length > 0 || look.distanceToSquared(want) > 0.5;
  }
  pose(); follow(1);

  return {
    PARTS,
    go() {
      audio();
      if (running) { running = false; brakeOn = true; onChange(); return; }
      if (winding || E <= 0) return;
      if (turns) setTurns(false);
      clearTrail(); brakeOn = false; running = true; ran = true; onChange();
    },
    wind() { audio(); if (running || winding || E >= 1) return; windFrom = E; windT = 0; winding = true; brakeOn = true; onChange(); },
    state: () => ({ running, winding, wound: E, ran, path: path.length > 20, bare, inside, turns, big, lit: litKey }),
    where: () => ({ x: P.x, z: P.z, h: P.h, dots: path.length / 2, s }),
    setBare(v) { bare = !!v; view.redraw(); },
    setInside, setTurns, setBig, light, setTier, step, postcard,
    setHomeAz(a) { homeAz = a; },
    picks: () => turns ? slots.concat(cams.filter((c, k) => on[k])) : [],
    pick(hit) { if (!hit || !turns) return; const k = hit.object.userData.k; if (k == null) return; on[k] = !on[k]; showCams(); view.redraw(); }
  };
}
