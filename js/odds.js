// Playoff chances: a simple team rating from results so far, then the rest of the season played out many times.
// Assumes the top four teams in each division qualify. A fan-built estimate, not an official number.
import { num, G, isFinal } from './ui.js?v=9';

let memo = { key: '', val: null };
export function playoffOdds(st, sched, sims = 3000) {
  const key = st.map(r => r.team_id + ':' + r.games_played).join();
  if (memo.key === key) return memo.val;
  const ids = st.map(r => r.team_id), ix = Object.fromEntries(ids.map((id, i) => [id, i])), n = ids.length;
  const elo = new Array(n).fill(1500), pace = ids.map(() => [0]);
  const games = (sched || []).map(G).filter(g => ix[g.h] != null && ix[g.v] != null);
  const done = games.filter(isFinal).sort((a, b) => (a.date + a.id).localeCompare(b.date + b.id));
  let ot = 0;
  for (const g of done) {
    const h = ix[g.h], v = ix[g.v], extra = /OT|SO/i.test(g.text); if (extra) ot++;
    const e = 1 / (1 + 10 ** (-(elo[h] + 50 - elo[v]) / 400)), hw = g.hg > g.vg, m = Math.abs(g.hg - g.vg);
    const ch = 6 * (extra ? .8 : Math.log(m + 1) * 1.2) * ((hw ? 1 : 0) - e); elo[h] += ch; elo[v] -= ch;
    const w = hw ? h : v, l = hw ? v : h; pace[w].push(pace[w].at(-1) + 2); pace[l].push(pace[l].at(-1) + (extra ? 1 : 0));
  }
  const rest = games.filter(g => g.st === '1').map(g => [ix[g.h], ix[g.v], 1 / (1 + 10 ** (-(elo[ix[g.h]] + 50 - elo[ix[g.v]]) / 400))]);
  const otRate = done.length ? ot / done.length : .2, base = st.map(r => num(r.points)), made = new Array(n).fill(0);
  const divs = [...new Set(st.map(r => r.divisname))].map(d => st.map((r, i) => r.divisname === d ? i : -1).filter(i => i >= 0));
  let s = 20261230; const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pts = new Float64Array(n);
  for (let k = 0; k < sims; k++) {
    for (let i = 0; i < n; i++) pts[i] = base[i] + rnd() * .5;
    for (const [h, v, e] of rest) { const hw = rnd() < e, x = rnd() < otRate; pts[hw ? h : v] += 2; if (x) pts[hw ? v : h] += 1; }
    for (const d of divs) d.slice().sort((a, b) => pts[b] - pts[a]).slice(0, 4).forEach(i => made[i]++);
  }
  const season = num(st[0]?.games_played) + num(st[0]?.games_remaining) || 72;
  const val = { season, left: rest.length, odds: Object.fromEntries(ids.map((id, i) => [id, rest.length ? made[i] / sims : null])), pace: Object.fromEntries(ids.map((id, i) => [id, pace[i]])) };
  memo = { key, val };
  return val;
}
export const pctTxt = v => v == null ? '—' : v > .99 ? '>99%' : v < .01 ? '<1%' : Math.round(v * 100) + '%';
