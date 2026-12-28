import * as T from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion(), clamp = T.MathUtils.clamp; let clips = null;
export function buildClips(json) {
  clips = {}; for (const n in json) { const J = json[n], tr = []; for (const k in J.t) { const [b, p] = k.split('|'), v = J.t[k], w = p === 'q' ? 4 : 3, c = v.length / w, times = Array.from({ length: c }, (_, i) => i / J.fps), nm = b.replace(/ /g, '_'); tr.push(p === 'q' ? new T.QuaternionKeyframeTrack(nm + '.quaternion', times, v) : new T.VectorKeyframeTrack(nm + '.position', times, v)); } clips[n] = new T.AnimationClip(n, (J.n - 1) / J.fps, tr); }
}
const v1 = V(), v2 = V(), v3 = V(), v4 = V(), v5 = V(), q1 = Q(), q2 = Q(), q3 = Q(), m1 = new T.Matrix4(), smooth = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
// x = fingrarnas riktning, y = handflatans normal
export function basis(x, y, out = Q()) { v1.copy(x).normalize(); v2.copy(y).addScaledVector(v1, -y.dot(v1)).normalize(); v3.crossVectors(v1, v2); m1.makeBasis(v1, v2, v3); return out.setFromRotationMatrix(m1); }
// fingerlägen: tumme, pekfinger, långfinger, ringfinger, lillfinger. [knoge, mitt, topp, sidled]
export const GRIP = {
  rest: [[.1, .25, .15, 0], [.18, .3, .2, 0], [.22, .35, .22, 0], [.26, .4, .24, 0], [.3, .42, .26, 0]],
  pinch: [[.35, .3, .35, .25], [.75, .85, .35, 0], [.72, .8, .4, 0], [.8, .95, .5, 0], [.9, 1.1, .6, 0]],
  open: [[-.1, .05, .05, -.1], [.05, .12, .1, 0], [.05, .1, .1, 0], [.1, .16, .1, 0], [.14, .2, .14, 0]],
  gun: [[.25, .5, .45, .1], [.25, .95, .5, 0], [.95, 1.35, .8, 0], [1.0, 1.35, .8, 0], [1.05, 1.35, .8, 0]],
  trig: [[.25, .5, .45, .1], [.4, 1.3, .7, 0], [.95, 1.35, .8, 0], [1.0, 1.35, .8, 0], [1.05, 1.35, .8, 0]]
};
const IDLE = ['idle1', 'idle2', 'idle3', 'wait', 'look'], STEP = { m: 1.214 / 1.2, f: 1.456 / 1.2 };
export class Person {
  constructor(src, char) {
    this.root = new T.Group(); this.body = clone(src); this.root.add(this.body); this.g = char[0]; this.char = char; this.b = {}; this.body.traverse(o => { if (o.name.startsWith('Bip01')) this.b[o.name.replace('Bip01_', '').replace('Bip01', 'root')] = o; });
    this.mixer = new T.AnimationMixer(this.body); this.act = {}; this.cur = null; this.finger = {}; for (const n in this.b) if (/Finger/.test(n)) this.finger[n] = this.b[n].quaternion.clone(); this.lids = ['LEyeBlinkTop', 'REyeBlinkTop'].map(n => this.b[n]).filter(Boolean).map(o => ({ o, q: o.quaternion.clone() }));
    this.mod = ['Spine', 'Neck', 'Head', 'L_UpperArm', 'L_Forearm', 'L_Hand', 'R_UpperArm', 'R_Forearm', 'R_Hand', 'Spine1', 'Spine2', 'Pelvis', 'L_Thigh', 'L_Calf', 'L_Foot', 'R_Thigh', 'R_Calf', 'R_Foot', 'L_Clavicle', 'R_Clavicle'].filter(n => this.b[n]).map(n => ({ o: this.b[n], q: this.b[n].quaternion.clone() }));
    this.base = 'idle1'; this.idle(IDLE[Math.random() * 3 | 0], 0); this.mixer.setTime(Math.random() * 10); this.look = V(0, 1.6, 9); this.lookNow = this.look.clone(); this.t = Math.random() * 9; this.blinkAt = 1 + Math.random() * 4; this.lookW = 1;
    // hands[s] = mål i världen: { p, x, n, w, k, pole }. w = 0 låter inspelningen styra armen
    this.hands = { L: this.mkHand(), R: this.mkHand() }; this.fing = { L: GRIP.rest.map(a => [...a]), R: GRIP.rest.map(a => [...a]) }; this.grip = { L: 'rest', R: 'rest' }; this.curl('L', 1); this.curl('R', 1); this.pos = V(); this.ry = 0; this.goal = null; this.speed = 0;
  }
  mkHand() { return { p: V(), x: V(0, 0, 1), n: V(0, -1, 0), pole: V(0, -1, 0), on: false, w: 0, k: 14, cp: V(), cx: V(0, 0, 1), cn: V(0, -1, 0) }; }
  action(n) { n = this.g + '_' + n; return this.act[n] ??= this.mixer.clipAction(clips[n]); }
  idle(n, fade = .5) { const a = this.action(n); this.next = a.getClip().duration * 2; if (a === this.cur) return; a.reset().setLoop(T.LoopPingPong).fadeIn(fade).play(); this.cur?.fadeOut(fade); this.cur = a; this.name = n; }
  once(n, loop) { const a = this.action(n); a.reset(); a.setLoop(loop ? T.LoopRepeat : T.LoopOnce); a.clampWhenFinished = true; a.fadeIn(.3).play(); if (this.cur !== a) this.cur?.fadeOut(.3); this.cur = a; this.name = n; this.next = loop ? 6 : a.getClip().duration - .3; }
  // ---- gå hit och vänd dig sedan åt ry
  place(p, ry) { this.pos.copy(p); this.ry = ry; this.goal = null; this.speed = 0; this.apply(); }
  walk(p, ry) { if (this.rag) return; if (this.pos.distanceTo(p) < .04) { this.goal = null; this.to = ry; return; } this.goal = p.clone(); this.to = ry; }
  apply() { this.root.position.copy(this.pos); this.root.rotation.y = this.ry; }
  move(dt) {
    const turn = (to, k) => { let d = (to - this.ry) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; this.ry += d * (1 - Math.exp(-k * dt)); return Math.abs(d); };
    if (this.goal) { v1.copy(this.goal).sub(this.pos).setY(0); const d = v1.length(), v = Math.min(1.35, Math.sqrt(2 * 1.9 * d) + .12); this.speed = smooth(this.speed, v, 6, dt); const off = turn(Math.atan2(v1.x, v1.z), 8); const s = Math.min(d, this.speed * dt * (off > 1.2 ? .35 : 1)); this.pos.addScaledVector(v1.normalize(), s); if (this.name !== 'walk') { this.idle('walk', .22); this.cur.setLoop(T.LoopRepeat); } this.cur.timeScale = clamp(this.speed / STEP[this.g], .5, 1.5); if (d < .03) { this.goal = null; this.speed = 0; } }
    else { if (this.name === 'walk') { this.cur.timeScale = 1; this.idle(this.base, .3); } if (this.to != null) turn(this.to, 6); } this.apply();
  }
  curl(s, dt) { const e = new T.Euler(), g = GRIP[this.grip[s]], F = this.fing[s], k = 1 - Math.exp(-16 * dt); for (let i = 0; i < 5; i++) { for (let j = 0; j < 4; j++) F[i][j] += (g[i][j] - F[i][j]) * k; ['', '1', '2'].forEach((x, j) => { const n = `${s}_Finger${i}${x}`, r = this.finger[n]; if (r) this.b[n].quaternion.copy(r).multiply(q1.setFromEuler(e.set(0, j ? 0 : F[i][3] * (s === 'R' ? 1 : -1), F[i][j]))); }); } }
  update(dt) {
    if (this.rag) { this.rag.step(dt); for (const l of this.lids) l.o.quaternion.copy(l.q).multiply(q1.setFromAxisAngle(v1.set(0, 0, 1), -.42)); return; }
    this.t += dt; this.move(dt); for (const m of this.mod) m.o.quaternion.copy(m.q); this.mixer.update(dt); for (const m of this.mod) m.q.copy(m.o.quaternion);
    if (!this.goal && (this.next -= dt) < 0) this.idle(this.calm ? this.base : IDLE[Math.random() * IDLE.length | 0], .7);
    // blicken
    this.lookNow.lerp(this.look, 1 - Math.exp(-5 * dt)); this.root.updateWorldMatrix(true, true); this.b.Head.getWorldPosition(v5); this.root.getWorldQuaternion(q2).invert(); v4.copy(this.lookNow).sub(v5).applyQuaternion(q2);
    const yaw = clamp(Math.atan2(v4.x, v4.z), -1.35, 1.35), pit = clamp(Math.atan2(v4.y, Math.hypot(v4.x, v4.z)), -.6, .35), rq = this.root.getWorldQuaternion(Q()), up = V(0, 1, 0), sp = this.b.Spine1; this.setWorld(sp, Q().setFromAxisAngle(up, yaw * .16).multiply(sp.getWorldQuaternion(Q())));
    if (this.leanA) this.setWorld(this.b.Spine, Q().setFromAxisAngle(V(1, 0, 0).applyQuaternion(rq), this.leanA).multiply(this.b.Spine.getWorldQuaternion(Q())));
    this.b.Head.getWorldQuaternion(q1); this.root.getWorldQuaternion(q2).invert(); v1.set(0, 1, 0).applyQuaternion(q1).applyQuaternion(q2); const y0 = Math.atan2(v1.x, v1.z), p0 = Math.asin(clamp(v1.y, -1, 1)); this.turnHead((yaw - y0 * .93) * this.lookW, (pit - p0) * .85 * this.lookW);
    this.blinkAt -= dt; const bl = this.blinkAt < 0 ? Math.sin(Math.min(1, -this.blinkAt / .16) * Math.PI) : 0; if (this.blinkAt < -.16) this.blinkAt = 1.8 + Math.random() * 4; for (const l of this.lids) l.o.quaternion.copy(l.q).multiply(q1.setFromAxisAngle(v1.set(0, 0, 1), -bl * .5));
    this.onPose?.(this); for (const s of 'LR') { const h = this.hands[s]; h.w = smooth(h.w, h.on ? 1 : 0, h.on ? 11 : 6, dt); this.curl(s, dt); if (h.w < .01) { this.wrist(s, h.cp); h.cx.set(1, 0, 0).applyQuaternion(this.b[s + '_Hand'].getWorldQuaternion(q3)); h.cn.set(0, 1, 0).applyQuaternion(q3); continue; } const k = h.snap ? 1 : 1 - Math.exp(-h.k * dt); h.snap = false; h.cp.lerp(h.p, k); h.cx.lerp(h.x, k).normalize(); h.cn.lerp(h.n, k).normalize(); this.arm(s, h.cp, h.cx, h.cn, h.pole, h.w); }
  }
  turnHead(yaw, pit) {
    this.root.getWorldQuaternion(q2); const up = V(0, 1, 0).applyQuaternion(q2), right = V(1, 0, 0).applyQuaternion(q2);
    for (const [n, k] of [['Neck', .4], ['Head', .6]]) { const o = this.b[n]; o.getWorldQuaternion(q3); q1.setFromAxisAngle(up, yaw * k).multiply(Q().setFromAxisAngle(right, -pit * k)); q3.premultiply(q1); this.setWorld(o, q3); }
    const H = this.b.Head; H.getWorldQuaternion(q3); const f = V(0, 1, 0).applyQuaternion(q3), u = V(1, 0, 0).applyQuaternion(q3), side = V().crossVectors(up, f).normalize(), roll = Math.asin(clamp(u.dot(side), -1, 1)); q3.premultiply(q1.setFromAxisAngle(f, roll * .75)); this.setWorld(H, q3);
  }
  setWorld(o, q) { o.parent.getWorldQuaternion(q2).invert(); o.quaternion.copy(q2.multiply(q)); o.updateMatrixWorld(true); }
  wrist(s, o = V()) { return this.b[s + '_Hand'].getWorldPosition(o); }
  shoulder(s, o = V()) { return this.b[s + '_UpperArm'].getWorldPosition(o); }
  // en punkt i handen: a längs fingrarna, b ut ur handflatan, c mot tummen
  inHand(s, a, b, c = 0, o = V()) { const H = this.b[s + '_Hand']; H.getWorldQuaternion(q3); return o.set(a, b, c).applyQuaternion(q3).add(H.getWorldPosition(v5)); }
  eye(o = V()) { const H = this.b.Head; H.getWorldQuaternion(q3); return o.set(.075, .1, 0).applyQuaternion(q3).add(H.getWorldPosition(v5)); }
  arm(s, pos, x, z, pole, w) {
    const U = this.b[s + '_UpperArm'], F = this.b[s + '_Forearm'], H = this.b[s + '_Hand'], t = pos.clone(), p = pole.clone(), S = U.getWorldPosition(V()), E = F.getWorldPosition(V()), W = H.getWorldPosition(V()); t.lerp(W, 1 - w);
    const a = S.distanceTo(E), b = E.distanceTo(W), d = t.clone().sub(S), l = Math.min(d.length(), (a + b) * .995); d.normalize(); const ca = clamp((a * a + l * l - b * b) / (2 * a * l), -1, 1), n = p.addScaledVector(d, -p.dot(d)).normalize(), el = S.clone().addScaledVector(d, a * ca).addScaledVector(n, a * Math.sqrt(Math.max(0, 1 - ca * ca))), end = S.clone().addScaledVector(d, l); if (w < 1) el.lerp(E, 1 - w);
    const aim = (o, from, to) => { const o0 = o.getWorldPosition(V()), q = Q().setFromUnitVectors(from.clone().sub(o0).normalize(), to.clone().sub(o0).normalize()); this.setWorld(o, q.multiply(o.getWorldQuaternion(Q()))); }; aim(U, E, el); aim(F, H.getWorldPosition(V()), end);
    const hq = basis(x, z), fx = V(1, 0, 0).applyQuaternion(F.getWorldQuaternion(q3)).normalize(), hy0 = V(0, 0, 1).applyQuaternion(H.getWorldQuaternion(Q())), hy1 = V(0, 0, 1).applyQuaternion(hq); hy0.addScaledVector(fx, -hy0.dot(fx)).normalize(); hy1.addScaledVector(fx, -hy1.dot(fx)).normalize(); // underarmen tar halva vridningen
    const an = Math.atan2(V().crossVectors(hy0, hy1).dot(fx), hy0.dot(hy1)); this.setWorld(F, Q().setFromAxisAngle(fx, an * .55 * w).multiply(F.getWorldQuaternion(Q()))); this.setWorld(H, H.getWorldQuaternion(Q()).slerp(hq, w));
  }
}
