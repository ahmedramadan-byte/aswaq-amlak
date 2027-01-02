// The room and its furniture.
import * as THREE from './vendor/three.module.js';

export const CORRIDOR_Z = -6.1;
const ROW = 3.3, FIRST_ROW = -3.7, BACK_ROWS = 2;
const BACK_END = FIRST_ROW + (BACK_ROWS - 1) * ROW + 1.75;
let FRONT_ROW = BACK_END + 3.1; // moves to the back wall when there are no back offices
const PITCH = 6.7;            // width of one office
const ROOM = { x0: -4.1, x1: 0, z0: -8, h: 3.3 }; // x1 is set from the number of offices
const podX = (i) => i * PITCH;

/** Give every office its place: design departments along the back, the rest in front. */
function arrange(offices) {
  const next = { back: 0, front: 0 };
  for (const o of offices) { o.first = next[o.block]; next[o.block] += o.cols; o.x = podX(o.first + (o.cols - 1) / 2); }
  for (const b of ['back', 'front']) { const l = offices.filter((o) => o.block === b); if (l.length) l[l.length - 1].last = true; }
  offices.columns = Math.max(next.back, next.front);
  offices.hasBack = next.back > 0;
  if (!offices.hasBack) FRONT_ROW = FIRST_ROW;
}

/**
 * Merge a group's plain coloured parts into one mesh, so that a full office
 * stays light to draw. Parts with a picture, glass or glow are left alone.
 */
const baked = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 });
export function bake(group, skip = []) {
  group.updateMatrixWorld(true);
  const toLocal = group.matrixWorld.clone().invert(), parts = [];
  const visit = (o) => {
    if (o !== group && skip.includes(o)) return;
    if (o.isMesh && o.material.isMeshStandardMaterial && !o.material.map && !o.material.transparent && o.material.emissive.getHex() === 0) parts.push(o);
    else if (o.isMesh) return;
    o.children.forEach(visit);
  };
  visit(group);
  if (parts.length < 2) return group;
  let nv = 0, ni = 0;
  for (const p of parts) { nv += p.geometry.attributes.position.count; ni += p.geometry.index ? p.geometry.index.count : p.geometry.attributes.position.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), idx = new Uint32Array(ni);
  const v = new THREE.Vector3(), m = new THREE.Matrix4(), n = new THREE.Matrix3();
  let a = 0, b = 0;
  for (const p of parts) {
    const g = p.geometry, P = g.attributes.position, N = g.attributes.normal, c = p.material.color;
    m.multiplyMatrices(toLocal, p.matrixWorld); n.getNormalMatrix(m);
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m).toArray(pos, (a + i) * 3);
      v.fromBufferAttribute(N, i).applyMatrix3(n).normalize().toArray(nor, (a + i) * 3);
      c.toArray(col, (a + i) * 3);
    }
    const I = g.index, cnt = I ? I.count : P.count;
    for (let i = 0; i < cnt; i++) idx[b + i] = a + (I ? I.getX(i) : i);
    a += P.count; b += cnt;
    p.removeFromParent();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  const mesh = new THREE.Mesh(g, baked);
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
  return group;
}

const mats = new Map();
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.82, ...opts }));
  return mats.get(key);
}
const geos = new Map();
const geo = (key, make) => { if (!geos.has(key)) geos.set(key, make()); return geos.get(key); };

export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const g = geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d));
  return place(new THREE.Mesh(g, m), x, y, z);
}
export function cyl(r1, r2, h, m, x = 0, y = 0, z = 0, seg = 20) {
  const g = geo(`c${r1},${r2},${h},${seg}`, () => new THREE.CylinderGeometry(r1, r2, h, seg));
  return place(new THREE.Mesh(g, m), x, y, z);
}
export function ball(r, m, x = 0, y = 0, z = 0) {
  return place(new THREE.Mesh(geo(`s${r}`, () => new THREE.SphereGeometry(r, 20, 14)), m), x, y, z);
}
/** Box with soft vertical corners and edges, lying flat (w along x, d along z). */
export function slab(w, h, d, r, m, x = 0, y = 0, z = 0) {
  const g = geo(`r${w},${h},${d},${r}`, () => {
    const s = new THREE.Shape(), a = w / 2, b = d / 2;
    s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r);
    s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b);
    s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b);
    const bev = Math.min(0.02, h / 3);
    const e = new THREE.ExtrudeGeometry(s, { depth: h - bev * 2, bevelSize: bev, bevelThickness: bev, bevelSegments: 2, curveSegments: 5 });
    e.rotateX(-Math.PI / 2); e.translate(0, -h / 2 + bev, 0);
    return e;
  });
  return place(new THREE.Mesh(g, m), x, y, z);
}
function place(mesh, x, y, z) {
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
export function paint(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const WOOD = '#b98d5f', STEEL = '#39434a', WHITE = '#f3f5f4', LEAF = '#3f7d55';

// --- room shell -----------------------------------------------------------

const floorTexture = () => paint(1024, 1024, (g, w, h) => {
  const r = rng(7);
  for (let row = 0; row < 16; row++) {
    for (let x = -r() * 300, y = row * 64; x < w;) {
      const len = 220 + r() * 260;
      const l = 66 + r() * 7;
      g.fillStyle = `hsl(${31 + r() * 4} 34% ${l}%)`;
      g.fillRect(x, y, len, 64);
      g.fillStyle = 'rgba(90,60,30,.05)';
      for (let k = 0; k < 4; k++) g.fillRect(x + r() * len * .5, y + r() * 60, len * .5, 1.5);
      g.fillStyle = 'rgba(70,45,20,.28)';
      g.fillRect(x, y, 1.5, 64); g.fillRect(x, y, len, 1.5);
      x += len;
    }
  }
});

const skyTexture = () => paint(512, 512, (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#8fc3e6'); sky.addColorStop(.65, '#dceef5'); sky.addColorStop(1, '#f6f1e2');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const r = rng(21);
  for (const [tone, base] of [['#b7cdd6', 90], ['#93b0bb', 50]]) {
    g.fillStyle = tone;
    for (let x = 0; x < w;) { const b = 26 + r() * 46, t = base + r() * 110; g.fillRect(x, h - t, b, t); x += b + r() * 14; }
  }
});

function buildWindow(sky, w = 2.5) {
  const g = new THREE.Group(), frame = mat(WHITE);
  const pane = new THREE.Mesh(geo(`p${w}`, () => new THREE.PlaneGeometry(w, 1.8)), sky);
  pane.position.z = .03;
  g.add(pane);
  for (const y of [-.9, .9]) g.add(box(w + .12, .08, .12, frame, 0, y, .05));
  for (const x of [-w / 2, 0, w / 2]) g.add(box(.07, 1.8, .1, frame, x, 0, .05));
  g.add(box(w + .3, .05, .26, frame, 0, -.95, .12));
  return g;
}

const whiteboardTexture = () => paint(1024, 512, (g, w, h) => {
  g.fillStyle = '#fdfefe'; g.fillRect(0, 0, w, h);
  g.lineWidth = 6; g.lineCap = g.lineJoin = 'round';
  const node = (x, y, c) => { g.strokeStyle = c; g.beginPath(); g.roundRect(x, y, 130, 74, 14); g.stroke(); };
  const line = (...p) => { g.strokeStyle = '#5b6a70'; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  node(60, 70, '#2c6fb0'); node(290, 70, '#2c6fb0'); node(290, 230, '#2e8b62'); node(520, 150, '#8a4f9e');
  line(195, 107, 282, 107); line(355, 150, 355, 222); line(425, 107, 470, 107, 470, 180, 512, 180); line(425, 267, 470, 267, 470, 200);
  g.strokeStyle = '#2e8b62'; g.beginPath(); g.moveTo(70, 440); g.bezierCurveTo(200, 430, 250, 330, 380, 380); g.stroke();
  line(60, 330, 60, 455, 420, 455);
  const notes = ['#f6dc6b', '#9fd8c0', '#f2a7b5', '#a9c9ef', '#f6dc6b', '#9fd8c0'];
  notes.forEach((c, i) => {
    const x = 720 + (i % 3) * 92, y = 80 + Math.floor(i / 3) * 110;
    g.fillStyle = c; g.fillRect(x, y, 76, 76);
    g.fillStyle = 'rgba(40,50,60,.45)';
    for (let k = 0; k < 3; k++) g.fillRect(x + 12, y + 18 + k * 16, 50 - k * 12, 5);
  });
  line(720, 340, 760, 380, 840, 300);
});

const signTexture = (o, ratio) => paint(128 * ratio, 128, (g, w, h) => {
  g.fillStyle = o.color; g.beginPath(); g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff'; g.font = '700 78px system-ui, "Segoe UI", Roboto, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(o.name, w / 2, h / 2 + 5, w - 60);
});

// Structure: a small steel frame with bracing
function steelModel(tint) {
  const g = new THREE.Group(), slabM = mat('#c9d0cf');
  g.add(box(1.5, .03, .42, slabM, 0, .015, 0));
  for (let f = 0; f < 3; f++) {
    const y = .03 + f * .25;
    for (const x of [-.66, -.22, .22, .66]) for (const z of [-.16, .16]) g.add(box(.03, .25, .03, tint, x, y + .125, z));
    for (const z of [-.16, .16]) g.add(box(1.36, .03, .03, tint, 0, y + .245, z));
    for (const x of [-.66, -.22, .22, .66]) g.add(box(.03, .03, .32, tint, x, y + .245, 0));
    if (f < 2) g.add(box(1.38, .012, .36, slabM, 0, y + .266, 0));
    const brace = box(.012, .49, .012, tint, 0, y + .125, .165); brace.rotation.z = (f % 2 ? 1 : -1) * 1.05; g.add(brace);
  }
  return g;
}
// MEP: duct, pipes with a valve, and an electrical panel
function pipeModel() {
  const g = new THREE.Group(), zinc = mat('#b9c3c6', { metalness: .55, roughness: .4 });
  const pipe = (r, len, m, x, y, z) => { const p = cyl(r, r, len, m, x, y, z); p.rotation.z = Math.PI / 2; return p; };
  g.add(box(1.5, .2, .24, zinc, -.35, .62, -.04));
  for (const x of [-1, -.6, -.2, .2]) g.add(box(.03, .24, .28, zinc, x, .62, -.04));
  const red = mat('#b3363f'), blue = mat('#2f6fb3'), green = mat('#3b8a5c');
  [[red, .4], [blue, .28], [green, .16]].forEach(([m, y], i) => {
    g.add(pipe(.035, 1.5, m, -.35, y, .06), cyl(.035, .035, y, m, -.9 + i * .22, y / 2, .06), ball(.045, m, -.9 + i * .22, y, .06));
  });
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(.07, .014, 8, 20), red); wheel.position.set(0, .4, .15); g.add(wheel);
  for (const x of [-1.05, .36]) g.add(box(.04, .74, .04, mat(STEEL), x, .37, -.12));
  g.add(box(.42, .58, .16, mat('#e3e7e6'), .85, .31, 0), box(.36, .5, .01, mat('#cfd6d5'), .85, .31, .083), box(.1, .1, .012, mat('#f2c744'), .85, .42, .09));
  return g;
}
// Electrical: distribution panels and a cable tray
function panelModel(tint) {
  const g = new THREE.Group(), zinc = mat('#b9c3c6');
  [-.8, -.25, .3].forEach((x, i) => {
    g.add(box(.46, .62, .18, mat('#e3e7e6'), x, .31, 0), box(.4, .54, .01, mat('#cfd6d5'), x, .31, .093), box(.1, .1, .012, mat('#f2c744'), x, .46, .1));
    for (let k = 0; k < 4; k++) g.add(box(.22, .03, .015, k === i ? tint : mat('#39434a'), x, .12 + k * .06, .1));
  });
  g.add(box(1.9, .03, .2, zinc, 0, .72, 0));
  ['#b3363f', '#2f6fb3', '#3b8a5c', '#39434a'].forEach((c, i) => g.add(box(1.86, .025, .025, mat(c), 0, .745, -.06 + i * .04)));
  for (const x of [.75, .9, 1.05]) g.add(cyl(.05, .05, .3, mat('#39434a'), x, .15, 0));
  return g;
}
// BIM: a building massing model
function massModel(tint) {
  const g = new THREE.Group(), pale = mat('#e9eeec');
  g.add(box(1.7, .03, .46, mat('#aebbb9'), 0, .015, 0));
  [[-.55, .42, .5], [-.1, .62, .36], [.38, .3, .54], [.7, .5, .2]].forEach(([x, h, w], i) => {
    for (let y = .06; y < h; y += .08) g.add(box(w, .05, .32, i === 1 ? tint : pale, x, y, 0), box(w - .04, .03, .28, mat('#7fb4c4'), x, y + .04, 0));
  });
  return g;
}
// Architectural: drawings, rolls in a rack and a set square
function drawingTable(tint) {
  const g = new THREE.Group(), paper = mat('#f7f9f8');
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.95, .44), new THREE.MeshStandardMaterial({ map: planTexture(), roughness: .9 }));
  sheet.rotation.x = -Math.PI / 2; sheet.position.set(-.5, .008, 0); g.add(sheet);
  for (let i = 0; i < 6; i++) { const r = cyl(.032, .032, .5, i % 3 ? paper : mat('#9cc0dd'), .45 + (i % 3) * .075, .035 + Math.floor(i / 3) * .062, 0); r.rotation.x = Math.PI / 2; g.add(r); }
  for (let i = 0; i < 4; i++) g.add(box(.055, .26, .2, i % 2 ? tint : mat('#35536b'), .85 + i * .062, .13, -.05));
  return g;
}
const planTexture = () => paint(512, 240, (g, w, h) => {
  g.fillStyle = '#2d5f94'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 4; g.strokeRect(14, 14, w - 28, h - 28);
  g.strokeRect(50, 46, 300, 150); g.lineWidth = 3;
  g.beginPath(); g.moveTo(160, 46); g.lineTo(160, 196); g.moveTo(160, 120); g.lineTo(350, 120); g.moveTo(250, 120); g.lineTo(250, 196);
  g.moveTo(190, 120); g.arc(160, 120, 30, 0, 1.57); g.moveTo(392, 150); g.lineTo(480, 150); g.moveTo(392, 175); g.lineTo(480, 175); g.stroke();
});
export const coffeeShift = (offices) => podX(offices.columns - 1) - 2.6;

function buildShell(rows, tex, offices) {
  const g = new THREE.Group();
  const { x0, x1, z0, h } = ROOM;
  const z1 = FRONT_ROW + (rows - 1) * ROW + 2.5;
  const W = x1 - x0, D = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;

  const ft = tex.floor.clone();
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping;
  ft.repeat.set(W / 7, D / 7);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: ft, roughness: .7 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0, cz); floor.receiveShadow = true;
  const base = box(W + .4, .3, D + .4, mat('#6d7a7c'), cx, -.16, cz);
  base.castShadow = false;
  g.add(floor, base);

  const walls = [];
  const wall = (len, color, glow, pos, rot, inside) => {
    const w = new THREE.Group();
    const b = box(len, h, .2, mat(color, glow), 0, h / 2, -.1);
    b.castShadow = false;
    const skirt = box(len, .12, .04, mat(WHITE), 0, .06, .02);
    w.add(b, skirt);
    w.position.copy(pos); w.rotation.y = rot;
    w.userData.inside = inside;
    walls.push(w); g.add(w);
    return w;
  };
  const wallBack = wall(W, '#3d6b66', {}, new THREE.Vector3(cx, 0, z0), 0, (p) => p.z > z0);
  const left = wall(D, '#eef3f0', { emissive: '#8f9c98', emissiveIntensity: .55 }, new THREE.Vector3(x0, 0, cz), Math.PI / 2, (p) => p.x > x0);
  const right = wall(D, '#eef3f0', { emissive: '#8f9c98', emissiveIntensity: .55 }, new THREE.Vector3(x1, 0, cz), -Math.PI / 2, (p) => p.x < x1);

  // Windows with daylight falling on the floor.
  const patch = new THREE.MeshBasicMaterial({ color: '#fff0c8', transparent: true, opacity: .32, depthWrite: false });
  const count = Math.max(2, Math.floor(D / 3.4));
  for (let i = 0; i < count; i++) {
    const z = z0 + (D / count) * (i + .5);
    if (!offices.plainWalls) { const w = buildWindow(tex.sky); w.position.set(-(z - cz), 1.85, 0); left.add(w); }
    if (!offices.plainWalls || i !== count >> 1) { const w2 = buildWindow(tex.sky); w2.position.set(z - cz, 1.85, 0); right.add(w2); }
    const s = new THREE.Shape([[.5, -1.1], [3.6, -.6], [3.6, 1.7], [.5, 1.2]].map(([a, b]) => new THREE.Vector2(a, -b)));
    const sun = new THREE.Mesh(new THREE.ShapeGeometry(s), patch);
    sun.rotation.x = -Math.PI / 2; sun.position.set(x0, .012, z);
    if (!offices.plainWalls) g.add(sun);
  }
  // Whiteboard
  const board = new THREE.Group();
  board.add(box(3.7, 1.75, .06, mat('#c4ccce'), 0, 0, .03));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(3.55, 1.6), new THREE.MeshStandardMaterial({ map: tex.board, roughness: .35 }));
  face.position.z = .066;
  board.add(face, box(1.2, .04, .12, mat('#c4ccce'), 0, -.9, .1));
  ['#2c6fb0', '#2e8b62', '#b8404a'].forEach((c, i) => board.add(box(.14, .03, .03, mat(c), -.3 + i * .22, -.86, .1)));
  board.position.set(offices.filter((o) => (o.block === 'back') === offices.hasBack).pop().x - cx, 1.72, 0);
  if (!offices.plainWalls) wallBack.add(board);

  for (const o of offices) {
    const back = o.block === 'back', x = o.x, tint = mat(o.color), w = o.cols * PITCH;
    const zEnd = back ? BACK_END : z1 - 1.15, zStart = back ? -5.1 : FRONT_ROW - 1.25;
    // Name on the floor at the entrance, readable from the front and from above
    const mw = Math.min(5.2 * (o.cols > 1 ? 1.75 : 1), w - 1.2);
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(mw, mw / (o.cols > 1 ? 10 : 7)), new THREE.MeshStandardMaterial({ map: signTexture(o, o.cols > 1 ? 10 : 7), roughness: .9 }));
    mark.rotation.x = -Math.PI / 2; mark.position.set(x, .014, back ? BACK_END + .1 : z1 - .6); mark.receiveShadow = true;
    g.add(mark);
    // Carpet under the desks
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(w - 2.5, zEnd - zStart - .6), new THREE.MeshStandardMaterial({ color: o.color, roughness: 1, transparent: true, opacity: .2, depthWrite: false }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(x, .008, (zStart + zEnd) / 2 - .2); rug.receiveShadow = true;
    g.add(rug);
    // Glass partition to the next office in the same block
    if (!o.last) {
      const px = x + w / 2, L = zEnd - .5 - zStart, mid = zStart + L / 2, n = Math.round(L / 2.2);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(.03, 1.75, L), mat('#bfe0e6', { transparent: true, opacity: .2, roughness: .1, depthWrite: false }));
      pane.position.set(px, .95, mid);
      g.add(pane, box(.07, .05, L, mat(WHITE), px, 1.85, mid), box(.07, .07, L, mat(WHITE), px, .035, mid));
      for (let k = 0; k <= n; k++) g.add(box(.07, 1.85, .06, mat(WHITE), px, .93, zStart + (L / n) * k));
    }
    if ((!back && offices.hasBack) || offices.plainWalls) continue;
    if (!back && o.cols > 1) for (const s of [-1, 1]) { const win = buildWindow(tex.sky, 1.9); win.position.set(x + s * 3.5 - cx, 1.62, 0); wallBack.add(win); }
    // Design departments have the back wall: a sign, windows and a piece of their work
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.7, .46), new THREE.MeshBasicMaterial({ map: signTexture(o, 8) }));
    sign.position.set(x - cx, 2.93, .04);
    wallBack.add(sign);
    if (!o.last) for (const s of [-1, 1]) { const win = buildWindow(tex.sky, 1.9); win.position.set(x + s * 1.25 - cx, 1.62, 0); wallBack.add(win); }
    const show = new THREE.Group();
    show.add(box(2.5, .6, .55, mat('#dde3e1'), 0, .3, 0), box(2.56, .04, .6, mat(WOOD), 0, .62, 0), box(2.5, .05, .01, tint, 0, .5, .28));
    for (const s of [-.62, 0, .62]) show.add(box(.16, .02, .02, mat(STEEL), s, .42, .285));
    const m = ({ structural: steelModel, aswaq: steelModel, mechanical: pipeModel, electrical: panelModel, bim: massModel }[o.id] || drawingTable)(tint); m.position.y = .64; show.add(m);
    show.position.set(x, 0, z0 + .38);
    g.add(show);
  }

  // Shelf above the coffee counter
  const shelf = new THREE.Group();
  shelf.add(box(3.2, .05, .28, mat(WOOD), 0, 0, .15));
  ['#e9e4d6', '#7fa8a0', '#e9e4d6', '#35536b', '#7fa8a0', '#e9e4d6'].forEach((c, i) => shelf.add(cyl(.06, .05, .13, mat(c), -1.2 + i * .32, .09, .15)));
  shelf.add(plant(.35, .95, .02, .15));
  shelf.position.set(9.8 + coffeeShift(offices) - cx, 1.95, 0);
  wallBack.add(shelf);

  // Plants that follow the room's corners
  g.add(plant(1.25, x0 + .7, 0, z0 + .7), plant(1.1, x0 + .65, 0, z1 - .7), plant(1.2, 4.9 + coffeeShift(offices) + (offices.plainWalls ? 1.85 : 0), 0, z0 + .65), plant(1.15, x1 - .7, 0, z1 - .7));
  bake(g, walls);
  for (const w of walls) { bake(w); w.children.forEach((c) => { c.castShadow = false; }); }
  g.userData = { walls, z1, cx, cz, W, D };
  return g;
}

export function plant(scale = 1, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.add(cyl(.2, .15, .34, mat('#e4e8e6'), 0, .17, 0), cyl(.18, .18, .02, mat('#4a3a2c'), 0, .34, 0));
  const leaf = geo('leaf', () => { const s = new THREE.SphereGeometry(.5, 8, 6); s.scale(.24, 1, .07); s.translate(0, .5, 0); return s; });
  const r = rng(Math.round(Math.abs(x * 31 + z * 17) * 10) + 3);
  for (let i = 0; i < 13; i++) {
    const m = new THREE.Mesh(leaf, mat(i % 3 ? LEAF : '#5b9a68'));
    const s = .55 + r() * .4;
    m.scale.setScalar(s);
    m.position.y = .32;
    m.rotation.set(0, i * 2.4, 0);
    m.rotateX(.2 + r() * .65);
    m.castShadow = true;
    g.add(m);
  }
  g.scale.setScalar(scale);
  g.position.set(x, y, z);
  return g;
}

// --- coffee area ------------------------------------------------------------

export const COFFEE_SPOTS = [
  { x: 7.7, z: -5.35, yaw: .35 }, { x: 8.75, z: -5.4, yaw: -.35 },
  { x: 10.5, z: -5.35, yaw: .35 }, { x: 11.55, z: -5.4, yaw: -.35 },
];

function buildCoffee(shift) {
  const g = new THREE.Group();
  g.position.x = shift;
  for (const s of COFFEE_SPOTS) s.x += shift;
  const top = mat('#e9ecea', { roughness: .4 });
  // Counter
  g.add(box(4.4, .88, .62, mat('#33504f'), 9.8, .44, -7.6), slab(4.55, .06, .72, .04, top, 9.8, .91, -7.58));
  for (let i = 0; i < 4; i++) g.add(box(1.02, .7, .02, mat('#3d5f5d'), 8.18 + i * 1.08, .46, -7.28), box(.3, .025, .03, mat('#c9b27a', { metalness: .6, roughness: .35 }), 8.18 + i * 1.08, .74, -7.26));
  // Coffee machine
  const m = new THREE.Group(), dark = mat('#2a3135', { roughness: .4 }), chrome = mat('#cfd6d8', { metalness: .8, roughness: .25 });
  m.add(box(.62, .12, .42, dark, 0, .06, 0), box(.62, .34, .2, chrome, 0, .29, -.11), box(.62, .14, .42, dark, 0, .5, 0));
  for (const x of [-.15, .15]) m.add(cyl(.045, .035, .1, chrome, x, .39, .09), cyl(.035, .03, .07, mat('#fff'), x, .16, .09));
  m.position.set(9, .94, -7.6);
  g.add(m, cyl(.1, .1, .3, mat('#b6533f'), 9.75, 1.09, -7.62), cyl(.07, .09, .22, chrome, 10.1, 1.05, -7.6));
  for (let i = 0; i < 4; i++) g.add(cyl(.045, .04, .09, mat(i % 2 ? '#7fa8a0' : '#f3f5f4'), 10.55 + (i % 2) * .13, .985, -7.68 + (i >> 1) * .14));
  // Fridge
  g.add(slab(.8, 1.75, .7, .05, mat('#dfe4e3', { roughness: .4 }), 12.5, .875, -7.55), box(.03, .5, .04, chrome, 12.2, 1.1, -7.17));
  // High tables
  for (const x of [8.2, 11]) g.add(cyl(.42, .42, .04, mat(WOOD), x, 1.04, -4.5, 32), cyl(.035, .035, 1, mat(STEEL), x, .52, -4.5), cyl(.25, .27, .03, mat(STEEL), x, .015, -4.5, 28));
  // Lounge
  const rug = cyl(2.1, 2.1, .02, mat('#44687c', { roughness: 1 }), 9.7, .012, .35, 48);
  const rug2 = cyl(1.75, 1.75, .02, mat('#557d90', { roughness: 1 }), 9.7, .016, .35, 48);
  rug.castShadow = rug2.castShadow = false;
  g.add(rug, rug2, sofa('#8c6f86', 11.35, .35, -Math.PI / 2), sofa('#8c6f86', 9.7, -1.3, 0));
  g.add(cyl(.5, .5, .05, mat(WOOD), 9.6, .38, .45, 32), cyl(.05, .22, .36, mat(STEEL), 9.6, .18, .45));
  g.add(cyl(.045, .04, .09, mat('#f3f5f4'), 9.45, .45, .35), box(.26, .025, .2, mat('#35536b'), 9.75, .418, .6));
  g.add(plant(1, 11.5, 0, -1.3));
  // Floor lamp
  g.add(cyl(.17, .18, .03, mat(STEEL), 8.2, .015, -1.5), cyl(.018, .018, 1.6, mat(STEEL), 8.2, .8, -1.5), cyl(.13, .22, .26, mat('#fff1cf', { emissive: '#ffdf9a', emissiveIntensity: .55 }), 8.2, 1.62, -1.5));
  return g;
}
function sofa(color, x, z, yaw) {
  const g = new THREE.Group(), m = mat(color, { roughness: 1 }), c = mat('#9c7f96', { roughness: 1 });
  g.add(slab(1.9, .26, .8, .08, m, 0, .25, 0), slab(1.9, .5, .2, .08, m, 0, .58, -.34));
  for (const s of [-1, 1]) g.add(slab(.2, .42, .8, .07, m, s * .92, .36, 0), slab(.78, .14, .6, .06, c, s * .4, .44, .06));
  for (const a of [-.8, .8]) for (const b of [-.3, .3]) g.add(cyl(.025, .02, .12, mat(WOOD), a, .06, b));
  g.position.set(x, 0, z); g.rotation.y = yaw;
  return g;
}

// --- desks --------------------------------------------------------------------

const screenTexture = () => paint(256, 512, (g, w, h) => {
  // Abstract coloured bars only: the office never has anyone's code to show.
  g.fillStyle = '#10262b'; g.fillRect(0, 0, w, h);
  const r = rng(99), colors = ['#57d6b2', '#8fb7ff', '#f2d479', '#d7e6e8', '#c69bf0'];
  for (let y = 14; y < h; y += 22) {
    let x = 18 + Math.floor(r() * 4) * 18;
    for (let k = 0; k < 1 + r() * 3; k++) { const b = 20 + r() * 60; g.fillStyle = colors[Math.floor(r() * 5)]; g.fillRect(x, y, b, 9); x += b + 10; }
  }
});
const glowTexture = () => paint(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(.45, 'rgba(255,255,255,.28)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});

/** One workplace. Local space: the person sits at the origin and faces +z. */
class Seat {
  constructor(index, office, cx, z, side, tex) {
    this.index = index;
    this.office = office;
    this.x = cx + side * 1.25;
    this.z = z;
    this.yaw = -side * Math.PI / 2;
    this.aisleX = cx + side * 2.6;
    const g = this.group = new THREE.Group();
    g.position.set(this.x, 0, this.z);
    g.rotation.y = this.yaw;

    const wood = mat(WOOD), steel = mat(STEEL), r = rng(index * 97 + 11);
    g.add(slab(1.72, .045, .78, .05, wood, 0, .735, .85));
    for (const x of [-.76, .76]) g.add(box(.05, .71, .05, steel, x, .355, .52), box(.05, .71, .05, steel, x, .355, 1.18), box(.05, .04, .7, steel, x, .03, .85));
    g.add(slab(.36, .5, .5, .03, mat('#dde3e1'), .52, .3, .88), box(.14, .02, .02, steel, .52, .44, .62), box(.14, .02, .02, steel, .52, .26, .62));
    g.add(slab(.44, .018, .15, .02, mat('#eef1f0'), 0, .768, .62), slab(.06, .025, .1, .02, mat('#eef1f0'), .33, .77, .62));

    // Monitor
    g.add(box(.2, .015, .16, steel, 0, .766, 1.1), box(.04, .22, .03, steel, 0, .87, 1.13));
    g.add(slab(.84, .035, .5, .03, mat('#232b30', { roughness: .5 }), 0, 1.13, 1.1).rotateX(Math.PI / 2));
    this.screenTex = tex.screen.clone();
    this.screenTex.wrapT = THREE.RepeatWrapping;
    this.screenTex.repeat.set(1, .32);
    this.screenTex.offset.y = r();
    this.screenOn = new THREE.MeshBasicMaterial({ map: this.screenTex, color: '#000' });
    const screen = new THREE.Mesh(geo('screen', () => new THREE.PlaneGeometry(.78, .44)), this.screenOn);
    screen.position.set(0, 1.13, 1.079); screen.rotation.y = Math.PI;
    this.glow = new THREE.Mesh(geo('glow', () => new THREE.PlaneGeometry(1.75, 1.3)), new THREE.MeshBasicMaterial({ map: tex.glow, color: '#64f0cd', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    this.glow.position.set(0, 1.13, 1.125);
    this.spill = new THREE.Mesh(geo('spill', () => new THREE.PlaneGeometry(1.5, .9)), new THREE.MeshBasicMaterial({ map: tex.glow, color: '#64f0cd', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.spill.rotation.x = -Math.PI / 2; this.spill.position.set(0, .764, .84);
    // Status light on the back of the monitor, visible from across the room
    this.led = new THREE.MeshBasicMaterial({ color: '#4a555b' });
    const led = box(.34, .03, .01, this.led, 0, 1.13, 1.123); led.castShadow = false;
    g.add(screen, this.glow, this.spill, led);

    // Personal things
    const pick = Math.floor(r() * 4);
    if (pick !== 1) g.add(cyl(.04, .035, .09, mat(['#7fa8a0', '#35536b', '#f3f5f4'][index % 3]), -.42, .8, .66));
    if (pick === 0 || pick === 3) g.add(plant(.36, -.7, .755, 1.05));
    if (pick === 1) ['#35536b', '#8c6f86', '#c9b27a'].forEach((c, i) => g.add(box(.2, .035, .27, mat(c), -.64, .777 + i * .036, .95).rotateY(i * .15)));
    if (pick === 2) { const k = mat('#c9b27a'); g.add(cyl(.07, .07, .02, k, -.68, .765, 1.05), cyl(.01, .01, .36, k, -.68, .94, 1.05), cyl(.03, .09, .1, k, -.62, 1.12, 1)); }

    // Chair
    const c = this.chair = new THREE.Group(), cloth = mat('#4c6570', { roughness: 1 });
    c.add(slab(.5, .08, .48, .1, cloth, 0, .46, 0), slab(.46, .07, .54, .12, cloth, 0, .8, -.27).rotateX(Math.PI / 2 - .1), box(.05, .3, .03, steel, 0, .58, -.3), cyl(.03, .03, .3, steel, 0, .28, 0));
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4, leg = box(.04, .03, .28, steel, Math.sin(a) * .14, .1, Math.cos(a) * .14); leg.rotation.y = a; c.add(leg, ball(.032, steel, Math.sin(a) * .28, .035, Math.cos(a) * .28)); }
    bake(c);
    bake(g);
    g.add(c);

    // Selection ring and click target
    this.ring = new THREE.Mesh(geo('ring', () => {
      const o = new THREE.Shape(), a = 1.12, b0 = -.95, b1 = 1.28, q = .25;
      const rr = (p, k) => { const A = a - k, B0 = b0 + k, B1 = b1 - k; p.moveTo(-A + q, B0); p.lineTo(A - q, B0); p.quadraticCurveTo(A, B0, A, B0 + q); p.lineTo(A, B1 - q); p.quadraticCurveTo(A, B1, A - q, B1); p.lineTo(-A + q, B1); p.quadraticCurveTo(-A, B1, -A, B1 - q); p.lineTo(-A, B0 + q); p.quadraticCurveTo(-A, B0, -A + q, B0); };
      rr(o, 0); const hole = new THREE.Path(); rr(hole, .09); o.holes.push(hole);
      return new THREE.ShapeGeometry(o, 8);
    }), new THREE.MeshBasicMaterial({ color: '#1f6feb', transparent: true, side: THREE.DoubleSide }));
    this.ring.rotation.x = Math.PI / 2; this.ring.position.y = .02; this.ring.visible = false;
    this.hit = new THREE.Mesh(geo('hit', () => new THREE.BoxGeometry(2, 1.7, 2.1)), new THREE.MeshBasicMaterial({ visible: false }));
    this.hit.position.set(0, .85, .2);
    g.add(this.ring, this.hit);
    this.level = 0;
    this.chairZ = 0;
  }

  /** level: 0 dark, .35 on but quiet, 1 busy */
  update(dt, t, level, color, chairZ) {
    const k = 1 - Math.exp(-6 * dt);
    this.level += (level - this.level) * k;
    this.chairZ += (chairZ - this.chairZ) * k;
    this.chair.position.z = this.chairZ;
    this.screenOn.color.setScalar(.06 + this.level * 1.1);
    const pulse = this.level > .6 ? .9 + Math.sin(t * 5 + this.index) * .1 : 1;
    const shine = Math.max(0, this.level - .35) / .65;
    this.glow.material.opacity = shine * .75 * pulse;
    this.spill.material.opacity = shine * .5 * pulse;
    this.glow.visible = this.spill.visible = shine > .01;
    if (this.level > .6) this.screenTex.offset.y -= dt * .09;
    this.led.color.set(color);
    if (this.ring.visible) this.ring.material.opacity = .75 + Math.sin(t * 4) * .2;
  }
}

// --- the whole office ------------------------------------------------------------

export class Building {
  constructor(scene, offices) {
    this.scene = scene;
    this.offices = offices;
    arrange(offices);
    ROOM.x1 = 13 + coffeeShift(offices);
    this.tex = { floor: floorTexture(), sky: new THREE.MeshBasicMaterial({ map: skyTexture() }), board: whiteboardTexture(), screen: screenTexture(), glow: glowTexture() };
    this.seats = [];
    this.rows = 0;
    scene.add(bake(buildCoffee(coffeeShift(offices))));
    this.grow(3);
  }
  grow(rows) {
    if (rows <= this.rows) return;
    const before = this.rows;
    this.rows = rows;
    if (this.shell) this.scene.remove(this.shell);
    this.shell = buildShell(rows, this.tex, this.offices);
    this.scene.add(this.shell);
    const desk = (office, row, z) => {
      const o = this.offices[office];
      for (let c = 0; c < o.cols; c++) for (const side of [-1, 1]) {
        const seat = new Seat(this.seats.length, office, podX(o.first + c), z, side, this.tex);
        this.seats.push(seat);
        this.scene.add(seat.group);
      }
    };
    this.offices.forEach((o, i) => {
      if (o.block === 'back') { if (!before) for (let r = 0; r < BACK_ROWS; r++) desk(i, r, FIRST_ROW + r * ROW); }
      else for (let r = before; r < rows; r++) desk(i, r, FRONT_ROW + r * ROW);
    });
  }
  /** The floor area of one office, for the camera. */
  area(office) {
    const o = this.offices[office], back = o.block === 'back', z0 = back ? -6.5 : FRONT_ROW - 1.5, z1 = back ? BACK_END + .6 : this.frontZ;
    return { cx: o.x, cz: (z0 + z1) / 2, W: o.cols * PITCH, D: z1 - z0 };
  }
  get frontZ() { return this.shell.userData.z1; }
  get bounds() { return this.shell.userData; }
  /** Hide whichever walls stand between the camera and the room. */
  openTo(camera) { for (const w of this.shell.userData.walls) w.visible = w.userData.inside(camera.position); }
}
