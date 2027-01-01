// Standings, playoff chances, stats and the top of the player page.
import { esc, num, logo, photo, pl, dstr, fav, mountTable, rec3 as recTxt } from './ui.js?v=9';
import { playoffOdds, pctTxt } from './odds.js?v=2';
import { city } from './home.js?v=5';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const CVD = '<svg class="x-cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const ord = n => n + (['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th');
const order = (a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage);
const rec3 = r => `${r.wins}-${r.losses}-${num(r.ot_losses) + num(r.shootout_losses)}`;
const seg = (k, cur, list, key) => `<div class="x-seg">${list.map(([v, l]) => `<a class="${cur === v ? 'on' : ''}" href="${k.withQ({ [key]: v })}">${l}</a>`).join('')}</div>`;
const pills = (k, cur, list, key) => `<div class="x-pills">${list.map(([v, l]) => `<a class="${String(cur) === String(v) ? 'on' : ''}" href="${k.withQ({ [key]: v })}">${esc(l)}</a>`).join('')}</div>`;
const rowLinks = root => $$('tr[data-href]', root).forEach(tr => tr.addEventListener('click', e => { if (!e.target.closest('a')) location.hash = tr.dataset.href; }));

/* ---------- standings + playoff chances ---------- */
export async function standings(c, k) {
  const st = await k.api.standings(k.state.season), f = st.some(r => r.team_id == fav()) ? fav() : '', me = st.find(r => r.team_id == f);
  const tab = c.q.tab === 'playoffs' || c.q.view === 'race' ? 'playoffs' : 'standings';
  const view = ['division', 'conference', 'league'].includes(c.q.view) ? c.q.view : 'division';
  const divs = [...new Set(st.map(r => r.divisname))].sort((a, b) => (a === me?.divisname ? -1 : b === me?.divisname ? 1 : 0) || a.localeCompare(b));
  const confs = [...new Set(st.map(r => r.conference_name))].sort((a, b) => (a === me?.conference_name ? -1 : b === me?.conference_name ? 1 : 0) || a.localeCompare(b));
  const head = `<div class="head"><div><h1>${tab === 'playoffs' ? 'Playoff chances' : 'Standings'}</h1><div class="mute">${esc(k.seasonObj(k.state.season)?.season_name || '')}</div></div></div>
    ${k.tabs(tab, [['standings', 'Standings'], ['playoffs', 'Playoff chances']])}<div class="x-bar">${seg(k, view, [['division', 'Division'], ['conference', 'Conference'], ['league', 'League']], 'view')}</div>`;
  const name = r => `<img src="${logo(r.team_id)}" alt=""><a href="#/team/${r.team_id}">${esc(city(r.name))}</a>${r.team_id == f ? ' ★' : ''}`;

  if (tab === 'standings') {
    const groups = view === 'division' ? divs.map(d => [d + ' Division', st.filter(r => r.divisname === d)]) : view === 'conference' ? confs.map(d => [d + ' Conference', st.filter(r => r.conference_name === d)]) : [['ECHL · all teams', st]];
    const sgn = v => (num(v) > 0 ? '+' : '') + num(v), wide = view === 'league';
    c.html(`${head}<div class="${wide ? '' : 'st-grid'}">${groups.map(([t, rows]) => `<section class="x-sec"><h2 class="x-h"><span>${esc(t)}</span></h2><table class="x-t x-st"><thead><tr><th class="l">Team</th><th>GP</th><th>W</th><th>L</th><th title="Overtime and shootout losses">OTL</th><th>PTS</th>${wide ? '<th class="xw" title="Goals for">GF</th><th class="xw" title="Goals against">GA</th>' : ''}<th class="xw" title="Goal difference">DIFF</th><th class="xw w2" title="Last ten games">L10</th>${wide ? '<th class="xw" title="Current streak">STRK</th>' : ''}</tr></thead><tbody>
      ${rows.slice().sort(order).map((r, i) => `<tr class="${r.team_id == f ? 'me' : ''} ${view === 'division' && i === 4 ? 'cut' : ''}" data-href="/team/${r.team_id}"><td class="l"><i>${i + 1}</i>${name(r)}</td><td>${r.games_played}</td><td>${r.wins}</td><td>${r.losses}</td><td>${num(r.ot_losses) + num(r.shootout_losses)}</td><td class="k">${r.points}</td>${wide ? `<td class="xw">${r.goals_for}</td><td class="xw">${r.goals_against}</td>` : ''}<td class="xw">${sgn(r.goals_diff)}</td><td class="xw w2">${esc(recTxt(r.past_10))}</td>${wide ? `<td class="xw">${esc(r.streak_wl)}</td>` : ''}</tr>`).join('')}</tbody></table></section>`).join('')}</div>
      <p class="x-tip x-out">${view === 'division' ? 'Dashed line: the top four in each division hold a playoff place. ' : ''}${f ? '★ = your team. ' : ''}<a class="lnk" href="${k.withQ({ cols: 'all' })}">Show every column</a></p>`);
    return rowLinks(c.root());
  }

  const o = playoffOdds(st, await k.api.schedule(k.state.season));
  const d = divs.includes(c.q.d) ? c.q.d : divs[0], cf = confs.includes(c.q.cf) ? c.q.cf : confs[0];
  const list = (view === 'division' ? st.filter(r => r.divisname === d) : view === 'conference' ? st.filter(r => r.conference_name === cf) : st).slice().sort(view === 'division' ? order : (a, b) => (o.odds[b.team_id] ?? 0) - (o.odds[a.team_id] ?? 0) || order(a, b));
  const sub = view === 'division' ? pills(k, d, divs.map(x => [x, x]), 'd') : view === 'conference' ? pills(k, cf, confs.map(x => [x, x]), 'cf') : '';
  const paceOf = r => Math.round(num(r.points) / Math.max(1, num(r.games_played)) * o.season);
  const cutOf = r => st.filter(x => x.divisname === r.divisname).sort(order)[3];
  c.html(`${head}${sub}<p class="x-lead">How likely each team is to make the Kelly Cup Playoffs. Tap a team to see its pace.</p>
    <section class="x-sec"><table class="x-t x-po"><thead><tr><th class="l">Team</th><th>Record</th><th>PTS</th><th>Chance</th><th></th></tr></thead><tbody>
    ${list.map((r, i) => `<tr class="tap ${r.team_id == f ? 'me' : ''} ${view === 'division' && i === 4 ? 'cut' : ''}" data-open="${r.team_id}" tabindex="0" role="button" aria-expanded="false"><td class="l">${name(r)}</td><td>${rec3(r)}</td><td class="k">${r.points}</td><td><span class="x-od">${pctTxt(o.odds[r.team_id])}</span></td><td class="cv">${CVD}</td></tr><tr class="x-exp" hidden><td colspan="5"></td></tr>`).join('')}</tbody></table>
    <p class="x-tip">${view === 'division' ? 'Dashed line: top four in the division qualify. ' : ''}${o.left ? 'Chance is our own estimate: every remaining game played out 3,000 times, using each team\'s results so far.' : 'The regular season is over.'}</p></section>`);
  const open = tr => { const ex = tr.nextElementSibling, r = st.find(x => x.team_id == tr.dataset.open), on = ex.hidden; ex.hidden = !on; tr.classList.toggle('open', on); tr.setAttribute('aria-expanded', on);
    if (on && !ex.dataset.done) { ex.dataset.done = 1; const cut = cutOf(r), diff = paceOf(r) - paceOf(cut), s = diff > 0 ? '+' + diff : diff < 0 ? '−' + Math.abs(diff) : '0';
      ex.firstElementChild.innerHTML = `<div class="x-three"><div><b>${r.points}</b><span>Points</span></div><div><b>${paceOf(r)}</b><span>On pace for</span></div><div><b class="${diff > 0 ? 'x-w' : diff < 0 ? 'x-l' : ''}">${s}</b><span>vs. playoff line</span></div></div>${paceChart(o.pace[r.team_id], num(cut.points) / Math.max(1, num(cut.games_played)), o.season, r.team_code)}<a class="lnk x-more" href="#/team/${r.team_id}">Open ${esc(r.name)}</a>`; } };
  $$('tr[data-open]').forEach(tr => { tr.onclick = e => { if (!e.target.closest('a')) open(tr); }; tr.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(tr); } }; });
}
function paceChart(pts, cutRate, G, code) {
  const n = pts.length - 1; if (n < 1) return '';
  const cutEnd = cutRate * G, proj = pts[n] / n * G, above = proj >= cutEnd, halo = 'paint-order="stroke" stroke="#f7f9fc" stroke-width="3"';
  const W = 340, H = 170, L = 30, R = 12, Tp = 12, B = 24, max = Math.max(130, Math.ceil(Math.max(proj, cutEnd) / 10) * 10 + 10), x = g => L + (W - L - R) * g / G, y = p => H - B - (H - Tp - B) * p / max, mid = above ? G * .62 : G * .55;
  return `<div class="x-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Points by game against the playoff line">
    ${[0, 40, 80, 120].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e3e6ec"/><text x="${L - 5}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#5a6474">${v}</text>`).join('')}
    <line x1="${x(0)}" y1="${y(0)}" x2="${x(G)}" y2="${y(cutEnd)}" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="6 4"/>
    <line x1="${x(n)}" y1="${y(pts[n])}" x2="${x(G)}" y2="${y(proj)}" stroke="#002d72" stroke-width="2" stroke-dasharray="2 4" opacity=".7"/>
    <polyline fill="none" stroke="#002d72" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p, i) => `${x(i).toFixed(1)},${y(p).toFixed(1)}`).join(' ')}"/>
    <circle cx="${x(n)}" cy="${y(pts[n])}" r="4.5" fill="#002d72" stroke="#fff" stroke-width="2"/>
    <text x="${x(G)}" y="${y(proj) + (above ? -7 : 15)}" font-size="11" font-weight="700" text-anchor="end" fill="#002d72" ${halo}>${esc(code)} pace</text>
    <text x="${x(mid)}" y="${y(cutRate * mid) + (above ? 16 : -8)}" font-size="11" font-weight="700" text-anchor="${above ? 'start' : 'end'}" fill="#c8102e" ${halo}>Playoff line</text>
    <text x="${x(0)}" y="${H - 6}" font-size="11" fill="#5a6474">Game 1</text><text x="${x(n)}" y="${H - 6}" font-size="11" text-anchor="middle" fill="#5a6474">Now</text><text x="${x(G)}" y="${H - 6}" font-size="11" text-anchor="end" fill="#5a6474">Game ${G}</text></svg></div>`;
}

/* ---------- stats ---------- */
const KEEP = {};
export async function stats(c, k) {
  const s = k.state.season, tab = ['goalies', 'teams'].includes(c.q.tab) ? c.q.tab : 'skaters', per = c.q.per === '1' && tab === 'skaters', adv = c.q.adv === '1';
  const rows = tab === 'teams' ? await k.api.standings(s) : tab === 'goalies' ? await k.api.goalies(s) : await k.api.skaters(s);
  const gp = r => Math.max(1, num(r.games_played)), pg = (key, dp = 2) => ({ val: r => num(r[key]) / gp(r), fmt: r => (num(r[key]) / gp(r)).toFixed(dp) });
  const code = r => k.state.tmap[r.team_id]?.code || r.team_code || '';
  const who = { k: 'name', label: tab === 'goalies' ? 'Goalie' : 'Player', l: 1, fmt: r => `<span class="x-who">${pl(r.player_id, r.name)}<small>${esc(code(r))}${r.position ? ' · ' + esc(r.position) : ''}</small></span>` };
  const team = { k: 'name', label: 'Team', l: 1, fmt: r => `<span class="x-who x-tm"><img src="${logo(r.team_id)}" alt=""><a href="#/team/${r.team_id}">${esc(city(r.name))}</a>${r.team_id == fav() ? ' ★' : ''}</span>` };
  const GP = { k: 'games_played', label: 'GP', title: 'Games played' };
  const cols = tab === 'teams' ? (adv ? [team, { k: 'power_play_pct', label: 'PP%', title: 'Power-play success rate' }, { k: 'penalty_kill_pct', label: 'PK%', title: 'Penalty-kill success rate' }, { k: 'pim_pg', label: 'PIM/G', title: 'Penalty minutes per game' }, { k: 'past_10', label: 'L10', l: 1, title: 'Last ten games', fmt: r => esc(recTxt(r.past_10)) }]
      : [team, GP, { k: 'points', label: 'PTS' }, { k: 'goals_for', label: 'GF', title: 'Goals for' }, { k: 'goals_against', label: 'GA', title: 'Goals against' }, { k: 'goals_diff', label: 'DIFF', fmt: r => (num(r.goals_diff) > 0 ? '+' : '') + r.goals_diff }])
    : tab === 'goalies' ? (adv ? [who, { k: 'minutes_played', label: 'MIN' }, { k: 'goals_against', label: 'GA' }, { k: 'shots', label: 'SA', title: 'Shots against' }, { k: 'shutouts', label: 'SO', title: 'Shutouts' }]
      : [who, GP, { k: 'wins', label: 'W' }, { k: 'losses', label: 'L' }, { k: 'save_percentage', label: 'SV%' }, { k: 'goals_against_average', label: 'GAA', asc: 1 }])
    : adv ? [who, { k: 'plus_minus', label: '+/-' }, per ? { k: 'penalty_minutes', label: 'PIM', title: 'Penalty minutes per game', ...pg('penalty_minutes', 1) } : { k: 'penalty_minutes', label: 'PIM', title: 'Penalty minutes' }, ...(per ? [] : [{ k: 'power_play_goals', label: 'PPG', title: 'Power-play goals' }]), per ? { k: 'shots', label: 'S', title: 'Shots per game', ...pg('shots', 1) } : { k: 'shots', label: 'S', title: 'Shots' }, { k: 'sp', label: 'S%', title: 'Shooting %', val: r => num(r.shots) ? num(r.goals) / num(r.shots) : 0, fmt: r => num(r.shots) ? (num(r.goals) / num(r.shots) * 100).toFixed(1) : '0.0' }]
      : per ? [who, GP, { k: 'goals', label: 'G', title: 'Goals per game', ...pg('goals') }, { k: 'assists', label: 'A', title: 'Assists per game', ...pg('assists') }, { k: 'points', label: 'PTS', title: 'Points per game', ...pg('points') }]
        : [who, GP, { k: 'goals', label: 'G' }, { k: 'assists', label: 'A' }, { k: 'points', label: 'PTS' }];
  const minGp = tab === 'teams' ? 0 : tab === 'goalies' ? Math.ceil(Math.max(0, ...rows.map(r => num(r.games_played))) * .3) : per ? Math.ceil(Math.max(0, ...rows.map(r => num(r.games_played))) * .25) : 0;
  c.html(`<div class="head"><div><h1>Stats</h1><div class="mute">${esc(k.seasonObj(s)?.season_name || '')}</div></div></div>
    ${k.tabs(tab, [['skaters', 'Skaters'], ['goalies', 'Goalies'], ['teams', 'Teams']])}
    <div class="x-bar">${tab === 'skaters' ? seg(k, per ? '1' : '0', [['0', 'Totals'], ['1', 'Per game']], 'per') : ''}${seg(k, adv ? '1' : '0', [['0', 'Basic'], ['1', 'Advanced']], 'adv')}</div>
    ${tab === 'teams' ? '' : `<div class="x-filt"><select id="f-team" aria-label="Team"><option value="">All teams</option>${k.state.teams.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>${tab === 'skaters' ? '<select id="f-pos" aria-label="Position"><option value="">All positions</option><option value="F">Forwards</option><option value="D">Defense</option></select>' : ''}<input id="f-name" placeholder="Find a player…" aria-label="Find a player"></div>`}
    <section class="x-sec x-fit" id="tbl"></section>
    <p class="x-tip x-out"><span id="f-n"></span>${minGp ? ` with ${minGp}+ games. ` : '. '}Tap a column heading to sort${tab === 'teams' ? '' : ', a name for the player\'s page'}.</p>`);
  const filt = () => { if (tab === 'teams') return rows; const t = $('#f-team').value, ps = $('#f-pos')?.value || '', nm = $('#f-name').value.toLowerCase();
    return rows.filter(r => num(r.games_played) >= minGp && (!t || r.team_id == t) && (!nm || r.name.toLowerCase().includes(nm)) && (!ps || (ps === 'D' ? r.position === 'D' : r.position !== 'D'))); };
  const sort = cols.some(x => x.k === c.q.sort) ? c.q.sort : tab === 'goalies' ? (adv ? 'shutouts' : 'save_percentage') : tab === 'teams' ? (adv ? 'power_play_pct' : 'points') : adv ? 'plus_minus' : 'points';
  const tbl = mountTable($('#tbl'), { cols, rows: filt(), rank: true, name: `echl-${tab}`, sort, dir: 'desc', page: 50, href: r => tab === 'teams' ? `/team/${r.team_id}` : `/player/${r.player_id}` });
  const upd = () => { const r = filt(); tbl.set(r); $('#f-n').textContent = `${r.length} ${tab === 'teams' ? 'teams' : tab}`; };
  // filters survive the Totals / Per game / Basic / Advanced toggles and coming Back
  ['#f-team', '#f-pos', '#f-name'].forEach(q => { const el = $(q); if (!el) return; if (KEEP[q]) el.value = KEEP[q]; el.oninput = () => { KEEP[q] = el.value; upd(); }; }); upd();
}

/* ---------- player page: header, stat line, how good is he, fun facts, last five ---------- */
export function playerTop({ p, id, cur, goalie, all, pool, log, link }) {
  const age = p.birthdate ? Math.floor((Date.now() - new Date(p.birthdate)) / 31557600000) : '', sum = key => cur.reduce((a, x) => a + num(x[key]), 0);
  const posName = { C: 'Center', LW: 'Left wing', RW: 'Right wing', F: 'Forward', D: 'Defense', G: 'Goalie' }[p.position] || p.position || '';
  const bio = [p.height, p.weight && `${p.weight} lb`, goalie ? p.catches && `Catches ${p.catches}` : p.shoots && `Shoots ${p.shoots}`, age && `Age ${age}`].filter(Boolean).map(esc).join(' · ');
  const from = [p.birthtown, p.birthprov, p.birthcntry].filter(Boolean).map(esc).join(', ');
  const cell = (v, l) => `<div><b>${v}</b><span>${l}</span></div>`, sg = v => (v > 0 ? '+' : '') + v;
  const line = !cur.length ? '' : `<div class="x-sline">${goalie ? cell(sum('games_played'), 'GP') + cell(sum('wins'), 'W') + cell(esc(cur[0].goals_against_average), 'GAA') + cell(esc(cur[0].savepct), 'SV%') + cell(sum('shutouts'), 'SO')
    : cell(sum('games_played'), 'GP') + cell(sum('goals'), 'G') + cell(sum('assists'), 'A') + cell(sum('points'), 'PTS') + cell(sg(sum('plus_minus')), '+/-') + cell(sum('penalty_minutes'), 'PIM')}</div>`;

  /* how good is he */
  const me = all.find(x => x.player_id == id), g = r => Math.max(1, num(r.games_played));
  const mets = goalie ? [['save percentage', r => num(r.save_percentage), 3], ['goals against average', r => num(r.goals_against_average), 2, 1], ['wins', r => num(r.wins), 0], ['shutouts', r => num(r.shutouts), 0]]
    : [['points per game', r => num(r.points) / g(r), 2], ['goals per game', r => num(r.goals) / g(r), 2], ['assists per game', r => num(r.assists) / g(r), 2], ['shots per game', r => num(r.shots) / g(r), 1], ['shooting %', r => num(r.shots) ? num(r.goals) / num(r.shots) * 100 : 0, 1], ['plus / minus', r => num(r.plus_minus), 0, 0, 1]];
  const group = goalie ? 'ECHL goalies who play regularly' : `ECHL ${p.position === 'D' ? 'defensemen' : 'forwards'} with 10+ games`;
  let how = '';
  if (me && pool.length > 10 && pool.some(x => x.player_id == id)) {
    const N = pool.length;
    how = `<section class="x-sec"><h2 class="x-h"><span>How good is he?</span></h2><p class="x-tip x-top">Against ${N} ${group}.</p>${mets.map(([label, f, dp, low, signed]) => { const v = f(me), rank = pool.filter(x => low ? f(x) < v : f(x) > v).length + 1, fr = rank / N;
      const txt = fr <= .5 ? `Top ${Math.max(1, Math.ceil(fr * 100))}%` : `Bottom ${Math.max(1, Math.ceil((N - rank + 1) / N * 100))}%`, pos = N > 1 ? (N - rank) / (N - 1) * 100 : 50;
      return `<div class="x-cr"><div class="x-crl"><b>${signed ? sg(v) : v.toFixed(dp)}</b> ${label}</div><div class="x-crr"><b>${txt}</b><small>${ord(rank)} of ${N}</small></div><div class="x-gb"><i style="left:clamp(6px, ${pos.toFixed(1)}%, calc(100% - 6px))"></i></div></div>`; }).join('')}
      <div class="x-scale"><span>Worst</span><span>Average</span><span>Best</span></div></section>`;
  } else if (me && cur.length) how = `<section class="x-sec"><h2 class="x-h"><span>How good is he?</span></h2><p class="x-tip x-top">Not enough games yet to rank him against other ${goalie ? 'goalies' : p.position === 'D' ? 'defensemen' : 'forwards'}.</p></section>`;

  /* fun facts + last five, from this season's game log */
  const games = (log?.games || []).filter(x => x.id), opp = x => `${x.home === '1' ? 'vs' : '@'} ${esc(x.home === '1' ? x.visiting_team_code : x.home_team_code)}`, facts = [];
  if (games.length && !goalie) {
    let streak = 0; for (let i = games.length - 1; i >= 0 && num(games[i].points) > 0; i--) streak++;
    const l10 = games.slice(-10), gl = l10.filter(x => num(x.goals) > 0).length, pt = l10.filter(x => num(x.points) > 0).length, multi = games.filter(x => num(x.points) >= 2).length;
    const best = games.reduce((a, x) => num(x.points) > num(a.points) ? x : a, games[0]);
    if (streak >= 3) facts.push(`Has a point in ${streak} straight games`);
    if (l10.length >= 5 && gl >= 4) facts.push(`Scored in ${gl} of his last ${l10.length} games`);
    else if (l10.length >= 5 && pt >= 4 && streak < 3) facts.push(`Has a point in ${pt} of his last ${l10.length} games`);
    if (multi >= 3) facts.push(`${multi} games this season with two or more points`);
    if (num(best.points) >= 2) facts.push(`Best night: ${best.points} points ${opp(best)} on ${dstr(best.date_played, { month: 'short', day: 'numeric' })}`);
    if (sum('game_winning_goals') >= 2) facts.push(`${sum('game_winning_goals')} game-winning goals this season`);
    if (!facts.length) facts.push(`Has played ${games.length} game${games.length > 1 ? 's' : ''} this season`);
  } else if (games.length) {
    const l5 = games.slice(-5), w = l5.filter(x => x.win === '1').length, best = games.reduce((a, x) => num(x.saves) > num(a.saves) ? x : a, games[0]);
    if (l5.length >= 3) facts.push(`Won ${w} of his last ${l5.length} starts`);
    if (sum('shutouts') > 0) facts.push(`${sum('shutouts')} shutout${sum('shutouts') > 1 ? 's' : ''} this season`);
    if (num(best.saves) >= 25) facts.push(`Busiest night: ${best.saves} saves ${opp(best)} on ${dstr(best.date_played, { month: 'short', day: 'numeric' })}`);
  }
  if (p.rookie === '1') facts.push('In his first pro season');
  const z = v => `<td class="${num(v) ? '' : 'z'}">${esc(v)}</td>`, dec = x => x.win === '1' ? 'W' : x.loss === '1' ? 'L' : (x.ot_loss === '1' || x.shootout_loss === '1') ? 'OTL' : '';
  const last = games.slice(-5).reverse(), l5 = !last.length ? '' : `<section class="x-sec"><h2 class="x-h"><span>Last ${last.length === 5 ? 'five' : last.length} game${last.length > 1 ? 's' : ''}</span><a href="${link({ tab: 'log' })}">Full game log</a></h2><table class="x-t x-l5"><thead><tr><th class="l">Date</th><th class="l">Opp</th>${goalie ? '<th>Dec</th><th>SA</th><th>SV</th>' : '<th>G</th><th>A</th><th>PTS</th>'}</tr></thead><tbody>
    ${last.map(x => `<tr data-href="/game/${x.id}"><td class="l"><a href="#/game/${x.id}">${dstr(x.date_played, { month: 'short', day: 'numeric' })}</a></td><td class="l">${opp(x)}</td>${goalie ? `<td>${dec(x)}</td>${z(x.shots_against)}${z(x.saves)}` : `${z(x.goals)}${z(x.assists)}<td class="${num(x.points) ? 'k' : 'z'}">${esc(x.points)}</td>`}</tr>`).join('')}</tbody></table></section>`;

  return `<div class="crumbs">${p.most_recent_team_id ? `<a href="#/team/${p.most_recent_team_id}">${esc(p.most_recent_team_name)}</a> / ` : ''}${esc(p.name)}</div>
    <div class="head">${photo(id, 'logo')}<div><h1>${esc(p.name)} ${p.jersey_number ? `<span class="mute">#${esc(p.jersey_number)}</span>` : ''}</h1>
      <div class="mute pline">${p.most_recent_team_id ? `<a class="tm" href="#/team/${p.most_recent_team_id}"><img src="${logo(p.most_recent_team_id)}" alt="">${esc(p.most_recent_team_name)}</a> <span>· ` : '<span>'}${esc(posName)}${p.rookie === '1' ? ' · Rookie' : ''}</span></div>
      <div class="mute small">${bio}${from ? `<br>${from}` : ''}</div></div>
      <a class="chip sp" href="#/compare?a=${esc(id)}">Compare with…</a></div>
    <!--overview--><div class="x-ptop">${line ? `<section class="x-sec">${line}</section>` : ''}${how}${facts.length ? `<section class="x-sec"><h2 class="x-h"><span>Fun facts</span></h2>${facts.slice(0, 5).map(x => `<div class="x-fact">${x}</div>`).join('')}</section>` : ''}${l5}</div>`;
}
export { rowLinks };
