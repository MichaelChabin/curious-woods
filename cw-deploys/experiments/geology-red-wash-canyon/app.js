/* The fault at Red Wash Canyon.
   Metres throughout. u = across the fault toward the rift (S50E), v = along it (N40E), z = elevation.
   To correct the model: SLIP is the direction of movement, STACK the rock layers, and ground.js holds
   the fault line and the height of the marker bed (top of the Poleo Formation) on each side. */
{
const $ = id => document.getElementById(id);
const SLIP = { u: Math.tan(22 * Math.PI / 180), v: 118 / 355 }; // sideways metres per metre of drop: 68 degree dip (SIM 2998), left slip from Liu and others (2013)
const Z0 = 1940, BASE = 1560;                     // the fault line is stored at Z0; the block is drawn down to BASE
const BOX = { u0: -2400, u1: 2400, v0: -3200, v1: 3200 };
const STACK = [ // height of each layer's top above the top of the Poleo, colour, name, what it is, where that comes from
  [-190, '#74301f', 'El Cobre Canyon Formation', 'River mud and sand, about 300 million years old. The oldest rock you can see here.', 'The 2007 Canjilon SE report gives at least 111 m. What lies below that is not drawn separately.'],
  [-60, '#c65a33', 'Arroyo del Agua Formation', 'Orange siltstone and sandstone, nearly as old. It makes the red slopes under the cliff.', '130 m, as in the 2007 report.'],
  [-50, '#ece4d2', 'Shinarump and Salitral formations', 'White pebbly sandstone under a thin shale. The Shinarump holds the copper.', 'The report gives up to about 25 m and 7 m. Along this cliff the map leaves room for about 10 m, so I drew that.'],
  [0, '#c79a45', 'Poleo Formation', 'The yellow-brown sandstone that makes the rim of the cliff. This is the bed to match across the fault.', 'The report says up to about 65 m. I drew 50 m.'],
  [120, '#b5837c', 'Petrified Forest and Rock Point formations', 'Soft pink shale and siltstone, last of the Triassic rock.', 'About 30 m in the 2007 report, up to 200 m on the 2005 Cañones map. I drew 120 m, which fits the mapped contacts here.'],
  [160, '#ee9a4d', 'Entrada Sandstone', 'Desert dunes from the Jurassic. Orange at the bottom, yellow at the top.', 'Up to 50 m in the 2007 report. I drew 40 m.'],
  [166, '#6f7674', 'Todilto Formation', 'Thin limestone from a short-lived salty lake.', 'Under 5 m in the 2007 report, about 20 m on the USGS map. Drawn as 6 m.'],
  [206, '#a5301f', 'El Rito Formation', 'Red river gravel and sand laid across the worn-down older beds.', 'About 50 m in the 2007 report. I drew 40 m.'],
  [416, '#a3968e', 'Ritito Conglomerate', 'Gray gravel washed off mountains to the north. It makes the ribbed gray hills.', '60 m in the 2007 report, about 210 m on the USGS map to the south. I drew 210 m on both sides.'],
  [9999, '#efe9da', 'Abiquiu Formation', 'Pale ash-rich sand that filled the sinking basin.', 'Where it appears here depends on how I guessed the layers tilt.']
];
const VIEWS = {
  'Cut face': { cut: -800, pos: [0.3, 0.62, 3.75], at: [0.12, 0.03, 0.5] },
  'Whole block': { cut: -3200, pos: [3.9, 2.7, 5.4], at: [0, -0.15, 0.1] },
  'Facing the cliff': { cut: -3200, pos: [2.3, 0.5, 1.25], at: [-0.35, 0.02, 0.1] },
  'From the knoll': { cut: -3200, pos: [1.38, 0.24, 0.3], at: [0.1, 0.03, -1.9] },
  'From above': { cut: -3200, pos: [0, 8.8, 0.012], at: [0, 0, 0] }
};
const TAGS = [ // u, v, leader, text, moves with the rift side
  ['rim', 34, 'Plateau rim', 0], ['mesa', 34, 'El Puertecito', 0], ['canyon', 30, 'Copper Canyon', 0],
  ['knoll', 40, 'Knoll', 1], ['redwash', 26, 'Red Wash', 1], ['slab', 22, 'Poleo, dropped', 1], ['hills', 26, 'Gravel hills', 1], ['road', 22, 'US 84', 1]
];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ft = m => Math.round(m * 3.28084 / 10) * 10, num = n => n.toLocaleString('en-US');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/* ---------- the ground, the fault and the two bed surfaces ---------- */
const G = window.GROUND, W = G.w, HH = G.h;
const read = (b, f) => { const s = atob(b), a = new Float32Array(W * HH); for (let i = 0; i < a.length; i++) a[i] = f(s.charCodeAt(2 * i) | s.charCodeAt(2 * i + 1) << 8); return a; };
const high = x => 1000 + x / 20;
const ground = read(G.height, high), fault = read(G.fault, x => x / 4 - 8000), bedP = read(G.bedPlateau, high), bedR = read(G.bedRift, high);
function pick(a, u, v) {
  const x = clamp((u - G.u0) / G.r, 0, W - 1.001), y = clamp((v - G.v0) / G.r, 0, HH - 1.001), i = x | 0, j = y | 0, f = x - i, g = y - j, k = j * W + i;
  return (a[k] * (1 - f) + a[k + 1] * f) * (1 - g) + (a[k + W] * (1 - f) + a[k + W + 1] * f) * g;
}
let lift = 0, cut = -800, paint = false, sheet = false, arrows = false, maps = false;
const riftSide = (u, v, z) => pick(fault, u - SLIP.u * (Z0 - z), v - SLIP.v * (Z0 - z)) > 0;
/* What is at this point, with the rift side lifted? null means air. */
function rockAt(u, v, z) {
  const rift = riftSide(u, v, z);
  if (rift) { u += SLIP.u * lift; v += SLIP.v * lift; z -= lift; }
  if (z > pick(ground, u, v) + 0.5) return null;
  const d = z - pick(rift ? bedR : bedP, u, v);
  return { rock: STACK.find(s => d <= s[0]), rift, z };
}

/* ---------- scene ---------- */
const box = $('scene'), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 0.02, 60);
const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true });
gl.setPixelRatio(Math.min(2, devicePixelRatio || 1));
box.prepend(gl.domElement);
gl.domElement.setAttribute('role', 'img');
gl.domElement.setAttribute('aria-label', 'Three-dimensional block of the ground at Red Wash Canyon, cut to show the fault');
const orbit = new THREE.OrbitControls(cam, gl.domElement);
orbit.enableZoom = false; gl.domElement.style.touchAction = 'pan-y'; orbit.maxPolarAngle = 1.6; orbit.minDistance = 0.3; orbit.maxDistance = 16;

const cells = new Uint16Array(W * HH * 4), half = THREE.DataUtils.toHalfFloat;
for (let i = 0; i < W * HH; i++) { cells[4 * i] = half(ground[i] - 1950); cells[4 * i + 1] = half(clamp(fault[i], -900, 900)); cells[4 * i + 2] = half(bedP[i] - 1950); cells[4 * i + 3] = half(bedR[i] - 1950); }
const tex = new THREE.DataTexture(cells, W, HH, THREE.RGBAFormat, THREE.HalfFloatType);
tex.internalFormat = 'RGBA16F'; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
const photo = new THREE.TextureLoader().load('geology-red-wash-canyon/photo.jpg', () => { $('wait').hidden = true; dirty = true; }, undefined, () => { $('wait').textContent = 'The photo did not load, so the ground is painted by rock layer.'; $('paint').click(); });
photo.anisotropy = gl.capabilities.getMaxAnisotropy();
const shared = { cells: { value: tex }, photo: { value: photo }, lift: { value: 0 }, cut: { value: cut }, paint: { value: 0 }, maps: { value: 0 }, sheetmap: { value: null } };
function loadMaps() { if (!shared.sheetmap.value) { shared.sheetmap.value = new THREE.TextureLoader().load('geology-red-wash-canyon/maps.png', () => { dirty = true; }); shared.sheetmap.value.anisotropy = 4; } }
const rgb = h => { const n = parseInt(h.slice(1), 16); return `vec3(${[n >> 16, n >> 8 & 255, n & 255].map(x => (x / 255).toFixed(3)).join()})`; };
const dec = x => x.toFixed(5);
const LIB = `
precision highp float;
uniform sampler2D cells, photo, sheetmap; uniform float lift, cut, paint, maps;
varying vec3 w; // u, v, z in metres, as placed in the scene
const vec2 slip = vec2(${dec(SLIP.u)}, ${dec(SLIP.v)});
vec4 cell(vec2 m) { return texture2D(cells, ((m - vec2(${dec(G.u0)}, ${dec(G.v0)})) / ${dec(G.r)} + 0.5) / vec2(${dec(W)}, ${dec(HH)})); }
float height(vec2 m) { return cell(m).r + 1950.0; }
float across(vec3 p) { return cell(p.xy - slip * (${dec(Z0)} - p.z)).g; }
vec3 home(vec3 p) { return vec3(p.xy + slip * lift, p.z - lift); } // where rift rock sits today
bool outside(vec3 p, float e) { return p.x < ${dec(BOX.u0)} - e || p.x > ${dec(BOX.u1)} + e || p.y < cut - e || p.y > ${dec(BOX.v1)} + e || p.z < ${dec(BASE)} - e; }
vec3 rock(vec3 m, bool rift) {
  vec4 c = cell(m.xy); float d = m.z - 1950.0 - (rift ? c.a : c.b); vec3 k; float a, b;
  ${STACK.map((s, i) => `${i ? 'else ' : ''}${i < STACK.length - 1 ? `if (d < ${dec(s[0])})` : ''} { k = ${rgb(s[1])}; a = ${dec(i ? STACK[i - 1][0] : -900)}; b = ${dec(s[0])}; }`).join('\n  ')}
  if (d > 120.0 && d < 160.0) k = mix(vec3(0.86, 0.40, 0.20), vec3(0.98, 0.86, 0.50), (d - 120.0) / 40.0);
  if (d < -190.0) k *= mix(1.0, 0.55, clamp((-d - 230.0) / 160.0, 0.0, 1.0));
  float px = fwidth(m.z) + 0.001; // metres per pixel, so fine stripes fade out in the distance
  k *= 1.0 - 0.09 * step(0.6, fract(d / 9.0)) * (1.0 - smoothstep(1.0, 3.0, px));
  return k * (1.0 - 0.45 * (1.0 - smoothstep(0.0, 2.5, min(d - a, b - d))) * (1.0 - smoothstep(1.5, 6.0, px)));
}`;
const VERT = `varying vec3 w; void main() { vec4 p = modelMatrix * vec4(position, 1.0); w = vec3(p.x, -p.z, p.y) * 1000.0 + vec3(0.0, 0.0, 1950.0); gl_Position = projectionMatrix * viewMatrix * p; }`;
const paintWith = (frag, extra) => new THREE.ShaderMaterial({ uniforms: Object.assign({}, shared, extra), vertexShader: VERT, fragmentShader: LIB + frag, side: THREE.DoubleSide, extensions: { derivatives: true } });
const add = (g, m) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; scene.add(o); return o; };
const put = (a, n, u, v, z) => { a[3 * n] = u / 1000; a[3 * n + 1] = (z - 1950) / 1000; a[3 * n + 2] = -v / 1000; };
const shape = (p, ix) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1)); return g; };

/* one skin of ground for each side; the rift side's moves */
function skin(a, step, keep) {
  const nu = Math.floor((W - 1) / step) + 1, nv = Math.floor((HH - 1) / step) + 1, p = new Float32Array(nu * nv * 3), ix = [];
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) put(p, j * nu + i, G.u0 + i * step * G.r, G.v0 + j * step * G.r, a[j * step * W + i * step]);
  for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) if (keep(fault[j * step * W + i * step])) { const k = j * nu + i; ix.push(k, k + 1, k + nu, k + 1, k + nu + 1, k + nu); }
  return shape(p, new Uint32Array(ix));
}
const fine = Math.min(innerWidth, innerHeight) < 500 ? 2 : 1;
const GROUND = `
uniform float rift;
void main() {
  if (outside(w, 0.0)) discard;
  float s = across(w); if (rift > 0.5 ? s < 0.0 : s > 0.0) discard;
  vec3 m = rift > 0.5 ? home(w) : w; vec2 e = vec2(12.0, 0.0);
  vec3 n = normalize(vec3(height(m.xy - e) - height(m.xy + e), height(m.xy - e.yx) - height(m.xy + e.yx), 24.0));
  float sun = max(0.0, dot(n, normalize(vec3(0.45, -0.55, 0.75))));
  vec2 at = (m.xy - vec2(${dec(G.u0)}, ${dec(G.v0)})) / vec2(${dec((W - 1) * G.r)}, ${dec((HH - 1) * G.r)});
  vec3 pic = texture2D(photo, at).rgb;
  if (maps > 0.5) { vec4 q = texture2D(sheetmap, at); pic = mix(mix(vec3(dot(pic, vec3(0.33))), pic, 0.35), q.rgb, q.a * 0.85); }
  vec3 k = paint > 0.5 ? rock(vec3(m.xy, height(m.xy) - 0.5), rift > 0.5) * (0.35 + 0.8 * sun) : pic * (0.72 + 0.42 * sun);
  if (paint < 0.5 && lift < 1.0 && abs(s) < 5.0) k = mix(k, vec3(1.0), 0.75);
  gl_FragColor = vec4(k, 1.0);
}`;
const isP = f => f < 90, isR = f => f > -90;
add(skin(ground, fine, isP), paintWith(GROUND, { rift: { value: 0 } }));
const riftGround = add(skin(ground, fine, isR), paintWith(GROUND, { rift: { value: 1 } }));

/* the cut face and sides show whatever rock is behind them */
const side = (u0, v0, u1, v1) => { const p = new Float32Array(12); put(p, 0, u0, v0, BASE); put(p, 1, u1, v1, BASE); put(p, 2, u1, v1, 3000); put(p, 3, u0, v0, 3000); return shape(p, new Uint16Array([0, 1, 2, 0, 2, 3])); };
const WALL = `
uniform float shade;
void main() {
  if (outside(w, 1.0)) discard;
  float s = across(w); bool rift = s > 0.0; vec3 m = rift ? home(w) : w;
  if (m.z > height(m.xy)) { // air: on the cut face only, dash in where the marker bed used to run
    vec4 c = cell(m.xy); if (shade < 1.0 || abs(m.z - 1950.0 - (rift ? c.a : c.b)) > max(4.0, 1.5 * fwidth(w.z)) || fract(w.x / 60.0) > 0.6) discard;
    gl_FragColor = vec4(1.0, 0.85, 0.25, 1.0); return;
  }
  gl_FragColor = vec4(mix(rock(m, rift), vec3(1.0), 1.0 - smoothstep(3.0, 7.0, abs(s))) * shade, 1.0);
}`;
const wall = (g, s) => add(g, paintWith(WALL, { shade: { value: s } }));
const front = wall(side(BOX.u0, 0, BOX.u1, 0), 1);
wall(side(BOX.u0, BOX.v1, BOX.u1, BOX.v1), 0.8); wall(side(BOX.u0, BOX.v0, BOX.u0, BOX.v1), 0.72); wall(side(BOX.u1, BOX.v0, BOX.u1, BOX.v1), 0.86);

/* the fault surface itself, seen only where one side stands clear of the other */
{
  const t = G.trace, p = new Float32Array(t.length * 6), ix = [];
  t.forEach(([u, v], i) => { put(p, 2 * i, u + SLIP.u * (Z0 - BASE), v + SLIP.v * (Z0 - BASE), BASE); put(p, 2 * i + 1, u + SLIP.u * (Z0 - 3000), v + SLIP.v * (Z0 - 3000), 3000); if (i) ix.push(2 * i - 2, 2 * i, 2 * i + 1, 2 * i - 2, 2 * i + 1, 2 * i - 1); });
  add(shape(p, new Uint16Array(ix)), paintWith(`
void main() {
  if (outside(w, 0.0)) discard;
  vec3 m = home(w); bool a = w.z < height(w.xy), b = m.z < height(m.xy); if (a == b) discard;
  gl_FragColor = vec4((a ? rock(w, false) : rock(m, true)) * 0.62, 1.0);
}`));
}

/* the marker bed, carried on through the air where it has worn away */
const SHEET = `
uniform float rift;
void main() {
  if (outside(w, 0.0)) discard;
  float s = across(w); if (rift > 0.5 ? s < 0.0 : s > 0.0) discard;
  vec3 m = rift > 0.5 ? home(w) : w; if (m.z < height(m.xy) + 1.0) discard;
  vec2 g = abs(fract(m.xy / 200.0) - 0.5); float line = step(0.485, max(g.x, g.y));
  gl_FragColor = vec4(rift > 0.5 ? vec3(1.0, 0.90, 0.45) : vec3(0.98, 0.76, 0.25), 0.30 + 0.4 * line + 0.5 * (1.0 - smoothstep(4.0, 9.0, abs(s))));
}`;
const sheets = [[bedP, isP, 0], [bedR, isR, 1]].map(([a, k, r]) => { const m = paintWith(SHEET, { rift: { value: r } }); m.transparent = true; m.depthWrite = false; const o = add(skin(a, 4, f => r ? f > -200 : f < 200), m); o.renderOrder = 3; return o; });

/* sideways slip, to scale */
const arrowSet = new THREE.Group(); scene.add(arrowSet); arrowSet.visible = false;
function arrow(u, v0, v1, z, colour) {
  const len = Math.abs(v1 - v0) / 1000, head = Math.min(0.12, len * 0.5), way = Math.sign(v1 - v0), mat = new THREE.MeshBasicMaterial({ color: colour }), g = new THREE.Group();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, len - head, 12), mat), tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, head, 16), mat);
  rod.position.y = (len - head) / 2; tip.position.y = len - head / 2; g.add(rod, tip);
  g.position.set(u / 1000, (z - 1950) / 1000, -v0 / 1000); g.rotation.x = -way * Math.PI / 2; arrowSet.add(g);
}
arrow(450, 1000, -1000, 2330, '#ffffff'); arrow(1250, -700, -582, 2330, '#ffe14d');
const ARROWTAGS = [[450, 500, 2330, 'Maldonado: 2 km to the southwest', 30], [1250, -640, 2330, 'Liu: 118 m to the northeast', 16]];

/* ---------- labels ---------- */
const labels = $('labels'), vec = new THREE.Vector3();
labels.innerHTML = TAGS.map(t => `<span style="--h:${t[1]}px">${t[2]}</span>`).join('') + ARROWTAGS.map(t => `<span class="hot" style="--h:${t[4]}px">${t[3]}</span>`).join('');
function placeLabels() {
  const w = box.clientWidth, h = box.clientHeight, used = [], floor = $('head').offsetHeight + 24, spots = [];
  if (arrows) ARROWTAGS.forEach((t, i) => spots.push([TAGS.length + i, t[0], t[1], t[2], t[4]]));
  TAGS.forEach((t, i) => { let [u, v] = G.places[t[0]], z = pick(ground, u, v); if (t[3]) { u -= SLIP.u * lift; v -= SLIP.v * lift; z += lift; } spots.push([i, u, v, z, t[1]]); });
  for (const el of labels.children) el.style.visibility = 'hidden';
  const eye = cam.position;
  for (const [i, u, v, z, lead] of spots) {
    if (v < cut || u < BOX.u0 || u > BOX.u1) continue;
    let hid = false; const a = [eye.x * 1000, -eye.z * 1000, eye.y * 1000 + 1950];
    for (let s = 1; s < 60 && !hid; s++) { const f = s / 60, x = u + (a[0] - u) * f, y = v + (a[1] - v) * f, q = z + 25 + (a[2] - z - 25) * f; if (q > 2700) break; if (y > cut && y < BOX.v1 && Math.abs(x) < 2400 && rockAt(x, y, q)) hid = true; }
    if (hid) continue;
    vec.set(u / 1000, (z - 1950) / 1000, -v / 1000).project(cam); if (vec.z > 1) continue;
    const el = labels.children[i], x = (vec.x + 1) / 2 * w, y = (1 - vec.y) / 2 * h, ew = el.offsetWidth, eh = el.offsetHeight, L = x - ew / 2, B = y - lead - eh;
    if (L < 4 || L + ew > w - 60 || B < floor || y > h - 36 || used.some(r => L < r[2] + 4 && L + ew > r[0] - 4 && B < r[3] + 3 && B + eh + lead > r[1] - 3)) continue;
    el.style.transform = `translate(${L}px,${B}px)`; el.style.visibility = 'visible'; used.push([L, B, L + ew, B + eh]);
  }
  const f = Math.atan2(orbit.target.x - cam.position.x, cam.position.z - orbit.target.z) * 180 / Math.PI + 40;
  $('facing').textContent = view === 'From above' && !touched ? 'Northeast is up' : 'Looking ' + ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][(Math.round(f / 45) + 16) % 8];
}

/* ---------- controls ---------- */
let dirty = true, glide = null, view = 'Cut face', touched = false, goal = null;
/* how far apart the two halves of the marker bed are where the fault meets the cut */
function gap() {
  const v = Math.max(cut, -3000); let u = -1500; while (u < 2000 && pick(fault, u, v) < 0) u += 10;
  return pick(bedP, u, v) - (pick(bedR, u + SLIP.u * lift, v + SLIP.v * lift) + lift);
}
function tell() {
  const l = Math.round(lift), g = gap(), a = Math.abs(g), solid = cut >= -1000 && cut <= 400;
  $('lift').value = lift; $('lift').setAttribute('aria-valuetext', `${ft(l)} feet`);
  $('amount').textContent = l < 1 ? 'Today' : `Lifted ${num(ft(l))} ft (${l} m)`;
  $('verdict').textContent = a < 8 ? 'At this cut, the Poleo lines up across the fault.' : `At this cut, the Poleo on the rift side sits ${num(ft(a))} ft (${Math.round(a)} m) too ${g > 0 ? 'low' : 'high'}.`;
  $('caution').textContent = solid ? '' : cut < -1000 ? 'South of Red Wash the bed is buried on the rift side, so this number is mostly a guess.' : 'Out here smaller faults share the movement, so this number is only part of the total.';
  $('cut').value = cut; shared.lift.value = lift; shared.cut.value = cut;
  riftGround.position.set(-SLIP.u * lift / 1000, lift / 1000, SLIP.v * lift / 1000); sheets[1].position.copy(riftGround.position);
  front.position.z = -cut / 1000; for (const s of sheets) s.visible = sheet; arrowSet.visible = arrows; shared.paint.value = paint ? 1 : 0; shared.maps.value = maps ? 1 : 0;
}
const clear = () => { $('pick').hidden = true; mark.visible = false; };
$('lift').oninput = e => { goal = null; lift = +e.target.value; clear(); dirty = true; };
$('cut').oninput = e => { cut = +e.target.value; clear(); dirty = true; };
$('up').onclick = () => { clear(); goal = clamp(lift + gap(), 0, 430); for (let i = 0; i < 6; i++) { const was = lift; lift = goal; goal = clamp(lift + gap(), 0, 430); lift = was; } if (calm) { lift = goal; goal = null; } dirty = true; };
$('down').onclick = () => { clear(); goal = 0; if (calm) { lift = 0; goal = null; } dirty = true; };
const flip = (id, f) => { $(id).onclick = () => { const on = f(); $(id).setAttribute('aria-pressed', on); dirty = true; }; };
flip('paint', () => { paint = !paint; if (paint && maps) $('maps').click(); return paint; }); flip('maps', () => { maps = !maps; if (maps) { loadMaps(); if (paint) $('paint').click(); } return maps; }); flip('sheet', () => sheet = !sheet); flip('arrows', () => { arrows = !arrows; if (arrows) look('Whole block'); return arrows; });
$('marks').innerHTML = [[165, 270, 'Claude’s reading'], [213, 213, '700 ft'], [355, 355, 'Liu, 355 m']].map(([a, b, t], i) => `<i class="m${i}" style="left:${a / 430 * 100}%;width:${(b - a) / 430 * 100}%"></i><b class="m${i}" style="left:${(a + b) / 860 * 100}%">${t}</b>`).join('');
$('marks').onclick = e => { const b = e.target.closest('b'); if (b) { goal = [220, 213, 355][+b.className[1]]; clear(); dirty = true; } };
$('views').innerHTML = Object.keys(VIEWS).map(n => `<button data-v="${n}">${n}</button>`).join('');
function look(name, jump) {
  const w = VIEWS[name]; view = name; touched = false; cut = w.cut; clear(); dirty = true;
  const at = new THREE.Vector3(...w.at), p = new THREE.Vector3(...w.pos);
  if (name !== 'From the knoll') p.sub(at).multiplyScalar(Math.max(1, 1.5 / Math.max(0.5, cam.aspect))).add(at);
  if (jump || calm) { cam.position.copy(p); orbit.target.copy(at); orbit.update(); glide = null; } else glide = { p, at, n: 0 };
}
$('views').onclick = e => { const b = e.target.closest('button'); if (b) look(b.dataset.v); };
const zoom = f => { glide = null; touched = true; const d = cam.position.clone().sub(orbit.target); d.setLength(clamp(d.length() * f, 0.3, 16)); cam.position.copy(orbit.target).add(d); orbit.update(); dirty = true; };
$('in').onclick = () => zoom(0.75); $('out').onclick = () => zoom(1.33);
orbit.addEventListener('change', () => { dirty = true; });

/* ---------- click a rock ---------- */
const mark = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff', depthTest: false }));
mark.visible = false; mark.renderOrder = 9; scene.add(mark);
const ray = new THREE.Raycaster(); let down = null;
gl.domElement.addEventListener('pointerdown', e => { glide = null; touched = true; down = [e.clientX, e.clientY]; });
gl.domElement.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const b = box.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: 1 - (e.clientY - b.top) / b.height * 2 }, cam);
  const o = ray.ray.origin, d = ray.ray.direction;
  for (let t = 0; t < 16; t += 0.004) {
    const u = (o.x + d.x * t) * 1000, v = -(o.z + d.z * t) * 1000, z = (o.y + d.y * t) * 1000 + 1950;
    if (u < BOX.u0 || u > BOX.u1 || v < cut || v > BOX.v1 || z < BASE || z > 2900) continue;
    const r = rockAt(u, v, z); if (!r) continue;
    $('pick').innerHTML = `<b>${r.rock[2]}</b>${r.rock[3]} <i>${r.rock[4]}</i><br>${r.rift ? 'Rift side' : 'Plateau side'}, ${num(ft(r.z))} ft (${num(Math.round(r.z))} m) today. The model says this rock; look at the photo to judge it.<button aria-label="Close">✕</button>`;
    $('pick').hidden = false; mark.position.set(u / 1000, (z - 1950) / 1000, -v / 1000); mark.visible = true; dirty = true; return;
  }
  clear(); dirty = true;
});
$('pick').onclick = e => { if (e.target.closest('button')) { clear(); dirty = true; } };

/* ---------- run ---------- */
function size() {
  const w = box.clientWidth, h = box.clientHeight; gl.setSize(w, h, false); gl.domElement.style.width = w + 'px'; gl.domElement.style.height = h + 'px';
  cam.aspect = w / h; cam.updateProjectionMatrix(); dirty = true; if (!touched) { const c = cut; look(view, true); cut = c; }
}
let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (goal !== null) { const s = 110 * dt, d = goal - lift; if (Math.abs(d) <= s) { lift = goal; goal = null; } else lift += Math.sign(d) * s; dirty = true; }
  if (glide) { glide.n += dt; const f = 1 - Math.exp(-5 * dt); cam.position.lerp(glide.p, f); orbit.target.lerp(glide.at, f); orbit.update(); dirty = true; if (glide.n > 1.6) glide = null; }
  if (dirty) { dirty = false; tell(); gl.render(scene, cam); placeLabels(); }
}
const hot = window.claude?.hot;
function start(d) {
  look('Cut face', true); if (d && typeof d.lift === 'number') { lift = d.lift; cut = d.cut; }
  const c = cut; size(); cut = c; new ResizeObserver(size).observe(box);
  window.lab = { look, set: (l, c) => { lift = l; if (c !== undefined) cut = c; dirty = true; }, idle: () => !glide && goal === null && !dirty, rockAt, gap }; // for testing
  requestAnimationFrame(frame);
}
hot?.snapshot(() => ({ lift, cut }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
