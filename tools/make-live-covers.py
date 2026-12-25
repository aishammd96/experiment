"""Cuts the moving parts out of the homepage covers and the Lay of the Land lead picture, for live-covers.js.
Run it again whenever one of those pictures changes: python3 tools/make-live-covers.py  (needs pillow numpy scipy opencv-python-headless)
Writes one sheet per cover to assets/covers/ and prints the PARTS table to paste into live-covers.js.
Each part is kept twice: the part itself, and a patch of background that hides it until it moves. Units are the cover at 1920 wide."""
import json, numpy as np, cv2
from PIL import Image
from scipy import ndimage as nd
W, H = 1920, 1168

def load(name, h=1168):
    global H; H = h
    return np.asarray(Image.open(f"assets/{name}.webp").convert("RGB").resize((W, H), Image.LANCZOS)).copy()
def soft(mask): return (np.clip(cv2.GaussianBlur(mask.astype(np.float32), (0, 0), .8), 0, 1) * 255).astype(np.uint8)
def box(mask, pad=3):
    y, x = np.where(mask); return max(0, x.min()-pad), max(0, y.min()-pad), min(W, x.max()+1+pad), min(H, y.max()+1+pad)
def biggest(mask):
    l, k = nd.label(mask); return l == 1 + np.argmax(nd.sum(mask, l, range(1, k+1)))
def off(a, colour, t): return np.abs(a.astype(int) - np.array(colour)).sum(2) > t
def window(x0, y0, x1, y1): m = np.zeros((H, W), bool); m[y0:y1, x0:x1] = True; return m

def sheet(name, parts, a=None):
    """parts: [key, mask, behind (whole picture without the part), art (whole picture, default the cover)]"""
    a = load(name) if a is None else a; tiles, table, x, y, row = [], [], 0, 0, 0
    for key, mask, behind, *art in parts:
        x0, y0, x1, y1 = box(mask, 12); w, h = x1-x0, y1-y0
        src = art[0] if art else a
        cut = np.dstack([src, soft(mask)])[y0:y1, x0:x1]
        hide = np.dstack([behind, soft(nd.binary_dilation(mask, iterations=8))])[y0:y1, x0:x1]
        spots = []
        for t in (cut, hide):
            if x + w > 2000: x, y, row = 0, y+row+4, 0
            tiles.append((t, x, y)); spots += [x, y]; x += w+4; row = max(row, h)
        table.append([key, x0, y0, w, h, *spots])
    out = Image.new("RGBA", (max(t.shape[1]+x for t, x, _ in tiles), y+row))
    for t, tx, ty in tiles: out.paste(Image.fromarray(t, "RGBA"), (tx, ty))
    out.save(f"assets/covers/{name}.webp", quality=92, alpha_quality=95, method=6, exact=True)
    print(f'  "{name}": ' + json.dumps(table, separators=(",", ":"), default=int) + ",")

# Lay of the Land: the question, then the numbers
a = load("map-cover"); coral = a[5, 5]
bubble = nd.binary_fill_holes(biggest(off(a, coral, 40) & window(280, 80, 1320, 320)))
clean = a.copy(); clean[nd.binary_dilation(bubble, iterations=5)] = np.median(a[20:80, 200:1300], (0, 1))
pins = []; yy, xx = np.mgrid[:H, :W]
for n, cx, cy in [(1,657,818),(2,680,1032),(3,842,682),(4,794,849),(5,483,1005),(6,598,1180),(7,1172,646)]:
    near = window(cx-46, max(0, cy-46), cx+46, min(H, cy+46)); butter = (np.abs(a.astype(int)-[251,238,195]).sum(2) < 60) & near
    if n != 6:
        x0, y0, x1, y1 = box(biggest(butter), 0); cx, cy = (x0+x1)/2, (y0+y1)/2
    pins.append((n, (xx-cx)**2 + (yy-cy)**2 < 31.5**2))
hole = np.any([nd.binary_dilation(m, iterations=6) for _, m in pins], 0)
clean = cv2.inpaint(clean, hole.astype(np.uint8), 7, cv2.INPAINT_TELEA)
sheet("map-cover", [["bubble", bubble, clean]] + [["pin", m, clean] for _, m in pins])

# AI Readiness: the two cards. The ground is a gradient with grain, so it is fitted and the grain is copied from beside it
a = load("guidance-cover-9"); parts = []
ground = (a[..., 2] > a[..., 0]*1.9) & ~nd.binary_dilation((a[..., 0] > 120), iterations=26)
u, v = xx/W-.5, yy/H-.5; T = np.stack([u**i*v**j for i in range(5) for j in range(5-i)], -1)
flat = np.zeros_like(a, float); pick = np.where(ground.ravel())[0][::37]
for c in range(3): flat[..., c] = T @ np.linalg.lstsq(T.reshape(-1, T.shape[-1])[pick], a[..., c].ravel()[pick].astype(float), rcond=None)[0]
grain = (a - flat)[40:240, 40:380]; grain = np.where(np.abs(grain) > 25, 0, grain); grain -= grain.mean((0, 1))
g = np.tile(np.concatenate([np.concatenate([grain, grain[:, ::-1]], 1), np.concatenate([grain[::-1], grain[::-1, ::-1]], 1)], 0), (4, 4, 1))[:H, :W]
behind = np.clip(flat + g, 0, 255).astype(np.uint8)
for key, w in (("yes", window(60, 480, 620, 1000)), ("no", window(1300, 480, 1900, 1000))):
    card = nd.binary_fill_holes(biggest((a[..., 0] > 170) & w)); parts.append([key, nd.binary_dilation(card, iterations=13), behind])
sheet("guidance-cover-9", parts)

# How I Vibe Coded This Site: the pieces of the page on the board
a = load("vibe-cover"); parts = []
for key, x0, y0, x1, y1 in (("piece", 632, 420, 1115, 564), ("piece", 800, 585, 986, 655), ("piece", 632, 696, 860, 792), ("piece", 1134, 455, 1470, 813)):
    w = window(x0, y0, x1, y1); m = biggest(nd.binary_fill_holes(off(a, [255, 255, 255], 60) & w))
    b = a.copy(); b[nd.binary_dilation(m, iterations=7)] = np.median(a[nd.binary_dilation(m, iterations=9) & ~nd.binary_dilation(m, iterations=5)], 0); parts.append([key, m, b])
sheet("vibe-cover", parts)

# Kindex: the three phones. The middle one overlaps the others, so what it hides is filled in for the moment it moves
a = load("kindex-cover"); coral = a[5, 5]; phones = nd.binary_fill_holes(biggest(off(a, coral, 60) & window(573, 100, 1900, 1100)))
m = np.zeros((H, W), np.uint8); X0, Y0, X1, Y1, r = 999, 350, 1390, 1035, 62
def rounded(x0, y0, x1, y1, r):
    m = np.zeros((H, W), np.uint8); cv2.rectangle(m, (x0+r, y0), (x1-r, y1), 1, -1); cv2.rectangle(m, (x0, y0+r), (x1, y1-r), 1, -1)
    for cx in (x0+r, x1-r):
        for cy in (y0+r, y1-r): cv2.circle(m, (cx, cy), r, 1, -1)
    return m > 0
mid = (rounded(X0, Y0, X1, Y1, r) | rounded(X0+18, Y0+22, X1+18, Y1+22, r)) & phones
b = np.zeros_like(a) + np.median(a[10:80, 700:1800], (0, 1)).astype(np.uint8)
wanda = nd.binary_dilation(biggest(off(a, coral, 60) & window(0, 100, 572, H)), iterations=1); b[wanda] = a[wanda]; parts = []
for w in (window(560, 0, 1200, H), window(1200, 0, W, H)):
    side = biggest(nd.binary_opening(phones & ~nd.binary_dilation(mid, iterations=4) & w, iterations=8)); pts = cv2.findNonZero(side.astype(np.uint8)); hull = np.zeros((H, W), np.uint8); cv2.fillConvexPoly(hull, cv2.convexHull(pts), 1)
    side = (phones & ~mid & (hull > 0)) | side; gap = (hull > 0) & nd.binary_dilation(mid, iterations=5); art = cv2.inpaint(a, (gap | (hull == 0)).astype(np.uint8) & nd.binary_dilation(gap, iterations=4).astype(np.uint8), 5, cv2.INPAINT_TELEA)
    parts.append(["phone", side | gap, b, art])
sheet("kindex-cover", parts + [["phone", mid, b]])

# The Lay of the Land page's lead picture: the line from the name to its place
a = load("map-case/hero", 1200); s = .96; line = np.zeros((H, W), np.uint8); cv2.line(line, (int(481*s), int(733.5*s)), (int(1240*s), int(727*s)), 1, 9)
dot = (np.mgrid[:W, :H][0].T - 1240*s)**2 + (np.mgrid[:W, :H][1].T - 727*s)**2 < (16.5*s)**2
line = (line > 0) & ~dot; gone = nd.binary_dilation(line | dot, iterations=2); b = cv2.inpaint(a, gone.astype(np.uint8), 5, cv2.INPAINT_TELEA)
sheet("map-line", [["line", line, b], ["dot", dot, b]], a)
