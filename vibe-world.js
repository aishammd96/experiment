/* The 3D shapes behind the hero on vibe-coding.html. Everything is built from simple shapes in code, in the site's own colours.
   vibe-hero.js decides what happens; this file knows how things look and move. */
import * as T from "./assets/vendor/three-0.160.1.module.min.js";
export { T };

export const C = { navy: 0x1b3374, coral: 0xee6a5c, coralDeep: 0xc14538, butter: 0xfbeec3, yellow: 0xf6d77a, cream: 0xfbfaf7, white: 0xffffff, sky: 0xcfdcf7, blue: 0x7fa4e8, pink: 0xf9cfc9 };
const TAU = Math.PI * 2;

/* two flat tones, like the drawings on the rest of the site */
const ramp = new T.DataTexture(new Uint8Array([120, 255]), 2, 1, T.RedFormat);
ramp.minFilter = ramp.magFilter = T.NearestFilter; ramp.needsUpdate = true;
const mats = {};
export const mat = (c) => mats[c] || (mats[c] = new T.MeshToonMaterial({ color: c, gradientMap: ramp }));
const ink = new T.MeshBasicMaterial({ color: C.navy, side: T.BackSide });

/* an outline is the same shape pushed outwards and seen from the inside */
function hull(geo, t) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone(), p = g.attributes.position, n = g.attributes.normal, at = new Map();
  const key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 1e3)).join();
  for (let i = 0; i < p.count; i++) {
    const k = key(i), v = new T.Vector3().fromBufferAttribute(n, i), list = at.get(k) || at.set(k, []).get(k);
    if (!list.some((o) => o.dot(v) > 0.995)) list.push(v);
  }
  for (const list of at.values()) {
    const d = list.reduce((a, v) => a.add(v), new T.Vector3());
    if (d.length() < 0.01) d.copy(list[0]); d.normalize();
    list.push(d.multiplyScalar(Math.min(1.8, 1 / Math.max(0.3, Math.min(...list.map((v) => v.dot(d)))))));
  }
  const keys = []; for (let i = 0; i < p.count; i++) keys.push(key(i));
  keys.forEach((k, i) => { const l = at.get(k), d = l[l.length - 1]; p.setXYZ(i, p.getX(i) + d.x * t, p.getY(i) + d.y * t, p.getZ(i) + d.z * t); });
  return g;
}
export function solid(geo, color, line = 0.045) {
  const m = new T.Mesh(geo, typeof color === "number" ? mat(color) : color);
  m.castShadow = true;
  if (line) m.add(new T.Mesh(hull(geo, line), ink));
  return m;
}
export const put = (m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
export const box = (w, h, d, c, line) => solid(new T.BoxGeometry(w, h, d), c, line);
export const ball = (r, c, sx = 1, sy = 1, sz = 1, line) => solid(new T.SphereGeometry(r, 28, 18).scale(sx, sy, sz), c, line);
export const tube = (r1, r2, h, c, line, seg = 28) => solid(new T.CylinderGeometry(r1, r2, h, seg), c, line);
export const pill = (r, h, c, line) => solid(new T.CapsuleGeometry(r, h, 8, 18), c, line);
function rounded(w, h, r) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export const slab = (w, h, d, r, c, line) => solid(new T.ExtrudeGeometry(rounded(w, h, r), { depth: d, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -d / 2), c, line);
const cut = (points, d, c, line) => { const s = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y))); return solid(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), c, line); };

/* a flat picture painted on a canvas, for words and faces */
export function paint(w, h, draw, scale = 160) {
  const c = document.createElement("canvas"); c.width = w * scale; c.height = h * scale;
  const x = c.getContext("2d"), tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex, transparent: true }));
  m.redraw = (f = draw) => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.scale(scale, scale); x.lineCap = x.lineJoin = "round"; f(x, w, h); tex.needsUpdate = true; };
  m.redraw(); return m;
}
export const SERIF = '"Cormorant Garamond",Georgia,serif', SANS = 'Inter,system-ui,sans-serif', hex = (n) => "#" + n.toString(16).padStart(6, "0");
export function words(text, size, { w, h, font = SERIF, weight = 600, color = C.navy, align = "center", lead = 1.12 } = {}) {
  const lines = text.split("\n"); h = h || lines.length * size * lead + size * 0.3;
  return paint(w, h, (x) => { x.fillStyle = hex(color); x.font = `${weight} ${size}px ${font}`; x.textAlign = align; x.textBaseline = "middle"; lines.forEach((l, i) => x.fillText(l, align === "center" ? w / 2 : 0, h / 2 + (i - (lines.length - 1) / 2) * size * lead)); });
}
const loader = new T.TextureLoader();
export const picture = (url) => loader.loadAsync(url).then((t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; });

/* ── movement ── */
const jobs = new Set();
export const ease = { out: (t) => 1 - Math.pow(1 - t, 3), io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), back: (t) => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2), in: (t) => t * t, line: (t) => t };
export const still = { on: false };
/* run f from 0 to 1. With motion off it goes straight to the end. */
export function move(sec, f, e = ease.out, wait = 0) {
  return new Promise((done) => {
    if (still.on) { f(1); return done(true); }
    const j = { t: -wait, sec, f, e, done }; jobs.add(j); if (!wait) f(0);
  });
}
export function step(dt) {
  for (const j of [...jobs]) { j.t += dt; if (j.t < 0) continue; const k = Math.min(1, j.t / j.sec); j.f(j.e(k)); if (k === 1) { jobs.delete(j); j.done(true); } }
}
export function finish() { for (const j of [...jobs]) { j.f(1); jobs.delete(j); j.done(true); } }
export const pop = (o, s = 1, wait = 0, sec = 0.6) => { o.visible = true; o.scale.setScalar(0.001); return move(sec, (k) => o.scale.setScalar(Math.max(0.001, k * s)), ease.back, wait); };
const lerp = T.MathUtils.lerp;

/* ── Ora ── */
export function makeOra() {
  const g = new T.Group(), body = new T.Group(), head = new T.Group(), tail = new T.Group(), L = 0.035; g.add(body);
  body.add(put(ball(0.56, C.navy, 0.95, 0.9, 1.45, L), 0, 0.95, 0));
  body.add(put(ball(0.4, C.white, 0.98, 1.25, 0.8, 0), 0, 0.86, 0.6));
  for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * 2.4; body.add(put(solid(new T.ConeGeometry(0.13, 0.36, 6), C.white, 0), Math.sin(a) * 0.36, 0.72 - Math.cos(a) * 0.18, 0.72, 2.75, 0, a * 0.5)); }
  const legs = [[-0.24, 0.5], [0.24, 0.5], [-0.27, -0.52], [0.27, -0.52]].map(([x, z], i) => {
    const l = new T.Group(); l.add(put(pill(0.145, 0.42, i < 2 ? C.white : C.navy, L), 0, -0.3, 0)); l.add(put(ball(0.17, C.white, 1, 0.62, 1.25, L), 0, -0.56, 0.06)); put(l, x, 0.66, z); g.add(l); return l;
  });
  put(head, 0, 1.5, 0.92); g.add(head);
  head.add(ball(0.5, C.navy, 1.14, 0.94, 0.92, L));
  for (const s of [-1, 1]) {
    for (const [y, r] of [[-0.12, 1.75], [-0.27, 2.1], [0.03, 1.5]]) head.add(put(solid(new T.ConeGeometry(0.12, 0.34, 6), C.navy, 0), s * 0.56, y, 0.02, 0, 0, -s * r));
    head.add(put(ball(0.2, C.white, 1.05, 0.85, 0.8, 0), s * 0.14, -0.18, 0.36));
    const eye = new T.Group(); eye.add(ball(0.165, C.blue, 1.1, 1, 0.5, 0)); eye.add(put(ball(0.082, C.navy, 0.85, 1.2, 0.5, 0), 0, -0.02, 0.065));
    const lid = solid(new T.SphereGeometry(0.185, 20, 10, 0, TAU, 0, Math.PI * 0.4).scale(1.1, 1, 0.62), C.navy, 0); lid.rotation.set(0.25, 0, -s * 0.18); eye.add(lid); put(eye, s * 0.25, 0.06, 0.405, 0, s * 0.35, 0); eye.lid = lid; head.add(eye); head[s < 0 ? "eyeL" : "eyeR"] = eye;
    const ear = solid(new T.ConeGeometry(0.24, 0.42, 4), C.navy, L); put(ear, s * 0.34, 0.5, -0.02, 0, s * 0.35, -s * 0.24); ear.add(put(solid(new T.ConeGeometry(0.13, 0.26, 4), C.coral, 0), 0, -0.04, 0.1)); head.add(ear);
    for (const a of [-0.12, 0.08]) head.add(put(tube(0.009, 0.009, 0.42, C.navy, 0, 5), s * 0.56, -0.17 + a * 0.5, 0.4, 0, -s * 0.5, Math.PI / 2 + a * s));
  }
  head.add(put(ball(0.12, C.white, 0.85, 2.3, 0.6, 0), 0, 0.14, 0.38, -0.3)); head.add(put(ball(0.065, C.coral, 1.3, 0.85, 0.7, 0), 0, -0.1, 0.52));
  const seg = []; let at = tail; put(tail, 0, 1.12, -0.72); g.add(tail);
  for (let i = 0; i < 8; i++) { const b = new T.Group(); b.add(ball(0.13 + Math.sin((i / 7) * Math.PI * 0.8) * 0.13, C.navy, 1, 1, 1, 0)); b.position.set(0, i ? 0.17 : 0, i ? -0.05 : 0); at.add(b); at = b; seg.push(b); }
  const s = { sit: 0, walk: 0, nap: 0, look: 0, blink: 3, paw: 0 };
  g.state = s; g.head = head;
  g.pose = (t) => {
    const w = s.walk, q = s.sit, z = s.nap, a = t * 10;
    body.rotation.x = -0.62 * q; body.position.set(0, w * Math.abs(Math.sin(a)) * 0.06 - z * 0.42, -0.12 * q);
    head.position.set(0, 1.5 + q * 0.42 + w * Math.sin(a * 2) * 0.03 - z * 0.72, 0.92 - q * 0.42); head.rotation.set(z * 0.25 + (still.on ? 0 : Math.sin(t * 1.3) * 0.03), s.look, still.on ? 0 : Math.sin(t * 0.9) * 0.04 * q);
    legs.forEach((l, i) => { const f = i < 2; l.rotation.x = w * Math.sin(a + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.6; l.scale.y = f ? 1 + q * 0.12 : 1 - q * 0.42; l.position.y = (f ? 0.66 + q * 0.08 : 0.66 - q * 0.26) - z * 0.36; l.position.z = (f ? 0.5 - q * 0.02 : -0.52 + q * 0.16); if (z) l.scale.y *= 1 - z * 0.45; });
    legs[1].rotation.x -= s.paw * 1.5;
    tail.position.set(q * 0.2, 1.12 - q * 0.72 - z * 0.45, -0.72 - q * 0.1); seg.forEach((b, i) => { b.rotation.x = i ? 0.06 + q * 0.02 : -0.5 - q * 0.9; b.rotation.z = (still.on ? 0.1 : Math.sin(t * 2 - i * 0.45) * 0.12) + q * 0.1; });
    s.blink -= 0.016; const shut = z > 0.5 || (s.blink < 0 && !still.on); if (s.blink < -0.13) s.blink = 2 + Math.random() * 4;
    for (const e of [head.eyeL, head.eyeR]) e.scale.y = shut ? 0.12 : 1;
  };
  g.pose(0); return g;
}

/* ── the robot ── */
export function makeRobot() {
  const g = new T.Group(), top = new T.Group();
  g.add(put(slab(1.5, 1.35, 0.95, 0.22, C.butter), 0, 1.3, 0)); g.add(put(slab(0.8, 0.5, 0.06, 0.1, C.white, 0.03), 0, 1.35, 0.5));
  [[-0.22, C.coral], [0, C.yellow], [0.22, C.blue]].forEach(([x, c]) => g.add(put(ball(0.07, c, 1, 1, 0.6, 0.02), x, 1.35, 0.56)));
  for (const s of [-1, 1]) { g.add(put(tube(0.32, 0.32, 0.28, C.navy, 0), s * 0.48, 0.32, 0.05, 0, 0, Math.PI / 2)); g.add(put(tube(0.13, 0.13, 0.32, C.coral, 0), s * 0.48, 0.32, 0.05, 0, 0, Math.PI / 2)); }
  g.add(put(tube(0.16, 0.16, 0.3, C.navy, 0), 0, 2.1, 0));
  top.add(slab(1.7, 1.2, 0.95, 0.26, C.white)); top.add(put(slab(1.34, 0.84, 0.08, 0.16, C.navy, 0), 0, 0, 0.5));
  const face = paint(1.34, 0.84, () => {}); face.position.z = 0.56; top.add(face); top.add(put(tube(0.03, 0.03, 0.4, C.navy, 0), 0, 0.78, 0)); const bulb = put(ball(0.13, C.coral, 1, 1, 1, 0.035), 0, 1.04, 0); top.add(bulb); put(top, 0, 2.8, 0); g.add(top);
  const arms = [-1, 1].map((s) => { const a = new T.Group(); a.add(put(pill(0.12, 0.62, C.white, 0.035), 0, -0.4, 0)); a.add(put(ball(0.2, C.coral, 1, 1, 1, 0.035), 0, -0.85, 0)); put(a, s * 0.92, 1.75, 0); g.add(a); return a; });
  const eyes = { ok: (x) => { for (const e of [0.4, 0.94]) { x.beginPath(); x.roundRect(e - 0.09, 0.2, 0.18, 0.3, 0.09); x.fill(); } x.beginPath(); x.arc(0.67, 0.5, 0.14, 0.3, Math.PI - 0.3); x.stroke(); }, joy: (x) => { for (const e of [0.38, 0.96]) { x.beginPath(); x.arc(e, 0.42, 0.14, Math.PI, 0); x.stroke(); } x.beginPath(); x.arc(0.67, 0.46, 0.17, 0, Math.PI); x.fill(); }, work: (x) => { for (const e of [0.4, 0.94]) { x.beginPath(); x.moveTo(e - 0.12, 0.36); x.lineTo(e + 0.12, 0.36); x.stroke(); } x.beginPath(); x.moveTo(0.56, 0.62); x.lineTo(0.78, 0.62); x.stroke(); }, oops: (x) => { for (const e of [0.38, 0.96]) { x.beginPath(); x.arc(e, 0.34, 0.1, 0, TAU); x.stroke(); } x.beginPath(); x.arc(0.67, 0.74, 0.14, Math.PI + 0.4, -0.4); x.stroke(); } };
  g.face = (k) => face.redraw((x) => { x.fillStyle = x.strokeStyle = hex(C.butter); x.lineWidth = 0.07; eyes[k](x); }); g.face("ok");
  g.busy = 0; g.sag = 0; g.cheer = 0;
  g.pose = (t) => { const b = g.busy; top.rotation.z = b * Math.sin(t * 16) * 0.05; top.rotation.x = g.sag * 0.4; top.position.y = 2.8 - g.sag * 0.12 + (still.on ? 0 : Math.sin(t * 2) * 0.025); bulb.scale.setScalar(1 + b * 0.35 * Math.abs(Math.sin(t * 9))); arms.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.set(-b * (1.3 + Math.sin(t * 18 + i * 2) * 0.6), 0, s * (0.14 + g.cheer * 2.5)); }); };
  g.pose(0); return g;
}

/* the logo, cut from the real file so it always matches the header */
export async function makeLogo() {
  const d = (await (await fetch("assets/logo-mark.svg")).text()).match(/ d="M([^"]*)"/)[1].replace(/Z.*$/, "");
  const pts = d.split("L").map((p) => p.trim().split(/[ ,]+/).map(Number)).filter((p) => p.length === 2 && p.every(isFinite)).map(([x, y]) => [x / 100, -y / 100]);
  const g = new T.Group(), ears = new T.Group();
  g.add(cut(pts, 0.55, C.navy, 0));
  for (const e of [[[-1.6, 0.1], [-1.62, 0.9], [-1.46, 2.2], [-0.96, 2.02], [-0.58, 1.34], [-0.9, 0.6]], [[1.44, 0.1], [1.47, 0.9], [1.5, 2.2], [0.86, 2.02], [0.34, 1.34], [0.9, 0.6]]]) ears.add(cut(e.map(([x, y]) => [x, y - 0.4]), 0.5, C.navy, 0));
  ears.position.y = 0.4; ears.scale.y = 0.001; g.add(ears); g.ears = ears; g.up = (on) => { const from = ears.scale.y, to = on ? 1 : 0.001; return move(0.5, (k) => (ears.scale.y = Math.max(0.001, lerp(from, to, k))), ease.back); };
  return g;
}

/* ── things on the About page desk ── */
export const things = {
  mug() { const g = new T.Group(); g.add(put(tube(0.36, 0.32, 0.72, C.coral), 0, 0.36, 0)); g.add(put(solid(new T.TorusGeometry(0.2, 0.065, 10, 24), C.coral, 0.035), 0.4, 0.38, 0)); g.add(put(tube(0.29, 0.29, 0.02, C.navy, 0), 0, 0.73, 0)); return g; },
  plant() { const g = new T.Group(); g.add(put(tube(0.38, 0.28, 0.56, C.butter), 0, 0.28, 0)); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; g.add(put(ball(0.2, C.navy, 0.55, 1.9, 0.35, 0), Math.cos(a) * 0.2, 0.9 + (i % 2) * 0.15, Math.sin(a) * 0.2, Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5)); } return g; },
  pencils() { const g = new T.Group(); g.add(put(tube(0.3, 0.3, 0.6, C.blue), 0, 0.3, 0)); [[-0.1, C.coral, 0.18], [0.1, C.yellow, -0.14], [0, C.white, 0.02]].forEach(([x, c, r]) => { const p = pencil(0.055, 0.7, c); put(p, x, 0.75, 0, 0, 0, r); g.add(p); }); return g; },
  tin() { const g = new T.Group(); g.add(put(tube(0.33, 0.33, 0.7, C.butter), 0, 0.35, 0)); g.add(put(tube(0.345, 0.345, 0.34, C.navy, 0), 0, 0.35, 0)); const s = ball(0.1, C.coral, 1, 1, 0.4, 0); put(s, 0, 0.35, 0.34); g.add(s); return g; },
};
export function pencil(r, h, c, line = 0.03) { const g = new T.Group(); g.add(tube(r, r, h, c, line, 6)); g.add(put(solid(new T.ConeGeometry(r, r * 2.4, 6), C.butter, line), 0, -h / 2 - r * 1.2, 0, Math.PI)); g.add(put(solid(new T.ConeGeometry(r * 0.4, r * 0.95, 6), C.navy, 0), 0, -h / 2 - r * 1.95, 0, Math.PI)); g.add(put(tube(r, r, r * 1.6, C.coral, line, 6), 0, h / 2 + r * 0.8, 0)); return g; }
export function scissors(c = C.coral) {
  const g = new T.Group(), half = [-1, 1].map((s) => { const h = new T.Group(); h.add(put(solid(new T.TorusGeometry(0.2, 0.065, 10, 24), c, 0.03), s * 0.17, -0.55, 0)); h.add(put(box(0.09, 0.4, 0.07, c, 0.03), s * 0.05, -0.2, 0, 0, 0, s * 0.3)); h.add(cut([[-0.1, 0], [0.1, 0], [-s * 0.02, 1.25]], 0.05, C.white, 0.03)); h.children[2].position.z = s * 0.03; g.add(h); return h; });
  g.add(ball(0.07, C.navy, 1, 1, 1.6, 0)); g.open = (a) => half.forEach((h, i) => (h.rotation.z = (i ? 1 : -1) * a)); g.open(0.28); return g;
}
