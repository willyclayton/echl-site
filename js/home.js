// Homepage: featured game, your team, the playoff race, top stories, points leaders and division leaders.
import { api } from './api.js?v=8';
import { esc, num, logo, photo, today, dstr, tstr, G, isFinal, isLive, started, statusText, result, fav } from './ui.js?v=8';
import { playoffOdds, pctTxt } from './odds.js?v=1';

const CV = '<svg class="x-cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
const TWO = ['Swamp Rabbits', 'Ghost Pirates', 'Knight Monsters', 'Solar Bears'];
const nick = n => TWO.find(x => (n || '').endsWith(x)) || (n || '').split(' ').at(-1);
export const city = n => (n || '').slice(0, -nick(n).length).trim() || n;
const rec = r => `${r.wins}-${r.losses}-${num(r.ot_losses) + num(r.shootout_losses)}`;
const ord = n => n + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th');
const has = (g, t) => g.h == t || g.v == t;
const sec = (title, body, link, href) => `<section class="x-sec"><h2 class="x-h"><span>${title}</span>${link ? `<a href="${href}">${link}${CV}</a>` : ''}</h2>${body}</section>`;
const order = (a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage);

export async function home(c, { season, onPick }) {
  const [bar, st, sk, nw, sch] = await Promise.all([api.scorebar(), api.standings(season), api.skaters(season), api.news(), api.schedule(season).catch(() => [])]);
  const games = (bar || []).map(G), T = Object.fromEntries(st.map(r => [r.team_id, r]));
  const divOf = d => st.filter(r => r.divisname === d).sort(order);
  const place = r => divOf(r.divisname).indexOf(r) + 1;
  const mine = () => T[fav()] ? fav() : '';
  let odds = null; try { odds = playoffOdds(st, sch); } catch (e) { console.warn(e); }

  const side = (g, id, name, score) => `<span class="x-side"><img src="${logo(id)}" alt=""><b>${esc(city(name))}</b><small>${T[id] ? rec(T[id]) : ''}</small></span>`;
  function featured() {
    const t = today(), f = mine(), up = games.filter(g => !isFinal(g));
    const g = (f && games.find(x => has(x, f) && isLive(x))) || (f && games.find(x => has(x, f) && x.date === t)) || games.find(isLive) || up.find(x => x.date === t)
      || (f && up.find(x => has(x, f))) || up[0] || games.filter(isFinal).at(-1);
    if (!g) return '';
    const s = started(g), when = isLive(g) ? 'Live now' : s ? `Final · ${dstr(g.date)}` : g.date === t ? 'Tonight' : dstr(g.date);
    return `<a class="x-feat ${isLive(g) ? 'live' : ''}" href="#/game/${g.id}"><div class="x-when">Featured game · ${esc(when)}</div><div class="x-mu">
      ${side(g, g.v, g.vn)}<div class="x-mid">${s ? `<b>${g.vg} – ${g.hg}</b><span>${esc(isLive(g) ? g.clock || g.text : g.text)}</span>` : `<b>${esc(tstr(g.iso))}</b><span>at ${esc(city(g.hn))}</span>`}</div>${side(g, g.h, g.hn)}</div></a>`;
  }
  function myTeam() {
    const f = mine();
    if (!f) return `<section class="x-sec x-pickteam"><h2 class="x-h"><span>Pick your team</span></h2><p>We'll put their games, standings and news first.</p><select id="x-pick"><option value="">Choose a team…</option>${st.slice().sort((a, b) => a.name.localeCompare(b.name)).map(r => `<option value="${r.team_id}">${esc(r.name)}</option>`).join('')}</select></section>`;
    const r = T[f], all = (sch || []).map(G).filter(g => has(g, f)).sort((a, b) => a.date.localeCompare(b.date)), mineG = all.length ? all : games.filter(g => has(g, f)), last = mineG.filter(isFinal).at(-1), next = mineG.find(g => !started(g)), live = games.find(g => has(g, f) && isLive(g));
    const opp = g => `${g.h == f ? 'vs' : 'at'} ${esc(g.h == f ? g.vc : g.hc)}`;
    const lastTxt = g => { const w = result(g, f), a = g.h == f ? g.hg : g.vg, b = g.h == f ? g.vg : g.hg; return `<span class="${w === 'W' ? 'x-w' : 'x-l'}">${w === 'W' ? 'W' : w === 'O' ? 'OTL' : 'L'}</span> ${a}–${b} ${opp(g)}`; };
    return `<section class="x-sec"><a class="x-my" href="#/team/${f}"><img src="${logo(f)}" alt=""><div><div class="x-kk">My team</div><b>${esc(r.name)}</b><small>${rec(r)} · ${ord(place(r))} in the ${esc(r.divisname)}</small></div>${CV}</a>
      <div class="x-two">${live ? `<a href="#/game/${live.id}"><span class="x-k x-livek">Live now</span><span class="x-v">${live.vc} ${live.vg} – ${live.hg} ${live.hc}</span></a>` : last ? `<a href="#/game/${last.id}"><span class="x-k">Last game</span><span class="x-v">${lastTxt(last)}</span></a>` : '<div><span class="x-k">Last game</span><span class="x-v">—</span></div>'}
      ${next ? `<a href="#/game/${next.id}"><span class="x-k">Next game</span><span class="x-v">${opp(next)} · ${dstr(next.date, { weekday: 'short' })} ${esc(tstr(next.iso))}</span></a>` : '<div><span class="x-k">Next game</span><span class="x-v">—</span></div>'}</div></section>`;
  }
  function race() {
    const d = T[mine()]?.divisname || st.slice().sort(order)[0]?.divisname, rows = divOf(d), show = odds && odds.left > 0;
    return sec(`${esc(d)} playoff race`, `<table class="x-t"><thead><tr><th class="l">Team</th><th>GP</th><th>PTS</th>${show ? '<th>Chance</th>' : ''}</tr></thead><tbody>${rows.map((r, i) => `<tr class="${r.team_id == mine() ? 'me' : ''} ${i === 4 ? 'cut' : ''}" data-href="/team/${r.team_id}"><td class="l"><i>${i + 1}</i><img src="${logo(r.team_id)}" alt=""><a href="#/team/${r.team_id}">${esc(city(r.name))}</a>${r.team_id == mine() ? ' ★' : ''}</td><td>${r.games_played}</td><td class="k">${r.points}</td>${show ? `<td><span class="x-od">${pctTxt(odds.odds[r.team_id])}</span></td>` : ''}</tr>`).join('')}</tbody></table>
      <p class="x-tip">Top four make the playoffs.${show ? ' Chance is our own estimate.' : ''}</p>`, 'All divisions', show ? '#/standings?tab=playoffs' : '#/standings');
  }
  function stories() {
    const news = nw?.items || [], dull = /transactions|echl today|notebook|fine|of the week - /i;
    const list = [...news.filter(n => n.image && !dull.test(n.title)), ...news.filter(n => !n.image || dull.test(n.title))].slice(0, 3);
    if (!list.length) return '';
    const out = n => `href="${esc(n.url)}" target="_blank" rel="noopener"`, [a, ...more] = list;
    return sec('Top stories', `<a class="x-story" ${out(a)}>${a.image ? `<img src="${esc(a.image)}" alt="" onerror="this.remove()">` : ''}<span><small>Top story</small>${esc(a.title)}</span></a>${more.map(n => `<a class="x-hl" ${out(n)}>${esc(n.title)}<small>${dstr(n.date)}</small></a>`).join('')}`, 'More', '#/news');
  }
  const leaders = () => sec('Points leaders', sk.slice().sort((a, b) => num(b.points) - num(a.points)).slice(0, 5).map((p, i) => `<a class="x-ld" href="#/player/${p.player_id}"><i>${i + 1}</i>${photo(p.player_id)}<span><b>${esc(p.name)}</b><small>${esc(T[p.team_id] ? city(T[p.team_id].name) : p.team_code || '')} · ${p.goals} G, ${p.assists} A</small></span><em>${p.points}</em></a>`).join(''), 'All stats', '#/stats');
  const divLeaders = () => sec('Division leaders', `<div class="x-two x-dl">${[...new Set(st.map(r => r.divisname))].map(d => { const [a, b] = divOf(d), gap = num(a.points) - num(b?.points);
    return `<a href="#/team/${a.team_id}"><span class="x-k">${esc(d)}</span><span class="x-v"><img src="${logo(a.team_id)}" alt="">${esc(city(a.name))}</span><small>${rec(a)} · <b>${gap > 0 ? `${gap} pts clear` : 'tied on points'}</b></small></a>`; }).join('')}</div>`, 'Standings', '#/standings');

  function draw() {
    c.html(`<h1 class="x-sr">Home</h1><div class="x-home"><div class="x-col">${featured()}${myTeam()}${race()}</div><div class="x-col">${stories()}${leaders()}${divLeaders()}</div></div>`);
    const pick = $('#x-pick'); if (pick) pick.onchange = () => { if (!pick.value) return; localStorage.setItem('fav', pick.value); onPick(); draw(); };
    document.querySelectorAll('.x-home tr[data-href]').forEach(tr => tr.onclick = e => { if (!e.target.closest('a')) location.hash = tr.dataset.href; });
  }
  const $ = s => document.querySelector(s);
  draw();
}
