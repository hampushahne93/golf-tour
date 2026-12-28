// Banan: höjder, underlag och avstånd. Samma kod körs i webbläsaren och i testerna.
import B from './bana.json' with { type: 'json' }; export { B };
export const HOLES = B.holes, W = B.w, H = B.h, X0 = B.x0, Z0 = B.z0; export const DATA = { h: null, c: null, trees: null, grid: null };
export const TEES = ['Lång', 'Mellan', 'Kort'];
export const LIE = { 0: 'Utanför', 1: 'Ruff', 2: 'Högt gräs', 3: 'Fairway', 4: 'Green', 5: 'Bunker', 6: 'Vatten', 7: 'Grusväg', 8: 'Utslag', 9: 'Asfalt' };
const { min, max, floor, hypot } = Math, cl = (v, a, b) => v < a ? a : v > b ? b : v;
export function setData(hr, hg, klass, trees) { // höjder i två bytes, klass i en
  const n = W * H, h = new Float32Array(n); for (let i = 0; i < n; i++) h[i] = B.base + (hr[i] * 256 + hg[i]) / 200; DATA.h = h; DATA.c = klass; const g = new Map(), T = []; for (let i = 0; i < trees.length; i += 4) { const t = { x: trees[i], z: trees[i + 1], k: trees[i + 2], s: trees[i + 3], i: i / 4 }; t.y = height(t.x, t.z); T.push(t); const k = floor(t.x / 12) + ',' + floor(t.z / 12); (g.get(k) || g.set(k, []).get(k)).push(t); } DATA.trees = T; DATA.grid = g;
}
// samma trianglar som marken ritas med, så att bollen ligger exakt på gräset
export function height(x, z) { const h = DATA.h, u = cl(x - X0 - .5, 0, W - 1.001), v = cl(z - Z0 - .5, 0, H - 1.001), i = floor(u), j = floor(v), a = u - i, b = v - j, k = j * W + i, p = h[k], q = h[k + 1], r = h[k + W], s = h[k + W + 1]; return a + b <= 1 ? p + (q - p) * a + (r - p) * b : s + (r - s) * (1 - a) + (q - s) * (1 - b); }
export function slope(x, z, e = .45) { return [(height(x + e, z) - height(x - e, z)) / (2 * e), (height(x, z + e) - height(x, z - e)) / (2 * e)]; }
const raw = (x, z) => { const i = floor((x - X0) * 2), j = floor((z - Z0) * 2); return i < 0 || j < 0 || i >= W * 2 || j >= H * 2 ? 10 : DATA.c[j * W * 2 + i]; };
export const lie = (x, z) => floor(raw(x, z) / 20 + .02), isOut = (x, z) => raw(x, z) % 20 >= 5 && raw(x, z) % 20 <= 15;
export function pondAt(x, z) { for (const p of B.ponds) for (const [hole, s] of p.s) if (!hole && inside(s, x, z)) return p; return null; }
function inside(s, x, z) { let c = false; for (let i = 0, j = s.length - 2; i < s.length; j = i, i += 2) if ((s[i + 1] > z) !== (s[j + 1] > z) && x < (s[j] - s[i]) * (z - s[i + 1]) / (s[j + 1] - s[i + 1]) + s[i]) c = !c; return c; }
export function near(x, z, f) { const a = floor(x / 12), b = floor(z / 12); for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const l = DATA.grid.get(i + ',' + j); if (l) for (const t of l) f(t); } }
// punkt på hålets spellinje, d meter från utslaget
export function along(hole, d) { const l = HOLES[hole].line; for (let i = 0; i < l.length - 1; i++) { const a = l[i], b = l[i + 1], s = hypot(b[0] - a[0], b[1] - a[1]); if (d <= s || i === l.length - 2) { const t = min(1, d / s); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } d -= s; } }
export function progress(hole, x, z) { const l = HOLES[hole].line; let best = 1e9, at = 0, acc = 0; for (let i = 0; i < l.length - 1; i++) { const a = l[i], b = l[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], s = hypot(dx, dz), t = cl(((x - a[0]) * dx + (z - a[1]) * dz) / (s * s), 0, 1), d = hypot(a[0] + dx * t - x, a[1] + dz * t - z); if (d < best) { best = d; at = acc + s * t; } acc += s; } return [at, best, acc]; }
