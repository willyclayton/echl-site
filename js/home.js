// Homepage ("My team"): your team with its next and last game, the playoff race, one story.
import { api } from './api.js?v=8';
import { esc, num, logo, dstr, tstr, G, isFinal, isLive, started, result, fav } from './ui.js?v=8';
import { playoffOdds, pctTxt } from './odds.js?v=1';

const CV = '<svg class="x-cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
const TWO = ['Swamp Rabbits', 'Ghost Pirates', 'Knight Monsters', 'Solar Bears'];
const nick = n => TWO.find(x => (n || '').endsWith(x)) || (n || '').split(' ').at(-1);
export const city = n => (n || '').slice(0, -nick(n).length).trim() || n;
const rec = r => `${r.wins}-${r.losses}-${num(r.ot_losses) + num(r.shootout_losses)}`;
const ord = n => n + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th');
const has = (g, t) => g.h == t || g.v == t;
const order = (a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage);

export async function home(c, { season, onPick }) {
  const [bar, st, sk, nw, sch] = await Promise.all([api.scorebar(), api.standings(season), api.skaters(season), api.news(), api.schedule(season).catch(() => [])]);
  const games = (bar || []).map(G), T = Object.fromEntries(st.map(r => [r.team_id, r]));
  const divOf = d => st.filter(r => r.divisname === d).sort(order);
  const place = r => divOf(r.divisname).indexOf(r) + 1;
  const mine = () => T[fav()] ? fav() : '';
  let odds = null; try { odds = playoffOdds(st, sch); } catch (e) { console.warn(e); }

  // "My team" homepage: your team leads, then the playoff race (top four), then one story. No boxes.
  const hh = (t, href) => `<h2 class="n-h"><a href="${href}"><span>${t}</span>${CV}</a></h2>`;
  function teamLead() {
    const f = mine();
    if (!f) return `<section class="n-sec n-pick"><h2 class="n-h"><span>Pick your team</span></h2><p>We'll put their games and playoff race first.</p><select id="x-pick"><option value="">Choose a team…</option>${st.slice().sort((a, b) => a.name.localeCompare(b.name)).map(r => `<option value="${r.team_id}">${esc(r.name)}</option>`).join('')}</select></section>`;
    const r = T[f], all = (sch || []).map(G).filter(g => has(g, f)).sort((a, b) => a.date.localeCompare(b.date)), mineG = all.length ? all : games.filter(g => has(g, f)), last = mineG.filter(isFinal).at(-1), next = mineG.find(g => !started(g)), live = games.find(g => has(g, f) && isLive(g));
    const opp = g => `${g.h == f ? 'vs' : 'at'} ${esc(city(g.h == f ? g.vn : g.hn))}`;
    const lastTxt = g => { const w = result(g, f), a = g.h == f ? g.hg : g.vg, b = g.h == f ? g.vg : g.hg; return `${w === 'W' ? 'Won' : 'Lost'} ${a}–${b}${/SO|OT/i.test(g.text || '') ? ` (${/SO/i.test(g.text) ? 'SO' : 'OT'})` : ''} ${opp(g)}`; };
    const row = (k, v, g, cls = '') => g ? `<a class="n-row ${cls}" href="#/game/${g.id}"><span>${k}</span><b>${v}</b>${CV}</a>` : `<div class="n-row"><span>${k}</span><b>—</b></div>`;
    return `<section class="n-sec n-first"><a class="n-team" href="#/team/${f}"><img src="${logo(f)}" alt=""><div><b>${esc(r.name)}</b><small>${rec(r)} · ${ord(place(r))} in the ${esc(r.divisname)}</small></div></a>
      ${live ? row('Live now', `${esc(live.vc)} ${live.vg} – ${live.hg} ${esc(live.hc)}`, live, 'live') : ''}${row('Next game', next ? `${opp(next)}, ${dstr(next.date, { weekday: 'short' })} ${esc(tstr(next.iso))}` : '', next)}${row('Last game', last ? lastTxt(last) : '', last)}</section>`;
  }
  function race4() {
    const d = T[mine()]?.divisname || st.slice().sort(order)[0]?.divisname, rows = divOf(d).slice(0, 4), show = odds && odds.left > 0;
    return `<section class="n-sec">${hh(`${esc(d)} playoff race`, show ? '#/standings?tab=playoffs' : '#/standings')}<table class="n-t"><thead><tr><th class="l">Team</th><th>Points</th>${show ? '<th>Chance</th>' : ''}</tr></thead><tbody>${rows.map(r => `<tr class="${r.team_id == mine() ? 'me' : ''}" data-href="/team/${r.team_id}"><td class="l"><img src="${logo(r.team_id)}" alt=""><a href="#/team/${r.team_id}">${esc(city(r.name))}</a></td><td>${r.points}</td>${show ? `<td>${pctTxt(odds.odds[r.team_id])}</td>` : ''}</tr>`).join('')}</tbody></table>
      <p class="n-note">Top four make the playoffs.${show ? ' Chance is our own estimate.' : ''}</p></section>`;
  }
  function lead() {
    const news = nw?.items || [], dull = /transactions|echl today|notebook|fine|of the week - /i;
    const a = [...news.filter(n => n.image && !dull.test(n.title)), ...news.filter(n => !n.image || dull.test(n.title))][0];
    if (!a) return '';
    return `<section class="n-sec n-lead">${hh('Top story', '#/news')}<a class="n-story" href="${esc(a.url)}" target="_blank" rel="noopener">${a.image ? `<img src="${esc(a.image)}" alt="" onerror="this.remove()">` : ''}<b>${esc(a.title)}</b><small>${dstr(a.date)} · echl.com</small></a></section>`;
  }
  function draw() {
    c.html(`<h1 class="x-sr">Home</h1><div class="n-home"><div class="n-col">${teamLead()}${race4()}</div><div class="n-col">${lead()}</div></div>`);
    const pick = $('#x-pick'); if (pick) pick.onchange = () => { if (!pick.value) return; localStorage.setItem('fav', pick.value); onPick(); draw(); };
    document.querySelectorAll('.n-home tr[data-href]').forEach(tr => tr.onclick = e => { if (!e.target.closest('a')) location.hash = tr.dataset.href; });
  }
  const $ = s => document.querySelector(s);
  draw();
}
