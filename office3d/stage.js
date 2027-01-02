/* The site office as a 3D room. It draws what siteoffice.js reads from the registers;
   it does not track anyone. mount() returns { el, update(states), resize() }. */
import * as THREE from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { Building, COFFEE_SPOTS } from './office.js';
import { Person } from './person.js';

const LIGHT = { needs: '#ff8a1f', working: '#2fd3a5', idle: '#39444a' };
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mount(roles, onPick) {
  const el = document.createElement('div');
  el.className = 'o3';
  el.innerHTML = '<canvas aria-label="3D view of the site office. The list below has the same information as text."></canvas><div class="o3l" aria-hidden="true"></div><div class="o3b"><button type="button">Whole office</button><button type="button">Top view</button></div>';
  const canvas = el.firstChild, labels = el.children[1], [bAll, bTop] = el.querySelectorAll('button');
  const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#16283a');
  scene.add(new THREE.HemisphereLight('#f4f9ff', '#b9a78e', 2.1));
  const sun = new THREE.DirectionalLight('#fff0d4', 2.5);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  scene.add(sun, sun.target);

  const building = new Building(scene, [{ id: 'aswaq', name: 'Site Office: Aswaq', block: 'front', cols: 2, color: '#1f6f8f' }]);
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

  let shown = false, sized = '';
  function resize() {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h || sized === `${w}x${h}`) return;
    sized = `${w}x${h}`;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (view !== 'free') fly(...(view === 'top' ? top() : all()), true);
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
    let o = ray.intersectObjects([...t.keys()], true)[0]?.object;
    while (o && !t.has(o)) o = o.parent;
    if (o) pick(t.get(o));
  });

  const v = new THREE.Vector3();
  function place() {
    const w = el.clientWidth, h = el.clientHeight, items = [], tiny = w < 620;
    for (const m of people) {
      const hide = tiny && m.state === 'idle' && view !== 'free';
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
    el, resize,
    update(states) {
      for (const m of people) {
        const s = states[m.role.id] || { status: 'idle', note: '' };
        m.state = s.status; m.person.setStatus(s.status); m.label.dataset.s = s.status; m.label.firstChild.textContent = s.note || ''; m.w = 0;
      }
    },
  };
}
