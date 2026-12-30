import { api } from './api.js?v=7';
import { esc, num, logo, photo, tm, pl, today, dstr, tstr, pct, G, isFinal, isLive, started, statusText, result, gameCard, mountTable, seqChart, scatter, hideTip, safeHtml, storyCard, fav, PAL, raceChart, flowChart, cmpRow } from './ui.js?v=7';

const app = document.getElementById('app'), $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const state = { season: null, seasons: [], teams: [], tmap: {} };
let token = 0, timers = [], lastPath = '';

const parse = () => { const [path, qs] = (location.hash.slice(1) || '/').split('?'); return { path, parts: path.split('/').filter(Boolean), q: Object.fromEntries(new URLSearchParams(qs || '')) }; };
const link = (path, q = {}) => { const s = new URLSearchParams(q).toString(); return '#' + path + (s ? '?' + s : ''); };
const withQ = patch => { const { path, q } = parse(); const n = { ...q, ...patch }; Object.keys(n).forEach(k => (n[k] == null || n[k] === '') && delete n[k]); return link(path, n); };
const setQ = patch => { location.hash = withQ(patch); };
const tabs = (cur, list) => `<div class="tabs">${list.map(([k, l]) => `<a class="${cur === k ? 'on' : ''}" href="${withQ({ tab: k })}">${l}</a>`).join('')}</div>`;
const chips = (cur, list, key) => `<div class="chips">${list.map(([k, l]) => `<a class="chip ${String(cur) === String(k) ? 'on' : ''}" href="${withQ({ [key]: k })}">${esc(l)}</a>`).join('')}</div>`;
const seasonObj = id => state.seasons.find(s => s.season_id == id);
const tname = id => state.tmap[id]?.name || '';
const tile = (v, l) => `<div class="stat"><b class="num">${v}</b><span>${l}</span></div>`;
const rec = r => `${r.wins}-${r.losses}-${r.ot_losses}-${r.shootout_losses}`;

/* ---------- shared ---------- */
function splitRows(games, t, keyFn) {
  const m = new Map();
  for (const g of games) {
    const k = keyFn(g); if (k == null) continue;
    const o = m.get(k) || { k, gp: 0, w: 0, l: 0, o: 0, gf: 0, ga: 0, g };
    const r = result(g, t); o.gp++; o[r.toLowerCase()]++; o.gf += g.h == t ? g.hg : g.vg; o.ga += g.h == t ? g.vg : g.hg; m.set(k, o);
  }
  return [...m.values()];
}
const splitCols = (label, fmt) => [
  { k: 'k', label, l: 1, fmt: fmt || (r => esc(r.k)) }, { k: 'gp', label: 'GP' }, { k: 'w', label: 'W' }, { k: 'l', label: 'L' }, { k: 'o', label: 'OTL', title: 'Overtime / shootout losses' },
  { k: 'pts', label: 'PTS', val: r => r.w * 2 + r.o, fmt: r => r.w * 2 + r.o }, { k: 'pp', label: 'PTS%', val: r => (r.w * 2 + r.o) / (r.gp * 2), fmt: r => ((r.w * 2 + r.o) / (r.gp * 2)).toFixed(3) },
  { k: 'gf', label: 'GF' }, { k: 'ga', label: 'GA' }, { k: 'd', label: 'DIFF', val: r => r.gf - r.ga, fmt: r => (r.gf - r.ga > 0 ? '+' : '') + (r.gf - r.ga) }];

const skaterCols = (team = true) => [
  { k: 'name', label: 'Player', l: 1, fmt: r => `<span class="tm">${photo(r.player_id, 'ph')}${pl(r.player_id, r.name)}${r.rookie === '1' ? ' <span class="mute small" title="Rookie">R</span>' : ''}</span>` },
  ...(team ? [{ k: 'team_name', label: 'Team', l: 1, fmt: r => r.team_id ? tm(r.team_id, state.tmap[r.team_id]?.code || r.team_name) : esc(r.team_name) }] : []),
  { k: 'position', label: 'Pos', l: 1 }, { k: 'games_played', label: 'GP', title: 'Games played' }, { k: 'goals', label: 'G' }, { k: 'assists', label: 'A' }, { k: 'points', label: 'PTS' },
  { k: 'plus_minus', label: '+/-' }, { k: 'penalty_minutes', label: 'PIM' }, { k: 'power_play_goals', label: 'PPG', title: 'Power-play goals' }, { k: 'short_handed_goals', label: 'SHG', title: 'Short-handed goals' },
  { k: 'shots', label: 'S', title: 'Shots' }, { k: 'sp', label: 'S%', title: 'Shooting %', val: r => num(r.shots) ? num(r.goals) / num(r.shots) : 0, fmt: r => pct(num(r.goals), num(r.shots)) },
  { k: 'points_per_game', label: 'P/GP', title: 'Points per game' }, { k: 'penalty_minutes_per_game', label: 'PIM/GP' }];
const goalieCols = (team = true) => [
  { k: 'name', label: 'Goalie', l: 1, fmt: r => `<span class="tm">${photo(r.player_id, 'ph')}${pl(r.player_id, r.name)}${r.rookie === '1' ? ' <span class="mute small" title="Rookie">R</span>' : ''}</span>` },
  ...(team ? [{ k: 'team_code', label: 'Team', l: 1, fmt: r => r.team_id ? tm(r.team_id, r.team_code) : esc(r.team_code) }] : []),
  { k: 'games_played', label: 'GP' }, { k: 'minutes_played', label: 'MIN' }, { k: 'wins', label: 'W' }, { k: 'losses', label: 'L' }, { k: 'ot_losses', label: 'OTL' }, { k: 'shootout_losses', label: 'SOL' },
  { k: 'goals_against', label: 'GA' }, { k: 'shots', label: 'SA', title: 'Shots against' }, { k: 'sv', label: 'SV', title: 'Saves', val: r => num(r.shots) - num(r.goals_against), fmt: r => num(r.shots) - num(r.goals_against) },
  { k: 'save_percentage', label: 'SV%' }, { k: 'goals_against_average', label: 'GAA', asc: 1 }, { k: 'shutouts', label: 'SO' }];
const qualified = gl => { const m = Math.max(0, ...gl.map(g => num(g.games_played))); return gl.filter(g => num(g.games_played) >= Math.max(1, m * .3)); };


/* Fill in goal scorers on score cards and return the day's summaries. */
async function enrich(c, games) {
  const out = await Promise.all(games.filter(started).map(g => api.summary(g.id, isFinal(g) ? 900 : 20).then(s => ({ g, s })).catch(() => null)));
  if (!c.alive()) return [];
  for (const x of out.filter(Boolean)) {
    const el = $(`[data-sc="${x.g.id}"]`); if (!el || !x.s?.goals?.length) continue;
    const line = T => { const m = new Map(); for (const e of x.s.goals.filter(e => e.team_id == T.id)) m.set(e.goal_scorer?.last_name, (m.get(e.goal_scorer?.last_name) || 0) + 1); return m.size ? `<div><b>${esc(T.code)}</b>${[...m].map(([n, k]) => esc(n) + (k > 1 ? ` ${k}` : '')).join(', ')}</div>` : ''; };
    el.innerHTML = line(x.s.visitor) + line(x.s.home);
  }
  return out.filter(Boolean);
}

/* ---------- views ---------- */
const views = {
  async home(c) {
    const s = state.season;
    const [bar, st, sk, gl, tr, strk, nw] = await Promise.all([api.scorebar(), api.standings(s), api.skaters(s), api.goalies(s), api.transactions(s).catch(() => []), api.streaks(s).catch(() => []), api.news()]);
    const games = (bar || []).map(G), dates = [...new Set(games.map(g => g.date))].sort(), t = today();
    const focus = dates.includes(t) ? t : dates.find(d => d > t) || dates.at(-1);
    const prev = dates.filter(d => d < focus).at(-1);
    const top = (rows, key, dir = -1) => rows.slice().sort((a, b) => dir * (num(a[key]) - num(b[key]))).slice(0, 5);
    const lead = (title, rows, key, sort, tab = 'skaters') => `<div class="card"><h3><a href="${link('/stats', { tab, sort })}">${title} →</a></h3>${rows.map((r, i) => `<div class="leader"><i>${i + 1}</i>${photo(r.player_id)}<div>${pl(r.player_id, r.name)}<div class="mute small">${esc(state.tmap[r.team_id]?.name || r.team_name || r.team_code || '')}</div></div><b class="num">${esc(r[key])}</b></div>`).join('') || '<div class="mute">No stats yet.</div>'}</div>`;
    const q = qualified(gl);
    const divs = [...new Set(st.map(r => r.divisname))];
    const news = nw?.items || [], fv = fav(), fr = fv && st.find(r => r.team_id == fv);
    let mine = '';
    if (fr) {
      const fg = ((await api.schedule(s).catch(() => [])) || []).map(G).filter(g => g.h == fv || g.v == fv), done = fg.filter(isFinal), nxt = fg.filter(g => !isFinal(g));
      const pos = st.filter(r => r.divisname === fr.divisname).sort((a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage)).findIndex(r => r.team_id == fv) + 1;
      mine = `<div class="card" style="margin-bottom:22px"><div class="mini-head"><img class="logo" style="width:56px;height:56px" src="${logo(fv)}" alt=""><div><h2 style="margin:0"><a href="#/team/${fv}">${esc(fr.name)}</a> <span class="mute small">★ your team</span></h2><div class="mute">${rec(fr)} · ${fr.points} pts · ${pos}${['th', 'st', 'nd', 'rd'][pos > 3 ? 0 : pos]} in the ${esc(fr.divisname)} · streak ${esc(fr.streak_wl || '—')}</div></div>
        <span class="form sp">${done.slice(-8).map(g => `<a class="${result(g, fv)}" href="#/game/${g.id}">${result(g, fv)}</a>`).join('')}</span></div><div class="games">${[...done.slice(-1), ...nxt.slice(0, 3)].map(gameCard).join('')}</div></div>`;
    }
    c.html(`
      ${news.length ? `<div class="hero"><a class="big" href="${esc(news[0].url)}" target="_blank" rel="noopener">${news[0].image ? `<img src="${esc(news[0].image.replace('w=600', 'w=1200'))}" alt="">` : ''}<span class="cap"><small>${dstr(news[0].date, { weekday: 'long', month: 'long', day: 'numeric' })}</small><div>${esc(news[0].title)}</div></span></a><div class="list"> ${news.slice(1, 6).map((n, i) => `<a class="" href="${esc(n.url)}" target="_blank" rel="noopener"><small>${dstr(n.date)}</small>${esc(n.title)}</a>`).join('')}<a class="btn" style="border:0;font-size:15px;padding:10px;color:#fff" href="#/news">More news →</a></div></div>` : ''}
      <div class="head"><div><h1>${esc(seasonObj(s)?.season_name || 'ECHL')}</h1><div class="mute">Scores, standings and stats — click anything to drill in.${fr ? '' : ' Follow a team from its page to pin it here.'}</div></div></div>${mine}
      ${focus ? `<h2>${focus === t ? 'Today' : dstr(focus)} <a class="lnk small" href="${link('/scores', { date: focus })}">all scores →</a></h2><div class="games">${games.filter(g => g.date === focus).map(gameCard).join('')}</div>` : ''}
      ${prev ? `<div class="sec"><h2>${dstr(prev)}</h2><div class="games">${games.filter(g => g.date === prev).map(gameCard).join('')}</div></div>` : ''}
      <div id="stars"></div>
      <div class="sec"><h2>League leaders</h2><div class="grid g4">${lead('Points', top(sk, 'points'), 'points', 'points')}${lead('Goals', top(sk, 'goals'), 'goals', 'goals')}${lead('Assists', top(sk, 'assists'), 'assists', 'assists')}${lead('Plus / minus', top(sk, 'plus_minus'), 'plus_minus', 'plus_minus')}
        ${lead('Goalie wins', top(gl, 'wins'), 'wins', 'wins', 'goalies')}${lead('Goals-against avg', top(q, 'goals_against_average', 1), 'goals_against_average', 'goals_against_average', 'goalies')}${lead('Save %', top(q, 'save_percentage'), 'save_percentage', 'save_percentage', 'goalies')}${lead('Shutouts', top(gl, 'shutouts'), 'shutouts', 'shutouts', 'goalies')}</div></div>
      <div class="sec"><h2>Standings <a class="lnk small" href="#/standings">full table →</a></h2><div class="grid g4">${divs.map(d => `<div class="card pad0"><h3>${esc(d)}</h3><table><thead><tr><th class="l">Team</th><th>GP</th><th>PTS</th><th>Strk</th></tr></thead><tbody>${st.filter(r => r.divisname === d).sort((a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage)).map((r, i) => `<tr class="${i === 3 ? 'cut' : ''}"><td class="l">${tm(r.team_id, r.team_code)}</td><td>${r.games_played}</td><td><b>${r.points}</b></td><td>${esc(r.streak_wl || '')}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div></div>
      <div class="sec grid g2">
        <div class="card pad0"><h3>Hot streaks (points)</h3><table><thead><tr><th class="l">Player</th><th class="l">Team</th><th>GP</th><th>G</th><th>A</th><th>PTS</th></tr></thead><tbody>${(strk || []).slice(0, 10).map(r => `<tr><td class="l">${pl(r.player_id, r.name)}${r.ongoing === '1' ? ' 🔥' : ''}</td><td class="l">${esc(r.team_code)}</td><td>${r.length}</td><td>${r.goals}</td><td>${r.assists}</td><td><b>${r.points}</b></td></tr>`).join('')}</tbody></table></div>
        <div class="card pad0"><h3><a href="#/transactions">Latest transactions →</a></h3><table><tbody>${tr.slice(0, 10).map(x => `<tr><td class="l mute">${dstr(x.transaction_date, { month: 'short', day: 'numeric' })}</td><td class="l">${tm(x.team_id, x.team_code)}</td><td class="l">${pl(x.player_id, x.player_name)}</td><td class="l mute">${esc(x.title)}</td></tr>`).join('')}</tbody></table></div>
      </div>`);
    if (games.some(isLive)) c.every(30, () => route(true));
    enrich(c, games.filter(g => g.date === focus || g.date === prev)).then(det => {
      const day = det.some(x => x.g.date === focus && isFinal(x.g)) ? focus : prev, sk2 = [], gl2 = [];
      for (const { g, s } of det.filter(x => x.g.date === day && isFinal(x.g))) for (const [T, L] of [[s.home, s.home_team_lineup], [s.visitor, s.visitor_team_lineup]]) {
        for (const p of L?.players || []) if (num(p.goals) + num(p.assists) >= 2) sk2.push({ p, T, g, pts: num(p.goals) + num(p.assists), line: `${p.goals}G ${p.assists}A` });
        for (const p of L?.goalies || []) if (num(p.saves) >= 20 && num(p.seconds) > 3000) gl2.push({ p, T, g, pts: num(p.saves) / 100 + (num(p.goals_against) === 0 ? 5 : 0) - num(p.goals_against) / 3, line: `${p.saves} SV` });
      }
      const top = [...sk2.sort((a, b) => b.pts - a.pts || num(b.p.goals) - num(a.p.goals)).slice(0, 6), ...gl2.sort((a, b) => b.pts - a.pts).slice(0, 2)];
      if (top.length && $('#stars')) $('#stars').innerHTML = `<div class="sec"><h2>Top performers · ${dstr(day)}</h2><div class="perf">${top.map(x => `<a href="#/player/${x.p.player_id}">${photo(x.p.player_id)}<div><b>${esc(x.p.first_name)} ${esc(x.p.last_name)}</b><span class="mute small">${esc(x.T.code)} · ${esc(x.g.vc)} ${x.g.vg} @ ${esc(x.g.hc)} ${x.g.hg}</span></div><span class="ln2">${x.line}</span></a>`).join('')}</div></div>`;
    });
  },

  async news(c) {
    const d = await api.news(), items = d.items || [];
    c.html(`<div class="head"><div><h1>Latest News</h1><div class="mute">League headlines — each opens the full story on echl.com${d.updated ? ` · updated ${new Date(d.updated).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}` : ''}</div></div><input id="nf" class="sp" placeholder="Filter headlines…"></div>
      <div class="bar"><div class="chips" id="nc">${[['', 'All'], ['of the (week|month)|named', 'Awards'], ['transactions', 'Transactions'], ['notebook|echl today', 'Notebooks'], ['goals of|saves of|plays', 'Highlights'], ['suspension|fine', 'Discipline'], ['nhl|ahl|debut', 'Call-ups']].map(([k, l], i) => `<span class="chip ${i ? '' : 'on'}" data-k="${k}">${l}</span>`).join('')}</div></div>
      <div class="news" id="nl"></div>`);
    let cat = '';
    const draw = () => { const v = $('#nf').value.toLowerCase(), re = cat ? new RegExp(cat, 'i') : null, r = items.filter(n => (!v || n.title.toLowerCase().includes(v)) && (!re || re.test(n.title))); $('#nl').innerHTML = r.map(storyCard).join('') || '<div class="empty">No headlines match.</div>'; };
    $('#nf').oninput = draw; $('#nc').onclick = e => { const x = e.target.closest('.chip'); if (!x) return; cat = x.dataset.k; $$('#nc .chip').forEach(y => y.classList.toggle('on', y === x)); draw(); };
    draw();
  },

  async scores(c) {
    const [sch, bar] = await Promise.all([api.schedule(state.season), api.scorebar().catch(() => [])]);
    const live = new Map((bar || []).map(G).map(g => [g.id, g]));
    const games = (sch || []).map(G).map(g => live.has(g.id) ? { ...g, ...live.get(g.id), att: g.att } : g);
    const dates = [...new Set(games.map(g => g.date))].sort(), t = today();
    const date = c.q.date || (dates.includes(t) ? t : dates.filter(d => d <= t).at(-1) || dates[0]);
    const i = dates.indexOf(date), prev = dates.filter(d => d < date).at(-1), next = dates.find(d => d > date);
    const near = dates.slice(Math.max(0, (i < 0 ? dates.findIndex(d => d > date) : i) - 3)).slice(0, 7);
    const day = games.filter(g => g.date === date);
    c.html(`<div class="head"><div><h1>Scores</h1><div class="mute">${dstr(date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div></div></div>
      <div class="bar">${prev ? `<a class="chip" href="${withQ({ date: prev })}">← ${dstr(prev)}</a>` : ''}${near.map(d => `<a class="chip ${d === date ? 'on' : ''}" href="${withQ({ date: d })}">${dstr(d)}</a>`).join('')}${next ? `<a class="chip" href="${withQ({ date: next })}">${dstr(next)} →</a>` : ''}
        <input type="date" id="dp" value="${date}" min="${dates[0] || ''}" max="${dates.at(-1) || ''}"><a class="chip" href="${withQ({ date: null })}">Today</a></div>
      ${day.length ? `<div class="games">${day.map(gameCard).join('')}</div>` : `<div class="empty">No games on this date.${next ? ` Next games: <a class="lnk" href="${withQ({ date: next })}">${dstr(next)}</a>` : ''}</div>`}`);
    $('#dp').onchange = e => setQ({ date: e.target.value });
    if (day.some(isLive)) c.every(30, () => route(true));
    enrich(c, day);
  },

  async schedule(c) {
    const games = ((await api.schedule(state.season)) || []).map(G);
    const months = [...new Set(games.map(g => g.date.slice(0, 7)))].sort(), cur = today().slice(0, 7);
    const team = c.q.team || '', month = c.q.month || (team ? 'all' : months.includes(cur) ? cur : months[0]), side = c.q.side || '';
    let rows = games.filter(g => (!team || g.h == team || g.v == team) && (month === 'all' || g.date.startsWith(month)) && (!side || !team || (side === 'home' ? g.h == team : g.v == team)));
    c.html(`<div class="head"><div><h1>Schedule</h1><div class="mute">${rows.length} games · ${esc(seasonObj(state.season)?.season_name || '')}</div></div></div>
      <div class="bar"><select id="tsel"><option value="">All teams</option>${state.teams.map(t => `<option value="${t.id}" ${t.id == team ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select>
        ${team ? chips(side, [['', 'Home & away'], ['home', 'Home'], ['away', 'Away']], 'side') : ''}</div>
      <div class="bar">${chips(month, [['all', 'Full season'], ...months.map(m => [m, dstr(m + '-01', { month: 'short', year: '2-digit' })])], 'month')}</div>
      <div class="card pad0" id="tbl"></div>`);
    $('#tsel').onchange = e => setQ({ team: e.target.value, side: null });
    mountTable($('#tbl'), { rows, sort: 'date', dir: 'asc', page: 150, href: g => `/game/${g.id}`, cols: [
      { k: 'date', label: 'Date', l: 1, val: g => g.iso || g.date, fmt: g => dstr(g.date) }, { k: 'time', label: 'Time', l: 1, val: g => g.iso, fmt: g => tstr(g.iso) },
      { k: 'vn', label: 'Visitor', l: 1, fmt: g => tm(g.v, g.vn) }, { k: 'sc', label: 'Score', val: g => g.hg + g.vg, fmt: g => started(g) ? `<a href="#/game/${g.id}"><b>${g.vg} – ${g.hg}</b></a>` : '<span class="mute">@</span>' },
      { k: 'hn', label: 'Home', l: 1, fmt: g => tm(g.h, g.hn) }, { k: 'text', label: 'Status', l: 1, fmt: g => esc(started(g) ? g.text : 'Scheduled') },
      { k: 'venue', label: 'Venue', l: 1 }, { k: 'att', label: 'Att.', fmt: g => g.att ? g.att.toLocaleString() : '' }] });
  },

  async standings(c) {
    const st = await api.standings(state.season), view = c.q.view || 'division';
    const vchips = `<div class="bar">${chips(view, [['division', 'Division'], ['conference', 'Conference'], ['league', 'League'], ['race', 'Playoff race']], 'view')}</div>`;
    if (view === 'race') {
      const sch = ((await api.schedule(state.season)) || []).map(G).filter(isFinal);
      const line = id => { let y = 0; return sch.filter(g => g.h == id || g.v == id).map(g => { const r = result(g, id); y += r === 'W' ? 2 : r === 'O' ? 1 : 0; return { t: new Date(g.date + 'T12:00:00').getTime(), y }; }); };
      c.html(`<div class="head"><div><h1>Playoff race</h1><div class="mute">Points accumulated through the season, by division — hover a line, click to open the team</div></div></div>${vchips}
        <div class="grid g2">${[...new Set(st.map(r => r.divisname))].map(d => { const ser = st.filter(r => r.divisname === d).sort((a, b) => num(b.points) - num(a.points)).map((r, i) => ({ name: r.name, code: r.team_code, color: PAL[i % PAL.length], href: `#/team/${r.team_id}`, pts: line(r.team_id), id: r.team_id }));
          return `<div class="card"><h2>${esc(d)} Division</h2>${raceChart(ser)}<div class="legend">${ser.map((x, i) => `<a href="${x.href}" style="${i === 3 ? 'border-right:2px dashed var(--acc2);padding-right:14px' : ''}"><i style="background:${x.color}"></i>${esc(x.name)} <b>${x.pts.at(-1)?.y || 0}</b></a>`).join('')}</div></div>`; }).join('')}</div>
        <p class="mute small">Teams left of the dashed mark in each legend currently hold the four playoff places.</p>`);
      return;
    }
    const key = view === 'division' ? 'divisname' : view === 'conference' ? 'conference_name' : null;
    const groups = key ? [...new Set(st.map(r => r[key]))].sort((a, b) => (st.find(r => r[key] === a).conference_name + a).localeCompare(st.find(r => r[key] === b).conference_name + b)) : ['League'];
    c.html(`<div class="head"><div><h1>Standings</h1><div class="mute">${esc(seasonObj(state.season)?.season_name || '')} · click a column to sort, a team to explore</div></div></div>
      ${vchips}
      ${groups.map((g, i) => `<div class="card pad0 sec"><h2>${esc(g)}${key === 'divisname' ? ` <span class="mute small">${esc(st.find(r => r.divisname === g)?.conference_name || '')} Conference</span>` : ''}</h2><div data-g="${i}"></div></div>`).join('')}
      ${view === 'division' ? '<p class="mute small">Dashed line: top four in each division hold playoff position.</p>' : ''}`);
    const cols = [{ k: 'name', label: 'Team', l: 1, fmt: r => tm(r.team_id, r.name) + (r.clinched ? ` <span class="mute small">${esc(r.clinched)}</span>` : '') },
      { k: 'games_played', label: 'GP', title: 'Games played' }, { k: 'wins', label: 'W', title: 'Wins' }, { k: 'losses', label: 'L', title: 'Regulation losses' }, { k: 'ot_losses', label: 'OTL', title: 'Overtime losses' }, { k: 'shootout_losses', label: 'SOL', title: 'Shootout losses' }, { k: 'points', label: 'PTS', title: 'Points (2 for a win, 1 for an OT or shootout loss)', fmt: r => `<b>${r.points}</b>` },
      { k: 'percentage', label: 'PTS%', title: 'Share of available points won' }, { k: 'pace', label: 'Pace', title: 'Projected points over the full season at the current rate', val: r => num(r.points) / Math.max(1, num(r.games_played)) * (num(r.games_played) + num(r.games_remaining)), fmt: r => Math.round(num(r.points) / Math.max(1, num(r.games_played)) * (num(r.games_played) + num(r.games_remaining))) }, { k: 'regulation_wins', label: 'RW', title: 'Regulation wins' }, { k: 'row', label: 'ROW', title: 'Regulation + overtime wins' },
      { k: 'goals_for', label: 'GF' }, { k: 'goals_against', label: 'GA' }, { k: 'goals_diff', label: 'DIFF', fmt: r => (num(r.goals_diff) > 0 ? '+' : '') + r.goals_diff },
      { k: 'power_play_pct', label: 'PP%', title: 'Power-play success rate' }, { k: 'penalty_kill_pct', label: 'PK%', title: 'Penalty-kill success rate' }, { k: 'pim_pg', label: 'PIM/G', title: 'Penalty minutes per game' },
      { k: 'home_record', label: 'Home', l: 1 }, { k: 'visiting_record', label: 'Away', l: 1 }, { k: 'past_10', label: 'L10', l: 1 }, { k: 'streak_wl', label: 'Strk', l: 1 }];
    groups.forEach((g, i) => mountTable($(`[data-g="${i}"]`), { cols, rank: true, tools: true, name: `echl-standings-${String(g).toLowerCase()}`, rows: st.filter(r => !key || r[key] === g), sort: 'points', dir: 'desc', href: r => `/team/${r.team_id}`, rowCls: (r, j, s) => (view === 'division' && s === 'points' && j === 3 ? 'cut' : '') + (r.team_id == fav() ? ' fav' : '') }));
  },

  async stats(c) {
    const tab = c.q.tab || 'skaters', s = state.season;
    const head = `<div class="head"><div><h1>Stats</h1><div class="mute">${esc(seasonObj(s)?.season_name || '')}</div></div></div>${tabs(tab, [['skaters', 'Skaters'], ['goalies', 'Goalies'], ['streaks', 'Streaks']])}`;
    const tsel = `<select id="f-team"><option value="">All teams</option>${state.teams.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>`;
    if (tab === 'streaks') {
      const rows = await api.streaks(s);
      c.html(head + `<div class="card pad0" id="tbl"></div>`);
      return mountTable($('#tbl'), { rows: rows || [], rank: true, sort: 'points', dir: 'desc', href: r => `/player/${r.player_id}`, cols: [{ k: 'name', label: 'Player', l: 1, fmt: r => pl(r.player_id, r.name) }, { k: 'team_name', label: 'Team', l: 1 }, { k: 'length', label: 'Games' }, { k: 'goals', label: 'G' }, { k: 'assists', label: 'A' }, { k: 'points', label: 'PTS' }, { k: 'first_game_date', label: 'From', l: 1 }, { k: 'last_game_date', label: 'To', l: 1 }, { k: 'ongoing', label: 'Active', fmt: r => r.ongoing === '1' ? '🔥' : '' }] });
    }
    const all = tab === 'goalies' ? await api.goalies(s) : await api.skaters(s);
    c.html(head + `<div class="bar">${tsel}${tab === 'skaters' ? `<div class="chips" id="f-pos">${['All', 'F', 'D'].map((p, i) => `<span class="chip ${i ? '' : 'on'}" data-p="${p}">${p === 'F' ? 'Forwards' : p === 'D' ? 'Defense' : 'All'}</span>`).join('')}</div>` : ''}
        ${tab === 'skaters' ? '<div class="chips" id="f-per"><span class="chip on" data-v="0">Totals</span><span class="chip" data-v="1">Per game</span></div>' : ''}<label class="chip"><input type="checkbox" id="f-rook" style="margin-right:6px">Rookies</label><label class="mute small">Min GP <input id="f-gp" type="number" min="0" value="${tab === 'goalies' ? 5 : 0}" style="width:70px"></label><input id="f-name" placeholder="Filter by name…"><span class="mute small" id="f-n"></span></div>
      <div class="card pad0" id="tbl"></div>
      <div class="card sec"><h3>${tab === 'goalies' ? 'Workload vs. save % — each dot is a goalie' : 'Games played vs. points — each dot is a skater (orange = defense)'}</h3><div id="plot"></div></div>`);
    let pos = 'All';
    const filt = () => { const t = $('#f-team').value, rk = $('#f-rook').checked, gp = num($('#f-gp').value), nm = $('#f-name').value.toLowerCase();
      return all.filter(r => (!t || r.team_id == t) && (!rk || r.rookie === '1') && num(r.games_played) >= gp && (!nm || r.name.toLowerCase().includes(nm)) && (pos === 'All' || (pos === 'D' ? r.position === 'D' : r.position !== 'D'))); };
    const sort = c.q.sort || (tab === 'goalies' ? 'goals_against_average' : 'points');
    const PG = ['goals', 'assists', 'points', 'shots', 'penalty_minutes', 'power_play_goals', 'short_handed_goals'];
    const perCols = () => skaterCols().filter(x => !['points_per_game', 'penalty_minutes_per_game', 'sp'].includes(x.k)).map(x => PG.includes(x.k) ? { ...x, label: x.label + '/GP', title: (x.title || x.label) + ' per game', val: r => num(r[x.k]) / Math.max(1, num(r.games_played)), fmt: r => (num(r[x.k]) / Math.max(1, num(r.games_played))).toFixed(2) } : x);
    const mk = per => mountTable($('#tbl'), { cols: tab === 'goalies' ? goalieCols() : per ? perCols() : skaterCols(), rows: filt(), rank: true, tools: true, name: `echl-${tab}`, sort, dir: sort === 'goals_against_average' ? 'asc' : 'desc', href: r => `/player/${r.player_id}` });
    let tbl = mk(false);
    if ($('#f-per')) $('#f-per').onclick = e => { const ch = e.target.closest('.chip'); if (!ch) return; $$('#f-per .chip').forEach(x => x.classList.toggle('on', x === ch)); const per = ch.dataset.v === '1', q = Math.ceil(Math.max(0, ...all.map(r => num(r.games_played))) * .25); if (per && num($('#f-gp').value) < q) $('#f-gp').value = q; tbl = mk(per); plot(filt()); };
    const plot = rows => { $('#f-n').textContent = rows.length + ' players'; $('#plot').innerHTML = tab === 'goalies'
      ? scatter(rows.map(r => ({ x: num(r.shots), y: Math.max(0, (num(r.save_percentage) - .8) * 1000), tip: `${r.name} (${r.team_code}) — ${r.save_percentage} on ${r.shots} shots`, href: `#/player/${r.player_id}` })), { xl: 'Shots against', yl: 'Save % points above .800' })
      : scatter(rows.map(r => ({ x: num(r.games_played), y: num(r.points), color: r.position === 'D' ? 'var(--acc2)' : 'var(--acc)', tip: `${r.name} (${r.position}, ${r.team_name}) — ${r.points} PTS in ${r.games_played} GP`, href: `#/player/${r.player_id}` })), { xl: 'Games played', yl: 'Points' }); };
    const upd = () => { const r = filt(); tbl.set(r); plot(r); };
    ['#f-team', '#f-rook', '#f-gp', '#f-name'].forEach(q => $(q).oninput = upd);
    if ($('#f-pos')) $('#f-pos').onclick = e => { const ch = e.target.closest('.chip'); if (!ch) return; pos = ch.dataset.p; $$('#f-pos .chip').forEach(x => x.classList.toggle('on', x === ch)); upd(); };
    plot(filt());
  },

  async teams(c) {
    const divs = [...new Set(state.teams.map(t => t.division_long_name))];
    c.html(`<div class="head"><div><h1>Teams</h1><div class="mute">${state.teams.length} clubs · ${esc(seasonObj(state.season)?.season_name || '')}</div></div></div>
      ${divs.map(d => `<div class="sec"><h2>${esc(d)} Division</h2><div class="teams">${state.teams.filter(t => t.division_long_name === d).map(t => `<a class="team-tile" href="#/team/${t.id}"><img src="${esc(t.team_logo_url || logo(t.id))}" alt=""><div><b>${esc(t.name)}</b><div class="mute small">${esc(t.code)}</div></div></a>`).join('')}</div></div>`).join('')}`);
  },

  async team(c) {
    const id = c.parts[1], s = state.season, tab = c.q.tab || 'overview', t = state.tmap[id];
    const [st, sch] = await Promise.all([api.standings(s), api.schedule(s)]);
    const r = st.find(x => x.team_id == id), games = (sch || []).map(G).filter(g => g.h == id || g.v == id);
    const played = games.filter(isFinal), upcoming = games.filter(g => !started(g));
    const name = t?.name || r?.name || games[0] && (games[0].h == id ? games[0].hn : games[0].vn) || 'Team';
    const opp = g => g.h == id ? { id: g.v, name: g.vn, code: g.vc, at: 'vs' } : { id: g.h, name: g.hn, code: g.hc, at: '@' };
    const sc = g => `${g.h == id ? g.hg : g.vg}–${g.h == id ? g.vg : g.hg}`;
    let body = '', after = () => { };
    if (tab === 'overview') {
      const sk = await api.skaters(s, id).catch(() => []);
      const diff = played.map(g => ({ v: (g.h == id ? 1 : -1) * (g.hg - g.vg), tip: `${dstr(g.date)} ${opp(g).at} ${opp(g).name}: ${result(g, id)} ${sc(g)} (${g.text})`, href: `#/game/${g.id}` }));
      body = `${r ? `<div class="stats">${tile(r.games_played, 'GP')}${tile(r.points, 'Points')}${tile(r.percentage, 'PTS%')}${tile(r.goals_for, 'Goals for')}${tile(r.goals_against, 'Goals against')}${tile((num(r.goals_diff) > 0 ? '+' : '') + r.goals_diff, 'Diff')}${tile(r.power_play_pct + '%', 'Power play')}${tile(r.penalty_kill_pct + '%', 'Penalty kill')}${tile(r.home_record, 'Home')}${tile(r.visiting_record, 'Away')}${tile(r.past_10, 'Last 10')}${tile(esc(r.streak_wl), 'Streak')}</div>` : ''}
        <div class="card sec"><h3>Goal differential, game by game — hover or click a bar</h3>${seqChart(diff, { color: 'var(--good)' })}
          <div style="margin-top:10px"><span class="mute small">Last 10: </span><span class="form">${played.slice(-10).map(g => `<a class="${result(g, id)}" href="#/game/${g.id}" data-tip="${esc(`${dstr(g.date)} ${opp(g).at} ${opp(g).name} ${sc(g)}`)}">${result(g, id)}</a>`).join('')}</span></div></div>
        <div class="grid g21 sec"><div><h2>Up next</h2><div class="games">${upcoming.slice(0, 4).map(gameCard).join('') || '<div class="mute">No games scheduled.</div>'}</div>
          <h2 class="sec">Latest results</h2><div class="games">${played.slice(-4).reverse().map(gameCard).join('') || '<div class="mute">No results yet.</div>'}</div></div>
          <div class="card"><h3><a href="${withQ({ tab: 'stats' })}">Top scorers →</a></h3>${sk.slice().sort((a, b) => num(b.points) - num(a.points)).slice(0, 8).map((p, i) => `<div class="leader"><i>${i + 1}</i>${photo(p.player_id)}<div>${pl(p.player_id, p.name)}<div class="mute small">${esc(p.position)} · ${p.goals}G ${p.assists}A</div></div><b>${p.points}</b></div>`).join('')}</div></div>`;
    } else if (tab === 'roster') {
      const ro = (await api.roster(id, s)) || [], players = ro.filter(p => !Array.isArray(p)), staff = ro.filter(Array.isArray).flat();
      body = `<div class="card pad0" id="tbl"></div>${staff.length ? `<div class="card sec"><h3>Staff</h3>${staff.map(x => `<div>${esc(x.name)} <span class="mute">— ${esc(x.role)}</span></div>`).join('')}</div>` : ''}`;
      after = () => mountTable($('#tbl'), { rows: players, sort: 'position', dir: 'asc', page: 80, href: p => `/player/${p.player_id}`, cols: [
        { k: 'tp_jersey_number', label: '#' }, { k: 'name', label: 'Player', l: 1, fmt: p => `<span class="tm">${photo(p.player_id)}${pl(p.player_id, p.name)}${p.rookie === '1' ? ' <span class="mute small">R</span>' : ''}</span>` },
        { k: 'position', label: 'Pos', l: 1 }, { k: 'shoots', label: 'Sh', l: 1 }, { k: 'height', label: 'Ht', l: 1 }, { k: 'weight', label: 'Wt' },
        { k: 'rawbirthdate', label: 'Born', l: 1, fmt: p => esc(p.birthdate) }, { k: 'age', label: 'Age', val: p => p.rawbirthdate ? -new Date(p.rawbirthdate) : 0, fmt: p => p.rawbirthdate ? Math.floor((Date.now() - new Date(p.rawbirthdate)) / 31557600000) : '' }, { k: 'birthplace', label: 'Birthplace', l: 1 }] });
    } else if (tab === 'schedule') {
      let w = 0, l = 0, o = 0;
      const rows = games.map(g => { let recd = ''; if (isFinal(g)) { const x = result(g, id); x === 'W' ? w++ : x === 'L' ? l++ : o++; recd = `${w}-${l}-${o}`; } return { ...g, recd }; });
      body = `<div class="card pad0" id="tbl"></div>`;
      after = () => mountTable($('#tbl'), { rows, sort: 'date', dir: 'asc', page: 100, href: g => `/game/${g.id}`, cols: [
        { k: 'date', label: 'Date', l: 1, val: g => g.iso || g.date, fmt: g => dstr(g.date) }, { k: 'opp', label: 'Opponent', l: 1, val: g => opp(g).name, fmt: g => `<span class="mute">${opp(g).at}</span> ${tm(opp(g).id, opp(g).name)}` },
        { k: 'res', label: 'Result', l: 1, val: g => isFinal(g) ? result(g, id) : '', fmt: g => isFinal(g) ? `<span class="form"><span class="${result(g, id)}">${result(g, id)}</span></span> <a href="#/game/${g.id}">${sc(g)}</a> <span class="mute small">${esc(g.text.replace('Final', '').trim())}</span>` : isLive(g) ? '<b style="color:var(--bad)">LIVE</b> ' + sc(g) : tstr(g.iso) },
        { k: 'recd', label: 'Record', l: 1 }, { k: 'venue', label: 'Venue', l: 1 }, { k: 'att', label: 'Att.', fmt: g => g.att ? g.att.toLocaleString() : '' }] });
    } else if (tab === 'stats') {
      const [sk, gl] = await Promise.all([api.skaters(s, id), api.goalies(s, id)]);
      body = `<div class="card pad0"><h2>Skaters</h2><div id="t1"></div></div><div class="card pad0 sec"><h2>Goalies</h2><div id="t2"></div></div>`;
      after = () => { mountTable($('#t1'), { tools: true, name: `${name}-skaters`, cols: skaterCols(false), rows: sk, sort: 'points', dir: 'desc', href: p => `/player/${p.player_id}` }); mountTable($('#t2'), { cols: goalieCols(false), rows: gl, sort: 'games_played', dir: 'desc', href: p => `/player/${p.player_id}` }); };
    } else {
      const sets = [['Home / away', 'Split', splitRows(played, id, g => g.h == id ? 'Home' : 'Away')],
        ['How games ended', 'Decided in', splitRows(played, id, g => /SO/i.test(g.text) ? 'Shootout' : /OT/i.test(g.text) ? 'Overtime' : 'Regulation')],
        ['Margin', 'Goal margin', splitRows(played, id, g => { const d = Math.abs(g.hg - g.vg); return d === 1 ? 'One-goal games' : d === 2 ? 'Two-goal games' : 'Three or more'; })],
        ['By month', 'Month', splitRows(played, id, g => g.date.slice(0, 7)).map(x => ({ ...x, k: dstr(x.k + '-01', { month: 'long', year: 'numeric' }) }))],
        ['By weekday', 'Day', splitRows(played, id, g => dstr(g.date, { weekday: 'long' }))],
        ['By opponent', 'Opponent', splitRows(played, id, g => opp(g).id).map(x => ({ ...x, oid: x.k, k: opp(x.g).name }))]];
      const home = played.filter(g => g.h == id && g.att);
      body = `${home.length ? `<div class="stats">${tile(Math.round(home.reduce((a, g) => a + g.att, 0) / home.length).toLocaleString(), 'Avg home crowd')}${tile(Math.max(...home.map(g => g.att)).toLocaleString(), 'Biggest crowd')}${tile(home.length, 'Home dates')}</div>` : ''}
        <div class="grid g2 sec">${sets.map((x, i) => `<div class="card pad0"><h3>${x[0]}</h3><div data-s="${i}"></div></div>`).join('')}</div>`;
      after = () => sets.forEach((x, i) => mountTable($(`[data-s="${i}"]`), { rows: x[2], cols: splitCols(x[1], i === 5 ? rr => tm(rr.oid, rr.k) : null), sort: i === 5 ? 'gp' : null, dir: 'desc', page: 40, href: i === 5 ? rr => `/team/${rr.oid}` : null }));
    }
    c.html(`<div class="crumbs"><a href="#/teams">Teams</a> / ${esc(name)}</div>
      <div class="head"><img class="logo" src="${esc(t?.team_logo_url || logo(id))}" alt=""><div><h1>${esc(name)}</h1><div class="mute">${r ? `${rec(r)} · ${r.points} pts · ${esc(r.divisname)} Division, ${esc(r.conference_name)} Conference` : esc(t?.division_long_name || '')}</div></div>
        <button class="chip sp" id="favBtn">${fav() == id ? '★ Following' : '☆ Follow team'}</button><a class="chip" href="${link('/schedule', { team: id })}">Full schedule</a></div>
      ${tabs(tab, [['overview', 'Overview'], ['roster', 'Roster'], ['schedule', 'Games'], ['stats', 'Player stats'], ['splits', 'Splits']])}${body}`);
    after();
    $('#favBtn').onclick = () => { fav() == id ? localStorage.removeItem('fav') : localStorage.setItem('fav', id); favLink(); route(true); };
  },

  async player(c) {
    const id = c.parts[1], tab = c.q.tab || 'career';
    const [p, ss] = await Promise.all([api.profile(id), api.seasonStats(id)]);
    if (!p?.name) return c.html('<div class="empty">Player not found.</div>');
    const goalie = p.position === 'G', reg = ss?.regular || [], po = ss?.playoff || [];
    const cur = reg.filter(x => x.season_id == state.season);
    const age = p.birthdate ? Math.floor((Date.now() - new Date(p.birthdate)) / 31557600000) : '';
    const careerCols = goalie ? [['games_played', 'GP'], ['minutes_played', 'MIN'], ['wins', 'W'], ['losses', 'L'], ['ot_losses', 'OTL'], ['shootout_losses', 'SOL'], ['goals_against', 'GA'], ['shots_against', 'SA'], ['saves', 'SV'], ['savepct', 'SV%'], ['goals_against_average', 'GAA'], ['shutouts', 'SO']]
      : [['games_played', 'GP'], ['goals', 'G'], ['assists', 'A'], ['points', 'PTS'], ['plus_minus', '+/-'], ['penalty_minutes', 'PIM'], ['power_play_goals', 'PPG'], ['short_handed_goals', 'SHG'], ['game_winning_goals', 'GWG'], ['shots', 'S'], ['shooting_percentage', 'S%'], ['points_per_game', 'P/GP']];
    const ctable = rows => `<div class="tw"><table><thead><tr><th class="l">Season</th><th class="l">Team</th>${careerCols.map(x => `<th>${x[1]}</th>`).join('')}</tr></thead><tbody>${rows.map(x => { const tot = x.season_name === 'Total'; return `<tr style="${tot ? 'font-weight:700' : ''}"><td class="l">${tot ? 'Career' : `<a href="${withQ({ tab: 'log', s: x.season_id })}">${esc(x.season_name)}</a>`}</td><td class="l">${tot ? '' : x.team_id ? tm(x.team_id, x.team_name) : esc(x.team_name || '')}</td>${careerCols.map(k => `<td class="num">${tot && /pct|percentage|average|per_game/.test(k[0]) ? '' : esc(x[k[0]] ?? '')}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`;
    let body = '', after = () => { };
    if (tab === 'career') {
      body = `${reg.length ? `<div class="card pad0"><h2>Regular season</h2>${ctable(reg)}</div>` : '<div class="empty">No league stats on record.</div>'}${po.length ? `<div class="card pad0 sec"><h2>Playoffs</h2>${ctable(po)}</div>` : ''}
        ${p.bio ? `<div class="card sec"><h3>Notes</h3>${safeHtml(p.bio)}</div>` : ''}<p class="mute small">Click a season to open its game log.</p>`;
    } else {
      const want = c.q.s || state.season;
      let lg = await api.gameLog(id, want); const sp = lg?.seasons_played || [];
      const sid = sp.some(x => x.season_id == want) ? want : sp[0]?.season_id;
      if (sid && sid != want) lg = await api.gameLog(id, sid);
      const games = (lg?.games || []).filter(g => g.id);
      const o = g => { const home = g.home === '1'; return { at: home ? 'vs' : '@', id: home ? g.visiting_team : g.home_team, code: home ? g.visiting_team_code : g.home_team_code, name: home ? g.visiting_team_name : g.home_team_name }; };
      const ssel = `<div class="bar"><label class="mute small">Season <select id="ssel">${sp.map(x => `<option value="${x.season_id}" ${x.season_id == sid ? 'selected' : ''}>${esc(x.season_name)}</option>`).join('')}</select></label><span class="mute small">${games.length} games</span></div>`;
      if (tab === 'log') {
        const pts = games.map(g => goalie ? { v: num(g.saves), tip: `${dstr(g.date_played)} ${o(g).at} ${o(g).code}: ${g.saves} saves on ${g.shots_against} (${g.svpct})`, href: `#/game/${g.id}`, color: g.win === '1' ? 'var(--good)' : 'var(--acc)' } : { v: num(g.points), tip: `${dstr(g.date_played)} ${o(g).at} ${o(g).code}: ${g.goals}G ${g.assists}A`, href: `#/game/${g.id}`, color: num(g.goals) ? 'var(--good)' : 'var(--acc)' });
        body = ssel + `<div class="card"><h3>${goalie ? 'Saves per game (green = win)' : 'Points per game, with running total (green = scored a goal)'}</h3>${seqChart(pts, { line: !goalie })}</div><div class="card pad0 sec" id="tbl"></div>`;
        const dec = g => g.win === '1' ? 'W' : g.loss === '1' ? 'L' : (g.ot_loss === '1' || g.shootout_loss === '1') ? 'OTL' : '';
        after = () => mountTable($('#tbl'), { rows: games, sort: 'date_played', dir: 'desc', page: 100, href: g => `/game/${g.id}`, cols: [
          { k: 'date_played', label: 'Date', l: 1, fmt: g => `<a href="#/game/${g.id}">${dstr(g.date_played)}</a>` }, { k: 'opp', label: 'Opp', l: 1, val: g => o(g).name, fmt: g => `<span class="mute">${o(g).at}</span> ${tm(o(g).id, o(g).code)}` },
          ...(goalie ? [{ k: 'dec', label: 'Dec', l: 1, val: dec, fmt: dec }, { k: 'minutes', label: 'MIN', val: g => g.seconds_played }, { k: 'goals_against', label: 'GA' }, { k: 'shots_against', label: 'SA' }, { k: 'saves', label: 'SV' }, { k: 'svpct', label: 'SV%' }, { k: 'gaa', label: 'GAA' }, { k: 'shutout', label: 'SO' }]
            : [{ k: 'goals', label: 'G' }, { k: 'assists', label: 'A' }, { k: 'points', label: 'PTS' }, { k: 'plus_minus', label: '+/-' }, { k: 'shots', label: 'S' }, { k: 'penalty_minutes', label: 'PIM', fmt: g => num(g.penalty_minutes) }, { k: 'power_play_goals', label: 'PPG' }, { k: 'short_handed_goals', label: 'SHG' }, { k: 'game_winning_goals', label: 'GWG' }])] });
      } else {
        const agg = keyFn => { const m = new Map(); for (const g of games) { const k = keyFn(g); const a = m.get(k) || { k, gp: 0, g: 0, a: 0, p: 0, s: 0, pm: 0, w: 0, ga: 0, sa: 0, sv: 0, sec: 0, o: o(g) }; a.gp++; a.g += num(g.goals); a.a += num(g.assists); a.p += num(g.points); a.s += num(g.shots); a.pm += num(g.plus_minus); a.w += num(g.win); a.ga += num(g.goals_against); a.sa += num(g.shots_against); a.sv += num(g.saves); a.sec += num(g.seconds_played); m.set(k, a); } return [...m.values()]; };
        const cols = (label, fmt) => [{ k: 'k', label, l: 1, fmt: fmt || (r => esc(r.k)) }, { k: 'gp', label: 'GP' }, ...(goalie ? [{ k: 'w', label: 'W' }, { k: 'ga', label: 'GA' }, { k: 'sa', label: 'SA' }, { k: 'svp', label: 'SV%', val: r => r.sa ? r.sv / r.sa : 0, fmt: r => r.sa ? (r.sv / r.sa).toFixed(3) : '' }, { k: 'gaa', label: 'GAA', asc: 1, val: r => r.sec ? r.ga * 3600 / r.sec : 0, fmt: r => r.sec ? (r.ga * 3600 / r.sec).toFixed(2) : '' }]
          : [{ k: 'g', label: 'G' }, { k: 'a', label: 'A' }, { k: 'p', label: 'PTS' }, { k: 'ppg', label: 'P/GP', val: r => r.p / r.gp, fmt: r => (r.p / r.gp).toFixed(2) }, { k: 's', label: 'S' }, { k: 'pm', label: '+/-' }])];
        const sets = [['Home / away', 'Split', agg(g => g.home === '1' ? 'Home' : 'Away')], ['By month', 'Month', agg(g => g.gMonth || g.date_played.slice(0, 7))], ['By opponent', 'Opponent', agg(g => o(g).name)]];
        body = ssel + `<div class="grid g2">${sets.map((x, i) => `<div class="card pad0" ${i === 2 ? 'style="grid-column:1/-1"' : ''}><h3>${x[0]}</h3><div data-s="${i}"></div></div>`).join('')}</div>`;
        after = () => sets.forEach((x, i) => mountTable($(`[data-s="${i}"]`), { rows: x[2], cols: cols(x[1], i === 2 ? r => tm(r.o.id, r.k) : null), sort: i === 2 ? (goalie ? 'gp' : 'p') : null, dir: 'desc', page: 40 }));
      }
      const bind = after; after = () => { bind(); $('#ssel').onchange = e => setQ({ s: e.target.value }); };
    }
    const sum = k => cur.reduce((a, x) => a + num(x[k]), 0);
    let last5 = '';
    if (cur.length) try { const l5 = ((await api.gameLog(id, state.season))?.games || []).filter(g => g.id).slice(-5), t = k => l5.reduce((a, g) => a + num(g[k]), 0);
      if (l5.length) last5 = goalie ? tile(`${t('win')}-${l5.length - t('win')}`, `Last ${l5.length} W-L`) + tile(t('shots_against') ? (t('saves') / t('shots_against')).toFixed(3) : '—', `Last ${l5.length} SV%`) : tile(`${t('goals')}-${t('assists')}-${t('points')}`, `Last ${l5.length} G-A-P`); } catch { }
    let pcHtml = '';
    try {
      const allp = goalie ? await api.goalies(state.season) : await api.skaters(state.season), me = allp.find(x => x.player_id == id), pool = goalie ? qualified(allp) : allp.filter(x => num(x.games_played) >= 5);
      if (me && pool.length > 10) {
        const mets = goalie ? [['save_percentage', 'Save %'], ['goals_against_average', 'GAA', 1], ['wins', 'Wins'], ['shutouts', 'Shutouts'], ['games_played', 'Games']] : [['points', 'Points'], ['goals', 'Goals'], ['assists', 'Assists'], ['points_per_game', 'Points / game'], ['shots', 'Shots'], ['plus_minus', 'Plus / minus'], ['power_play_goals', 'PP goals'], ['penalty_minutes', 'Penalty min']];
        pcHtml = `<div class="card" style="margin-bottom:16px"><h3>Where ${esc(p.last_name)} ranks this season <span style="text-transform:none;letter-spacing:0">— percentile among ${pool.length} ${goalie ? 'regular goalies' : 'skaters with 5+ games'}</span></h3><div class="pcs">${mets.map(([k, l, low]) => { const v = num(me[k]), worse = pool.filter(x => low ? num(x[k]) > v : num(x[k]) < v).length, better = pool.filter(x => low ? num(x[k]) < v : num(x[k]) > v).length, pc = Math.round(worse / pool.length * 100);
          return `<div class="pc"><a class="lnk" href="${link('/stats', { tab: goalie ? 'goalies' : 'skaters', sort: k })}">${l}</a><div class="split"><i style="width:${pc}%"></i></div><b class="num">${esc(me[k])}</b><span class="mute small">#${better + 1}</span></div>`; }).join('')}</div></div>`;
      }
    } catch { }
    c.html(`<div class="crumbs">${p.most_recent_team_id ? `<a href="#/team/${p.most_recent_team_id}">${esc(p.most_recent_team_name)}</a> / ` : ''}${esc(p.name)}</div>
      <div class="head">${photo(id, 'logo')}<div><h1>${esc(p.name)} ${p.jersey_number ? `<span class="mute">#${esc(p.jersey_number)}</span>` : ''}</h1>
        <div class="mute">${esc(p.position)}${p.most_recent_team_id ? ' · ' + tm(p.most_recent_team_id, p.most_recent_team_name) : ''}${p.rookie === '1' ? ' · Rookie' : ''}</div>
        <div class="mute small">${[p.height && `${p.height}`, p.weight && `${p.weight} lb`, goalie ? p.catches && `Catches ${p.catches}` : p.shoots && `Shoots ${p.shoots}`, p.birthdate && `Born ${dstr(p.birthdate, { year: 'numeric', month: 'short', day: 'numeric' })} (${age})`, [p.birthtown, p.birthprov, p.birthcntry].filter(Boolean).join(', ')].filter(Boolean).map(esc).join(' · ')}</div></div>
        <a class="chip sp" href="${link('/compare', { a: id })}">Compare with…</a></div>
      ${cur.length ? `<div class="stats" style="margin-bottom:16px">${goalie ? tile(sum('games_played'), 'GP') + tile(sum('wins'), 'Wins') + tile(cur[0].goals_against_average, 'GAA') + tile(cur[0].savepct, 'SV%') + tile(sum('shutouts'), 'Shutouts') + last5 : tile(sum('games_played'), 'GP') + tile(sum('goals'), 'Goals') + tile(sum('assists'), 'Assists') + tile(sum('points'), 'Points') + tile(sum('plus_minus'), '+/-') + tile(sum('penalty_minutes'), 'PIM') + last5}</div>` : ''}
      ${tab === 'career' ? pcHtml : ''}${tabs(tab, [['career', 'Career'], ['log', 'Game log'], ['splits', 'Splits']])}${body}`);
    after();
  },

  async game(c) {
    const id = c.parts[1], tab = c.q.tab || 'summary';
    const [g, px] = await Promise.all([api.summary(id), api.pxp(id).catch(() => [])]);
    if (!g?.home) return c.html('<div class="empty">Game not found.</div>');
    const H = g.home, V = g.visitor, m = g.meta || {}, fin = /final/i.test(g.status_value || '') || m.status === '4', begun = (px || []).length > 0 || fin;
    const periods = Object.values(g.periods || {}), side = h => h == 1 || h === '1' ? H : V;
    const names = {}; for (const L of [g.home_team_lineup, g.visitor_team_lineup]) for (const p of [...(L?.players || []), ...(L?.goalies || [])]) names[p.player_id] = `${p.first_name} ${p.last_name}`;
    const P = x => x?.player_id ? pl(x.player_id, `${x.first_name} ${x.last_name}`) : '';
    const tags = e => [['power_play', 'PP'], ['short_handed', 'SH'], ['empty_net', 'EN'], ['penalty_shot', 'PS'], ['game_winning', 'GWG']].filter(x => e[x[0]] === '1').map(x => `<span class="tag">${x[1]}</span>`).join('');
    const sched = await api.schedule(m.season_id || state.season).catch(() => []);
    const series = (sched || []).map(G).filter(x => (x.h == H.id && x.v == V.id) || (x.h == V.id && x.v == H.id));
    let body = '', after = () => { }, preview = '';
    if (!begun) {
      const sid = m.season_id || state.season, [st, vs, hs] = await Promise.all([api.standings(sid).catch(() => []), api.skaters(sid, V.id).catch(() => []), api.skaters(sid, H.id).catch(() => [])]);
      const rv = st.find(r => r.team_id == V.id), rh = st.find(r => r.team_id == H.id), all = (sched || []).map(G).filter(isFinal);
      const form = t => `<span class="form">${all.filter(x => x.h == t || x.v == t).slice(-8).map(x => `<a class="${result(x, t)}" href="#/game/${x.id}" data-tip="${esc(`${dstr(x.date)}: ${x.vc} ${x.vg} @ ${x.hc} ${x.hg}`)}">${result(x, t)}</a>`).join('')}</span>`;
      const tops = (T, rows) => `<div class="card"><h3>${tm(T.id, T.name)}</h3><div style="margin:4px 0 10px">${form(T.id)}</div>${rows.slice().sort((a, b) => num(b.points) - num(a.points)).slice(0, 5).map((p, i) => `<div class="leader"><i>${i + 1}</i>${photo(p.player_id)}<div>${pl(p.player_id, p.name)}<div class="mute small">${esc(p.position)} · ${p.goals}G ${p.assists}A</div></div><b>${p.points}</b></div>`).join('')}</div>`;
      const pg = (r, k) => (num(r[k]) / Math.max(1, num(r.games_played))).toFixed(2);
      preview = `<h2>Matchup preview</h2><div class="pv">${tops(V, vs)}<div class="card"><h3>Tale of the tape</h3><div class="cmp-row"><div class="a mute small">${esc(V.code)}</div><div></div><div class="b mute small">${esc(H.code)}</div></div>
        ${rv && rh ? cmpRow('Record', rec(rv), rec(rh)).replace(/width:[\d.]+%/g, 'width:0') + cmpRow('Points', rv.points, rh.points) + cmpRow('PTS%', rv.percentage, rh.percentage) + cmpRow('Goals / game', pg(rv, 'goals_for'), pg(rh, 'goals_for')) + cmpRow('Against / game', pg(rv, 'goals_against'), pg(rh, 'goals_against'), 1) + cmpRow('Power play %', rv.power_play_pct, rh.power_play_pct) + cmpRow('Penalty kill %', rv.penalty_kill_pct, rh.penalty_kill_pct) + cmpRow('PIM / game', rv.pim_pg, rh.pim_pg, 1) + cmpRow('Last 10', rv.past_10, rh.past_10).replace(/width:[\d.]+%/g, 'width:0') + cmpRow('Road / home', rv.visiting_record, rh.home_record).replace(/width:[\d.]+%/g, 'width:0') : '<div class="mute">Standings not available yet.</div>'}
        <h3 style="margin-top:16px">Season series</h3>${series.map(x => `<div class="ev"><span class="t">${dstr(x.date, { month: 'short', day: 'numeric' })}</span><a class="${x.id == id ? '' : 'lnk'}" href="#/game/${x.id}">${esc(x.vc)} ${started(x) ? x.vg : ''} @ ${esc(x.hc)} ${started(x) ? x.hg : ''}</a><span class="mute small">${esc(started(x) ? x.text : tstr(x.iso))}</span></div>`).join('')}
        <div class="small mute" style="margin-top:10px">${esc(g.venue || '')}</div></div>${tops(H, hs)}</div>`;
    } else if (tab === 'summary') {
      const cmp = (l, a, b) => `<div class="cmp-row"><div class="a"><b>${a}</b><span class="bar"><i style="width:${pct(num(a), num(a) + num(b))}%"></i></span></div><div class="lab">${l}</div><div class="b"><b>${b}</b><span class="bar"><i style="width:${pct(num(b), num(a) + num(b))}%"></i></span></div></div>`;
      body = `${px.some(e => e.event === 'shot') ? `<div class="card" style="margin-bottom:16px"><h3>Game flow — shots on goal as the game went on; dots are goals</h3>${flowChart(px, { H, V, name: e => names[e.goal_player_id] })}</div>` : ''}<div class="grid g21"><div>
        <div class="card"><h3>Scoring</h3>${periods.map(pd => { const gs = (g.goals || []).filter(e => e.period_id == pd.id); return `<div class="mute small" style="margin-top:8px">${esc(pd.long_name)} period</div>${gs.map(e => `<div class="ev goal"><span class="t">${esc(e.time)}</span><img src="${logo(e.team_id)}" alt=""><div><b>${P(e.goal_scorer)}</b> (${esc(e.scorer_goal_num)})${tags(e)}<div class="mute small">${[e.assist1_player, e.assist2_player].filter(x => x?.player_id).map(P).join(', ') || 'Unassisted'}</div></div></div>`).join('') || '<div class="mute small" style="padding:6px 0">No scoring</div>'}`; }).join('')}
          ${(g.shootoutDetail || []).length ? `<div class="mute small" style="margin-top:8px">Shootout: ${esc(V.code)} ${g.visitorShootout} – ${g.homeShootout} ${esc(H.code)}</div>` : ''}</div>
        <div class="card sec"><h3>Penalties</h3>${(g.penalties || []).map(e => `<div class="ev"><span class="t">${esc(e.period)} ${esc(e.time_off_formatted)}</span><img src="${logo(e.team_id)}" alt=""><div>${P(e.player_penalized_info) || 'Bench'} <span class="mute">— ${esc(e.lang_penalty_description)} (${esc(e.minutes_formatted)})</span></div></div>`).join('') || '<div class="mute">No penalties.</div>'}</div></div>
        <div><div class="card"><h3>Team comparison</h3><div class="cmp-row"><div class="a mute small">${esc(V.code)}</div><div></div><div class="b mute small">${esc(H.code)}</div></div>
          ${cmp('Goals', g.totalGoals?.visitor ?? 0, g.totalGoals?.home ?? 0)}${cmp('Shots', g.totalShots?.visitor ?? 0, g.totalShots?.home ?? 0)}${cmp('PP goals', g.powerPlayGoals?.visitor ?? 0, g.powerPlayGoals?.home ?? 0)}${cmp('PP chances', g.powerPlayCount?.visitor ?? 0, g.powerPlayCount?.home ?? 0)}${cmp('PIM', g.pimTotal?.visitor ?? 0, g.pimTotal?.home ?? 0)}</div>
          ${(g.mvps || []).some(x => x?.player_id) ? `<div class="card sec"><h3>Three stars</h3>${g.mvps.filter(x => x?.player_id).map((x, i) => `<div class="leader"><i>${'★'.repeat(i + 1)}</i>${photo(x.player_id)}<div>${P(x)}<div class="mute small">${esc(side(x.home).name)}</div></div></div>`).join('')}</div>` : ''}
          <div class="card sec"><h3>Details</h3><div class="small">${[['Venue', g.venue], ['Attendance', num(m.attendance) ? num(m.attendance).toLocaleString() : ''], ['Length', g.game_length], ['Referees', [g.referee1, g.referee2].filter(Boolean).join(', ')], ['Linesmen', [g.linesman1, g.linesman2].filter(Boolean).join(', ')], [V.code + ' coach', (g.coaches?.visitor || []).map(x => `${x.first_name} ${x.last_name}`)[0]], [H.code + ' coach', (g.coaches?.home || []).map(x => `${x.first_name} ${x.last_name}`)[0]]].filter(x => x[1]).map(x => `<div><span class="mute">${esc(x[0])}:</span> ${esc(x[1])}</div>`).join('')}</div></div>
          <div class="card sec"><h3>Season series</h3>${series.map(x => `<div class="ev"><span class="t">${dstr(x.date, { month: 'short', day: 'numeric' })}</span><a class="${x.id == id ? '' : 'lnk'}" href="#/game/${x.id}">${esc(x.vc)} ${started(x) ? x.vg : ''} @ ${esc(x.hc)} ${started(x) ? x.hg : ''}</a><span class="mute small">${esc(started(x) ? x.text : tstr(x.iso))}</span></div>`).join('') || '<div class="mute">—</div>'}</div></div></div>`;
    } else if (tab === 'box') {
      const sc = [{ k: 'jersey_number', label: '#' }, { k: 'name', label: 'Player', l: 1, val: p => p.last_name, fmt: p => pl(p.player_id, `${p.first_name} ${p.last_name}`) + (p.status ? ` <span class="mute small">${esc(p.status)}</span>` : '') }, { k: 'position_str', label: 'Pos', l: 1 }, { k: 'goals', label: 'G' }, { k: 'assists', label: 'A' }, { k: 'pts', label: 'PTS', val: p => num(p.goals) + num(p.assists), fmt: p => num(p.goals) + num(p.assists) }, { k: 'plusminus', label: '+/-' }, { k: 'shots', label: 'S' }, { k: 'pim', label: 'PIM' }];
      const gc = [{ k: 'jersey_number', label: '#' }, { k: 'name', label: 'Goalie', l: 1, val: p => p.last_name, fmt: p => pl(p.player_id, `${p.first_name} ${p.last_name}`) + (p.start === '1' ? ' <span class="mute small">starter</span>' : '') }, { k: 'time', label: 'TOI', val: p => p.seconds, fmt: p => esc(p.time || '—') }, { k: 'shots_against', label: 'SA' }, { k: 'goals_against', label: 'GA' }, { k: 'saves', label: 'SV' }, { k: 'svp', label: 'SV%', val: p => p.shots_against ? p.saves / p.shots_against : 0, fmt: p => p.shots_against ? (p.saves / p.shots_against).toFixed(3) : '' }];
      body = `<div class="grid g2">${[[V, g.visitor_team_lineup], [H, g.home_team_lineup]].map(([T, L], i) => `<div class="card pad0"><h2>${tm(T.id, T.name)}</h2><div data-b="s${i}"></div><div data-b="g${i}"></div></div>`).join('')}</div>`;
      after = () => [g.visitor_team_lineup, g.home_team_lineup].forEach((L, i) => { mountTable($(`[data-b="s${i}"]`), { cols: sc, rows: L?.players || [], sort: 'pts', dir: 'desc', page: 40, href: p => `/player/${p.player_id}` }); mountTable($(`[data-b="g${i}"]`), { cols: gc, rows: L?.goalies || [], sort: 'time', dir: 'desc', href: p => `/player/${p.player_id}` }); });
    } else {
      const shots = px.filter(e => (e.event === 'shot' && !e.game_goal_id) || e.event === 'goal');
      const f = { type: 'all', period: 'all', team: 'all' };
      const who = e => e.event === 'goal' ? names[e.goal_player_id] || 'Goal' : e.player ? `${e.player.first_name} ${e.player.last_name}` : '';
      const draw = () => {
        const ok = e => (f.period === 'all' || e.period_id == f.period) && (f.team === 'all' || e.team_id == f.team);
        if (tab === 'shots') {
          const vis = shots.filter(ok);
          $('#out').innerHTML = `<svg viewBox="0 0 600 300" style="width:100%;height:auto;background:#f7fafd;border-radius:60px;border:2px solid #8b95a5">
            <line x1="300" y1="0" x2="300" y2="300" stroke="var(--bad)" stroke-width="3" opacity=".5"/><line x1="215" y1="0" x2="215" y2="300" stroke="var(--acc)" stroke-width="3" opacity=".4"/><line x1="385" y1="0" x2="385" y2="300" stroke="var(--acc)" stroke-width="3" opacity=".4"/>
            <line x1="45" y1="0" x2="45" y2="300" stroke="var(--bad)" opacity=".4"/><line x1="555" y1="0" x2="555" y2="300" stroke="var(--bad)" opacity=".4"/><circle cx="300" cy="150" r="42" fill="none" stroke="var(--acc)" opacity=".4"/>
            ${[[110, 70], [110, 230], [490, 70], [490, 230]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="42" fill="none" stroke="var(--bad)" opacity=".25"/>`).join('')}<rect x="33" y="135" width="12" height="30" fill="none" stroke="var(--text)" opacity=".5"/><rect x="555" y="135" width="12" height="30" fill="none" stroke="var(--text)" opacity=".5"/>
            ${vis.map(e => { const goal = e.event === 'goal', col = e.home === '1' ? 'var(--acc)' : 'var(--acc2)', pid = goal ? e.goal_player_id : e.player_id; return `<a href="#/player/${esc(pid)}"><circle data-tip="${esc(`${goal ? 'GOAL' : 'Shot'} — ${who(e)} (${side(e.home).code}), P${e.period_id} ${e.time_formatted || e.time}`)}" cx="${num(e.x_location)}" cy="${num(e.y_location)}" r="${goal ? 9 : 5}" fill="${goal ? col : 'transparent'}" stroke="${col}" stroke-width="2"/></a>`; }).join('')}</svg>
            <div class="bar small mute" style="margin-top:10px"><span style="color:var(--acc)">● ${esc(H.name)}: ${vis.filter(e => e.home === '1').length} shots, ${vis.filter(e => e.home === '1' && e.event === 'goal').length} goals</span><span style="color:var(--acc2)">● ${esc(V.name)}: ${vis.filter(e => e.home !== '1').length} shots, ${vis.filter(e => e.home !== '1' && e.event === 'goal').length} goals</span><span>Filled = goal. Hover for detail, click for the player.</span></div>`;
        } else {
          const evs = px.filter(e => ok(e) && (f.type === 'all' || e.event === f.type));
          let last = '';
          $('#out').innerHTML = evs.map(e => { const hd = e.period_id !== last ? `<h3 style="margin-top:14px">Period ${esc(e.period_id)}</h3>` : ''; last = e.period_id; const t = esc(e.time_formatted || e.time_off_formatted || e.time || ''), lg = e.team_id ? `<img src="${logo(e.team_id)}" alt="">` : '';
            const txt = e.event === 'goal' ? `<b>GOAL — ${pl(e.goal_player_id, who(e))}</b>${tags(e)}<div class="mute small">${[e.assist1_player_id, e.assist2_player_id].filter(x => x && x !== '0' && names[x]).map(x => pl(x, names[x])).join(', ') || 'Unassisted'}</div>`
              : e.event === 'shot' ? `Shot by ${P(e.player)} <span class="mute">— saved by ${P(e.goalie)}</span>`
              : e.event === 'penalty' ? `Penalty: ${P(e.player_penalized_info) || 'Bench'} <span class="mute">— ${esc(e.lang_penalty_description)} (${esc(e.minutes_formatted)})</span>`
              : e.event === 'goalie_change' ? `Goalie change <span class="mute">— ${e.goalie_in_info ? 'in: ' + P(e.goalie_in_info) : ''} ${e.goalie_out_info ? 'out: ' + P(e.goalie_out_info) : (e.goalie_in_info ? '' : 'net empty')}</span>` : esc(e.event);
            return `${hd}<div class="ev ${e.event === 'goal' ? 'goal' : ''}"><span class="t">${t}</span>${lg}<div>${txt}</div></div>`; }).join('') || '<div class="empty">No events.</div>';
        }
      };
      const ch = (key, list) => `<div class="chips" data-f="${key}">${list.map(([k, l], i) => `<span class="chip ${i ? '' : 'on'}" data-v="${k}">${esc(l)}</span>`).join('')}</div>`;
      body = `<div class="bar">${tab === 'plays' ? ch('type', [['all', 'All events'], ['goal', 'Goals'], ['shot', 'Shots'], ['penalty', 'Penalties']]) : ''}${ch('period', [['all', 'All periods'], ...[...new Set(px.map(e => e.period_id))].map(p => [p, 'P' + p])])}${ch('team', [['all', 'Both teams'], [V.id, V.code], [H.id, H.code]])}</div><div class="card" id="out"></div>`;
      after = () => { $$('[data-f]').forEach(el => el.onclick = e => { const x = e.target.closest('.chip'); if (!x) return; f[el.dataset.f] = x.dataset.v; $$('.chip', el).forEach(y => y.classList.toggle('on', y === x)); draw(); }); draw(); };
    }
    const tot = k => `<td><b>${g.totalGoals?.[k] ?? ''}</b></td><td class="mute">${g.totalShots?.[k] ?? ''}</td>`;
    c.html(`<div class="crumbs"><a href="${link('/scores', { date: m.date_played })}">Scores · ${esc(g.game_date || '')}</a></div>
      <div class="card"><div class="big-score">
        <a href="#/team/${V.id}"><img src="${logo(V.id)}" alt=""><div class="nm">${esc(V.name)}</div><div class="mute small">Visitor</div></a>
        <div><div class="sc num">${begun ? `${g.totalGoals?.visitor ?? 0} – ${g.totalGoals?.home ?? 0}` : 'vs'}</div><div class="${fin || !begun ? 'mute' : ''}" style="${!fin && begun ? 'color:var(--bad);font-weight:700' : ''}">${esc(begun ? (fin ? g.status_value : '● ' + (g.status_value || 'Live')) : tstr(g.game_date_iso_8601))}</div></div>
        <a href="#/team/${H.id}"><img src="${logo(H.id)}" alt=""><div class="nm">${esc(H.name)}</div><div class="mute small">Home</div></a></div>
        ${begun ? `<div class="tw" style="max-width:520px;margin:14px auto 0"><table><thead><tr><th class="l"></th>${periods.map(p => `<th>${esc(p.short_name)}</th>`).join('')}<th>T</th><th>Shots</th></tr></thead><tbody>
          ${[['visitor', V], ['home', H]].map(([k, T]) => `<tr><td class="l">${esc(T.code)}</td>${periods.map(p => `<td>${g.goalsByPeriod?.[k]?.[p.id] ?? 0} <span class="mute small">(${g.shotsByPeriod?.[k]?.[p.id] ?? 0})</span></td>`).join('')}${tot(k)}</tr>`).join('')}</tbody></table></div>` : ''}</div>
      <div class="sec">${begun ? tabs(tab, [['summary', 'Summary'], ['box', 'Box score'], ['plays', 'Play-by-play'], ['shots', 'Shot map']]) + body : preview}</div>`);
    after();
    document.title = `${V.code} ${begun ? g.totalGoals?.visitor ?? 0 : ''} @ ${H.code} ${begun ? g.totalGoals?.home ?? 0 : ''} · Hockey Explorer — unofficial ECHL`;
    if (begun && !fin) c.every(25, () => route(true));
  },

  async compare(c) {
    const modeChips = `<div class="bar">${[['', 'Players'], ['teams', 'Teams']].map(([k, l]) => `<a class="chip ${(c.q.mode || '') === k ? 'on' : ''}" href="${link('/compare', k ? { mode: k } : {})}">${l}</a>`).join('')}</div>`;
    if (c.q.mode === 'teams') {
      const [st, sch] = await Promise.all([api.standings(state.season), api.schedule(state.season)]);
      const a = c.q.a, b = c.q.b, A = st.find(r => r.team_id == a), B = st.find(r => r.team_id == b);
      const sel = (k, cur) => `<div class="card" style="text-align:center">${cur ? `<a href="#/team/${cur.team_id}"><img src="${logo(cur.team_id)}" alt="" style="width:96px;height:96px;object-fit:contain"><h2 style="margin:6px 0 0">${esc(cur.name)}</h2></a><div class="mute small">${rec(cur)} · ${esc(cur.divisname)}</div>` : '<div class="mute" style="padding:40px 0">Pick a team</div>'}<select data-t="${k}" style="margin-top:10px;width:100%"><option value="">Choose a team…</option>${state.teams.map(t => `<option value="${t.id}" ${cur?.team_id == t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select></div>`;
      let body = '<div class="empty">Choose two teams to compare them and see their head-to-head record.</div>';
      if (A && B) {
        const pg = (r, k) => (num(r[k]) / Math.max(1, num(r.games_played))).toFixed(2), meet = (sch || []).map(G).filter(x => (x.h == a && x.v == b) || (x.h == b && x.v == a)), done = meet.filter(isFinal), wa = done.filter(x => result(x, a) === 'W').length;
        body = `<div class="grid g21"><div class="card">${cmpRow('Points', A.points, B.points)}${cmpRow('PTS%', A.percentage, B.percentage)}${cmpRow('Wins', A.wins, B.wins)}${cmpRow('Regulation wins', A.regulation_wins, B.regulation_wins)}${cmpRow('Goals / game', pg(A, 'goals_for'), pg(B, 'goals_for'))}${cmpRow('Against / game', pg(A, 'goals_against'), pg(B, 'goals_against'), 1)}${cmpRow('Goal diff', A.goals_diff, B.goals_diff)}${cmpRow('Power play %', A.power_play_pct, B.power_play_pct)}${cmpRow('Penalty kill %', A.penalty_kill_pct, B.penalty_kill_pct)}${cmpRow('PIM / game', A.pim_pg, B.pim_pg, 1)}${cmpRow('League rank', A.overall_rank, B.overall_rank, 1)}</div>
          <div class="card"><h3>Head to head — ${esc(A.team_code)} ${wa}, ${esc(B.team_code)} ${done.length - wa}</h3>${meet.map(x => `<div class="ev"><span class="t">${dstr(x.date, { month: 'short', day: 'numeric' })}</span><a class="lnk" href="#/game/${x.id}">${esc(x.vc)} ${started(x) ? x.vg : ''} @ ${esc(x.hc)} ${started(x) ? x.hg : ''}</a><span class="mute small">${esc(started(x) ? x.text : tstr(x.iso))}</span></div>`).join('') || '<div class="mute">These teams do not meet this season.</div>'}</div></div>`;
      }
      c.html(`<div class="head"><div><h1>Compare teams</h1><div class="mute">Side by side, plus every meeting this season</div></div></div>${modeChips}<div class="grid g2">${sel('a', A)}${sel('b', B)}</div><div class="sec">${body}</div>`);
      $$('[data-t]').forEach(s => s.onchange = () => setQ({ [s.dataset.t]: s.value }));
      return;
    }
    const ids = [c.q.a, c.q.b];
    const data = await Promise.all(ids.map(id => id ? Promise.all([api.profile(id), api.seasonStats(id)]).then(([p, s]) => ({ id, p, reg: s?.regular || [] })) : null));
    const slot = (d, k) => `<div class="card" style="text-align:center">${d?.p?.name ? `${photo(d.id, 'logo')}<h2 style="margin-top:8px">${pl(d.id, d.p.name)}</h2><div class="mute small">${esc(d.p.position)} · ${esc(d.p.most_recent_team_name || '')}</div>` : '<div class="mute" style="padding:30px 0">Pick a player</div>'}
      <input data-slot="${k}" placeholder="Search for a player…" style="width:100%;margin-top:10px"><div data-res="${k}" class="palette-results" style="text-align:left"></div></div>`;
    let body = '<div class="empty">Choose two players to compare them side by side.</div>';
    const [A, B] = data;
    if (A?.p?.name && B?.p?.name) {
      const ga = A.p.position === 'G', gb = B.p.position === 'G';
      if (ga !== gb) body = '<div class="empty">Pick two skaters or two goalies — a skater and a goalie can\'t be compared stat for stat.</div>';
      else {
        const common = state.seasons.filter(s => [A, B].every(d => d.reg.some(r => r.season_id == s.season_id)));
        const scope = c.q.scope && (c.q.scope === 'career' || common.some(s => s.season_id == c.q.scope)) ? c.q.scope : 'career';
        const pick = d => scope === 'career' ? d.reg.filter(r => r.season_name === 'Total').length ? d.reg.filter(r => r.season_name === 'Total') : d.reg : d.reg.filter(r => r.season_id == scope);
        const sum = (d, k) => pick(d).reduce((a, r) => a + num(r[k]), 0);
        const stats = ga ? [['GP', d => sum(d, 'games_played')], ['Wins', d => sum(d, 'wins')], ['Shutouts', d => sum(d, 'shutouts')], ['Saves', d => sum(d, 'saves')], ['SV%', d => sum(d, 'shots_against') ? +(sum(d, 'saves') / sum(d, 'shots_against')).toFixed(3) : 0], ['GAA', d => sum(d, 'seconds_played') ? +(sum(d, 'goals_against') * 3600 / sum(d, 'seconds_played')).toFixed(2) : 0, 1]]
          : [['GP', d => sum(d, 'games_played')], ['Goals', d => sum(d, 'goals')], ['Assists', d => sum(d, 'assists')], ['Points', d => sum(d, 'points')], ['P/GP', d => sum(d, 'games_played') ? +(sum(d, 'points') / sum(d, 'games_played')).toFixed(2) : 0], ['+/-', d => sum(d, 'plus_minus')], ['PIM', d => sum(d, 'penalty_minutes')], ['PP goals', d => sum(d, 'power_play_goals')], ['SH goals', d => sum(d, 'short_handed_goals')], ['GW goals', d => sum(d, 'game_winning_goals')], ['Shots', d => sum(d, 'shots')], ['S%', d => sum(d, 'shots') ? +(sum(d, 'goals') / sum(d, 'shots') * 100).toFixed(1) : 0]];
        body = `<div class="bar">${chips(scope, [['career', 'ECHL career'], ...common.map(s => [s.season_id, s.shortname])], 'scope')}</div><div class="card">${stats.map(([l, f, low]) => { const a = f(A), b = f(B), mx = Math.max(Math.abs(a), Math.abs(b), .0001), win = low ? (a < b ? 'a' : b < a ? 'b' : '') : (a > b ? 'a' : b > a ? 'b' : '');
          return `<div class="cmp-row"><div class="a"><b style="${win === 'a' ? 'color:var(--acc)' : ''}">${a}</b><span class="bar"><i style="width:${Math.abs(a) / mx * 100}%"></i></span></div><div class="lab">${l}</div><div class="b"><b style="${win === 'b' ? 'color:var(--acc2)' : ''}">${b}</b><span class="bar"><i style="width:${Math.abs(b) / mx * 100}%"></i></span></div></div>`; }).join('')}</div>`;
      }
    }
    c.html(`<div class="head"><div><h1>Compare players</h1><div class="mute">Head-to-head by season or career</div></div></div>${modeChips}<div class="grid g2">${slot(A, 'a')}${slot(B, 'b')}</div><div class="sec">${body}</div>`);
    $$('[data-slot]').forEach(inp => { let to; inp.oninput = () => { clearTimeout(to); to = setTimeout(async () => { const v = inp.value.trim(), out = $(`[data-res="${inp.dataset.slot}"]`); if (v.length < 2) return out.innerHTML = ''; const r = await api.search(v).catch(() => []); if (inp.value.trim() !== v) return;
      out.innerHTML = (r || []).slice(0, 8).map(x => `<a href="${withQ({ [inp.dataset.slot]: x.player_id, scope: null })}">${photo(x.player_id)}<span>${esc(x.first_name)} ${esc(x.last_name)} <span class="mute small">${esc(x.position || '')} · ${esc(x.last_team_name || '')}</span></span></a>`).join('') || '<div class="mute" style="padding:8px">No matches</div>'; }, 220); }; });
  },

  async playoffs(c) {
    const cur = seasonObj(state.season), list = state.seasons.filter(s => s.playoff === '1');
    const sid = c.q.s || (cur?.playoff === '1' ? cur.season_id : list[0]?.season_id);
    if (!sid) return c.html('<div class="empty">No playoff seasons available.</div>');
    const b = await api.brackets(sid), T = b?.teams || {};
    const wins = (mu, t) => (mu.games || []).filter(x => x.status === '4' && (x.home_team == t ? num(x.home_goal_count) > num(x.visiting_goal_count) : x.visiting_team == t && num(x.visiting_goal_count) > num(x.home_goal_count))).length;
    c.html(`<div class="head"><div><h1>Kelly Cup Playoffs</h1><div class="mute">${esc(seasonObj(sid)?.season_name || '')}</div></div><select id="psel" class="sp">${list.map(s => `<option value="${s.season_id}" ${s.season_id == sid ? 'selected' : ''}>${esc(s.season_name)}</option>`).join('')}</select></div>
      ${(b?.rounds || []).map(r => `<div class="sec"><h2>${esc(r.round_name)}</h2><div class="games">${(r.matchups || []).filter(mu => T[mu.team1] || T[mu.team2]).map(mu => { const w1 = wins(mu, mu.team1), w2 = wins(mu, mu.team2);
        const row = (t, w, o) => `<div class="row ${w < o ? 'lose' : ''}"><img src="${logo(t)}" alt=""><a href="#/team/${t}">${esc(T[t]?.name || 'TBD')}</a><b>${w}</b></div>`;
        return `<div class="game"><div class="st"><span>${esc(mu.series_name || '')}</span></div>${row(mu.team1, w1, w2)}${row(mu.team2, w2, w1)}<div class="ft">${(mu.games || []).filter(x => x.status === '4' || x.if_necessary !== '1').map((x, i) => `<a class="lnk" href="#/game/${x.game_id}" data-tip="${esc(`${T[x.visiting_team]?.team_code || ''} ${x.visiting_goal_count} @ ${T[x.home_team]?.team_code || ''} ${x.home_goal_count} — ${x.game_status}`)}">G${i + 1}</a>`).join(' · ')}</div></div>`; }).join('')}</div></div>`).join('') || '<div class="empty">Bracket not set yet.</div>'}`);
    $('#psel').onchange = e => setQ({ s: e.target.value });
  },

  async league(c) {
    const sch = ((await api.schedule(state.season)) || []).map(G).filter(isFinal);
    if (!sch.length) return c.html('<div class="empty">No completed games in this season yet.</div>');
    const n = sch.length, goals = sch.reduce((a, g) => a + g.hg + g.vg, 0), extra = sch.filter(g => /OT|SO/i.test(g.text)), crowd = sch.filter(g => g.att);
    const teams = new Map();
    for (const g of sch) for (const [id, name] of [[g.h, g.hn], [g.v, g.vn]]) {
      const t = teams.get(id) || { id, name, dates: 0, total: 0, max: 0, w: 0, bestW: 0, p: 0, bestP: 0, l: 0, bestL: 0 }; teams.set(id, t);
      if (id === g.h && g.att) { t.dates++; t.total += g.att; t.max = Math.max(t.max, g.att); }
      const r = result(g, id); t.w = r === 'W' ? t.w + 1 : 0; t.p = r !== 'L' ? t.p + 1 : 0; t.l = r === 'L' ? t.l + 1 : 0;
      t.bestW = Math.max(t.bestW, t.w); t.bestP = Math.max(t.bestP, t.p); t.bestL = Math.max(t.bestL, t.l);
    }
    const months = [...new Set(sch.map(g => g.date.slice(0, 7)))].sort().map(m => { const gs = sch.filter(g => g.date.startsWith(m)), v = gs.reduce((a, g) => a + g.hg + g.vg, 0) / gs.length; return { v: +v.toFixed(2), tip: `${dstr(m + '-01', { month: 'long', year: 'numeric' })}: ${v.toFixed(2)} goals per game over ${gs.length} games`, href: link('/schedule', { month: m }) }; });
    const lists = [['Highest-scoring games', 'Goals', g => g.hg + g.vg], ['Biggest winning margins', 'Margin', g => Math.abs(g.hg - g.vg)], ['Biggest crowds', 'Fans', g => g.att || 0]];
    c.html(`<div class="head"><div><h1>League records &amp; trends</h1><div class="mute">${esc(seasonObj(state.season)?.season_name || '')} · worked out from all ${n} completed games</div></div></div>
      <div class="stats">${tile(n, 'Games played')}${tile((goals / n).toFixed(2), 'Goals / game')}${tile(pct(sch.filter(g => g.hg > g.vg).length, n) + '%', 'Home wins')}${tile(pct(extra.length, n) + '%', 'Go past regulation')}${tile(pct(sch.filter(g => /SO/i.test(g.text)).length, n) + '%', 'Reach a shootout')}${tile(pct(sch.filter(g => Math.abs(g.hg - g.vg) === 1).length, n) + '%', 'One-goal games')}${crowd.length ? tile(Math.round(crowd.reduce((a, g) => a + g.att, 0) / crowd.length).toLocaleString(), 'Avg crowd') + tile(crowd.reduce((a, g) => a + g.att, 0).toLocaleString(), 'Total attendance') : ''}</div>
      <div class="card sec"><h3>Scoring by month — average goals per game</h3><div class="stats">${months.map(m => `<a class="stat" href="${m.href}" data-tip="${esc(m.tip)}"><b class="num">${m.v.toFixed(2)}</b><span>${esc(m.tip.split(':')[0])}</span></a>`).join('')}</div></div>
      <div class="grid g3 sec">${lists.map((x, i) => `<div class="card pad0"><h3>${x[0]}</h3><div data-l="${i}"></div></div>`).join('')}</div>
      <div class="grid g2 sec"><div class="card pad0"><h3>Attendance by team</h3><div id="att"></div></div><div class="card pad0"><h3>Longest streaks this season</h3><div id="strk"></div></div></div>`);
    lists.forEach((x, i) => mountTable($(`[data-l="${i}"]`), { rows: sch.slice().sort((a, b) => x[2](b) - x[2](a)).slice(0, 10), href: g => `/game/${g.id}`, cols: [{ k: 'date', label: 'Date', l: 1, fmt: g => dstr(g.date, { month: 'short', day: 'numeric' }) }, { k: 'm', label: 'Game', l: 1, val: g => g.vc, fmt: g => `<a href="#/game/${g.id}">${esc(g.vc)} ${g.vg} @ ${esc(g.hc)} ${g.hg}</a>` }, { k: 'v', label: x[1], val: x[2], fmt: g => `<b>${x[2](g).toLocaleString()}</b>` }] }));
    const ts = [...teams.values()];
    mountTable($('#att'), { rows: ts.filter(t => t.dates), rank: true, sort: 'avg', dir: 'desc', page: 40, href: t => `/team/${t.id}`, cols: [{ k: 'name', label: 'Team', l: 1, fmt: t => tm(t.id, t.name) }, { k: 'dates', label: 'Dates' }, { k: 'avg', label: 'Average', val: t => t.total / t.dates, fmt: t => Math.round(t.total / t.dates).toLocaleString() }, { k: 'max', label: 'High', fmt: t => t.max.toLocaleString() }, { k: 'total', label: 'Total', fmt: t => t.total.toLocaleString() }] });
    mountTable($('#strk'), { rows: ts, rank: true, sort: 'bestW', dir: 'desc', page: 40, href: t => `/team/${t.id}`, cols: [{ k: 'name', label: 'Team', l: 1, fmt: t => tm(t.id, t.name) }, { k: 'bestW', label: 'Wins', title: 'Longest winning streak' }, { k: 'bestP', label: 'Points', title: 'Longest run of games earning a point' }, { k: 'bestL', label: 'Reg. losses', title: 'Longest run of regulation losses' }, { k: 'w', label: 'Current W' }] });
  },

  async transactions(c) {
    const tr = await api.transactions(state.season);
    c.html(`<div class="head"><div><h1>Transactions</h1><div class="mute">${tr.length} moves · ${esc(seasonObj(state.season)?.season_name || '')}</div></div><input id="tf" class="sp" placeholder="Filter by player or team…"></div><div class="card pad0" id="tbl"></div>`);
    const tbl = mountTable($('#tbl'), { rows: tr, sort: 'when', dir: 'desc', page: 100, cols: [{ k: 'when', label: 'Date', l: 1, val: x => new Date(`${x.transaction_date}T${x.transaction_time || '00:00:00'}`).getTime(), fmt: x => dstr(x.transaction_date) }, { k: 'team_name', label: 'Team', l: 1, fmt: x => tm(x.team_id, x.team_name) }, { k: 'player_name', label: 'Player', l: 1, fmt: x => pl(x.player_id, x.player_name) }, { k: 'title', label: 'Move', l: 1 }, { k: 'response1', label: 'Detail', l: 1, fmt: x => esc([x.response1, x.response2].filter(Boolean).join(' · ')) }] });
    $('#tf').oninput = e => { const v = e.target.value.toLowerCase(); tbl.set(tr.filter(x => `${x.player_name} ${x.team_name}`.toLowerCase().includes(v))); };
  },
};

const SKELETON = '<div class="sk b loading" style="padding:0"></div><div class="grid g4"><div class="sk r"></div><div class="sk r"></div><div class="sk r"></div><div class="sk r"></div></div><div class="sk t"></div>';
/* ---------- router ---------- */
async function route(silent = false) {
  const my = ++token; timers.forEach(clearInterval); timers = []; hideTip();
  const r = parse(), name = r.parts[0] || 'home', view = views[name];
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === name || (a.dataset.nav === 'teams' && name === 'team') || (a.dataset.nav === 'more' && ['playoffs', 'league', 'compare', 'transactions', 'news', 'schedule', 'teams', 'team'].includes(name) && (a.id === 'moreBtn' || ['playoffs', 'league', 'compare', 'transactions'].includes(name)))));
  $('#nav').classList.remove('open');
  if (!view) { app.innerHTML = '<div class="empty">Page not found. <a class="lnk" href="#/">Go home</a></div>'; return; }
  app.classList.toggle('anim', !silent);
  if (!silent) { app.innerHTML = SKELETON; if (r.path !== lastPath) scrollTo(0, 0); }
  lastPath = r.path;
  const ctx = { ...r, alive: () => my === token, html: h => { if (my !== token) throw { stale: 1 }; app.innerHTML = h; const t = app.querySelector('h1'); document.title = (t ? t.textContent.trim() + ' · ' : '') + 'Hockey Explorer — unofficial ECHL'; }, every: (sec, fn) => my === token && timers.push(setInterval(fn, sec * 1000)) };
  try { await view(ctx); } catch (e) { if (e?.stale || my !== token) return; console.error(e); app.innerHTML = `<div class="err">Couldn't load this page: ${esc(e.message || e)}<br><button onclick="location.reload()">Retry</button></div>`; }
}

async function scorebar() {
  try {
    const box = $('#scorebar'), keep = box.scrollLeft, games = ((await api.scorebar()) || []).map(G); let last = '';
    const set = games.map(g => { const hd = g.date !== last ? `<div class="sb-day">${dstr(g.date, { weekday: 'short', day: 'numeric' })}</div>` : ''; last = g.date; const s = started(g);
      return `${hd}<a class="sb-game ${isLive(g) ? 'live' : ''} ${g.date === today() ? 'today' : ''}" href="#/game/${g.id}"><div class="st">${esc(statusText(g))}</div><div class="sb-row ${isFinal(g) && g.vg < g.hg ? 'lose' : ''}"><img src="${logo(g.v)}" alt="">${esc(g.vc)}<b>${s ? g.vg : ''}</b></div><div class="sb-row ${isFinal(g) && g.hg < g.vg ? 'lose' : ''}"><img src="${logo(g.h)}" alt="">${esc(g.hc)}<b>${s ? g.hg : ''}</b></div></a>`; }).join('');
    if (!set) { box.innerHTML = '<span class="mute small" style="align-self:center;padding:0 14px">No games this week.</span>'; return; }
    // repeat the strip so it can loop endlessly as a ticker
    box.innerHTML = `<div class="sb-set">${set}</div>`;
    const copies = Math.ceil(box.clientWidth / Math.max(1, box.firstElementChild.offsetWidth)) + 1;
    box.insertAdjacentHTML('beforeend', `<div class="sb-set" aria-hidden="true">${set}</div>`.repeat(copies));
    $$('.sb-set[aria-hidden] a', box).forEach(a => a.tabIndex = -1);
    if (scorebar.done) { box.scrollLeft = keep; return; }
    scorebar.done = 1;
    const el = $('.sb-set .today', box) || $$('.sb-set:first-child .sb-game', box).find((x, i) => !isFinal(games[i]));
    if (el) { const t = el.previousElementSibling?.classList.contains('sb-day') ? el.previousElementSibling : el; box.scrollLeft = t.offsetLeft - box.offsetLeft; }
  } catch (e) { console.warn(e); }
}

/* Slow automatic scroll for the score strip; pauses on hover, touch and keyboard focus. */
function ticker() {
  const el = $('#scorebar'); let pos = 0, last = 0, paused = false, hold = 0;
  ticker.hold = ms => { hold = performance.now() + ms; };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pause = () => { paused = true; }, resume = () => { paused = false; };
  el.addEventListener('mouseenter', pause); el.addEventListener('mouseleave', resume); el.addEventListener('focusin', pause); el.addEventListener('focusout', resume);
  el.addEventListener('touchstart', pause, { passive: true }); el.addEventListener('touchend', () => { paused = false; ticker.hold(2500); }, { passive: true });
  el.addEventListener('wheel', () => ticker.hold(2500), { passive: true });
  const step = t => {
    const dt = Math.min(100, t - last); last = t; const first = el.firstElementChild;
    if (!paused && t > hold && first?.classList.contains('sb-set') && !document.hidden) {
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      pos += dt * 0.035; const loop = first.offsetWidth; if (loop && pos >= loop) pos -= loop;
      el.scrollLeft = pos;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function favLink() { const f = fav(), el = $('#favLink'); el.hidden = !f; if (f) { el.href = `#/team/${f}`; el.title = tname(f) || 'Your team'; el.innerHTML = `<img src="${logo(f)}" alt="">`; } }

async function setSeason(id) {
  state.season = id; localStorage.setItem('season', id);
  state.teams = ((await api.teams(id)) || []).sort((a, b) => a.name.localeCompare(b.name));
  state.tmap = Object.fromEntries(state.teams.map(t => [t.id, t]));
  const divs = [...new Set(state.teams.map(t => t.division_long_name))];
  $('#teamMenu').innerHTML = `<div class="cols">${divs.map(d => `<div><h5>${esc(d)}</h5>${state.teams.filter(t => t.division_long_name === d).map(t => `<a href="#/team/${t.id}"><img loading="lazy" src="${logo(t.id)}" alt="">${esc(t.name)}</a>`).join('')}</div>`).join('')}</div><a class="all" href="#/teams">All teams →</a>`;
  $('#footTeams').innerHTML = state.teams.map(t => `<a href="#/team/${t.id}">${esc(t.name)}</a>`).join('');
}

/* ---------- search palette ---------- */
function palette() {
  const box = $('#palette'), inp = $('#paletteInput'), out = $('#paletteResults'); let sel = 0, to;
  const open = () => { box.hidden = false; inp.value = ''; const f = fav(); out.innerHTML = `<div class="quick"><h6>Jump to</h6>${f && state.tmap[f] ? `<a href="#/team/${f}"><img src="${logo(f)}" alt=""><span>${esc(tname(f))} <span class="mute small">your team</span></span></a>` : ''}<a href="#/scores"><span>Today's scores</span></a><a href="#/standings"><span>Standings</span></a><a href="#/stats"><span>Scoring leaders</span></a><a href="#/stats?tab=goalies"><span>Goalie leaders</span></a><a href="#/standings?view=race"><span>Playoff race</span></a><a href="#/league"><span>League records</span></a></div>`; sel = -1; inp.focus(); };
  const close = () => { box.hidden = true; };
  const mark = () => $$('a', out).forEach((a, i) => a.classList.toggle('sel', i === sel));
  const run = async () => {
    const v = inp.value.trim().toLowerCase(); if (!v) return;
    const teams = state.teams.filter(t => t.name.toLowerCase().includes(v) || t.code.toLowerCase() === v).slice(0, 5).map(t => `<a href="#/team/${t.id}"><img src="${logo(t.id)}" alt=""><span>${esc(t.name)} <span class="mute small">Team</span></span></a>`).join('');
    out.innerHTML = teams || '<div class="mute" style="padding:12px 16px">Searching…</div>'; sel = 0; mark();
    if (v.length < 2) return;
    const r = await api.search(v).catch(() => []); if (inp.value.trim().toLowerCase() !== v) return;
    out.innerHTML = teams + (r || []).slice(0, 12).map(x => `<a href="#/player/${x.player_id}">${photo(x.player_id)}<span>${esc(x.first_name)} ${esc(x.last_name)} <span class="mute small">${esc(x.position || '')} · ${esc(x.last_team_name || '')}${x.active === '1' ? '' : ' · inactive'}</span></span></a>`).join('') || '<div class="mute" style="padding:12px 16px">No matches.</div>'; sel = 0; mark();
  };
  inp.oninput = () => { clearTimeout(to); to = setTimeout(run, 200); };
  inp.onkeydown = e => { const n = $$('a', out).length; if (e.key === 'ArrowDown') { sel = Math.min(n - 1, sel + 1); mark(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); mark(); e.preventDefault(); } else if (e.key === 'Enter') { const a = $$('a', out)[sel]; if (a) { location.hash = a.getAttribute('href'); close(); } } };
  out.onclick = e => e.target.closest('a') && close();
  box.onclick = e => e.target === box && close();
  $('#searchBtn').onclick = open;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); else if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open(); } });
}

async function init() {
  try {
    state.seasons = (await api.seasons()) || [];
    const t = today(), saved = localStorage.getItem('season');
    const def = state.seasons.find(s => s.start_date <= t && s.career === '1') || state.seasons[0];
    $('#seasonSel').innerHTML = state.seasons.map(s => `<option value="${s.season_id}">${esc(s.season_name)}</option>`).join('');
    await setSeason(state.seasons.some(s => s.season_id === saved) ? saved : def.season_id);
    $('#seasonSel').value = state.season;
    $('#seasonSel').onchange = async e => { app.innerHTML = SKELETON; await setSeason(e.target.value); route(); };
  } catch (e) { app.innerHTML = `<div class="err">Couldn't reach the stats feed. <button onclick="location.reload()">Retry</button></div>`; return; }
  $('#menuBtn').onclick = $('#moreBtn').onclick = () => $('#nav').classList.toggle('open');
  favLink();
  $('#nav').addEventListener('click', e => { if (e.target.closest('a')) { $('#nav').classList.add('shut'); document.activeElement?.blur(); } });
  $$('#nav .dd').forEach(d => d.addEventListener('mouseleave', () => $('#nav').classList.remove('shut')));
  $('#sbL').onclick = () => { ticker.hold(4000); $('#scorebar').scrollBy({ left: -innerWidth * .6, behavior: 'smooth' }); };
  $('#sbR').onclick = () => { ticker.hold(4000); $('#scorebar').scrollBy({ left: innerWidth * .6, behavior: 'smooth' }); };
  app.innerHTML = SKELETON;
  palette(); addEventListener('hashchange', () => route()); route();
  ticker(); scorebar(); setInterval(scorebar, 30000);
}
init();
