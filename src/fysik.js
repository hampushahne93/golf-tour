// Bollens flykt, studs och rull. Räknas likadant hos alla, så alla ser samma slag.
import { height, slope, lie, isOut, near, pondAt } from './bana.js';
const { sqrt, sin, cos, hypot, min, max, abs, exp, PI, pow } = Math; export const R = .02135, CUP = .054, DT = 1 / 120; const G = 9.81, K = .0187;
// klubbor: längd i meter (carry vid full sving), utgångsvinkel, spinn (varv/min), skaftlängd
export const CLUBS = [
  { id: 'D', n: 'Driver', s: 'Dr', d: 232, a: 12, r: 2600, l: 1.14, t: 'wood' }, { id: '3W', n: 'Trä 3', s: '3T', d: 212, a: 12.5, r: 3500, l: 1.09, t: 'wood' }, { id: '5W', n: 'Trä 5', s: '5T', d: 197, a: 14, r: 4200, l: 1.06, t: 'wood' }, { id: '4H', n: 'Hybrid 4', s: '4H', d: 184, a: 14.5, r: 4600, l: 1.01, t: 'hybrid' },
  { id: '4I', n: 'Järn 4', s: '4', d: 174, a: 14.5, r: 4900, l: .98, t: 'iron' }, { id: '5I', n: 'Järn 5', s: '5', d: 164, a: 15.5, r: 5400, l: .965, t: 'iron' }, { id: '6I', n: 'Järn 6', s: '6', d: 154, a: 17, r: 6100, l: .95, t: 'iron' }, { id: '7I', n: 'Järn 7', s: '7', d: 143, a: 19, r: 6900, l: .94, t: 'iron' }, { id: '8I', n: 'Järn 8', s: '8', d: 132, a: 21.5, r: 7700, l: .925, t: 'iron' }, { id: '9I', n: 'Järn 9', s: '9', d: 121, a: 24, r: 8400, l: .915, t: 'iron' },
  { id: 'PW', n: 'Pitching wedge', s: 'PW', d: 109, a: 27, r: 8900, l: .905, t: 'wedge' }, { id: 'GW', n: 'Gapwedge 52°', s: '52', d: 96, a: 30, r: 9300, l: .9, t: 'wedge' }, { id: 'SW', n: 'Sandwedge 56°', s: '56', d: 82, a: 33.5, r: 9700, l: .895, t: 'wedge' }, { id: 'LW', n: 'Lobbwedge 60°', s: '60', d: 67, a: 38, r: 9900, l: .89, t: 'wedge' },
  { id: 'P', n: 'Putter', s: 'P', d: 30, a: 0, r: 0, l: .88, t: 'putter' }];
export const TYPES = [{ n: 'Full sving', k: 1, a: 1, r: 1 }, { n: 'Låg punch', k: .78, a: .55, r: .75 }, { n: 'Chipp', k: .32, a: .92, r: .75 }, { n: 'Flopp', k: .42, a: 1.42, r: 1.05 }];
// underlag: studs, friktion, rullmotstånd, hur mycket slaget tappar, spridning, spinn
export const SURF = { 0: [.2, .5, .5], 1: [.22, .55, .42], 2: [.14, .7, .75], 3: [.25, .6, .2], 4: [.27, .5, .053], 5: [.05, .9, 1.4], 6: [.1, .6, 1], 7: [.5, .4, .13], 8: [.25, .58, .19], 9: [.68, .3, .05] };
export const FROM = { 0: [.8, 1.5, .6], 1: [.88, 1.5, .62], 2: [.7, 2.4, .4], 3: [1, 1, 1], 4: [1, 1, 1], 5: [.8, 1.7, .8], 6: [.6, 2, .5], 7: [.93, 1.4, .8], 8: [1, .9, 1], 9: [.95, 1.3, .9] };
const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export { rng };
export function newBall(x, z, y) { return { x, y: y ?? height(x, z) + R, z, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, st: 'rest', t: 0, bn: 0, ev: [], dry: [x, z], carry: 0, sx: x, sz: z }; }
// slag: s = { sp fart, a vinkel upp, dir riktning (radianer, 0 = +x, medurs mot +z), rpm, tilt spinnaxelns lutning (+ = fade, höger), seed }
export function launch(b, s) { const c = cos(s.a), dx = cos(s.dir), dz = sin(s.dir), w = s.rpm * PI / 30; b.vx = s.sp * c * dx; b.vz = s.sp * c * dz; b.vy = s.sp * sin(s.a); // backspinn: axel åt höger; lutning ger sidskruv
  const rx = -dz, rz = dx; b.wx = w * cos(s.tilt) * rx; b.wz = w * cos(s.tilt) * rz; b.wy = -w * sin(s.tilt); b.st = s.a > .02 ? 'air' : 'roll'; b.t = 0; b.bn = 0; b.sx = b.x; b.sz = b.z; b.carry = 0; b.dry = [b.x, b.z]; b.r = rng(s.seed | 0); b.hit = null; b.putt = !s.rpm; if (b.st === 'roll') { b.vy = 0; } return b; }
const air = (b, dt, wind) => { const hh = max(0, b.y - (b.gy ?? 0)), wk = min(1, .45 + hh * .03), ux = b.vx - wind[0] * wk, uz = b.vz - wind[1] * wk, uy = b.vy, v = hypot(ux, uy, uz) || 1e-6, w = hypot(b.wx, b.wy, b.wz), S = min(.6, w * R / v), Cd = .205 + .28 * S, Cl = S > .001 ? min(.34, .50 * pow(S, .42)) : 0; let ax = -K * Cd * v * ux, ay = -G - K * Cd * v * uy, az = -K * Cd * v * uz; if (w > 1) { const q = K * Cl * v / w; // F ~ w x v (backspinn lyfter)
    ax += q * (b.wy * uz - b.wz * uy); ay += q * (b.wz * ux - b.wx * uz); az += q * (b.wx * uy - b.wy * ux); } b.vx += ax * dt; b.vy += ay * dt; b.vz += az * dt; const d = 1 - dt / 24; b.wx *= d; b.wy *= d; b.wz *= d; };
// ett tidssteg. cup = {x,z,y}. Returnerar 'rest','hole','water','out' när det är klart.
export function step(b, wind, cup) {
  const dt = DT; b.t += dt; if (b.t > 60) return end(b, 'rest');
  if (b.st === 'air') {
    const ox = b.x, oz = b.z; b.gy = height(b.x, b.z); air(b, dt, wind); b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; const h = height(b.x, b.z);
    trees(b); if (cup) flag(b, cup, ox, oz);
    if (b.y - R <= h) { const L = lie(b.x, b.z); if (L === 6) { const p = pondAt(b.x, b.z); if (!p || b.y <= p.y + .05) return wet(b); } else bounce(b, h, L); }
    else { const p = b.y < 40 && lie(b.x, b.z) === 6 && pondAt(b.x, b.z); if (p && b.y < p.y) return wet(b); if (lie(b.x, b.z) !== 6 && !isOut(b.x, b.z)) b.dry = [b.x, b.z]; }
    if (b.x < -128 || b.x > 1758 || b.z < -228 || b.z > 698) return end(b, 'out');
  } else {
    const L = lie(b.x, b.z); if (L === 6) return wet(b); if (!isOut(b.x, b.z)) b.dry = [b.x, b.z]; const S = SURF[L], [gx, gz] = slope(b.x, b.z), v = hypot(b.vx, b.vz);
    // glid tills bollen rullar rent (backspinn kan dra tillbaka den)
    const cx = b.vx + b.wz * R, cz = b.vz - b.wx * R, sl = hypot(cx, cz); let ax = -G * gx * 5 / 7, az = -G * gz * 5 / 7;
    if (sl > .06 && !b.putt) { const mu = S[1] * .55 * G, k = min(mu * dt, sl * 2 / 7) / sl; b.vx -= cx * k; b.vz -= cz * k; const q = k * 2.5 / R; b.wz -= cx * q; b.wx += cz * q; } else { b.wz = -b.vx / R; b.wx = b.vz / R; }
    b.wy *= .985; const rr = S[2] * G * (v > 1.2 ? 1 : 1); let nv = v; if (v > 1e-5) { ax -= rr * b.vx / v; az -= rr * b.vz / v; } const pull = G * 5 / 7 * hypot(gx, gz);
    if (v < .035 && sl < .3 && pull < rr * 1.02) { return end(b, isOut(b.x, b.z) ? 'out' : 'rest'); }
    const vx = b.vx + ax * dt, vz = b.vz + az * dt; if (v < .1 && pull < rr && vx * b.vx + vz * b.vz <= 0 && sl < .3) { b.vx = b.vz = 0; return end(b, isOut(b.x, b.z) ? 'out' : 'rest'); } b.vx = vx; b.vz = vz;
    const h0 = height(b.x, b.z); b.x += b.vx * dt; b.z += b.vz * dt; const h1 = height(b.x, b.z); nv = hypot(b.vx, b.vz); b.y = h1 + R;
    if (nv > 3.2) { const sv = (h1 - h0) / dt; if (b.lv !== undefined && b.lv - sv > 1.1) { b.st = 'air'; b.vy = b.lv; b.y += .004; } b.lv = sv; } else b.lv = undefined;
    trees(b, 1);
    if (cup) { const dx = b.x - cup.x, dz = b.z - cup.z, d = hypot(dx, dz); if (d < CUP) { const vmax = 1.55 - .7 * (d / CUP); if (nv < vmax) return end(b, 'hole'); if (!b.lip) { b.lip = 1; b.ev.push(['lip', b.x, b.y, b.z]); const s = d / CUP, side = dx * b.vz - dz * b.vx > 0 ? 1 : -1, a = side * s * .75, c = cos(a), q = sin(a), k = .62; [b.vx, b.vz] = [(b.vx * c - b.vz * q) * k, (b.vx * q + b.vz * c) * k]; } } else if (d > .15) b.lip = 0; }
  } return null;
}
const end = (b, w) => { b.st = 'rest'; b.vx = b.vy = b.vz = b.wx = b.wy = b.wz = 0; return b.end = w; };
const wet = b => { b.ev.push(['splash', b.x, b.y, b.z]); return end(b, 'water'); };
function bounce(b, h, L) {
  const [gx, gz] = slope(b.x, b.z, .6), n = 1 / sqrt(1 + gx * gx + gz * gz), nx = -gx * n, ny = n, nz = -gz * n; b.y = h + R; let vn = b.vx * nx + b.vy * ny + b.vz * nz; if (vn > 0) return; const S = SURF[L]; b.bn++; if (b.bn === 1) { b.carry = hypot(b.x - b.sx, b.z - b.sz); b.land = [b.x, b.z]; } b.ev.push(['bounce', b.x, b.y, b.z, L, -vn]);
  let e = S[0] * (1 - min(.45, -vn * .016)); if (L === 5 && -vn > 3) { b.vx *= .12; b.vz *= .12; e = .02; b.wx *= .1; b.wz *= .1; } const J = -(1 + e) * vn; b.vx += J * nx; b.vy += J * ny; b.vz += J * nz;
  // friktion mot spinnet i kontaktpunkten: r = -R n
  const cx = b.vx - R * (b.wy * nz - b.wz * ny), cy = b.vy - R * (b.wz * nx - b.wx * nz), cz = b.vz - R * (b.wx * ny - b.wy * nx), cn = cx * nx + cy * ny + cz * nz, tx = cx - cn * nx, ty = cy - cn * ny, tz = cz - cn * nz, tl = hypot(tx, ty, tz); if (tl > 1e-4) { const q = min(S[1] * J, tl * 2 / 7) / tl, fx = -tx * q, fy = -ty * q, fz = -tz * q; b.vx += fx; b.vy += fy; b.vz += fz; const w = -2.5 / R; b.wx += w * (ny * fz - nz * fy); b.wy += w * (nz * fx - nx * fz); b.wz += w * (nx * fy - ny * fx); }
  if (L === 3 || L === 8) { b.vx *= .84; b.vz *= .84; } if (L === 1 || L === 2) { const k = L === 1 ? .72 : .45; b.vx *= k; b.vz *= k; }
  vn = b.vx * nx + b.vy * ny + b.vz * nz; if (vn < .42) { b.st = 'roll'; b.vx -= vn * nx; b.vz -= vn * nz; b.vy = 0; b.lv = undefined; }
}
function trees(b, roll) { near(b.x, b.z, t => { const dx = b.x - t.x, dz = b.z - t.z, d = hypot(dx, dz), y = b.y - t.y, H = (t.k ? 12 : 14.5) * t.s, r = .2 * t.s; if (y > H || y < -1) return; if (d < r + R && (!t.k || y < H * .7)) { const nx = dx / d, nz = dz / d, vn = b.vx * nx + b.vz * nz; if (vn < 0) { b.vx -= 1.45 * vn * nx; b.vz -= 1.45 * vn * nz; b.vx *= .7; b.vz *= .7; b.wx *= .3; b.wy *= .3; b.wz *= .3; b.x = t.x + nx * (r + R); b.z = t.z + nz * (r + R); b.ev.push(['wood', b.x, b.y, b.z]); } return; }
  if (roll) return; const cr = t.k ? 3.3 * t.s * sqrt(max(0, 1 - pow((y - H * .64) / (H * .38), 2))) : y > H * .14 ? 2.7 * t.s * (1 - (y - H * .14) / (H * .86)) : 0; if (d < cr) { const v = hypot(b.vx, b.vy, b.vz), p = .055 * v * DT * (1 + 1.6 * (1 - d / cr)) * 12; if (b.r && b.r() < p) { const k = .25 + b.r() * .5; b.vx = b.vx * k + (b.r() - .5) * v * .16; b.vy = b.vy * k * .8 + (b.r() - .5) * v * .1; b.vz = b.vz * k + (b.r() - .5) * v * .16; b.wx *= .4; b.wy *= .4; b.wz *= .4; b.ev.push(['leaf', b.x, b.y, b.z]); } } }); }
function flag(b, c, ox, oz) { const y = b.y - c.y; if (y < 0 || y > 2.15 || b.pin) return; const dx = b.x - ox, dz = b.z - oz, l = dx * dx + dz * dz || 1e-9, t = max(0, min(1, ((c.x - ox) * dx + (c.z - oz) * dz) / l)), d = hypot(ox + dx * t - c.x, oz + dz * t - c.z); if (d < R + .012) { b.pin = 1; b.x = ox + dx * t; b.z = oz + dz * t; b.ev.push(['pin', b.x, b.y, b.z]); const k = .16 + b.r() * .12, a = (b.r() - .5) * 2.4, q = -k, X = b.vx * q, Z = b.vz * q; b.vx = X * cos(a) - Z * sin(a); b.vz = X * sin(a) + Z * cos(a); b.vy *= .4; b.wx *= .2; b.wy *= .2; b.wz *= .2; } }
// ---- slagberäkning
const flat = (sp, a, rpm, tilt = 0) => { const b = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, gy: 0 }, w = rpm * PI / 30; b.vx = sp * cos(a); b.vy = sp * sin(a); b.wx = 0; b.wz = w * cos(tilt); b.wy = -w * sin(tilt); let top = 0; for (let i = 0; i < 1600; i++) { air(b, 1 / 60, [0, 0]); b.x += b.vx / 60; b.y += b.vy / 60; b.z += b.vz / 60; top = max(top, b.y); if (b.y < 0 && b.vy < 0) break; } return [b.x, b.z, top]; };
const memo = new Map();
export function speedFor(d, a, rpm) { const k = d.toFixed(1) + '|' + a.toFixed(3) + '|' + (rpm | 0); if (memo.has(k)) return memo.get(k); let lo = 1, hi = 95; for (let i = 0; i < 17; i++) { const m = (lo + hi) / 2; if (flat(m, a, rpm)[0] < d) lo = m; else hi = m; } if (memo.size > 4000) memo.clear(); memo.set(k, hi); return hi; }
export const maxCarry = (club, type = 0) => { const c = CLUBS[club]; return c.d * TYPES[type].k; };
// o = { club, type, power 0–1.1, shape -1 draw … 1 fade, hi -1 låg … 1 hög, spin -1 … 1, dir, miss -1 … 1, lie, seed }
export function makeShot(o) {
  const c = CLUBS[o.club], F = FROM[o.lie] || FROM[3], r = rng((o.seed | 0) ^ 0x51ab); if (c.t === 'putter') { const sp = sqrt(2 * SURF[4][2] * G * max(.02, o.power * o.max)); return { sp, a: 0, dir: o.dir + (o.miss || 0) * .035, rpm: 0, tilt: 0, seed: o.seed }; }
  const T = TYPES[o.type || 0], hard = o.lie === 5 && c.t !== 'wedge' ? .72 : 1, wood = (c.t === 'wood' && o.lie !== 8 && o.lie !== 3) ? .85 : 1, miss = o.miss || 0, dist = max(1.2, c.d * T.k * o.power * F[0] * hard * wood * (1 - abs(miss) * .13)), hi = o.hi || 0, a = min(1.05, c.a * PI / 180 * T.a * (1 + hi * .26)), rpm = max(600, c.r * T.r * F[2] * (1 + (o.spin || 0) * .42 + hi * .12) * (.55 + .45 * min(1, o.power)));
  const cur = (o.shape || 0), tilt = cur * .27, sp = speedFor(dist, a, rpm), dv = flat(sp, a, rpm, tilt), back = Math.atan2(dv[1], dv[0]); // starta åt sidan så att skruven för tillbaka bollen mot siktet
  const j = (F[1] - .9) * .012, jj = o.exact ? 0 : 1; return { sp: sp * (1 + jj * (r() - .5) * F[1] * .012), a: a + jj * (r() - .5) * .012 * F[1], dir: o.dir - back + miss * .045 + jj * (r() - .5) * j * 2, rpm, tilt: tilt + miss * .11, seed: o.seed };
}
export function simulate(x, z, s, wind, cup, path, lim = 9000) { const b = launch(newBall(x, z), s); let e = null, i = 0; for (; i < lim && !e; i++) { e = step(b, wind, cup); if (path && i % 6 === 0) path.push(b.x, b.y, b.z); } b.end = e || 'rest'; b.time = i * DT; return b; }
// var man droppar efter vatten: sista torra punkten, en bit bakåt
export function dropAt(b, pin) { let [x, z] = b.dry, a = Math.atan2(b.sz - z, b.sx - x); for (let k = 0; k < 40; k++) { const X = x + cos(a) * (1.5 + k * .8), Z = z + sin(a) * (1.5 + k * .8), L = lie(X, Z), [g, h] = slope(X, Z); if (L !== 6 && L !== 4 && L !== 5 && !isOut(X, Z) && hypot(g, h) < .3) return [X, Z]; } return [b.sx, b.sz]; }
