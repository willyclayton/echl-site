// Homepage: the day's games as a swipeable row, top stories, team picker with playoff race, highlights and stat leaders.
import { api } from './api.js?v=7';
import { esc, num, logo, photo, today, dstr, tstr, G, isFinal, isLive, started, fav } from './ui.js?v=7';

const $ = s => document.querySelector(s);
// Approximate team colours, matched on the start of the team name. All dark enough for white text.
const COLORS = { Adirondack: '#b3202c', Allen: '#b01c2e', Atlanta: '#1d3f94', Bloomington: '#5d2d86', Cincinnati: '#b5122b', Florida: '#1f5c3a', 'Fort Wayne': '#c04a12', Greensboro: '#1c5f8a', Greenville: '#c04a12', Idaho: '#0e5c4a', Indy: '#a5182b', Iowa: '#a5341b', Jacksonville: '#174a7c', Kalamazoo: '#a01f30', 'Kansas City': '#a84a10', Maine: '#1c4a34', 'New Mexico': '#9a5412', Norfolk: '#1b3f73', Orlando: '#4b2e83', 'Rapid City': '#a3271f', Reading: '#57308c', Savannah: '#20634a', 'South Carolina': '#1b3f7f', Tahoe: '#1f5b75', Toledo: '#176046', Trenton: '#8d2332', Trois: '#1f4f9e', Tulsa: '#1f3b73', Utah: '#28527a', Wheeling: '#8a6410', Wichita: '#1d5a9c', Worcester: '#1a6a6a' };
const color = n => COLORS[Object.keys(COLORS).find(k => (n || '').startsWith(k))] || '#33475f';
const TWO = ['Swamp Rabbits', 'Ghost Pirates', 'Knight Monsters', 'Solar Bears'];
const nick = n => TWO.find(x => (n || '').endsWith(x)) || (n || '').split(' ').at(-1);
const city = n => (n || '').slice(0, -nick(n).length).trim();
const rec = r => `${r.wins}-${r.losses}-${num(r.ot_losses) + num(r.shootout_losses)}`;
const streak = s => String(s || '-').replace(/^(\d+)([A-Z]+)$/, '$2$1');
const has = (g, t) => g.h == t || g.v == t;
const day = x => x === today() ? 'Today' : dstr(x);

// Logos fall back to a coloured badge with the team code if the image can't load.
const badge = (code, name) => `<span class="lg bdg" style="background:${color(name)}">${esc(code)}</span>`;
const mark = (id, code, name) => `<span class="lg"><img src="${logo(esc(id))}" alt="" data-badge="${esc(badge(code, name))}"></span>`;
addEventListener('error', e => { const b = e.target?.dataset?.badge; if (b) e.target.parentElement.outerHTML = b; }, true);

const im = n => `<span class="im">${n.image ? `<img loading="lazy" src="${esc(n.image)}" alt="" onerror="this.remove()">` : ''}</span>`;
const out = n => `href="${esc(n.url)}" target="_blank" rel="noopener"`;
const card = n => `<a class="nc" ${out(n)}>${im(n)}<b>${esc(n.title)}</b><small>${dstr(n.date)}</small></a>`;
const li = n => `<a class="li" ${out(n)}>${im(n)}<span><b>${esc(n.title)}</b><small>${dstr(n.date)}</small></span></a>`;
const h = (t, u) => `<h2><a href="#/${u}">${t}</a></h2>`;
const LEADERS = [['points', 'Points'], ['goals', 'Goals'], ['assists', 'Assists'], ['save_percentage', 'Save %']];

export async function home(c, { season, onPick }) {
  const [bar, st, sk, gl, nw] = await Promise.all([api.scorebar(), api.standings(season), api.skaters(season), api.goalies(season), api.news()]);
  let games = (bar || []).map(G), tab = 'points', slideKey = null, slides = [];
  const teams = Object.fromEntries(st.map(r => [r.team_id, r]));
  const order = (a, b) => num(b.points) - num(a.points) || num(b.percentage) - num(a.percentage);
  const leader = st.slice().sort(order)[0];
  const mine = () => teams[fav()] ? fav() : '';   // the followed team, if it played this season
  const shown = () => mine() || leader?.team_id;  // otherwise show the league leader

  /* News, with real stories ahead of the daily round-ups */
  const news = nw?.items || [], is = re => news.filter(n => re.test(n.title));
  const dull = /transactions|echl today|notebook|fine|of the week - /i;
  const stories = [...news.filter(n => !dull.test(n.title)), ...news.filter(n => dull.test(n.title))];
  // Award and debut graphics have lettering baked in, so lead with a plain photo when there is one.
  const lead = stories.find(n => !dull.test(n.title) && !/named|debut/i.test(n.title)) || stories[0], rest = stories.filter(n => n !== lead);
  const watch = is(/goals of the week|saves of the week|plays of/i).slice(0, 4), spot = is(/named|debut|persistence/i).slice(0, 7);
  const col = (t, re, u) => { const l = is(re).slice(0, 4); return l.length ? `<div>${h(t, u)}${l.map(li).join('')}</div>` : ''; };

  c.html(`<div class="hm"><h1 class="sr">ECHL scores, news and standings</h1><div id="hmGame"></div>
    ${lead ? `<div class="wrap two"><div><a class="big" ${out(lead)}>${im(lead)}<div class="cap"><h2>${esc(lead.title)}</h2><p>${dstr(lead.date)}</p></div></a><div class="r3">${rest.slice(0, 3).map(card).join('')}</div></div>
      <div class="ts"><h2>Top Stories</h2>${rest.slice(3, 13).map(n => `<a ${out(n)}>${esc(n.title)}</a>`).join('')}<a class="more" href="#/news">All news</a></div></div>` : ''}
    ${st.length ? `<section class="team"><div class="wrap"><h2>Pick your team</h2></div><div class="pick" role="group" aria-label="Pick your team">${st.slice().sort((a, b) => a.name.localeCompare(b.name)).map(r => `<button data-t="${esc(r.team_id)}" aria-label="${esc(r.name)}" title="${esc(r.name)}">${mark(r.team_id, r.team_code, r.name)}</button>`).join('')}</div><div class="band"><div class="wrap" id="hmTeam"></div></div></section>` : ''}
    <div class="wrap">
    ${watch.length ? `<section>${h('Must Watch', 'news')}<div class="r4 play">${watch.map(card).join('')}</div></section>` : ''}
    ${spot.length ? `<section><h2>Spotlight</h2><div class="spot">${spot.map(n => `<a ${out(n)}>${im(n)}<span class="cap">${esc(n.title)}<small>${dstr(n.date)}</small></span></a>`).join('')}</div></section>` : ''}
    <section class="two"><div class="cols">${col('Division Notebooks', /notebook/i, 'news')}${col('Transactions', /transactions/i, 'transactions')}</div>
      <div class="ldrs"><h2>Stat Leaders</h2><div id="hmTabs"></div><div id="hmLead"></div><a class="all" href="#/stats">See all stats</a></div></section>
    </div></div>`);
  document.title = 'Hockey Explorer — unofficial ECHL scores, stats & standings';

  // Only touch the page when something changed, so refreshes don't disturb clicks or focus.
  const put = (sel, html) => { const el = $(sel); if (el && el._html !== html) { el._html = html; el.innerHTML = html; } };

  const side = (g, k) => { const n = g[k + 'n'], r = teams[g[k]]; return `<div class="side ${k}" style="--t:${color(n)}">${mark(g[k], g[k + 'c'], n)}<div><p>${esc(city(n))}</p><h2>${esc(nick(n))}</h2><p>${r ? `${rec(r)}, ${r.points} points` : ''}</p></div>${started(g) ? `<span class="n">${g[k + 'g']}</span>` : ''}</div>`; };
  const drawGame = () => {
    const dates = [...new Set(games.map(g => g.date))].sort(), t = today(), focus = dates.includes(t) ? t : dates.find(d => d > t) || dates.at(-1), on = games.filter(g => g.date === focus);
    // The followed team's game first; otherwise live, then upcoming, then the most standings points.
    const w = g => (mine() && has(g, mine()) ? 5000 : 0) + (isLive(g) ? 1000 : isFinal(g) ? 0 : 500) + num(teams[g.h]?.points) + num(teams[g.v]?.points);
    // Keep the order steady while the page is open, so a score refresh never moves the game being viewed.
    const key = focus + mine() + on.map(g => g.id).sort().join(), box = $('#hmGame');
    if (key !== slideKey) {
      slideKey = key; slides = on.sort((a, b) => w(b) - w(a)).map(g => g.id);
      box.innerHTML = slides.length ? `<div class="fgs" tabindex="0" role="group" aria-label="${esc(day(focus))}'s games">${slides.map(id => `<div class="fg" id="fg${esc(id)}"></div>`).join('')}</div>${slides.length > 1 ? `<button class="ar l" aria-label="Previous game">‹</button><button class="ar r" aria-label="Next game">›</button><div class="dots">${slides.map(id => { const g = on.find(x => x.id === id); return `<button aria-label="${esc(nick(g.vn))} at ${esc(nick(g.hn))}"></button>`; }).join('')}</div>` : ''}` : '';
      const track = $('.fgs'), dots = [...box.querySelectorAll('.dots button')];
      if (track) {
        const at = () => Math.round(track.scrollLeft / track.clientWidth), n = slides.length;
        const go = k => track.scrollTo({ left: (k + n) % n * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        const sync = () => dots.forEach((d, k) => d.setAttribute('aria-current', k === at()));
        track.onscroll = sync; sync();
        track.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && e.target === track) { e.preventDefault(); go(at() + d); } };
        dots.forEach((d, k) => { d.onclick = () => go(k); });
        if (n > 1) { $('.ar.l').onclick = () => go(at() - 1); $('.ar.r').onclick = () => go(at() + 1); }
      }
    }
    for (const f of on) put('#fg' + f.id, `${side(f, 'v')}${side(f, 'h')}<div class="mid">${started(f) ? `${day(f.date)}, ${isLive(f) ? 'Live, ' : ''}${esc(isLive(f) ? f.clock || f.text : f.text)}` : `${day(f.date)}<b>${tstr(f.iso)}</b>`}</div><a class="cta" href="#/game/${esc(f.id)}">Open game</a>`);
  };
  const drawTeam = () => {
    const me = shown(), r = teams[me]; if (!r) return;
    const div = st.filter(x => x.divisname === r.divisname).sort(order), short = r.divisname.replace(/ division/i, ''), pos = div.indexOf(r) + 1;
    const edge = div[pos <= 4 ? 4 : 3], gap = edge ? Math.abs(num(r.points) - num(edge.points)) : 0, max = num(div[0].points) || 1;
    const all = games.filter(g => has(g, me)), list = [...all.filter(isFinal).slice(-1), ...all.filter(g => !isFinal(g)).slice(0, 2)];
    $('.hm').style.setProperty('--c', color(r.name));
    document.querySelectorAll('.pick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t == me));
    put('#hmTeam', `<div><a class="id" href="#/team/${esc(me)}">${mark(me, r.team_code, r.name)}<div><h2>${esc(r.name)}</h2>${['', '1st', '2nd', '3rd'][pos] || pos + 'th'} in the ${esc(short)}, ${gap} point${gap === 1 ? '' : 's'} ${pos <= 4 ? 'clear of' : 'behind'} the playoff line</div></a>
      <div class="facts"><span><b>${rec(r)}</b>record</span><span><b>${r.points}</b>points</span><span><b>${esc(streak(r.streak_wl))}</b>streak</span></div>
      ${list.map(g => { const at = g.h != me, k = at ? 'h' : 'v', a = at ? g.vg : g.hg, b = at ? g.hg : g.vg; return `<a class="gm" href="#/game/${esc(g.id)}">${mark(g[k], g[k + 'c'], g[k + 'n'])}<span>${at ? 'at' : 'vs'} ${esc(g[k + 'n'])}<small>${dstr(g.date)}</small></span><b>${isLive(g) ? `Live ${a}-${b}` : started(g) ? `${a > b ? 'Won' : 'Lost'} ${a}-${b}` : tstr(g.iso)}</b></a>`; }).join('') || '<p class="gm">No games in the next few days.</p>'}</div>
      <div class="race"><h2>The ${esc(short)} playoff race</h2>${div.map((x, i) => `<a class="${x === r ? 'me' : ''} ${i === 3 ? 'cut' : ''}" href="#/team/${esc(x.team_id)}">${mark(x.team_id, x.team_code, x.name)}${esc(nick(x.name))}<i style="width:${num(x.points) / max * 100}%"></i><b>${x.points}</b></a>`).join('')}<p>Points. The top four, above the dashed line, make the playoffs. <a class="full" href="#/standings">Full standings</a></p></div>`);
  };
  const most = Math.max(0, ...gl.map(g => num(g.games_played))), regulars = gl.filter(g => num(g.games_played) >= Math.max(1, most * .3));
  const drawLeaders = () => {
    const [p, ...r] = (tab === 'save_percentage' ? regulars : sk).slice().sort((a, b) => num(b[tab]) - num(a[tab])).slice(0, 5), code = x => esc(teams[x.team_id]?.team_code || x.team_code || '');
    put('#hmTabs', LEADERS.map(([k, l]) => `<button data-k="${k}">${l}</button>`).join(''));
    document.querySelectorAll('#hmTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === tab));
    put('#hmLead', p ? `<a class="one" href="#/player/${esc(p.player_id)}"><span class="face">${photo(p.player_id)}</span><span><b>${esc(p[tab])}</b>${esc(p.name)}, ${code(p)}</span></a>${r.map(x => `<a class="ln1" href="#/player/${esc(x.player_id)}"><span>${esc(x.name)}, ${code(x)}</span><strong>${esc(x[tab])}</strong></a>`).join('')}` : '<p>No stats yet.</p>');
  };
  drawGame(); drawTeam(); drawLeaders();

  $('#hmTabs').onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.k; drawLeaders(); } };
  const pick = $('.pick');
  if (pick) {
    pick.onclick = e => { const b = e.target.closest('button'); if (!b) return; localStorage.setItem('fav', b.dataset.t); drawGame(); drawTeam(); onPick(); };
    const on = $('.pick [aria-pressed=true]'); if (on) pick.scrollLeft = on.offsetLeft - innerWidth / 2;
  }
  c.every(30, async () => { const b = await api.scorebar().catch(() => null); if (!b || !c.alive()) return; games = b.map(G); drawGame(); drawTeam(); });
}
