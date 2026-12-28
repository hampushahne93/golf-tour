// Ett spelrum. Körs på servern när man spelar online och direkt i webbläsaren när man spelar själv.
import B from './bana.json' with { type: 'json' };
export const COLORS = ['#ffd23a', '#ff5a36', '#3d9bff', '#e84a9a', '#8f6bff', '#25c7ad', '#f4f1e8', '#ff9a2b']; export const MAXP = 8;
export const PARS = B.holes.map(h => h.par), HCP = B.holes.map(h => h.hcp); export const maxS = h => PARS[h] * 2 + 2;
export const ROUNDS = [{ n: '18 hål', l: [...Array(18).keys()] }, { n: 'Första nio', l: [0, 1, 2, 3, 4, 5, 6, 7, 8] }, { n: 'Sista nio', l: [9, 10, 11, 12, 13, 14, 15, 16, 17] }, { n: 'Snabbrunda, 3 hål', l: [1, 2, 3] }, { n: 'Bara korthål', l: [1, 3, 7, 13, 16] }];
export const WINDS = ['Lugnt', 'Lagom', 'Blåsigt']; const BOTN = ['Birger', 'Gunilla', 'Kjell', 'Siv', 'Roffe', 'Berit', 'Lasse']; export const LOOKS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
const id = () => Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10), num = v => typeof v === 'number' && isFinite(v) && Math.abs(v) < 4000;
export class Room {
  constructor(code, empty) { this.code = code; this.empty = empty; this.pl = []; this.phase = 'lobby'; this.at = 0; this.set = { r: 0, tee: 0, wind: 1 }; this.host = null; this.deadline = 0; this.round = 0; this.timers = {}; this.seed = 1; this.wind = [0, 0]; }
  get list() { return ROUNDS[this.set.r].l; } get hole() { return this.list[this.at]; }
  send(m, but) { const s = JSON.stringify(m); for (const p of this.pl) if (p.ws && p !== but) p.ws.send(s); }
  pub() { return { t: 'state', code: this.code, phase: this.phase, set: this.set, at: this.at, hole: this.hole, round: this.round, seed: this.seed, wind: this.wind, host: this.host, now: Date.now(), deadline: this.deadline, pl: this.pl.map(p => ({ id: p.id, name: p.name, color: p.color, look: p.look, bot: p.bot || 0, on: !!(p.ws || p.bot), sc: p.sc, s: p.s, done: p.done, holed: p.holed, pos: p.pos })) }; }
  sync() { this.send(this.pub()); }
  after(k, ms, f) { clearTimeout(this.timers[k]); if (f) { this.timers[k] = setTimeout(f, ms); this.timers[k].unref?.(); } }
  free(c) { return COLORS.includes(c) && !this.pl.some(p => p.color === c) ? c : COLORS.find(c => !this.pl.some(p => p.color === c)) || COLORS[0]; }
  make(o) { return { id: id().slice(0, 6), token: id() + id(), sc: Array(18).fill(null), s: 0, done: false, holed: false, pos: null, look: 'm1', ...o }; }
  join(ws, who) {
    let p = who.token && this.pl.find(p => p.token === who.token && !p.bot); this.after('empty');
    if (p) { if (p.ws && p.ws !== ws) { const o = p.ws; p.ws = null; o.room = null; o.close?.(); } p.name = who.name; }
    else { if (this.pl.length >= MAXP) { const g = this.pl.findIndex(q => !q.ws && !q.bot); if (g < 0) return null; this.pl.splice(g, 1); } p = this.make({ name: who.name }); p.color = this.free(who.color); if (LOOKS.includes(who.look)) p.look = who.look; this.pl.push(p); }
    p.ws = ws; ws.room = this; ws.player = p; if (!this.pl.some(q => q.id === this.host && q.ws)) this.host = p.id; ws.send(JSON.stringify({ t: 'joined', id: p.id, token: p.token, code: this.code })); this.sync(); return p;
  }
  leave(p, gone) { if (p.ws) { p.ws.room = null; p.ws.player = null; } p.ws = null; if (gone || this.phase === 'lobby') this.pl = this.pl.filter(q => q !== p); const l = this.pl.filter(q => q.ws); if (!l.length) { this.after('empty', gone ? 10 : 300000, () => { for (const k in this.timers) clearTimeout(this.timers[k]); this.empty?.(this); }); return; } if (this.host === p.id) this.host = l[0].id; this.check(); this.sync(); }
  begin(k) { if (k === 0) for (const p of this.pl) p.sc = Array(18).fill(null); this.phase = 'play'; this.at = k; this.round++; this.seed = Math.floor(Math.random() * 1e9); const v = [[0, 1.5], [1.5, 5], [5, 10]][this.set.wind], w = v[0] + Math.random() * (v[1] - v[0]), a = k === 0 ? Math.random() * 6.283 : (this.wa ?? 0) + (Math.random() - .5) * .9; this.wa = a; this.wind = [+(Math.cos(a) * w).toFixed(2), +(Math.sin(a) * w).toFixed(2)]; this.deadline = 0; this.after('dl'); this.after('nx'); clearTimeout(this.timers.res); this.timers.res = null; for (const p of this.pl) { p.s = 0; p.done = p.holed = false; p.pos = null; } this.sync(); }
  finish(p, holed) { if (p.done) return; p.done = true; p.holed = holed; p.sc[this.hole] = p.s = Math.min(maxS(this.hole), Math.max(1, p.s)); }
  check() { if (this.phase !== 'play') return; const act = this.pl.filter(p => p.ws || p.bot); if (!act.length) return; if (act.every(p => p.done)) { if (!this.timers.res) this.timers.res = setTimeout(() => { this.timers.res = null; if (this.phase === 'play') this.result(); }, 11000); return; }
    if (!this.deadline && act.length > 1 && act.some(p => p.done && !p.bot) && act.some(p => !p.done)) { this.deadline = Date.now() + 240000; this.after('dl', 240000, () => { for (const p of this.pl) if (!p.done) { p.s = maxS(this.hole); this.finish(p, false); } this.result(); }); } }
  result() { for (const p of this.pl) if (!p.done && (p.ws || p.bot)) { p.s = maxS(this.hole); this.finish(p, false); } this.after('dl'); const last = this.at === this.list.length - 1; this.phase = last ? 'end' : 'result'; this.deadline = last ? 0 : Date.now() + 12000; if (!last) this.after('nx', 12000, () => this.begin(this.at + 1)); this.sync(); }
  handle(p, m) {
    const host = p.id === this.host, who = m.as && host ? this.pl.find(q => q.id === m.as && q.bot) || p : p, idle = this.phase === 'lobby' || this.phase === 'end', live = this.phase === 'play' && m.r === this.round && !who.done;
    switch (m.t) {
      case 'leave': return this.leave(p, true);
      case 'start': if (host && idle) this.begin(0); return;
      case 'set': if (host && idle) { for (const [k, n] of [['r', ROUNDS.length], ['tee', 3], ['wind', 3]]) if (Number.isInteger(m[k]) && m[k] >= 0 && m[k] < n) this.set[k] = m[k]; if (this.phase === 'end') this.phase = 'lobby'; this.sync(); } return;
      case 'lobby': if (host && this.phase === 'end') { this.phase = 'lobby'; this.pl = this.pl.filter(q => q.ws || q.bot); this.sync(); } return;
      case 'next': if (host && this.phase === 'result') this.begin(this.at + 1); else if (host && this.phase === 'play' && this.timers.res && this.pl.filter(q => q.ws || q.bot).every(q => q.done)) { clearTimeout(this.timers.res); this.timers.res = null; this.result(); } return;
      case 'bot': if (host && this.phase === 'lobby' && this.pl.length < MAXP) { const used = this.pl.map(q => q.name), n = BOTN.find(n => !used.includes(n)) || 'Bot', girl = /Gunilla|Siv|Berit/.test(n), ul = this.pl.map(q => q.look), b = this.make({ name: n, bot: [1, 2, 3].includes(m.lv) ? m.lv : 2 }); b.look = LOOKS.filter(l => (l[0] === 'f') === girl && !ul.includes(l))[Math.floor(Math.random() * 3)] || (girl ? 'f2' : 'm4'); b.color = this.free(COLORS[1 + Math.floor(Math.random() * 7)]); this.pl.push(b); this.sync(); } return;
      case 'unbot': if (host && this.phase === 'lobby') { this.pl = this.pl.filter(q => !(q.bot && q.id === m.id)); this.sync(); } return;
      case 'me': if (idle) { if (COLORS.includes(m.c) && !this.pl.some(q => q !== p && q.color === m.c)) p.color = m.c; if (LOOKS.includes(m.look)) p.look = m.look; if (typeof m.name === 'string' && m.name.trim()) p.name = m.name.replace(/\s+/g, ' ').trim().slice(0, 14); this.sync(); } return;
      case 'aim': if (!live || ![m.x, m.z, m.d].every(num)) return; return this.send({ t: 'aim', id: who.id, x: m.x, z: m.z, d: m.d, c: m.c | 0 }, p);
      case 'shot': { // själva slaget: alla räknar fram samma bollbana
        const S = m.s; if (!live || !S || ![m.x, m.z, S.sp, S.a, S.dir, S.rpm, S.tilt, S.seed].every(v => typeof v === 'number' && isFinite(v)) || !num(m.x) || !num(m.z) || S.sp < 0 || S.sp > 95 || S.rpm > 2e4) return; who.s++; who.pos = [m.x, m.z]; this.send({ t: 'shot', id: who.id, x: m.x, z: m.z, c: m.c | 0, n: who.s, s: { sp: S.sp, a: S.a, dir: S.dir, rpm: S.rpm, tilt: S.tilt, seed: S.seed } }, p); return this.send({ t: 's', id: who.id, s: who.s }); }
      case 'rest': if (!live || ![m.x, m.z].every(num)) return; who.pos = [m.x, m.z]; if (m.pen) who.s++; if (m.holed) this.finish(who, true); else if (who.s >= maxS(this.hole)) this.finish(who, false); this.send({ t: 'rest', id: who.id, x: m.x, z: m.z, s: who.s, pen: m.pen ? (m.pen === 'water' ? 'water' : 'out') : 0, holed: who.holed, done: who.done }); if (who.done) { this.check(); this.sync(); } return;
      case 'give': if (live) { who.s = maxS(this.hole); this.finish(who, false); this.send({ t: 'rest', id: who.id, x: 0, z: 0, s: who.s, done: true, give: 1 }); this.check(); this.sync(); } return;
      case 'chat': { const s = String(m.s || '').replace(/\s+/g, ' ').trim().slice(0, 160); if (s) this.send({ t: 'chat', id: p.id, name: p.name, color: p.color, s }); return; }
    }
  }
}
// [slag, mot par, antal hål] – den som kom in sent jämförs mot par på de hål hen spelat
export const total = p => p.sc.reduce((a, v, i) => v == null ? a : [a[0] + v, a[1] + v - PARS[i], a[2] + 1], [0, 0, 0]); export const par = n => n === 0 ? 'E' : n > 0 ? '+' + n : '−' + -n;
