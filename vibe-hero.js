/* The 3D hero on vibe-coding.html. A robot builds my homepage out of parts, and Ora knocks them off.
   Nothing here is needed to read the page: there is a still picture until this loads, and it stays if this can't. */
import { T, C, mat, solid, put, box, ball, tube, slab, paint, words, picture, move, step, finish, ease, still, makeOra, makeRobot, pencil, hex, SERIF, SANS } from "./vibe-world.js";
const V = (x, y, z) => new T.Vector3(x, y, z), lerp = T.MathUtils.lerp, clamp = T.MathUtils.clamp;

export async function start(canvas, { calm = false, say = () => {}, count = () => {} } = {}) {
  if (!document.createElement("canvas").getContext("webgl2")) throw new Error("No 3D here, so the picture stays");
  still.on = calm;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 5, 120);
  scene.background = new T.Color(C.butter); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const sun = new T.DirectionalLight(0xffffff, 1); sun.position.set(-7, 14, 11); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 50 }); sun.shadow.normalBias = 0.03; sun.shadow.bias = -0.0006; scene.add(new T.AmbientLight(0xffffff, 2.2), sun);
  const ground = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ color: C.navy, opacity: 0.2 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  await Promise.all(["600 60px 'Cormorant Garamond'", "italic 600 60px 'Cormorant Garamond'", "700 30px Inter"].map((f) => document.fonts.load(f).catch(() => 0)));
  const [me, mark] = await Promise.all(["assets/ds/aisha-cutting.webp", "assets/logo-mark.svg"].map(picture));

  /* the page */
  const W = 7.6, H = 4.7, Y = 3.5, TOP = Y + H / 2 + 0.12, page = new T.Group(); put(page, 1.2, Y, 0); scene.add(page);
  page.add(slab(W, H, 0.24, 0.22, C.white, 0.055)); page.add(put(box(W - 0.16, 0.03, 0.02, C.navy, 0), 0, H / 2 - 0.78, 0.13)); for (const s of [-1, 1]) scene.add(put(box(0.26, 1.3, 0.26, C.navy, 0), 1.2 + s * 2.7, 0.6, -0.1));

  /* its parts */
  const plane = (tex, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex, transparent: true })); m.position.z = 0.09; return m; };
  const card = (w, h, c, ...kids) => { const g = new T.Group(); g.add(slab(w, h, 0.15, 0.1, c, 0.035), ...kids); return g; };
  const part = (g, x, y, w, floor, name) => { g.home = V(x, y, 0.24); g.floor = floor; g.name = name; g.wide = w; g.position.copy(g.home); g.on = true; page.add(g); return g; };
  const imgH = (t) => t.image.height / t.image.width, tag = (t, w) => card(w, 0.36, C.butter, put(words(t, 0.17, { w: w - 0.1, font: SANS, weight: 700 }), 0, 0, 0.09));
  const button = new T.Group(); button.add(put(slab(1.7, 0.56, 0.06, 0.1, C.navy, 0), 0.08, -0.08, -0.04), card(1.7, 0.56, C.coralDeep, put(words("See the work", 0.24, { w: 1.6, font: SANS, weight: 700, color: C.white }), 0, 0, 0.09)));
  const mh = 2.75, mw = Math.min(2.5, mh / imgH(me));
  const parts = [
    part(card(0.62, 0.5, C.white, plane(mark, 0.42, 0.42 * imgH(mark))), -3.25, 1.95, 0.6, [-3.1, 2.5, 0.4], "logo"),
    part(card(2.5, 0.4, C.white, put(words("Work   About   Resume", 0.17, { w: 2.4, font: SANS, weight: 700 }), 0, 0, 0.09)), 2.3, 1.95, 2.4, [3.4, 3.1, -0.25], "menu"),
    part(card(3.9, 0.98, C.white, put(paint(3.7, 0.9, (x) => { x.textBaseline = "middle"; x.font = `600 .64px ${SERIF}`; x.fillStyle = hex(C.navy); x.fillText("I build", 0.12, 0.46); const w = x.measureText("I build ").width; x.font = `italic 600 .64px ${SERIF}`; x.fillStyle = hex(0xe05c4e); x.fillText("clarity.", 0.12 + w, 0.46); }), 0, 0, 0.09)), -1.6, 0.8, 3.6, [-0.6, 2.9, 0.12], "headline"),
    part(tag("SYSTEMS", 1.25), -2.95, -0.3, 1.2, [-2.2, 1.7, -0.5], "tag"),
    part(tag("RESEARCH", 1.4), -1.45, -0.3, 1.3, [1.0, 1.7, 0.6], "tag"),
    part(button, -2.72, -1.35, 1.7, [2.0, 3.3, -0.2], "button"),
    part(card(mw + 0.2, mh + 0.15, C.cream, plane(me, mw, mw * imgH(me))), 2.1, -0.52, 2.4, [4.6, 1.9, -0.15], "drawing"),
  ];

  /* the cast */
  const bot = makeRobot(); put(bot, -4.6, 0, 0.9, 0, 0.55); scene.add(bot); const ora = makeOra(); ora.scale.setScalar(0.72); put(ora, 3.1, TOP, 0); ora.rotation.y = -0.25; ora.state.sit = 1; scene.add(ora);
  const pen = pencil(0.24, 2.7, C.yellow, 0.045); put(pen, 6.1, 1.72, -0.9, 0.1, 0, -0.32); scene.add(pen); const yarn = new T.Group(); yarn.add(ball(0.42, C.coral)); for (let i = 0; i < 4; i++) yarn.add(put(new T.Mesh(new T.TorusGeometry(0.424, 0.018, 6, 28), new T.MeshBasicMaterial({ color: C.navy })), 0, 0, 0, i * 0.8, i * 1.1, 0)); put(yarn, -5.2, 0.42, 3); scene.add(yarn);

  /* she knocks things off, it puts them back, one at a time and in order */
  let queue = Promise.resolve(), knocked = 0; const next = (f) => (queue = queue.then(f)), rest = (s) => move(s, () => {}, ease.line);
  const LINES = { logo: "The logo was in my way.", menu: "Nobody needs a menu.", headline: "I build clarity too.", tag: "That was too small to be important.", button: "I pressed it.", drawing: "Sorry, Aisha. I’m not sorry." };
  const knock = (want) => next(async () => {
    const left = parts.filter((p) => p.on); if (!left.length) return say("Ora: There’s nothing left. I’m going to nap."); const p = want && want.on ? want : left[Math.floor(Math.random() * left.length)];
    const x0 = ora.position.x, x1 = clamp(page.position.x + p.home.x, -1.9, 4.4), far = Math.abs(x1 - x0); if (far > 0.15) { ora.state.sit = 0; ora.state.walk = 1; ora.rotation.y = Math.sign(x1 - x0) * 1.45; await move(clamp(far * 0.22, 0.25, 1), (k) => (ora.position.x = lerp(x0, x1, k)), ease.line); ora.state.walk = 0; }
    ora.rotation.y = 0.05; ora.state.sit = 1; await rest(0.25); await move(0.18, (k) => (ora.state.paw = k)); p.on = false; knocked++; count(parts.filter((q) => !q.on).length); say("Ora: " + LINES[p.name]);
    const from = p.position.clone(), to = V(p.floor[0] - page.position.x, 0.12 - Y, p.floor[1]), spin = p.floor[2];
    move(0.75, (k) => { const drop = k * k; p.position.set(lerp(from.x, to.x, k), lerp(from.y, to.y, drop), lerp(from.z, to.z, Math.sqrt(k))); p.rotation.set(-Math.PI / 2 * ease.io(k), 0, spin * k); }, ease.line);
    move(0.35, (k) => (page.rotation.z = Math.sin(k * Math.PI * 3) * 0.012 * (1 - k)), ease.line); await rest(0.3); await move(0.2, (k) => (ora.state.paw = 1 - k)); await rest(0.3); bot.face("oops"); bot.sag = 0.6;
  });
  const LINE2 = ["Robot: Fixed.", "Robot: Fixed. Again.", "Robot: I’m starting to see a pattern.", "Robot: All tests passed. Please stop."]; let fixes = 0;
  const fix = () => next(async () => {
    const down = parts.filter((p) => !p.on); if (!down.length) { bot.face("joy"); await move(0.5, (k) => (bot.cheer = Math.sin(k * Math.PI)), ease.line); bot.face("ok"); return say("Robot: Nothing to fix. I checked twice."); }
    bot.sag = 0; bot.face("work"); bot.busy = 1; await rest(0.5);
    await Promise.all(down.map((p, i) => { p.on = true; const from = p.position.clone(), rx = p.rotation.x, rz = p.rotation.z; return move(0.8, (k) => { p.position.lerpVectors(from, p.home, k); p.position.y += Math.sin(clamp(k, 0, 1) * Math.PI) * 0.9; p.position.z += Math.sin(clamp(k, 0, 1) * Math.PI) * 1.4; p.rotation.set(rx * (1 - k), 0, rz * (1 - k)); }, ease.io, i * 0.13); }));
    bot.busy = 0; bot.face("joy"); count(0); say(LINE2[fixes++ % LINE2.length]); await move(0.7, (k) => (bot.cheer = Math.sin(k * Math.PI)), ease.line); bot.face("ok");
  });
  /* it builds the page once, as you arrive */
  const intro = () => { parts.forEach((p, i) => { p.position.set(p.home.x * 1.5 + (i % 2 ? 1 : -1) * 0.8, p.home.y + 1.5 - (i % 3), 3.4 + (i % 3)); p.rotation.set(0.5 - (i % 3) * 0.4, i % 2 ? 0.7 : -0.6, (i % 4) * 0.3 - 0.4); }); bot.face("work"); bot.busy = 1; next(async () => { await Promise.all(parts.map((p, i) => { const f = p.position.clone(), r = p.rotation.clone(); return move(0.9, (k) => { p.position.lerpVectors(f, p.home, k); p.rotation.set(r.x * (1 - k), r.y * (1 - k), r.z * (1 - k)); }, ease.io, 0.3 + i * 0.16); })); bot.busy = 0; bot.face("joy"); await move(0.8, (k) => (bot.cheer = Math.sin(k * Math.PI)), ease.line); bot.face("ok"); }); };

  /* fit it to whatever space it gets */
  const mouse = new T.Vector2(0, 0), ray = new T.Raycaster(); let look = 0, lift = 0, wide = 1;
  function size() { const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); cam.aspect = wide = w / h; cam.updateProjectionMatrix(); draw(); }
  function aim() { const k = Math.tan((cam.fov * Math.PI) / 360), d = Math.max(14.2 / (2 * k * wide), 10 / (2 * k)); cam.position.set(0.35 + look * 1.6, 4.4 + lift * 0.8, 0).add(V(-0.12, 0.13, 1).normalize().multiplyScalar(d)); cam.lookAt(0.35, 3.45, 0); }
  const pick = (e) => { const b = canvas.getBoundingClientRect(); ray.setFromCamera(new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), cam); for (const h of ray.intersectObjects([ora, bot, page], true)) for (let o = h.object; o; o = o.parent) if (o === ora || o === bot || o === page || parts.includes(o)) return o; };
  canvas.addEventListener("click", (e) => { const o = pick(e); if (!o) return; if (o === ora) knock(); else if (o === bot) fix(); else if (o === page || o.on) knock(o); else fix(); });
  canvas.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; const b = canvas.getBoundingClientRect(); mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1); canvas.style.cursor = pick(e) ? "pointer" : ""; });

  let clock = 0, last = 0, running = false; const draw = () => { aim(); renderer.render(scene, cam); };
  function frame(dt) { if (!still.on) clock += dt; step(dt); const m = still.on ? 0 : 1; look += (mouse.x * m - look) * Math.min(1, dt * 3); lift += (-mouse.y * m - lift) * Math.min(1, dt * 3); ora.state.look = lerp(ora.state.look, clamp(mouse.x, -1, 1) * 0.3 * m, Math.min(1, dt * 4)); ora.pose(clock); bot.pose(clock); draw(); }
  const tick = (ms) => { if (!running) return; frame(last ? Math.min(0.05, (ms - last) / 1000) : 0.016); last = ms; requestAnimationFrame(tick); };
  /* only draws while you can see it */
  let seen = false; const wake = () => { const go = seen && !document.hidden; if (go && !running) { running = true; last = 0; requestAnimationFrame(tick); } else if (!go) running = false; };
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(canvas); document.addEventListener("visibilitychange", wake); new ResizeObserver(size).observe(canvas);
  if (!calm) intro(); size();
  return { knock: () => knock(), fix, calm: (v) => { still.on = v; if (v) finish(); }, skip: async (s) => { for (let i = 0; i < s * 20; i++) { frame(0.05); for (let k = 0; k < 4; k++) await null; } }, down: () => parts.filter((p) => !p.on).length };
}
