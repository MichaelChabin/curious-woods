"""Molten to black: equirectangular textures for the Curious Woods globe.

Two kinds of output:
  cooling-order.png   one grayscale 2:1 map. Dark = cools first (crust forms early), light = cools last
                      (stays molten longest). The engine thresholds it by age: crust where value < t(age).
                      Seamless east-west (built from 3-D noise on the sphere, so no seam and no pole pinch).
  cracks.png          grayscale: the lines between crust plates, for the glow of lava in the cracks.
  molten-NNNN.png     baked keyframes at 4600, 4550, 4500, 4450, 4400 Ma, to look at.
"""
import numpy as np
from PIL import Image

W, H = 2048, 1024
rng = np.random.default_rng(7)

# --- directions on the sphere for every pixel (no seam, no pinch) ---
lon = (np.arange(W) + 0.5) / W * 2 * np.pi - np.pi
lat = np.pi / 2 - (np.arange(H) + 0.5) / H * np.pi
LON, LAT = np.meshgrid(lon, lat)
X = np.cos(LAT) * np.cos(LON); Y = np.cos(LAT) * np.sin(LON); Z = np.sin(LAT)
P = np.stack([X, Y, Z], -1)  # H,W,3

def value_noise3(p, freq, seed):
    """Smooth value noise on 3-D points, frequency `freq` cells per unit."""
    r = np.random.default_rng(seed)
    q = p * freq + 100.0
    i = np.floor(q).astype(np.int64); f = q - i
    f = f * f * (3 - 2 * f)
    def h(ix, iy, iz):
        n = (ix * 73856093) ^ (iy * 19349663) ^ (iz * 83492791) ^ (seed * 2654435761)
        n = (n ^ (n >> 13)) * 1274126177
        return ((n ^ (n >> 16)) & 0xFFFFFF) / 0xFFFFFF
    ix, iy, iz = i[..., 0], i[..., 1], i[..., 2]
    fx, fy, fz = f[..., 0], f[..., 1], f[..., 2]
    c = [[[h(ix + a, iy + b, iz + d) for d in (0, 1)] for b in (0, 1)] for a in (0, 1)]
    lx = lambda a, b: a * (1 - fx) + b * fx
    ly = lambda a, b: a * (1 - fy) + b * fy
    lz = lambda a, b: a * (1 - fz) + b * fz
    return lz(ly(lx(c[0][0][0], c[1][0][0]), lx(c[0][1][0], c[1][1][0])),
              ly(lx(c[0][0][1], c[1][0][1]), lx(c[0][1][1], c[1][1][1])))

def fbm(p, octaves=6, base=2.0, seed=1, gain=0.5):
    v = np.zeros(p.shape[:-1]); amp = 1.0; freq = base; tot = 0
    for o in range(octaves):
        v += amp * value_noise3(p, freq, seed + o); tot += amp
        amp *= gain; freq *= 2.1
    return v / tot

# --- plates: cells on the sphere (Voronoi of random points), the crust's first rafts ---
N_CELLS = 90
pts = rng.normal(size=(N_CELLS, 3)); pts /= np.linalg.norm(pts, axis=1, keepdims=True)
warp = (fbm(P, 4, 3.0, seed=40) - 0.5) * 0.35
Pw = P + np.stack([warp, np.roll(warp, 300, 1), np.roll(warp, 600, 1)], -1)
Pw /= np.linalg.norm(Pw, axis=-1, keepdims=True)
d = np.einsum('hwc,nc->hwn', Pw, pts)           # cosine similarity to each seed
order = np.argsort(-d, axis=-1)
d1 = np.take_along_axis(d, order[..., :1], -1)[..., 0]
d2 = np.take_along_axis(d, order[..., 1:2], -1)[..., 0]
cell = order[..., 0]
edge = d1 - d2                                   # 0 at a boundary between cells
cracks = np.clip(1 - edge / 0.06, 0, 1) ** 1.5   # bright on the cell borders

# --- cooling order: each raft gets a birth time, with noise inside it so rafts grow from a centre ---
birth = rng.random(N_CELLS)
cool = birth[cell] * 0.7 + fbm(P, 6, 5.0, seed=9) * 0.45 + cracks * 0.35
cool = (cool - cool.min()) / (cool.max() - cool.min())

def save_gray(a, name):
    Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(name)

save_gray(cool, 'cooling-order.png')
save_gray(cracks, 'cracks.png')

# --- palette (CW's globe: MAGMA #6e2410, MAGMA_GLOW #b8471c; BLACK the crust) ---
def hexc(s): return np.array([int(s[i:i+2], 16) for i in (1, 3, 5)]) / 255
MAGMA, GLOW, HOT = hexc('#6e2410'), hexc('#b8471c'), hexc('#f0a040')
CRUST, CRUST_LIGHT = hexc('#141010'), hexc('#2a2320')

def bake(age):
    """age in Ma, 4600 all molten → 4400 all crust."""
    t = (4600 - age) / 200.0                      # 0 molten, 1 crusted
    thresh = t * 1.15 - 0.05
    solid = np.clip((thresh - cool) / 0.08, 0, 1)  # soft edge between crust and melt
    # molten surface: convection cells, brighter in the swirl
    swirl = fbm(P, 5, 8.0, seed=21)
    melt = MAGMA[None, None] * (1 - swirl[..., None]) + GLOW[None, None] * swirl[..., None]
    melt = melt + HOT[None, None] * np.clip(swirl - 0.62, 0, 1)[..., None] * 1.6
    # crust: nearly black basalt, faint texture
    grain = fbm(P, 6, 12.0, seed=33)
    crust = CRUST[None, None] * (1 - grain[..., None]) + CRUST_LIGHT[None, None] * grain[..., None]
    # cracks glow where crust is young; they dim as the whole thing cools
    glow_strength = (1 - t) ** 1.3 * 0.9 + 0.05
    crust = crust + GLOW[None, None] * (cracks * glow_strength)[..., None]
    img = melt * (1 - solid[..., None]) + crust * solid[..., None]
    return np.clip(img, 0, 1)

for age in (4600, 4550, 4500, 4450, 4400):
    Image.fromarray((bake(age) * 255).astype(np.uint8)).save(f'molten-{age}.png')
print('done')
