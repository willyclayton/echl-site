// Homepage: your team first, then headlines, tonight's games, leaders, hot teams and every division.
import { api } from './api.js?v=9';
import { esc, num, logo, photo, dstr, tstr, today, G, isFinal, isLive, started, result, fav, gameCard, rec3, when } from './ui.js?v=9';
import { playoffOdds, pctTxt } from './odds.js?v=2';

const CV = '<svg class="x-cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
const TWO = ['Swamp Rabbits', 'Ghost Pirates', 'Knight Monsters', 'Solar Bears'];
const nick = n => TWO.find(x => (n || '').endsWith(x)) || (n || '').split(' ').at(-1);
export const city = n => (n || '').slice(0, -nick(n).length).trim() || n;
const rec = r => `${r.wins}-${r.losses}-${num(r.ot_losses) + num(r.shootout_losses)}`;
const ord = n => n + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th');
const has = (g, t) => g.h == t || g.v == t;
const order = (a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage);

export async function home(c, { season, onPick, regular = true, refresh }) {
  const [bar, st, sk, gl, nw, sch] = await Promise.all([api.scorebar(), api.standings(season), api.skaters(season).catch(() => []), api.goalies(season).catch(() => []), api.news(), api.schedule(season).catch(() => [])]);
  const games = (bar || []).map(G), T = Object.fromEntries(st.map(r => [r.team_id, r]));
  const divOf = d => st.filter(r => r.divisname === d).sort(order);
  const place = r => divOf(r.divisname).indexOf(r) + 1;
  const mine = () => T[fav()] ? fav() : '';
  let odds = null; if (regular) try { odds = playoffOdds(st, sch); } catch (e) { console.warn(e); }

  // "My team" homepage: your team leads, then the playoff race (top four), then one story. No boxes.
  const hh = (t, href) => `<h2 class="n-h"><a href="${href}"><span>${t}</span>${CV}</a></h2>`;
  function teamLead() {
    const f = mine();
    if (!f) return `<section class="n-sec n-pick"><h2 class="n-h"><span>Pick your team</span></h2><p>We'll put their games and playoff race first.</p><select id="x-pick"><option value="">Choose a team…</option>${st.slice().sort((a, b) => a.name.localeCompare(b.name)).map(r => `<option value="${r.team_id}">${esc(r.name)}</option>`).join('')}</select></section>`;
    const r = T[f], all = (sch || []).map(G).filter(g => has(g, f)).sort((a, b) => when(a) - when(b)), mineG = all.length ? all : games.filter(g => has(g, f)), last = mineG.filter(isFinal).at(-1), next = mineG.find(g => !started(g)), live = games.find(g => has(g, f) && isLive(g));
    const opp = g => `${g.h == f ? 'vs' : 'at'} ${esc(city(g.h == f ? g.vn : g.hn))}`;
    const lastTxt = g => { const w = result(g, f), a = g.h == f ? g.hg : g.vg, b = g.h == f ? g.vg : g.hg; return `${w === 'W' ? 'Won' : 'Lost'} ${a}–${b}${/SO|OT/i.test(g.text || '') ? ` (${/SO/i.test(g.text) ? 'SO' : 'OT'})` : ''} ${opp(g)}`; };
    const row = (k, v, g, cls = '') => g ? `<a class="n-row ${cls}" href="#/game/${g.id}"><span>${k}</span><b>${v}</b>${CV}</a>` : `<div class="n-row"><span>${k}</span><b>—</b></div>`;
    return `<section class="n-sec n-first"><a class="n-team" href="#/team/${f}"><img src="${logo(f)}" alt=""><div><b>${esc(r.name)}</b><small>${rec(r)} · ${ord(place(r))} in the ${esc(r.divisname)}</small></div></a>
      ${live ? row('Live now', `${esc(live.vc)} ${live.vg} – ${live.hg} ${esc(live.hc)}`, live, 'live') : ''}${row('Next game', next ? `${opp(next)}, ${dstr(next.date, { weekday: 'short' })} ${esc(tstr(next.iso))}` : '', next)}${row('Last game', last ? lastTxt(last) : '', last)}</section>`;
  }
  function race4() {
    if (!regular || !st.length) return '';
    const d = T[mine()]?.divisname || st.slice().sort(order)[0]?.divisname, rows = divOf(d).slice(0, 4), show = odds && odds.left > 0;
    return `<section class="n-sec">${hh(`${esc(d)} playoff race`, show ? '#/standings?tab=playoffs' : '#/standings')}<table class="n-t"><thead><tr><th class="l">Team</th><th>Points</th>${show ? '<th>Chance</th>' : ''}</tr></thead><tbody>${rows.map(r => `<tr class="${r.team_id == mine() ? 'me' : ''}" data-href="/team/${r.team_id}"><td class="l"><img src="${logo(r.team_id)}" alt=""><a href="#/team/${r.team_id}">${esc(city(r.name))}</a></td><td>${r.points}</td>${show ? `<td>${pctTxt(odds.odds[r.team_id])}</td>` : ''}</tr>`).join('')}</tbody></table>
      <p class="n-note">Top four make the playoffs.${show ? ' Chance is our own estimate.' : ''}</p></section>`;
  }
  function lead() {
    const news = nw?.items || [], dull = /transactions|echl today|notebook|fine|of the week - /i, good = news.filter(n => !dull.test(n.title));
    const a = good.find(n => n.image) || news[0]; if (!a) return '';
    const more = good.filter(n => n !== a).slice(0, 4);
    return `<section class="n-sec n-lead">${hh('Top story', '#/news')}<a class="n-story" href="${esc(a.url)}" target="_blank" rel="noopener">${a.image ? `<img src="${esc(a.image)}" alt="" onerror="this.remove()">` : ''}<b>${esc(a.title)}</b><small>${dstr(a.date)} · echl.com</small></a>
      ${more.map(n => `<a class="n-hl" href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.title)}</b><small>${dstr(n.date)}</small></a>`).join('')}</section>`;
  }
  // today's games, or the next day with games; before the first game of the day, last night's results sit underneath
  function tonight() {
    const t = today(), now = (sch || []).some(g => g.date_played >= t), all = games.slice().sort((a, b) => when(a) - when(b)), day = all.some(g => g.date === t) ? t : all.find(g => g.date > t)?.date;
    const prev = all.filter(g => g.date < t && isFinal(g)).at(-1)?.date, recs = Object.fromEntries(st.map(r => [r.team_id, rec(r)]));
    const mineFirst = (a, b) => has(b, mine()) - has(a, mine());
    const block = (d, title) => `<section class="n-sec">${hh(title, `#/scores?date=${d}`)}<div class="games">${all.filter(g => g.date === d).sort(mineFirst).map(g => gameCard(g, { date: false, rec: started(g) || !now ? {} : recs })).join('')}</div></section>`;
    return (day ? block(day, day === t ? "Today's games" : `Next games · ${dstr(day)}`) : '') + (prev && !all.some(g => g.date === t && started(g)) ? block(prev, `Latest results · ${dstr(prev)}`) : '');
  }
  function leaders() {
    const most = Math.max(0, ...gl.map(g => num(g.games_played))), reg = gl.filter(g => num(g.games_played) >= Math.max(1, most * .3));
    const top = (rows, k) => rows.slice().sort((a, b) => num(b[k]) - num(a[k])).slice(0, 5);
    const box = (title, rows, k, href) => rows.length ? `<div class="n-ld"><h3><a href="${href}">${title}</a></h3>${rows.map((r, i) => `<a href="#/player/${esc(r.player_id)}">${photo(r.player_id)}<span><b>${esc(r.name)}</b><small>${esc(T[r.team_id]?.team_code || r.team_code || '')}</small></span><em>${esc(r[k])}</em></a>`).join('')}</div>` : '';
    const out = box('Points', top(sk, 'points'), 'points', '#/stats') + box('Goals', top(sk, 'goals'), 'goals', '#/stats?sort=goals') + box('Assists', top(sk, 'assists'), 'assists', '#/stats?sort=assists') + box('Save percentage', top(reg, 'save_percentage'), 'save_percentage', '#/stats?tab=goalies');
    return out ? `<section class="n-sec">${hh('League leaders', '#/stats')}<div class="n-four">${out}</div></section>` : '';
  }
  function hot() {
    if (!odds?.left) return '';
    const run = r => /^\d+W$/.test(r.streak_wl || '') ? parseInt(r.streak_wl) : 0, ten = r => { const [w, , o] = rec3(r.past_10).split('-').map(Number); return w * 2 + (o || 0); };
    const rows = st.filter(r => num(r.games_played) >= 5).sort((a, b) => run(b) - run(a) || ten(b) - ten(a)).slice(0, 4); if (rows.length < 4) return '';
    return `<section class="n-sec">${hh('Hottest teams', '#/league')}<div class="n-two">${rows.map(r => `<a class="n-hot" href="#/team/${r.team_id}"><img src="${logo(r.team_id)}" alt=""><span><b>${esc(city(r.name))}</b><small>${run(r) > 1 ? `Won ${run(r)} straight` : `${rec3(r.past_10)} in the last ten`}</small></span></a>`).join('')}</div></section>`;
  }
  // computers only: phones get the race above and a link to Standings
  function divisions() {
    const ds = [...new Set(st.map(r => r.divisname))].filter(Boolean).sort(); if (!regular || ds.length < 2) return '';
    return `<section class="n-sec n-wide">${hh('Standings', '#/standings')}<div class="n-four">${ds.map(d => `<table class="n-t n-div"><thead><tr><th class="l">${esc(d)}</th><th>GP</th><th>PTS</th></tr></thead><tbody>${divOf(d).map((r, i) => `<tr class="${r.team_id == mine() ? 'me' : ''} ${i === 4 ? 'line' : ''}" data-href="/team/${r.team_id}"><td class="l"><img src="${logo(r.team_id)}" alt=""><a href="#/team/${r.team_id}">${esc(city(r.name))}</a></td><td>${r.games_played}</td><td><b>${r.points}</b></td></tr>`).join('')}</tbody></table>`).join('')}</div><p class="n-note">Line: the top four in each division hold a playoff place.</p></section>`;
  }
  const clubs = () => st.length > 4 ? `<section class="n-sec">${hh('Teams', '#/teams')}<div class="n-clubs">${st.slice().sort((a, b) => a.name.localeCompare(b.name)).map(r => `<a href="#/team/${r.team_id}" title="${esc(r.name)}"><img loading="lazy" src="${logo(r.team_id)}" alt="${esc(r.name)}"></a>`).join('')}</div></section>` : '';
  function draw() {
    c.html(`<h1 class="x-sr">Home</h1><div class="n-home"><div class="n-col">${teamLead()}${race4()}${hot()}</div><div class="n-col">${lead()}</div></div><div class="n-more">${tonight()}${leaders()}${divisions()}${clubs()}</div>`);
    const pick = $('#x-pick'); if (pick) pick.onchange = () => { if (!pick.value) return; localStorage.setItem('fav', pick.value); onPick(); draw(); };
    document.querySelectorAll('.n-home tr[data-href], .n-more tr[data-href]').forEach(tr => tr.onclick = e => { if (!e.target.closest('a')) location.hash = tr.dataset.href; });
  }
  const $ = s => document.querySelector(s);
  draw();
  if (games.some(isLive) && refresh) c.every(60, refresh);
}
