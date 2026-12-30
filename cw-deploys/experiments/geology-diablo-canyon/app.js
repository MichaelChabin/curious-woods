{
const LIM = 1700, GRID = 2 * LIM / (N - 1); // half-width of the block shown
const $ = id => document.getElementById(id);
const ft = m => Math.round(m * 3.28084 / 10) * 10, num = n => n.toLocaleString('en-US');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* name, colour, what it is, where that comes from */
const ROCKS = {
  tesuque: ['Tesuque Formation', '#d79d7c', 'Old basin sand and silt, millions of years older than the volcano. The blasts threw blocks of it out.', 'Unit from Kempter and Goff and the state maps.'],
  wet: ['Tesuque Formation, full of groundwater', '#a78a86', 'The same sandstone below the water table. This is the water that made the volcano explode.', 'The aquifer is from Kempter and Goff. Its depth is my guess.'],
  ancha: ['Ancha Formation', '#c8b183', 'A thin sheet of gravel on the old valley floor.', 'Kempter and Goff call it thin. The 6 m is my guess.'],
  water: ['A lake in an older crater', '#2f86b5', 'Lake sediment lies near the base of the tephra out here, so there may already have been a crater holding water.', 'Kempter and Goff say maybe. I placed it where the mapped base of the tephra drops lowest.'],
  tephra: ['Maar tephra, inside the crater', '#b3a14a', 'Ash and broken rock from the steam blasts, turned greenish gold as the glass weathered to palagonite.', 'Unit Qdv1 of Kempter and Goff. Its thickness is my guess.'],
  outer: ['Maar tephra, outside the crater', '#c4b566', 'The same blast debris, thrown over the rim. It builds the tuff ring and thins outward.', 'Unit Qpt of Kempter and Goff, about 80 m at its thickest. Whether that all came from Diablo is open.'],
  pipe: ['Broken rock under the crater', '#8b7b50', 'A funnel of shattered sandstone and ash, called a diatreme. As far as I know, this one isn’t exposed.', 'My guess, from how other maars are built.'],
  cone: ['Cinder cone', '#a43a24', 'Frothy cinders and bombs from fountains of lava, once steam blasts gave out.', 'Unit Qdv2 of Kempter and Goff. Its original height is my guess.'],
  moat: ['Moat lava', '#555b62', 'Basalt that ponded in the ring between the cone and the crater wall.', 'Unit Qdv3 of Kempter and Goff.'],
  flow: ['The flow that got out', '#444a51', 'One flow left the crater to the south.', 'From Kempter and Goff. Its path and width are my guess.'],
  lake: ['Lava lake basalt', '#2b3038', 'The last lava, more than 100 m deep, which cracked into columns as it cooled. These are the climbers’ cliffs.', 'Unit Qdv3 of Kempter and Goff. Their map gives the rock, not where lake ends and moat begins. That line and the full depth are my guess.'],
  magma: ['Molten basalt', '#ff6a1f', 'Still liquid at this moment in the story.', 'Paths are my guess.'],
  feeder: ['Frozen feeder', '#1d2025', 'Magma that froze on its way up.', 'My guess.'],
  gravel: ['Stream gravel on the lava lake', '#ecd9a8', 'Cobbles left by the stream before it cut down. They are the evidence that it held its course and sawed through the lava.', 'Unit Qoa of Kempter and Goff.'],
  cap: ['Younger mesa lava', '#7a7672', 'Basalt from other vents, which later covered the mesas to the south and west.', 'Unit Qob of Kempter and Goff, 2.49 ± 0.03 million years.']
};
const RGB = {};
for (const n in ROCKS) { const h = parseInt(ROCKS[n][1].slice(1), 16); RGB[n] = [h >> 16, h >> 8 & 255, h & 255]; }

const STAGES = [
  ['Magma rises', 'About 2.5 million years ago', 'Basalt magma climbs toward a broad, flat valley near the ancestral Rio Grande. The sandstone below is soaked with groundwater.'],
  ['Steam blasts', 'Part of an eruption that lasted a few months to a year', 'Magma meets the water and it flashes to steam. Blast after blast digs a maar, about 1.5 km long by 0.9 wide, and throws up a low ring of ash and broken sandstone.'],
  ['Cinder cone', 'Part of an eruption that lasted a few months to a year', 'The blasts give out. In Kempter and Goff’s telling, the water is used up. Fountains of lava now build a cinder cone inside the crater.'],
  ['Lava moat', 'Part of an eruption that lasted a few months to a year', 'Fluid lava fills the ring between the cone and the crater wall. One flow gets out to the south.'],
  ['Lava lake', '', 'The last lava ponds in a funnel on the south side. It freezes inward from its top and bottom, and shrinks into columns.'],
  ['The canyon', '2.5 million years, mostly erosion', 'Younger lava caps the mesas. A stream, today’s Cañada Ancha, crosses the buried lake. As the Rio Grande cuts down, the stream does too, straight through the basalt. The ground you end on is real.']
];
const TAGS = [ // [stage, east, north, height above the surface or absolute elevation, text, leader length]
  [0, 0, 1000, 1890, 'Old valley floor', 22], [0, 0, -700, 1690, 'Wet sandstone', 14], [0, -900, -20, 0, 'Older crater?', 34], [0, 0, 82, 1500, 'Magma', 14],
  [1, 0, 810, 0, 'Tuff ring', 30], [1, 0, 0, 0, 'Maar', 60], [1, 0, -260, 1610, 'Broken rock', 12],
  [2, 0, 82, 0, 'Cinder cone', 34], [2, 0, -600, 0, 'Tephra', 34],
  [3, 0, 82, 0, 'Cinder cone', 40], [3, 0, 700, 0, 'Lava moat', 24], [3, 0, -1200, 0, 'Escaped flow', 30],
  [4, 0, -400, 0, 'Lava lake', 40], [4, 0, 82, 0, 'Cinder cone', 30], [4, 0, 710, 0, 'Lava moat', 18], [4, 0, -1200, 0, 'Escaped flow', 24],
  [5, 60, 420, 0, 'The butte', 40], [5, 40, -372, 0, 'Diablo Canyon', 66], [5, 500, -1300, 0, 'Mesa', 30], [5, 800, -650, 0, 'Cañada Ancha', 40]
];
const VIEWS = {
  'Cut face': { cut: 0, pos: [-2.5, 0.42, 0.15], at: [0, -0.05, 0.1] },
  'Whole block': { cut: 0, pos: [-1.95, 1.15, 1.75], at: [0.4, -0.1, 0.05] },
  'No cut': { cut: -1700, pos: [-2.1, 1.35, 2.0], at: [0, -0.08, 0.1] },
  'At the gorge': { cut: -1700, pos: [-0.95, 0.14, -0.1], at: [0.1, 0.03, 0.33] },
  'From above': { cut: -1700, pos: [0, 4.4, 0.01], at: [0, 0, 0] }
};

let overlay = false, T = 5.99, cut = 0, playing = false, dirty = true, moving = false, touched = false;

/* ---------- scene ---------- */
const box = $('scene'), scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(38, 1, 0.01, 40);
const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true });
gl.setPixelRatio(Math.min(2, devicePixelRatio || 1));
box.prepend(gl.domElement);
gl.domElement.setAttribute('role', 'img');
gl.domElement.setAttribute('aria-label', 'Three-dimensional cutaway of the volcano');
const orbit = new THREE.OrbitControls(cam, gl.domElement);
orbit.enableZoom = false; gl.domElement.style.touchAction = 'pan-y'; orbit.maxPolarAngle = 1.56; orbit.minDistance = 0.25; orbit.maxDistance = 9;
orbit.addEventListener('change', () => { moving = true; });
const Y = z => (z - 1800) / 1000;

const geo = new THREE.BufferGeometry(), pos = new Float32Array(N * N * 3), col = new Float32Array(N * N * 3);
geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
{
  const ix = new Uint32Array((N - 1) * (N - 1) * 6); let n = 0;
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i; ix.set([a, a + 1, a + N, a + 1, a + N + 1, a + N], n); n += 6; }
  geo.setIndex(new THREE.BufferAttribute(ix, 1));
}
const ground = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
ground.frustumCulled = false; scene.add(ground);

const speck = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); };
const H = new Float32Array(N * N), kinds = new Array(N * N);
function buildGround() {
  for (let j = 0, m = 0; j < N; j++) for (let i = 0; i < N; i++, m++) {
    const u = Math.max(cut, -LIM + i * GRID), v = -LIM + j * GRID;
    H[m] = at(u, v); kinds[m] = rock(u, v, H[m] - 0.5);
    pos[3 * m] = u / 1000; pos[3 * m + 1] = Y(H[m]); pos[3 * m + 2] = -v / 1000;
  }
  for (let j = 0, m = 0; j < N; j++) for (let i = 0; i < N; i++, m++) {
    const l = i ? m - 1 : m, r = i < N - 1 ? m + 1 : m, d = j ? m - N : m, t = j < N - 1 ? m + N : m;
    const du = (pos[3 * r] - pos[3 * l]) * 1000, gx = du > 1 ? (H[r] - H[l]) / du : 0, gy = (H[t] - H[d]) / ((t - d) / N * GRID);
    const q = Math.hypot(gx, gy, 1), kind = kinds[m];
    let lit = kind === 'magma' ? 1 : 0.32 + 0.86 * Math.max(0, (0.62 * gx - 0.28 * gy + 0.74) / q);
    lit *= 0.95 + 0.1 * speck(i, j);
    if (kind === 'magma') lit = 0.62 + 0.5 * speck(i >> 1, j >> 1);
    const seen = overlay && T > 5.9 ? mapped(pos[3 * m] * 1000, -LIM + j * GRID) : null;
    let c = RGB[seen || kind] || RGB.tesuque;
    if (overlay && T > 5.9 && !seen) { const a = (c[0] + c[1] + c[2]) / 3; c = c.map(x => 150 + 0.25 * a + 0.1 * (x - a)); }
    for (let e = 0; e < 3; e++) col[3 * m + e] = Math.min(1, c[e] / 255 * lit);
  }
  geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true;
  geo.computeBoundingSphere();
}

/* The four sides are painted pictures of the rock behind them. */
const TOPZ = 2060;
function side(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const tex = new THREE.CanvasTexture(c); tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
  mesh.frustumCulled = false; scene.add(mesh);
  return { c, x: c.getContext('2d'), tex, g, mesh };
}
const cutHi = side(1800, 290), cutLo = side(700, 113), others = [side(560, 90), side(560, 90), side(560, 90)];
function paint(f, u0, v0, u1, v1, shade) {
  const { width: w, height: h } = f.c, im = f.x.createImageData(w, h), d = im.data, len = Math.hypot(u1 - u0, v1 - v0);
  for (let i = 0; i < w; i++) {
    const t = (i + 0.5) / w, u = u0 + (u1 - u0) * t, v = v0 + (v1 - v0) * t, along = t * len; at(u, v);
    for (let j = 0; j < h; j++) {
      const z = TOPZ - (j + 0.5) / h * (TOPZ - BASE); if (z > s.top) continue;
      const kind = rock(u, v, z), c = RGB[kind]; if (!c) continue;
      let b = shade;
      if (kind === 'tephra') b *= (((z - s.crater) / 11) % 1 + 1) % 1 < 0.35 ? 0.84 : 1;
      else if (kind === 'outer') b *= (((z - s.crater) / 8) % 1 + 1) % 1 < 0.35 ? 0.86 : 1;
      else if (kind === 'cone') b *= (((z - s.t2) / 14) % 1 + 1) % 1 < 0.3 ? 0.85 : 1;
      else if (kind === 'tesuque' || kind === 'wet') b *= ((z / 26) % 1) < 0.12 ? 0.93 : 1;
      else if (kind === 'lake') b *= ((along + 5 * Math.sin(z / 25)) / 15 % 1) < 0.24 ? 1.75 : 1;
      else if (kind === 'pipe') b *= 0.86 + 0.28 * speck(along / 14 | 0, z / 14 | 0);
      const n = (j * w + i) * 4; d[n] = c[0] * b; d[n + 1] = c[1] * b; d[n + 2] = c[2] * b; d[n + 3] = 255;
    }
  }
  f.x.putImageData(im, 0, 0); f.tex.needsUpdate = true;
  const p = f.g.attributes.position; p.array.set([u0 / 1000, Y(BASE), -v0 / 1000, u1 / 1000, Y(BASE), -v1 / 1000, u1 / 1000, Y(TOPZ), -v1 / 1000, u0 / 1000, Y(TOPZ), -v0 / 1000]);
  p.needsUpdate = true; f.g.computeBoundingSphere();
}
function build(fast) {
  setTime(T); buildGround();
  cutLo.mesh.visible = fast; cutHi.mesh.visible = !fast;
  paint(fast ? cutLo : cutHi, cut, LIM, cut, -LIM, 1);
  paint(others[0], cut, -LIM, LIM, -LIM, 0.8);
  paint(others[1], LIM, -LIM, LIM, LIM, 0.7);
  paint(others[2], LIM, LIM, cut, LIM, 0.7);
}

/* ---------- steam and cinders, for show ---------- */
const M = 700, bits = new THREE.BufferGeometry(), bp = new Float32Array(M * 3).fill(99);
bits.setAttribute('position', new THREE.BufferAttribute(bp, 3));
const puff = document.createElement('canvas'); puff.width = puff.height = 64;
{ const x = puff.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#ffff'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }
const smoke = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(puff), transparent: true, depthWrite: false, size: 0.2, opacity: 0.6 });
const cloud = new THREE.Points(bits, smoke); cloud.frustumCulled = false; scene.add(cloud);
function particles(now) {
  const blast = T > 1.02 && T < 1.95, fire = T > 2.02 && T < 2.9;
  cloud.visible = !calm && (blast || fire); if (!cloud.visible) return;
  smoke.color.set(blast ? '#d8d2c0' : '#ff7a2a'); smoke.size = blast ? 0.2 : 0.035; smoke.opacity = blast ? 0.5 : 0.95;
  setTime(T); const vent = Y(at(CONE[0], CONE[1]));
  for (let i = 0; i < M; i++) {
    const life = blast ? 2.6 : 1.7, shot = now / 1000 / life + (blast ? (i % 5) / 5 : speck(i, 9)), age = shot % 1, n = Math.floor(shot), g = i % 5;
    const an = speck(i, 1) * 6.283, sp = speck(i, 2), up = speck(i, 3);
    if (blast) {
      const cx = (speck(n, g) - 0.5) * 0.7, cz = (speck(g, n + 3) - 0.5) * 1.3, e = 1 - (1 - age) ** 3;
      bp[3 * i] = cx + Math.cos(an) * sp * 0.34 * e; bp[3 * i + 1] = 0.02 + e * up * 0.75 - age * age * 0.25; bp[3 * i + 2] = cz + Math.sin(an) * sp * 0.34 * e;
      if (age > 0.94) bp[3 * i + 1] = 99;
    } else {
      bp[3 * i] = CONE[0] / 1000 + Math.cos(an) * sp * 0.2 * age; bp[3 * i + 1] = vent + (0.55 + 0.6 * up) * age - 1.05 * age * age; bp[3 * i + 2] = -CONE[1] / 1000 + Math.sin(an) * sp * 0.2 * age;
    }
  }
  bits.attributes.position.needsUpdate = true;
}

/* ---------- labels ---------- */
const labels = $('labels'), vec = new THREE.Vector3(); let shown = -1;
const stage = () => Math.min(5, Math.floor(T));
function placeLabels() {
  const n = stage();
  if (shown !== n) { labels.innerHTML = TAGS.map((t, i) => t[0] === n ? `<span data-i="${i}" style="--h:${t[5]}px">${t[4]}</span>` : '').join(''); shown = n; }
  const f = Math.atan2(orbit.target.x - cam.position.x, cam.position.z - orbit.target.z) * 4 / Math.PI;
  $('facing').textContent = cam.position.y - orbit.target.y > 4 && Math.abs(cam.position.x - orbit.target.x) < 0.2 ? 'North is up' : 'Looking ' + ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][(Math.round(f) + 8) % 8];
  setTime(T); const w = box.clientWidth, h = box.clientHeight, used = [];
  for (const el of labels.children) {
    const [, u, v, z, , lead] = TAGS[el.dataset.i], deep = z && z < 1800, gone = u < cut - 1 || (deep && Math.abs(u - cut) > 200);
    const top = at(Math.max(u, cut), v); vec.set(u / 1000, Y(deep ? z : top), -v / 1000).project(cam);
    const x = (vec.x + 1) / 2 * w, y = (1 - vec.y) / 2 * h, ew = el.offsetWidth, eh = el.offsetHeight;
    const L = x - ew / 2, B = y - lead - eh;
    const bad = gone || vec.z > 1 || L < 4 || L + ew > w - 4 || B < 84 || y > h - 36 || used.some(r => L < r[2] + 4 && L + ew > r[0] - 4 && B < r[3] + 3 && B + eh > r[1] - 3);
    el.style.visibility = bad ? 'hidden' : 'visible';
    if (!bad) { el.style.transform = `translate(${L}px,${B}px)`; used.push([L, B, L + ew, B + eh]); }
  }
}

/* ---------- story ---------- */
$('steps').innerHTML = STAGES.map((x, i) => `<button data-s="${i}">${x[0]}</button>`).join('');
let told = '';
function tell() {
  const n = stage(), x = STAGES[n], yrs = freezeYears(); let when = x[1];
  if (n === 4) { const y = Math.round(yrs * k.cool); when = k.cool >= 1 ? `Frozen through after about ${Math.round(yrs / 10) * 10} years` : k.cool ? `Year ${y} of cooling` : 'The lake fills'; }
  $('clock').textContent = when;
  if (told !== n) { $('story').innerHTML = `<h2>${x[0]}</h2><p>${x[2]}</p>`; told = n; for (const b of $('steps').children) b.setAttribute('aria-pressed', b.dataset.s == n); }
  $('time').value = T; $('time').setAttribute('aria-valuetext', `${x[0]}. ${when}`);
}
function setT(x) { T = Math.min(5.999, Math.max(0, x)); $('pick').hidden = true; mark.visible = false; dirty = true; }
function play(on) { playing = on; if (on && T > 5.98) setT(0); $('play').textContent = on ? 'Pause' : 'Play the story'; dirty = true; }
$('steps').onclick = e => { const b = e.target.closest('button'); if (b) { play(false); setT(+b.dataset.s + 0.99); } };
$('time').oninput = e => { play(false); setT(+e.target.value); };
$('play').onclick = () => play(!playing);
$('cut').oninput = e => { cut = +e.target.value; dirty = true; $('pick').hidden = true; mark.visible = false; };
$('views').innerHTML = Object.keys(VIEWS).map(n => `<button data-v="${n}">${n}</button>`).join('');
let glide = null, view = 'Whole block';
const fit = () => Math.max(1, 1.45 / Math.max(0.5, cam.aspect));
function look(name, jump) {
  const w = VIEWS[name]; view = name; cut = w.cut; $('cut').value = cut; dirty = true;
  const tgt = new THREE.Vector3(...w.at), p = new THREE.Vector3(...w.pos);
  if (name !== 'At the gorge') p.sub(tgt).multiplyScalar(fit()).add(tgt); else if (T < 5) { play(false); setT(5.99); }
  if (jump || calm) { cam.position.copy(p); orbit.target.copy(tgt); orbit.update(); glide = null; } else glide = { p, tgt, n: 0 };
}
$('overlay').onclick = () => { overlay = !overlay; $('overlay').setAttribute('aria-pressed', overlay); if (overlay) { touched = true; setT(5.999); look('From above'); play(false); } dirty = true; };
$('views').onclick = e => { const b = e.target.closest('button'); if (b) { touched = true; look(b.dataset.v); } };
gl.domElement.addEventListener('pointerdown', () => { glide = null; touched = true; });

const zoom = f => { glide = null; touched = true; const d = cam.position.clone().sub(orbit.target); d.setLength(Math.min(9, Math.max(0.25, d.length() * f))); cam.position.copy(orbit.target).add(d); orbit.update(); moving = true; };
$('in').onclick = () => zoom(0.75); $('out').onclick = () => zoom(1.33);

/* ---------- click a rock ---------- */
const mark = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff', depthTest: false }));
mark.visible = false; mark.renderOrder = 9; scene.add(mark);
const ray = new THREE.Raycaster(); let down = null;
gl.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
gl.domElement.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const b = box.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: 1 - (e.clientY - b.top) / b.height * 2 }, cam);
  setTime(T);
  for (const hit of ray.intersectObjects([ground, cutLo.mesh.visible ? cutLo.mesh : cutHi.mesh, ...others.map(o => o.mesh)])) {
    const u = hit.point.x * 1000, v = -hit.point.z * 1000; let z = hit.point.y * 1000 + 1800; const top = at(u, v);
    if (hit.object === ground) z = top - 0.5;
    const r = ROCKS[rock(u, v, z)]; if (!r) continue;
    $('pick').innerHTML = `<b>${r[0]}</b>${r[2]} <i>${r[3]}</i><br>Elevation ${num(ft(z))} ft (${num(Math.round(z))} m)<button aria-label="Close">✕</button>`;
    $('pick').hidden = false; mark.position.copy(hit.point); mark.visible = true; moving = true; return;
  }
});
$('pick').onclick = e => { if (e.target.closest('button')) { $('pick').hidden = true; mark.visible = false; moving = true; } };

/* ---------- the numbers ---------- */
const KNOBS = [
  ['len', 'Maar, north to south', 1000, 2700, 10, 'My measurement of the mapped outline'], ['wid', 'Maar, east to west', 600, 1700, 10, 'My measurement of the mapped outline'],
  ['north', 'Maar centre, south or north', -300, 400, 10, 'From the mapped outline'], ['ground', 'Old valley floor, elevation', 1820, 1915, 5, 'From where the map shows tephra resting on sandstone'],
  ['depth', 'Crater depth below valley floor', 120, 350, 10, 'Partly a guess. Crater tephra is mapped down at the canyon floor, so it was at least 100 m'], ['cone', 'Cone summit above valley floor', 60, 260, 5, 'Guess, from how wide the eroded stump is'],
  ['lakeR', 'Lava lake, half its width east to west', 220, 460, 10, 'Fitted to the mapped basalt'], ['lakeD', 'Lava lake depth', 110, 340, 10, 'Kempter and Goff: more than 100 m cut through. The rest is a guess']
];
const show = (id, x) => id === 'north' ? (x ? `${Math.abs(x)} m ${x > 0 ? 'north' : 'south'}` : 'centred') : `${num(x)} m (${num(ft(x))} ft)`;
$('knobs').innerHTML = KNOBS.map(([id, name, a, b, st, why]) => `<div id="k-${id}"><label for="in-${id}">${name}<output id="o-${id}"></output></label><input type="range" id="in-${id}" min="${a}" max="${b}" step="${st}"><small>${why}</small></div>`).join('');
function knobs() {
  for (const [id] of KNOBS) { $('in-' + id).value = P[id]; $('o-' + id).textContent = show(id, P[id]); $('k-' + id).classList.toggle('changed', P[id] !== DEFAULTS[id]); }
  $('years').textContent = Math.round(freezeYears() / 10) * 10; $('deep').textContent = `${P.lakeD} m`;
  dirty = true;
}
$('knobs').oninput = e => { P[e.target.id.slice(3)] = +e.target.value; $('copied').textContent = ''; knobs(); };
$('reset').onclick = () => { Object.assign(P, DEFAULTS); knobs(); $('copied').textContent = 'Back to the starting numbers.'; };
/* ---------- run ---------- */
function size() {
  const w = box.clientWidth, h = box.clientHeight; gl.setSize(w, h, false); gl.domElement.style.width = w + 'px'; gl.domElement.style.height = h + 'px';
  cam.aspect = w / h; cam.updateProjectionMatrix(); moving = true; if (!touched) look(view, true);
}
let last = 0, crisp = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (playing) { T += dt / 7; if (T >= 5.999) { T = 5.999; play(false); } dirty = true; $('pick').hidden = true; mark.visible = false; }
  if (glide) { glide.n += dt; cam.position.lerp(glide.p, 1 - Math.exp(-5 * dt)); orbit.target.lerp(glide.tgt, 1 - Math.exp(-5 * dt)); orbit.update(); moving = true; if (glide.n > 1.6) glide = null; }
  if (dirty) { build(true); tell(); dirty = false; crisp = now + 160; moving = true; }
  else if (crisp && now > crisp) { build(false); crisp = 0; moving = true; }
  particles(now);
  if (moving || cloud.visible) { moving = false; gl.render(scene, cam); placeLabels(); }
}
const hot = window.claude?.hot;
function start(d) {
  if (d && d.P) { Object.assign(P, d.P); T = d.T; cut = d.cut; }
  knobs(); const c = cut; new ResizeObserver(size).observe(box); size(); if (d && d.P) { cut = c; $('cut').value = c; }
  window.lab = { cam, setT, look, ready: () => !crisp && !dirty && !glide }; // for testing
  requestAnimationFrame(frame);
}
hot?.snapshot(() => ({ P: { ...P }, T, cut }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
