// The people: a small jointed figure, a set of poses, and walking.
import * as THREE from './vendor/three.module.js';
import { mat, ball, cyl, slab, paint, bake, CORRIDOR_Z, COFFEE_SPOTS } from './office.js';

// No orange here: that colour is reserved for "Needs you".
const SHIRTS = ['#3c6e9c', '#8a4b5d', '#4f8f74', '#6b5b95', '#c2a24a', '#2f7f8c', '#a06a8c', '#56707f', '#7c8f45'];
const SKINS = ['#f0c9a8', '#d9a47c', '#a86f4a', '#7b4b31', '#e6b592'];
const HAIRS = ['#2b2320', '#5a3b28', '#1d1d22', '#8a5a34', '#77706b', '#c29a5b'];
const TROUSERS = ['#33414c', '#4a4640', '#2f3b55', '#55606a'];

const thoughtFrames = [0, 1, 2, 3].map((n) => paint(256, 256, (g) => {
  g.fillStyle = '#fff'; g.strokeStyle = 'rgba(70,90,110,.35)'; g.lineWidth = 5;
  const cloud = new Path2D();
  for (const [x, y, r] of [[78, 92, 44], [128, 68, 50], [180, 88, 46], [150, 118, 46], [100, 120, 44]]) { cloud.moveTo(x + r, y); cloud.arc(x, y, r, 0, 7); }
  for (const [x, y, r] of [[62, 186, 17], [36, 224, 10]]) { cloud.moveTo(x + r, y); cloud.arc(x, y, r, 0, 7); }
  g.stroke(cloud); g.fill(cloud);
  for (let i = 0; i < 3; i++) { g.fillStyle = i < n ? '#6a5fe0' : '#d5d3ee'; g.beginPath(); g.arc(88 + i * 42, 94, 13, 0, 7); g.fill(); }
}));

// Joint angles in radians. Negative x raises a limb forward.
const P = (o) => ({ hipY: .84, lean: 0, headX: 0, headY: 0, headZ: 0, lArmX: .05, lArmZ: .1, lElb: -.15, rArmX: .05, rArmZ: -.1, rElb: -.15, rElbZ: 0, lLeg: 0, lKnee: 0, rLeg: 0, rKnee: 0, z: 0, ...o });
const SIT = { hipY: .53, lLeg: -1.5, rLeg: -1.5, lKnee: 1.5, rKnee: 1.5 };
const POSES = {
  stand: P({}),
  working: P({ ...SIT, z: .13, lean: .1, headX: .1, lArmX: -.78, lElb: -1.05, rArmX: -.78, rElb: -1.05, lArmZ: -.08, rArmZ: .08 }),
  thinking: P({ ...SIT, z: -.02, lean: -.3, headX: -.22, headZ: .12, lArmX: -.35, lElb: -1.2, lArmZ: -.35, rArmX: -.95, rElb: -2.05, rArmZ: .28, lLeg: -1.35, lKnee: 1.15 }),
  relaxed: P({ ...SIT, z: .02, lean: -.24, headX: .02, lArmX: -.2, lElb: -.9, lArmZ: -.15, rArmX: -.35, rElb: -1.25, rLeg: -1.25, rKnee: .75, lLeg: -1.25, lKnee: .7 }),
  needs: P({ z: -.02, rArmX: 0, rArmZ: -2.62, rElb: 0, lArmX: .05, lArmZ: .2, lElb: -.25, headX: -.08 }),
  coffee: P({ rArmX: -.35, rElb: -1.45, rArmZ: .05, lArmX: .05, lArmZ: .14, lElb: -.3 }),
  helper: P({ lArmX: -.5, lElb: -1.15, lArmZ: -.25, rArmX: -.55, rElb: -1.25, rArmZ: .3, headX: .28 }),
};

const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const turn = (a, b, k, dt) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * (1 - Math.exp(-k * dt));

export class Person {
  constructor(scene, seed, { helper = false, helmet = '' } = {}) {
    this.helmet = helmet;
    this.scene = scene;
    this.seed = seed;
    this.helper = helper;
    this.phase = seed * 1.7;
    this.pose = { ...POSES[helper ? 'helper' : 'stand'] };
    this.pop = 0;
    this.#build(seed, helper);
    scene.add(this.root);
  }

  #build(seed, helper) {
    const pick = (list, k) => list[Math.abs(seed * k + 3) % list.length];
    const shirt = mat(helper ? '#e8ecea' : pick(SHIRTS, 1)), skin = mat(pick(SKINS, 2)), hair = mat(pick(HAIRS, 5), { roughness: 1 });
    const cloth = mat(pick(TROUSERS, 3)), shoe = mat('#20262a');
    const root = this.root = new THREE.Group();
    const hips = this.hips = new THREE.Group();
    const torso = this.torso = new THREE.Group();
    root.add(hips);
    hips.add(slab(.34, .17, .22, .08, cloth, 0, .02, 0), torso);

    const chest = new THREE.Mesh(new THREE.CapsuleGeometry(.165, .25, 6, 18), shirt);
    chest.scale.set(1.14, 1, .8); chest.position.y = .28; chest.castShadow = true;
    torso.add(chest, cyl(.06, .065, .1, skin, 0, .56, 0));
    if (helper) torso.add(slab(.09, .01, .12, .01, mat('#2f7f8c'), .08, .36, .137).rotateX(Math.PI / 2)); // badge

    const head = this.head = new THREE.Group();
    head.position.y = .6;
    const skull = ball(.17, skin, 0, .14, 0); skull.scale.set(.95, 1.06, .96);
    head.add(skull);
    const eye = mat('#1c2226', { roughness: .3 });
    for (const s of [-1, 1]) head.add(ball(.019, eye, s * .062, .145, .155), ball(.03, skin, s * .163, .13, 0));
    head.add(ball(.018, skin, 0, .11, .17));
    const smile = new THREE.Mesh(new THREE.TorusGeometry(.04, .007, 6, 12, Math.PI * .8), mat('#8d4a42'));
    smile.position.set(0, .085, .152); smile.rotation.z = Math.PI * 1.1; head.add(smile);
    // Hair
    const style = Math.abs(seed) % 4;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(.184, 20, 12, 0, 7, 0, Math.PI * .5), hair);
    cap.position.set(0, .165, -.012); cap.rotation.x = -.32; cap.castShadow = true;
    head.add(cap);
    if (this.helmet) {
      const hat = new THREE.Mesh(new THREE.SphereGeometry(.215, 20, 12, 0, 7, 0, Math.PI * .5), mat(this.helmet)); hat.position.set(0, .2, -.005); hat.castShadow = true;
      head.add(hat, cyl(.235, .235, .018, mat(this.helmet), 0, .2, .025), slab(.05, .03, .36, .01, mat(this.helmet), 0, .41, 0));
    }
    if (style === 1 && !this.helmet) head.add(ball(.075, hair, 0, .33, -.07));
    if (style === 2) { const long = ball(.17, hair, 0, .07, -.055); long.scale.set(1.08, 1.25, .8); head.add(long); }
    if (style === 3 && !this.helmet) { const fringe = ball(.1, hair, .05, .29, .075); fringe.scale.set(1.25, .55, .8); head.add(fringe); }
    if (!helper && !this.helmet && seed % 5 === 1) { // headphones
      const band = new THREE.Mesh(new THREE.TorusGeometry(.19, .014, 8, 24, Math.PI), mat('#2a3135')); band.position.y = .15; head.add(band);
      for (const s of [-1, 1]) head.add(cyl(.055, .055, .04, mat('#2a3135'), s * .185, .14, 0).rotateZ(Math.PI / 2));
    }
    torso.add(head);

    const limb = (r, len, m) => { const g = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 12), m); g.position.y = -len / 2; g.castShadow = true; return g; };
    const arm = (s) => {
      const up = new THREE.Group(), fore = new THREE.Group();
      up.position.set(s * .205, .47, 0);
      up.add(limb(.052, .25, shirt), fore);
      fore.position.y = -.26;
      fore.add(limb(.042, .2, skin), ball(.053, skin, 0, -.255, 0));
      torso.add(up);
      return [up, fore];
    };
    [this.lArm, this.lFore] = arm(1);
    [this.rArm, this.rFore] = arm(-1);
    const leg = (s) => {
      const up = new THREE.Group(), low = new THREE.Group();
      up.position.set(s * .09, 0, 0);
      up.add(limb(.075, .36, cloth), low);
      low.position.y = -.38;
      low.add(limb(.06, .34, cloth), slab(.11, .08, .22, .04, shoe, 0, -.41, .045));
      hips.add(up);
      return [up, low];
    };
    [this.lLeg, this.lShin] = leg(1);
    [this.rLeg, this.rShin] = leg(-1);

    if (helper) {
      const pad = slab(.2, .014, .27, .02, mat('#232b30'), .02, -.27, .07); pad.rotation.set(1.1, 0, 0);
      const glass = slab(.17, .004, .23, .01, mat('#8feeda', { emissive: '#4fd9bb', emissiveIntensity: .7 }), 0, .01, 0);
      pad.add(glass); this.lFore.add(pad);
    } else {
      this.mug = new THREE.Group();
      this.mug.add(cyl(.042, .036, .09, mat('#f3f5f4')), cyl(.036, .036, .005, mat('#4b2f1e'), 0, .044, 0));
      this.mug.position.set(0, -.27, .05); this.mug.visible = false;
      this.rFore.add(this.mug);
      this.thought = new THREE.Sprite(new THREE.SpriteMaterial({ map: thoughtFrames[0], transparent: true, depthWrite: false }));
      this.thought.scale.setScalar(0); this.thought.visible = false;
      this.scene.add(this.thought);
    }
    // One mesh per moving part
    const joints = [head, torso, hips, this.lFore, this.lArm, this.rFore, this.rArm, this.lShin, this.lLeg, this.rShin, this.rLeg];
    if (this.mug) { bake(this.mug); joints.push(this.mug); }
    for (const j of joints) bake(j, joints.filter((k) => k !== j));
  }

  // --- session people -----------------------------------------------------

  sitAt(seat, { walkIn = false, frontZ = 6 } = {}) {
    this.seat = seat;
    this.frontZ = frontZ;
    this.status = 'idle';
    this.at = walkIn ? null : 'seat';
    this.pos = walkIn ? new THREE.Vector3(seat.aisleX, 0, frontZ - .4) : new THREE.Vector3(seat.x, 0, seat.z);
    this.yaw = walkIn ? Math.PI : seat.yaw;
    this.path = [];
    this.goal = this.at;
    this.idleFor = 0;
    this.breakAt = 5 + (this.seed % 4) * 5;
    if (!walkIn) { this.pose = { ...POSES.relaxed }; this.pop = 1; }
  }
  setStatus(status) {
    if (status !== this.status) { this.status = status; this.idleFor = 0; }
  }
  leave() { this.leaving = true; }
  /** Walk from the current desk to another one. */
  moveTo(seat) {
    const old = this.seat;
    this.seat = seat; this.goal = 'seat'; this.at = null; this.coffee = undefined; this.idleFor = 0;
    const V = (x, z) => new THREE.Vector3(x, 0, z), path = [];
    if (Math.abs(this.pos.z - old.z) < .2 && Math.abs(this.pos.x - old.x) < 1.5) path.push(V(old.aisleX, old.z));
    const x = path.length || Math.abs(this.pos.x - old.aisleX) < .25 ? old.aisleX : this.pos.x;
    this.path = [...path, V(x, CORRIDOR_Z), V(seat.aisleX, CORRIDOR_Z), V(seat.aisleX, seat.z), V(seat.x, seat.z)];
  }

  #go(goal, coffee) {
    if (goal === this.goal) return;
    const { seat, pos } = this, path = [];
    const V = (x, z) => new THREE.Vector3(x, 0, z);
    const nearDesk = this.at === 'seat' || (Math.abs(pos.z - seat.z) < .2 && Math.abs(pos.x - seat.x) < 1.5);
    const inAisle = Math.abs(pos.x - seat.aisleX) < .25;
    if (goal === 'seat') {
      if (!nearDesk) { if (!inAisle) path.push(V(pos.x, CORRIDOR_Z), V(seat.aisleX, CORRIDOR_Z)); path.push(V(seat.aisleX, seat.z)); }
      path.push(V(seat.x, seat.z));
    } else {
      if (nearDesk) path.push(V(seat.aisleX, seat.z));
      if (goal === 'coffee') {
        path.push(V(seat.aisleX, CORRIDOR_Z));
        this.spot = COFFEE_SPOTS[coffee];
        path.push(V(this.spot.x, CORRIDOR_Z), V(this.spot.x, this.spot.z));
      } else { // out
        if (!nearDesk && !inAisle) path.push(V(pos.x, CORRIDOR_Z), V(seat.aisleX, CORRIDOR_Z));
        path.push(V(seat.aisleX, this.frontZ - .3));
      }
    }
    this.goal = goal; this.at = null; this.path = path;
  }

  /** takeSpot() returns a free coffee spot index or -1. Returns false when gone. */
  update(dt, t, camera, takeSpot) {
    if (this.leaving) this.#go('out');
    else if (this.status !== 'idle') { this.#go('seat'); this.coffee = undefined; }
    else {
      this.idleFor += dt;
      if (this.at === 'seat' && this.idleFor > this.breakAt) {
        const i = takeSpot();
        this.idleFor = 0;
        if (i >= 0) { this.coffee = i; this.#go('coffee', i); this.breakAt = 24 + (this.seed % 3) * 6; }
      } else if (this.at === 'coffee' && this.idleFor > this.breakAt) {
        this.#go('seat'); this.coffee = undefined; this.idleFor = 0; this.breakAt = 35 + (this.seed % 4) * 9;
      } else if (this.at === null && this.goal === null) this.#go('seat');
    }

    let pose, add = {};
    const walking = this.path.length > 0;
    if (walking) {
      const speed = this.status === 'idle' && !this.leaving ? 1.25 : 2.6;
      let step = speed * dt;
      while (step > 0 && this.path.length) {
        const to = this.path[0], d = this.pos.distanceTo(to);
        if (d <= step) { this.pos.copy(to); this.path.shift(); step -= d; }
        else {
          this.wantYaw = Math.atan2(to.x - this.pos.x, to.z - this.pos.z);
          this.pos.add(to.clone().sub(this.pos).multiplyScalar(step / d)); step = 0;
        }
      }
      this.yaw = turn(this.yaw, this.wantYaw, 12, dt);
      this.stride = (this.stride || 0) + speed * dt * 4.6;
      const s = Math.sin(this.stride);
      pose = P({ lean: .04 });
      add = { lLeg: -s * .55, rLeg: s * .55, lKnee: Math.max(0, s) * .7, rKnee: Math.max(0, -s) * .7, lArmX: s * .5, rArmX: -s * .5, hipY: Math.abs(Math.cos(this.stride)) * .03 };
      if (!this.path.length) { this.at = this.goal; if (this.at === 'out') this.gone = true; }
    } else if (this.at === 'coffee') {
      this.yaw = turn(this.yaw, this.spot.yaw, 6, dt);
      pose = POSES.coffee;
      const sip = Math.max(0, Math.sin(t * .7 + this.phase) - .55) * 2.2;
      add = { rArmX: -sip * .55, rElb: -sip * .62, headX: -sip * .1, headY: Math.sin(t * .5 + this.phase) * .35 };
    } else ({ pose, add, yaw: this.yaw } = this.#deskPose(dt, t, camera));

    this.pop = this.gone ? damp(this.pop, 0, 8, dt) : damp(this.pop, 1, 7, dt);
    if (this.mug) this.mug.visible = this.at === 'coffee' || (this.status === 'idle' && this.at === 'seat') || (walking && this.goal === 'seat' && this.status === 'idle');
    this.#applyPose(pose, add, dt);

    const thinking = this.status === 'thinking' && this.at === 'seat';
    const size = this.thought.scale.x;
    const next = damp(size, thinking ? .74 : 0, 9, dt);
    this.thought.scale.setScalar(next);
    this.thought.visible = next > .02;
    if (this.thought.visible) {
      this.thought.material.map = thoughtFrames[Math.floor(t * 2 + this.phase) % 4];
      const e = camera.matrixWorld.elements;
      this.headPoint(this.thought.position);
      this.thought.position.x += e[0] * .46 + e[4] * .34;
      this.thought.position.y += e[1] * .46 + e[5] * .34 + Math.sin(t * 1.5 + this.phase) * .02;
      this.thought.position.z += e[2] * .46 + e[6] * .34;
    }
    return !(this.gone && this.pop < .03);
  }

  #deskPose(dt, t, camera) {
    if (this.status === 'needs') { // stand up, turn to whoever is watching, and wave
      const w = t + this.phase, c = camera.position;
      const yaw = turn(this.yaw, Math.atan2(c.x - this.pos.x, c.z - this.pos.z), 6, dt);
      return { yaw, pose: POSES.needs, add: { rElbZ: Math.sin(w * 9) * .5, rArmZ: Math.sin(w * 9 - .5) * .1, headZ: Math.sin(w * 4.5) * .05, hipY: Math.abs(Math.sin(w * 4.5)) * .025 } };
    }
    const yaw = turn(this.yaw, this.seat.yaw, 8, dt), q = t + this.phase;
    if (this.status === 'working') {
      const a = Math.sin(q * 15), b = Math.sin(q * 13 + 1.3), gate = Math.sin(q * 1.1) > -.75 ? 1 : .1;
      return { yaw, pose: POSES.working, add: { lElb: a * .11 * gate, rElb: b * .11 * gate, lArmZ: Math.sin(q * 3.1) * .05, rArmZ: Math.sin(q * 2.7) * .05, headY: Math.sin(q * .9) * .14, headX: Math.sin(q * 2) * .02 } };
    }
    if (this.status === 'thinking') return { yaw, pose: POSES.thinking, add: { lean: Math.sin(q * .9) * .05, headY: Math.sin(q * .55) * .35, headZ: Math.sin(q * .7) * .06 } };
    const sip = Math.max(0, Math.sin(q * .6) - .6) * 2.3;
    return { yaw, pose: POSES.relaxed, add: { lean: Math.sin(q * .8) * .025, headY: Math.sin(q * .4) * .4, rArmX: -sip * .6, rElb: -sip * .8 } };
  }

  // --- helpers ---------------------------------------------------------------

  standBeside(seat, slot) {
    const [lx, lz] = [[1.22, .3], [-1.22, .3], [1.3, -.5]][slot];
    const v = new THREE.Vector3(lx, 0, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), seat.yaw);
    this.pos = v.clone().add(new THREE.Vector3(seat.x, 0, seat.z));
    this.yaw = Math.atan2(-v.x, -v.z);
    this.slot = slot;
  }
  updateHelper(dt, t) {
    const q = t + this.phase;
    this.pop = damp(this.pop, this.leaving ? 0 : .86, 7, dt);
    this.#applyPose(POSES.helper, { rElb: Math.sin(q * 6) * .08, headY: Math.sin(q * .8) * .3, headX: Math.sin(q * .5) * .15, hipY: Math.sin(q * 1.6) * .006 }, dt);
    return !(this.leaving && this.pop < .03);
  }

  // --- shared ------------------------------------------------------------------

  #applyPose(target, add, dt) {
    const p = this.pose;
    for (const k in p) p[k] = damp(p[k], target[k], 7, dt);
    const v = (k) => p[k] + (add[k] || 0);
    this.root.position.set(this.pos.x + Math.sin(this.yaw) * p.z, 0, this.pos.z + Math.cos(this.yaw) * p.z);
    this.root.rotation.y = this.yaw;
    this.root.scale.setScalar(Math.max(.001, this.pop));
    this.hips.position.y = v('hipY');
    this.torso.rotation.x = v('lean');
    this.head.rotation.set(v('headX') - v('lean') * .6, v('headY'), v('headZ'));
    this.lArm.rotation.set(v('lArmX'), 0, v('lArmZ')); this.lFore.rotation.x = v('lElb');
    this.rArm.rotation.set(v('rArmX'), 0, v('rArmZ')); this.rFore.rotation.set(v('rElb'), 0, v('rElbZ'));
    this.lLeg.rotation.x = v('lLeg'); this.lShin.rotation.x = v('lKnee');
    this.rLeg.rotation.x = v('rLeg'); this.rShin.rotation.x = v('rKnee');
  }
  headPoint(out) { this.root.updateMatrixWorld(); return out.set(0, .14, 0).applyMatrix4(this.head.matrixWorld); }
  dispose() { this.scene.remove(this.root); if (this.thought) { this.scene.remove(this.thought); this.thought.material.dispose(); } }
}
