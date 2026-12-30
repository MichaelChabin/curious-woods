/* Diablo volcano: the geological model.
   Everything is in metres. u = east, v = north, measured from 35.8090 N, 106.1415 W. z = elevation.
   P holds the numbers a geologist may want to change. Change DEFAULTS to correct the model for everyone. */
const DEFAULTS = {
  ground: 1860,   // valley floor before the eruption: base of the outer tephra on the map, read off USGS elevations
  len: 1490,      // maar, north to south, from the mapped outline at USGS scale
  wid: 930,       // maar, east to west, same
  north: 50,      // where the maar's centre sits, north of the origin
  depth: 200,     // crater depth below the old valley floor
  cone: 150,      // cinder cone summit above the old valley floor
  lakeR: 360,     // lava lake, east-west radius (north-south is 0.65 of this)
  lakeD: 190      // lava lake depth
};
const P = { ...DEFAULTS };
const HALF = 2200, N = 276, BASE = 1350, STEP = 2 * HALF / (N - 1);
const EAST = 35, CONE = [45, 82], LAKE = [35, -360], OLD = [-900, -20, 420, 125];
const SHAPE = { ew: 0.75, ns: 1.32, top: 135, lake: 0.65 }; // cone stretch, cone crater rim radius, lake stretch
const RIM = 28, TAN = Math.tan(31 * Math.PI / 180);

const DEM = (() => {
  const s = atob(window.TERRAIN), a = new Float32Array(N * N);
  for (let i = 0; i < a.length; i++) a[i] = 1600 + (s.charCodeAt(2 * i) | s.charCodeAt(2 * i + 1) << 8) / 20;
  return a;
})();
function today(u, v) {
  const x = Math.min(N - 1.001, Math.max(0, (u + HALF) / STEP)), y = Math.min(N - 1.001, Math.max(0, (v + HALF) / STEP));
  const i = x | 0, j = y | 0, f = x - i, g = y - j, k = j * N + i;
  return (DEM[k] * (1 - f) + DEM[k + 1] * f) * (1 - g) + (DEM[k + N] * (1 - f) + DEM[k + N + 1] * f) * g;
}

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const part = (T, a, b) => { const x = clamp((T - a) / (b - a)); return x * x * (3 - 2 * x); };
const lin = (T, a, b) => clamp((T - a) / (b - a));

/* How long the lake takes to freeze, losing heat by conduction from top and bottom.
   Standard Stefan solution: thickness = 2 * 0.9 * sqrt(diffusivity * time). */
const YEAR = 3.156e7, KAPPA = 6e-7;
const freezeYears = () => ((P.lakeD / 2) / 1.8) ** 2 / KAPPA / YEAR;

/* k: how far each process has got at story time T (0 to 6). */
let k = {};
function setTime(T) {
  k = {
    T,
    rise: lin(T, 0.1, 1),
    dig: part(T, 1, 1.75), fill: part(T, 1.25, 2),
    cone: part(T, 2, 2.95),
    moat: part(T, 3, 3.7), flow: part(T, 3.55, 3.95),
    lake: part(T, 4, 4.25), cool: lin(T, 4.25, 4.95),
    cap: part(T, 5, 5.12), cut: lin(T, 5.15, 5.97)
  };
  k.front = P.lakeD / 2 * Math.sqrt(k.cool) * 1.02;
  k.base = P.ground + 110 - 300 * k.cut;
  k.level = P.ground + RIM - 3;
}

/* Fills s with every surface at one point on the map. */
const s = {};
function at(u, v) {
  const G = P.ground, a = P.wid / 2, b = P.len / 2;
  const dem = s.dem = today(u, v);
  const r = s.r = Math.hypot((u - EAST) / a, (v - P.north) / b);
  s.inside = r < 1;
  s.dl = Math.hypot(u - LAKE[0], (v - LAKE[1]) / SHAPE.lake) / P.lakeR;
  const q = Math.hypot(u - OLD[0], v - OLD[1]) / OLD[2];
  s.g0 = q < 1 ? G - OLD[3] * (1 - q * q) : G;
  // crater, tuff ring and the tephra that lines them
  const w = 0.3 + 0.7 * k.dig, rr = r / w;
  if (rr < 1) {
    s.crater = G + RIM * k.dig - (P.depth + RIM) * k.dig * (1 - rr ** 5);
    s.t1 = s.crater + (45 + 75 * rr * rr) * (1 - rr ** 6) * k.fill * P.depth / 200;
    // the bank of tephra mapped along the butte's west side
    const m = Math.hypot((u + 235) / 105, (v - 105) / 240);
    if (m < 1.5) s.t1 = Math.max(s.t1, s.crater + (G + 58 - 60 * m ** 4 - s.crater) * k.fill);
  } else {
    s.crater = Math.min(s.g0, G);
s.t1 = s.g0 + (G + 3 + RIM * Math.exp(-(rr - 1) * a / 230) - s.g0) * (q < 1 ? k.fill : k.dig);
  }
  let top = s.t1;
  // cinder cone
  const d = Math.hypot((u - CONE[0]) / SHAPE.ew, (v - CONE[1]) / SHAPE.ns);
  const summit = G - P.depth + 20 + (P.cone + P.depth - 20) * k.cone;
  s.t2 = k.cone > 0 && s.inside && v > -310 + 0.7 * Math.max(0, -u - 60) ? Math.max(top, summit - TAN * Math.max(d - SHAPE.top, 0) - 30 * Math.max(0, 1 - d / 90)) : top;
  top = s.t2;
  // lava moat, and the flow that got out to the south
  const lv = G - P.depth + 30 + (k.level - (G - P.depth + 30)) * k.moat;
  s.t3 = k.moat > 0 && s.inside ? Math.max(top, lv) : top;
  const sr = P.north - b, reach = sr - 40 - 850 * k.flow, side = 1 - ((u - 30) / 260) ** 2;
  if (k.flow > 0 && r >= 0.97 && v < sr + 120 && v > reach && side > 0) s.t3 = Math.max(s.t3, s.t2 + 11 * Math.min(1, 3 * side, (v - reach) / 60));
  top = s.t3;
  // lava lake, funnel shaped, set through everything before it
  s.lakeBottom = k.level - P.lakeD * k.lake * (1 - Math.min(1, s.dl) ** 1.5);
  s.inLake = k.lake > 0 && s.dl < 1;
  if (s.inLake) top = Math.max(s.t3 * (1 - k.lake) + k.level * k.lake, k.level * k.lake);
  s.t4 = top;
  // later lavas on the mesas, then erosion down to today's ground
  s.t5 = top;
  if (k.cap > 0) {
    const mesa = !s.inside && v < 1600 - 1.088 * (u + 2000);
    const want = Math.max(top, dem, mesa ? G + 40 : 0);
    s.t5 = top + (want - top) * k.cap;
  }
  s.top = k.cut > 0 ? Math.max(Math.min(dem, s.t5), Math.min(s.t5, k.base + 0.02 * (0.55 * u - 0.83 * v))) : s.t5;
  s.water = 0;
  if (q < 1 && k.fill < 0.35 && G - 35 > s.top) { s.water = 1; s.top = G - 35; }
  return s.top;
}

/* Which rock is at elevation z? Call at(u, v) first. */
function rock(u, v, z) {
  const G = P.ground, L = LAKE;
  if (z > s.top + 0.01) return 'air';
  if (s.water && z > s.g0) return 'water';
  if (z > s.t4 + 0.01) return s.inside ? (s.inLake && v < -420 ? 'gravel' : s.t2 > s.t3 - 1 && v > -330 ? 'cone' : 'moat') : 'cap';
  if (k.cap > 0.5 && z > s.top - 2 && z > k.level - 8 && Math.hypot((u + 88) / 52, (v + 466) / 26) < 1) return 'gravel'; // the mapped patch
  if (s.inLake && z > s.lakeBottom) {
    const solid = k.cool > 0 && Math.min(k.level - z, z - s.lakeBottom) < k.front;
    return solid || k.cool >= 1 ? 'lake' : 'magma';
  }
  // feeders: thin sheets below the vents
  if (Math.abs(v - CONE[1]) < 9 && Math.abs(u - CONE[0]) < 250 && z < Math.min(s.crater, BASE + (G - 150 - BASE) * k.rise)) return k.T < 3.95 ? 'magma' : 'feeder';
  if (k.T > 3 && Math.abs(v - L[1]) < 9 && Math.abs(u - L[0]) < 250 && z < Math.min(s.crater, s.inLake ? s.lakeBottom : 1e9)) return k.T < 4.9 ? 'magma' : 'feeder';
  if (z > s.t2 + 0.01) return s.inside ? (k.moat < 1 && z > s.t3 - 14 ? 'magma' : 'moat') : 'flow';
  if (z > s.t1 + 0.01) return 'cone';
  if (z > s.crater + 0.01) return s.inside ? 'tephra' : 'outer';
  // broken-up rock under the crater
  if (k.dig > 0 && s.r < (0.62 - 0.5 * clamp((s.crater - z) / 420)) * k.dig && z > BASE + 60) return 'pipe';
  if (z > G - 6) return 'ancha';
  if (z < G - 35 && k.T < 5) {
    const dry = part(k.T, 1.6, 2.3) * 1.15 * (1 - part(k.T, 4, 4.8)); // used up near the vent, then seeps back
    if (s.r > dry * (1 - 0.5 * clamp((G - z) / 450)) || dry === 0) return 'wet';
  }
  return 'tesuque';
}

/* Which unit Kempter and Goff mapped here, if any. */
const MAP_ROCK = [null, 'moat', 'cone', 'tephra', 'cap'];
function mapped(u, v) {
  const M = window.MAPPED, i = Math.round((u - M.u0) / 10), j = Math.round((v - M.v0) / 10);
  return i < 0 || i >= M.w || j < 0 ? null : MAP_ROCK[+(M.cells[j * M.w + i] || 0)];
}
