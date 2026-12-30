// Shared data for the homepage mock-ups: the site's live feed, or clearly labelled sample data if the feed can't be reached.
import { api } from '../js/api.js?v=7';
import { esc, num, logo, photo, today, shift, dstr, tstr, G, isFinal, isLive, started, statusText } from '../js/ui.js?v=7';
export { esc, num, dstr, tstr, isFinal, isLive, started, statusText };
export const SITE = '../index.html';

// Approximate team colours, matched on a word in the team name. All dark enough for white text.
const COLORS = { Adirondack: '#b3202c', Allen: '#b01c2e', Atlanta: '#1d3f94', Bloomington: '#5d2d86', Cincinnati: '#b5122b', Florida: '#1f5c3a', 'Fort Wayne': '#c04a12', Greensboro: '#1c5f8a', Greenville: '#c04a12', Idaho: '#0e5c4a', Indy: '#a5182b', Iowa: '#a5341b', Jacksonville: '#174a7c', Kalamazoo: '#a01f30', 'Kansas City': '#a84a10', Maine: '#1c4a34', Norfolk: '#1b3f73', Orlando: '#4b2e83', 'Rapid City': '#a3271f', Reading: '#57308c', Savannah: '#20634a', 'South Carolina': '#1b3f7f', Tahoe: '#1f5b75', Toledo: '#176046', Trenton: '#8d2332', Trois: '#1f4f9e', Tulsa: '#1f3b73', Utah: '#28527a', Wheeling: '#8a6410', Wichita: '#1d5a9c', Worcester: '#1a6a6a', 'New Mexico': '#9a5412' };
export const color = n => COLORS[Object.keys(COLORS).find(k => (n || '').startsWith(k))] || '#33475f';
const TWO = ['Swamp Rabbits', 'Ghost Pirates', 'Knight Monsters', 'Solar Bears'];
export const nick = n => TWO.find(x => (n || '').endsWith(x)) || (n || '').split(' ').at(-1);
export const city = n => (n || '').slice(0, -nick(n).length).trim();
export const rec = r => `${r.wins}-${r.losses}-${num(r.ot_losses) + num(r.shootout_losses)}`;

let sample = false;
// Logos and photos swap themselves for a coloured badge or initials when the image can't load.
const badge = (code, name) => `<span class="lg bdg" style="background:${color(name)}">${esc(code)}</span>`;
export const mark = (id, code, name) => sample ? badge(code, name) : `<span class="lg"><img src="${logo(esc(id))}" alt="" data-fb="${esc(badge(code, name))}"></span>`;
const face = p => `<span class="ph bdg" style="background:${color(p.tn)}">${esc(p.name.split(' ').map(x => x[0]).slice(0, 2).join(''))}</span>`;
export const head = p => sample ? face(p) : `<span class="ph">${photo(p.player_id)}</span>`;
addEventListener('error', e => { const f = e.target?.dataset?.fb; if (f) e.target.parentElement.outerHTML = f; }, true);

export const href = {
  game: g => sample ? SITE + '#/scores' : `${SITE}#/game/${esc(g.id)}`,
  team: id => sample ? SITE + '#/teams' : `${SITE}#/team/${esc(id)}`,
  player: id => sample ? SITE + '#/stats' : `${SITE}#/player/${esc(id)}`,
};
export const newsImg = (n, cls = '') => `<span class="im ${cls}">${n?.image ? `<img src="${esc(n.image)}" alt="" onerror="this.remove()">` : ''}</span>`;

async function live() {
  const t = today(), seasons = await api.seasons();
  const s = (seasons.find(x => x.start_date <= t && x.career === '1') || seasons[0]).season_id;
  const [bar, st, sk, gl] = await Promise.all([api.scorebar(), api.standings(s), api.skaters(s), api.goalies(s)]);
  if (!st?.length) throw new Error('empty standings');
  return { games: (bar || []).map(G), st, sk, gl };
}

function fake() {
  const T = { North: 'Maine Mariners|MNE,Adirondack Thunder|ADK,Wheeling Nailers|WHL,Reading Royals|REA,Worcester Railers|WOR,Trois-Rivières Lions|TR,Norfolk Admirals|NOR', South: 'South Carolina Stingrays|SC,Florida Everblades|FLA,Atlanta Gladiators|ATL,Jacksonville Icemen|JAX,Orlando Solar Bears|ORL,Savannah Ghost Pirates|SAV,Greenville Swamp Rabbits|GVL', Central: 'Toledo Walleye|TOL,Fort Wayne Komets|FW,Kalamazoo Wings|KAL,Indy Fuel|IND,Cincinnati Cyclones|CIN,Bloomington Bison|BLM', Mountain: 'Kansas City Mavericks|KC,Idaho Steelheads|IDH,Wichita Thunder|WIC,Tahoe Knight Monsters|TAH,Tulsa Oilers|TUL,Rapid City Rush|RC,Allen Americans|ALN' };
  const st = Object.entries(T).flatMap(([d, l], k) => l.split(',').map((x, i) => {
    const [name, code] = x.split('|'), gp = 28 + (i + k) % 3, ot = 1 + (i * 2 + k) % 4, w = 21 - i * 2 - k % 2, lo = gp - w - ot;
    return { name, team_code: code, team_id: code, divisname: d, games_played: gp, wins: w, losses: lo, ot_losses: ot, shootout_losses: 0, points: w * 2 + ot, percentage: (w * 2 + ot) / gp / 2, streak_wl: ['W4', 'W2', 'L1', 'W1', 'L2', 'L3', 'L5'][i], goals_for: 104 - i * 6, goals_against: 72 + i * 5 };
  }));
  const by = c => st.find(r => r.team_code === c), t = today();
  const g = (id, day, v, h, vg, hg, stt, text, hour) => ({ id, date: shift(t, day), iso: `${shift(t, day)}T${hour || 19}:05:00`, h, v, hn: by(h).name, vn: by(v).name, hc: h, vc: v, hg, vg, st: stt, text, venue: `${city(by(h).name)} arena`, clock: stt === '2' ? text : '' });
  const games = [g(1, -1, 'ORL', 'FLA', 1, 4, '4', 'Final'), g(2, -1, 'TOL', 'FW', 3, 2, '4', 'Final OT'), g(3, -1, 'WIC', 'TUL', 5, 3, '4', 'Final'), g(4, -1, 'REA', 'WOR', 0, 2, '4', 'Final'),
    g(5, 0, 'SC', 'SAV', 3, 2, '2', '8:14 · 3rd'), g(6, 0, 'ADK', 'MNE', 1, 1, '2', '12:40 · 2nd'), g(7, 0, 'KAL', 'IND', 0, 0, '1', '', 19), g(8, 0, 'CIN', 'BLM', 0, 0, '1', '', 20), g(9, 0, 'KC', 'IDH', 0, 0, '1', '', 21),
    g(10, 1, 'FLA', 'JAX', 0, 0, '1', ''), g(11, 1, 'WHL', 'NOR', 0, 0, '1', ''), g(12, 1, 'TAH', 'RC', 0, 0, '1', '')];
  const P = 'Sam Alder,Theo Birch,Max Cedar,Leo Dunmore,Eli Eastman,Noah Fairley,Owen Gable,Jack Harlow'.split(','), C = ['KC', 'SC', 'TOL', 'MNE', 'FLA', 'IDH', 'ADK', 'FW'];
  const sk = P.map((name, i) => ({ name, player_id: 's' + i, team_code: C[i], team_id: C[i], games_played: 29, goals: [19, 14, 17, 12, 15, 9, 13, 8][i], assists: [22, 25, 19, 23, 17, 22, 15, 19][i], plus_minus: 18 - i * 2 })).map(p => ({ ...p, points: p.goals + p.assists }));
  const gl = 'Ben Irving,Cal Jarvis,Finn Keller,Hugo Linden,Ian Marsh'.split(',').map((name, i) => ({ name, player_id: 'g' + i, team_code: C[i], team_id: C[i], games_played: 18, wins: 14 - i, save_percentage: (.934 - i * .004).toFixed(3), goals_against_average: (1.88 + i * .13).toFixed(2), shutouts: 4 - (i >> 1) }));
  return { games, st, sk, gl };
}

export async function load() {
  const news = fetch('../data/news.json').then(r => r.json()).then(d => d.items || []).catch(() => []);
  let d;
  try {
    if (new URLSearchParams(location.search).has('sample')) throw new Error('sample requested');
    d = await Promise.race([live(), new Promise((_, no) => setTimeout(() => no(new Error('Feed too slow')), 15000))]);
  } catch (e) { console.warn('Mock-up is using sample data:', e.message); sample = true; d = fake(); }
  d.news = await news; d.sample = sample; d.today = today();
  d.team = Object.fromEntries(d.st.map(r => [r.team_id, r]));
  for (const p of [...d.sk, ...d.gl]) { p.tn = d.team[p.team_id]?.name || p.team_name || ''; p.team_code ||= d.team[p.team_id]?.team_code || ''; }
  for (const r of d.st) r.streak_wl = String(r.streak_wl || '').replace(/^(\d+)([A-Z]+)$/, '$2$1');
  const ord = (a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage);
  d.divs = [...new Set(d.st.map(r => r.divisname))].map(n => ({ n, short: n.replace(/ division/i, ''), rows: d.st.filter(r => r.divisname === n).sort(ord) }));
  d.dates = [...new Set(d.games.map(g => g.date))].sort();
  d.focus = d.dates.includes(d.today) ? d.today : d.dates.find(x => x > d.today) || d.dates.at(-1);
  d.prev = d.dates.filter(x => x < d.focus).at(-1);
  d.on = day => d.games.filter(g => g.date === day);
  d.dayName = x => x === d.today ? 'Today' : dstr(x);
  // Featured game: live first, then the pairing with the most standings points.
  const w = g => (isLive(g) ? 1000 : isFinal(g) ? 0 : 500) + num(d.team[g.h]?.points) + num(d.team[g.v]?.points);
  d.feature = d.on(d.focus).slice().sort((a, b) => w(b) - w(a))[0];
  const most = Math.max(0, ...d.gl.map(g => num(g.games_played))), q = d.gl.filter(g => num(g.games_played) >= Math.max(1, most * .3));
  d.top = (k, n = 5) => { const low = k === 'goals_against_average', goalie = /average|save|wins|shut/.test(k); return (goalie ? (/average|save/.test(k) ? q : d.gl) : d.sk).slice().sort((a, b) => (low ? 1 : -1) * (num(a[k]) - num(b[k]))).slice(0, n); };
  // Real stories ahead of the daily round-ups.
  const dull = /transactions|echl today|notebook|fine|of the week - /i;
  d.stories = [...d.news.filter(n => !dull.test(n.title)), ...d.news.filter(n => dull.test(n.title))];
  document.body.insertAdjacentHTML('beforeend', `<p class="mocknote">${d.sample ? '<b>Sample numbers.</b> The live feed could not be reached, so scores, players and standings here are invented. ' : ''}Homepage mock-up. Unofficial and fan-made, not affiliated with the ECHL. Headlines link to echl.com. <a href="./">See all four options</a></p>`);
  document.body.classList.remove('wait');
  return d;
}
export const brand = '<a class="brand" href="../index.html">Hockey <b>Explorer</b></a>';
export const links = l => l.map(([t, h]) => `<a href="${SITE}#/${h}">${t}</a>`).join('');
export const NAV = [['Scores', 'scores'], ['Schedule', 'schedule'], ['Standings', 'standings'], ['Stats', 'stats'], ['News', 'news'], ['Teams', 'teams'], ['Players', 'compare'], ['Playoffs', 'playoffs']];
