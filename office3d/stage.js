/* The site office as a 3D room. It draws what siteoffice.js reads from the registers;
   it does not track anyone. mount() returns { el, update(states), resize() }. */
import * as THREE from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { Building, COFFEE_SPOTS } from './room.js';
import { Person } from './people.js';

const LIGHT = { needs: '#ff8a1f', working: '#2fd3a5', idle: '#39444a' };
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mount(roles, onPick) {
  const el = document.createElement('div');
  el.className = 'o3';
  el.innerHTML = '<canvas aria-label="3D view of the site office. The list below has the same information as text."></canvas><div class="o3l" aria-hidden="true"></div><div class="o3b"><button type="button">Whole office</button><button type="button">Top view</button><button type="button">Whiteboard</button><button type="button">Project renders</button></div>';
  const canvas = el.firstChild, labels = el.children[1], [bAll, bTop, bBoard, bRender] = el.querySelectorAll('button');
  const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#16283a');
  scene.add(new THREE.HemisphereLight('#f4f9ff', '#b9a78e', 2.1));
  const sun = new THREE.DirectionalLight('#fff0d4', 2.5);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target);

  const plan = [{ id: 'aswaq', name: 'Site Office: Aswaq', block: 'front', cols: 2, color: '#1f6f8f' }];
  plan.plainWalls = true; // the walls carry the project's own pictures
  const building = new Building(scene, plan);
  const walls = hang(building);
  const { cx, cz, W, D } = building.bounds, half = Math.max(W, D) * .62;
  sun.position.set(cx - 9, 15, cz + 8); sun.target.position.set(cx, 0, cz);
  Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 45 });

  const camera = new THREE.PerspectiveCamera(34, 2, .1, 140);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: .08, maxPolarAngle: 1.45, enableZoom: false, enablePan: false });
  canvas.style.touchAction = 'pan-y'; // the page still scrolls on a phone

  const people = roles.map((role, i) => {
    const person = new Person(scene, i * 7 + 2, { helmet: role.helmet ? '#f3c63f' : '' }), seat = building.seats[i];
    person.sitAt(seat); person.breakAt = 15 + ((i * 37) % 110);
    const label = document.createElement('div'); label.className = 'o3t';
    label.append(document.createElement('b'), document.createElement('span'));
    label.lastChild.textContent = role.short; labels.append(label);
    return { role, person, seat, label, state: 'idle' };
  });

  let flight = null, view = 'all';
  const fly = (target, pos, now) => { if (CALM || now) { controls.target.copy(target); camera.position.copy(pos); flight = null; } else flight = { t: 0, a: controls.target.clone(), b: target, p: camera.position.clone(), q: pos }; };
  controls.addEventListener('start', () => { flight = null; view = 'free'; });
  const probe = new THREE.PerspectiveCamera(), p = new THREE.Vector3();
  /** Look along dir from just far enough away to see the whole room. */
  function room(dir, h) {
    probe.copy(camera);
    const target = new THREE.Vector3(cx, 0, cz), pos = new THREE.Vector3();
    const pts = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => (b < 0 ? [0, h] : [0]).map((y) => new THREE.Vector3(cx + a * W / 2, y, cz + b * D / 2))));
    for (let pass = 0; pass < 4; pass++) {
      const box = new THREE.Box2();
      for (let d = 6; d < 100; d += .5) {
        pos.copy(target).addScaledVector(dir, d); probe.position.copy(pos); probe.lookAt(target); probe.updateMatrixWorld(); probe.updateProjectionMatrix();
        box.makeEmpty(); for (const c of pts) box.expandByPoint(p.copy(c).project(probe));
        if (box.max.x - box.min.x < 1.94 && box.max.y - box.min.y < 1.8) break;
      }
      const mid = box.getCenter(new THREE.Vector2()), k = Math.tan(camera.fov * Math.PI / 360) * pos.distanceTo(target);
      target.addScaledVector(new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 0), mid.x * k * camera.aspect)
        .addScaledVector(new THREE.Vector3().setFromMatrixColumn(probe.matrixWorld, 1).setY(0).normalize(), mid.y * k / Math.max(.35, dir.y));
    }
    return [target, pos.clone()];
  }
  const all = () => room(new THREE.Vector3(.16, .7, .85).normalize(), 3.3), top = () => room(new THREE.Vector3(0, 1, .001).normalize(), 0);
  const unpick = () => people.forEach((m) => { m.seat.ring.visible = false; m.label.classList.remove('on'); });
  bAll.onclick = () => { unpick(); view = 'all'; fly(...all()); };
  bTop.onclick = () => { unpick(); view = 'top'; fly(...top()); };
  function pick(m) {
    unpick(); m.seat.ring.visible = true; m.label.classList.add('on'); view = 'free';
    const to = new THREE.Vector3(m.seat.x, .8, m.seat.z);
    fly(to, to.clone().addScaledVector(new THREE.Vector3(.16, .6, .85).normalize(), camera.aspect < 1.2 ? 11 : 9));
    onPick(m.role.id);
  }

  /** Stand in front of something on the wall. */
  let facing = null;
  function face(item) {
    unpick(); view = 'wall'; facing = item;
    const c = new THREE.Vector3(), n = new THREE.Vector3(0, .1, 1).normalize(), k = 2 * Math.tan(camera.fov * Math.PI / 360);
    item.group.updateWorldMatrix(true, false); item.group.getWorldPosition(c);
    n.applyQuaternion(item.group.getWorldQuaternion(new THREE.Quaternion()));
    fly(c, c.clone().addScaledVector(n, Math.max(item.h / k, item.w / (k * camera.aspect)) * 1.12));
  }
  let turn = -1;
  bBoard.onclick = () => face(walls.board);
  bRender.onclick = () => { turn = (turn + 1) % walls.renders.length; face(walls.renders[turn]); };

  let shown = false, sized = '';
  function resize() {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h || sized === `${w}x${h}`) return;
    sized = `${w}x${h}`;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (view === 'wall') face(facing); else if (view !== 'free') fly(...(view === 'top' ? top() : all()), true);
  }
  new ResizeObserver(resize).observe(el);
  new IntersectionObserver((e) => { shown = e[e.length - 1].isIntersecting; if (shown) kick(); }).observe(el);

  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(); let down = null, placed = [];
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const tag = placed.find((q) => Math.abs(q.x - x) < q.w / 2 && y < q.y && y > q.y - q.h);
    if (tag) return pick(tag.m);
    ray.setFromCamera(mouse.set(x / r.width * 2 - 1, 1 - y / r.height * 2), camera);
    const t = new Map(people.flatMap((m) => [[m.person.root, m], [m.seat.hit, m]]));
    for (const w of [walls.board, ...walls.renders]) t.set(w.group, w);
    let o = ray.intersectObjects([...t.keys()], true)[0]?.object;
    while (o && !t.has(o)) o = o.parent;
    const got = o && t.get(o);
    if (got) got.role ? pick(got) : face(got);
  });

  const v = new THREE.Vector3();
  function place() {
    const w = el.clientWidth, h = el.clientHeight, items = [], tiny = w < 620;
    for (const m of people) {
      const hide = view === 'wall' || (tiny && m.state === 'idle' && view !== 'free');
      m.label.style.opacity = hide ? 0 : 1;
      if (hide) continue;
      m.person.headPoint(v); v.y += .27; v.project(camera);
      if (!m.w) { m.w = m.label.offsetWidth; m.h = m.label.offsetHeight; }
      items.push({ m, x: (v.x * .5 + .5) * w, y: (-v.y * .5 + .5) * h, w: m.w, h: m.h });
    }
    items.sort((a, b) => b.y - a.y); placed = [];
    for (const a of items) {
      for (let g = 0; g < 10; g++) { const b = placed.find((q) => Math.abs(q.x - a.x) < (q.w + a.w) / 2 + 3 && a.y > q.y - q.h - 2 && a.y - a.h < q.y + 2); if (!b) break; a.y = b.y - b.h - 3; }
      a.y = Math.max(a.y, a.h + 4);
      placed.push(a);
      a.m.label.style.transform = `translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) translate(-50%,-100%)`;
    }
  }
  const spot = () => { const used = new Set(people.map((m) => m.person.coffee)); return COFFEE_SPOTS.findIndex((_, i) => !used.has(i)); };

  let last = 0, running = false;
  function kick() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
  function frame(now) {
    if (!shown || !el.isConnected) { running = false; return; }
    const dt = Math.min(.05, (now - last) / 1000), t = now / 1000; last = now;
    if (flight) { flight.t = Math.min(1, flight.t + dt / .9); const e = 1 - (1 - flight.t) ** 3; controls.target.lerpVectors(flight.a, flight.b, e); camera.position.lerpVectors(flight.p, flight.q, e); if (flight.t === 1) flight = null; }
    controls.update(); building.openTo(camera);
    for (const m of people) {
      m.person.update(dt, t, camera, spot);
      const here = m.person.at === 'seat';
      m.seat.update(dt, t, m.state === 'working' && here ? 1 : m.state === 'needs' ? .5 : .12, LIGHT[m.state], here && m.state === 'needs' ? -.5 : here ? 0 : -.25);
    }
    place(); renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  return {
    el, resize, board: walls.write,
    update(states) {
      for (const m of people) {
        const s = states[m.role.id] || { status: 'idle', note: '' };
        m.state = s.status; m.person.setStatus(s.status); m.label.dataset.s = s.status; m.label.firstChild.textContent = s.note || ''; m.w = 0;
      }
    },
  };
}

// --- what hangs on the walls -----------------------------------------------------

const HERE = new URL('./wall/', import.meta.url);
const picture = (file, done) => {
  const t = new THREE.TextureLoader().load(new URL(file, HERE).href, done);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
const flat = (map, extra = {}) => new THREE.MeshBasicMaterial({ map, toneMapped: false, ...extra });
const RENDERS = [ // both views of each souq, from the Employer's 3D perspective of 13 Dec 2026
  ['SJR-1', 'Souq Jerdab (SJR)', 'left', .5], ['SAE-1', 'Souq Al Estiqlal (SAE)', 'left', .17], ['UBK-1', 'Souq Ubai Bin Kaab (UBK)', 'left', .83],
  ['SAE-2', 'Souq Al Estiqlal (SAE)', 'back', -2.15], ['UBK-2', 'Souq Ubai Bin Kaab (UBK)', 'back', 8.75], ['SJR-2', 'Souq Jerdab (SJR)', 'right', .5],
];

function hang(building) {
  const { cx, D } = building.bounds, [back, left, right] = building.bounds.walls;
  const box = (w, h, d, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: c, roughness: .7 })); m.castShadow = false; m.receiveShadow = true; return m; };
  const plane = (w, h, mat, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.z = z; return m; };

  const renders = RENDERS.map(([file, name, wall, at]) => {
    const w = wall === 'back' ? 2.9 : 3.3, h = w * 9 / 16, g = new THREE.Group();
    g.add(box(w + .16, h + .16, .06, '#20282d'), plane(w, h, flat(picture(`${file}.jpg`)), .034));
    const c = document.createElement('canvas'); c.width = 768; c.height = 72;
    const k = c.getContext('2d'); k.fillStyle = '#fff'; k.fillRect(0, 0, 768, 72); k.fillStyle = '#1b2a2b'; k.font = '600 42px system-ui, "Segoe UI", sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(name, 384, 38);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const plate = plane(2.05, .19, flat(t), .01); plate.position.y = -h / 2 - .24; g.add(plate);
    if (wall === 'left') { g.position.set((.5 - at) * D, 1.85, .04); left.add(g); } else if (wall === 'right') { g.position.set(0, 1.85, .04); right.add(g); } else { g.position.set(at - cx, 1.55, .04); back.add(g); }
    return { group: g, w: w + .3, h: h + .75 };
  });

  // Logos, each on a white plate
  for (const [file, ratio, x, w] of [['amlak.png', 2332 / 374, -2.15, 2.6], ['meb.png', 213 / 101, 8.75, 1.12]]) {
    const g = new THREE.Group(), h = w / ratio;
    g.add(box(Math.max(w + .3, 1.5), .68, .04, '#ffffff'));
    const art = plane(w, h, flat(picture(file), { transparent: true }), .03); g.add(art);
    g.position.set(x - cx, 2.87, .03); back.add(g);
  }

  // Whiteboard
  const W = 6.9, H = 2.45, canvas = document.createElement('canvas'); canvas.width = 2760; canvas.height = 980;
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  const board = new THREE.Group();
  board.add(box(W + .14, H + .14, .06, '#c4ccce'), plane(W, H, flat(tex), .034));
  const tray = box(1.8, .04, .13, '#c4ccce'); tray.position.set(0, -H / 2 - .09, .07); board.add(tray);
  ['#1d5fae', '#c0303b', '#1f8a55'].forEach((c, i) => { const p = box(.17, .03, .03, c); p.position.set(-.4 + i * .28, -H / 2 - .055, .08); board.add(p); });
  board.position.set(3.35 - cx, 1.83, .04); back.add(board);

  let wanted = null;
  const font = new FontFace('Site Marker', `url(${new URL('caveat.woff2', HERE).href})`, { weight: '700' });
  const ready = font.load().then((f) => { document.fonts.add(f); }).catch(() => {});
  /** data: { date, columns: [{ title, items: [text] }] } */
  function write(data) {
    const key = JSON.stringify(data); if (key === wanted) return; wanted = key;
    ready.then(() => {
      if (key !== wanted) return;
      const k = canvas.getContext('2d'), F = (n) => `700 ${n}px "Site Marker", "Segoe Print", "Bradley Hand", cursive`;
      k.fillStyle = '#fdfefe'; k.fillRect(0, 0, canvas.width, canvas.height);
      k.textBaseline = 'alphabetic'; k.lineCap = 'round';
      let n = 5; const wob = (a) => (((n = n * 16807 % 2147483647) / 2147483647) - .5) * a; // the same small wobble every time
      const ink = (text, x, y, size, color) => { k.save(); k.translate(x, y); k.rotate(wob(.012)); k.font = F(size); k.fillStyle = color; k.fillText(text, 0, 0); k.restore(); };
      const stroke = (x0, y0, x1, y1, color, w) => { k.strokeStyle = color; k.lineWidth = w; k.beginPath(); k.moveTo(x0, y0); k.quadraticCurveTo((x0 + x1) / 2 + wob(20), (y0 + y1) / 2 + wob(14), x1, y1); k.stroke(); };
      ink('Ongoing tasks', 70, 130, 128, '#1b2a33'); stroke(70, 158, 640, 152, '#1b2a33', 7);
      k.font = F(62); ink(data.date, canvas.width - 70 - k.measureText(data.date).width, 122, 62, '#5a6a72');
      const gap = 70, cw = (canvas.width - 140 - gap * (data.columns.length - 1)) / data.columns.length;
      data.columns.forEach((col, i) => {
        const x = 70 + i * (cw + gap), color = ['#1d5fae', '#c0303b', '#1f8a55'][i % 3];
        ink(col.title, x, 262, 84, color); k.font = F(84); stroke(x, 284, x + Math.min(cw, k.measureText(col.title).width), 280, color, 5);
        let y = 360; const size = 60, line = 58;
        for (const item of col.items) {
          k.font = F(size);
          const rows = ['']; for (const word of item.split(/\s+/)) { const t = (rows[rows.length - 1] + ' ' + word).trim(); if (k.measureText(t).width > cw - 62 && rows[rows.length - 1]) rows.push(word); else rows[rows.length - 1] = t; }
          if (rows.length > 2) { rows.length = 2; while (k.measureText(rows[1] + '…').width > cw - 62) rows[1] = rows[1].replace(/\s*\S+$/, ''); rows[1] += '…'; }
          if (y + (rows.length - 1) * line > canvas.height - 26) break;
          k.strokeStyle = color; k.lineWidth = 5; k.strokeRect(x + 2 + wob(3), y - 34 + wob(3), 32, 32);
          rows.forEach((r, j) => ink(r, x + 60, y + j * line, size, '#22313a'));
          y += rows.length * line + 24;
        }
        if (!col.items.length) ink('Nothing open', x, 360, size, '#5a6a72');
      });
      tex.needsUpdate = true;
    });
  }
  return { renders, board: { group: board, w: W + .3, h: H + .4 }, write };
}
