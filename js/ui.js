export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
export const logo = id => `https://assets.leaguestat.com/echl/logos/${id}.png`;
const NOPHOTO = 'https://lscluster.hockeytech.com/img/nophoto.png';
export const photo = (id, cls = '') => `<img class="${cls}" loading="lazy" src="https://assets.leaguestat.com/echl/120x160/${esc(id)}.jpg" onerror="this.onerror=null;this.src='${NOPHOTO}'" alt="">`;
export const tm = (id, name) => `<a class="tm" href="#/team/${esc(id)}"><img loading="lazy" src="${logo(esc(id))}" alt="">${esc(name)}</a>`;
export const pl = (id, name) => `<a href="#/player/${esc(id)}">${esc(name)}</a>`;
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const dstr = (ymd, o = { weekday: 'short', month: 'short', day: 'numeric' }) => ymd ? new Date(ymd + 'T12:00:00').toLocaleDateString(undefined, o) : '';
export const tstr = iso => iso ? new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }) : '';
// start time as a number, so games in different time zones sort correctly
export const when = g => g.iso ? new Date(g.iso).getTime() : new Date(g.date + 'T12:00:00').getTime();
// the feed writes records as W-L-OTL-SOL; show them as W-L-OTL everywhere
export const rec3 = s => { const p = String(s ?? '').split('-').map(Number); return p.length === 4 && !p.some(isNaN) ? `${p[0]}-${p[1]}-${p[2] + p[3]}` : String(s ?? ''); };
export const shift = (ymd, n) => { const d = new Date(ymd + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const pct = (a, b) => b ? (a / b * 100).toFixed(1) : '0.0';

// Normalise schedule + scorebar rows to one game shape.
export const G = g => g.ID ? {
  id: g.ID, date: g.Date, iso: g.GameDateISO8601, h: g.HomeID, v: g.VisitorID, hn: g.HomeLongName, vn: g.VisitorLongName, hc: g.HomeCode, vc: g.VisitorCode,
  hg: num(g.HomeGoals), vg: num(g.VisitorGoals), st: g.GameStatus, text: g.GameStatusString, venue: g.venue_name,
  clock: g.GameStatus === '2' ? `${g.Intermission === '1' ? 'INT' : g.GameClock} · ${g.PeriodNameLong}` : ''
} : {
  id: g.game_id, date: g.date_played, iso: g.GameDateISO8601, h: g.home_team, v: g.visiting_team, hn: g.home_team_name, vn: g.visiting_team_name, hc: g.home_team_code, vc: g.visiting_team_code,
  hg: num(g.home_goal_count), vg: num(g.visiting_goal_count), st: g.status, text: g.game_status, venue: g.venue_name, att: num(g.attendance), clock: ''
};
export const isFinal = g => g.st === '4' || g.st === '3';
export const isLive = g => g.st === '2';
export const started = g => g.st !== '1';
export const statusText = g => isLive(g) ? `● LIVE ${g.clock || g.text}` : started(g) ? g.text : tstr(g.iso);
// W / L / O (overtime or shootout loss) from a team's point of view
export const result = (g, t) => { const me = g.h == t ? g.hg : g.vg, op = g.h == t ? g.vg : g.hg; return me > op ? 'W' : /OT|SO/i.test(g.text) ? 'O' : 'L'; };

export const fav = () => localStorage.getItem('fav') || '';
// opts.date === false hides the date; opts.rec is {teamId: '25-5-0'}
export function gameCard(g, opts) {
  const o = typeof opts === 'object' ? opts : {}, r = id => o.rec?.[id] ? ` <small>${esc(o.rec[id])}</small>` : '';
  const s = started(g), hw = s && g.hg > g.vg, vw = s && g.vg > g.hg;
  return `<a class="game ${isLive(g) ? 'live' : ''} ${fav() && (g.h == fav() || g.v == fav()) ? 'fav' : ''}" href="#/game/${g.id}">
    <div class="st"><span>${esc(statusText(g))}</span>${o.date === false ? '' : `<span>${dstr(g.date)}</span>`}</div>
    <div class="row ${isFinal(g) && !vw ? 'lose' : ''}"><img src="${logo(g.v)}" alt=""><span>${esc(g.vn)}${r(g.v)}</span><b>${s ? g.vg : ''}</b></div>
    <div class="row ${isFinal(g) && !hw ? 'lose' : ''}"><img src="${logo(g.h)}" alt=""><span>${esc(g.hn)}${r(g.h)}</span><b>${s ? g.hg : ''}</b></div>
    <div class="ft"><div data-sc="${g.id}"></div>${esc(g.venue || '')}${g.att ? ` · ${g.att.toLocaleString()} fans` : ''}</div></a>`;
}

/* Sortable, paged table. cols: {k,label,title,l,fmt(row,i),val(row),asc} */
export function mountTable(el, cfg) {
  let { cols, rows, sort, dir, page = 50, rank = false, href, rowCls, tools = false, name = 'table' } = cfg;
  let last = [];
  let shown = page;
  const col = k => cols.find(c => c.k === k);
  const val = (c, r) => c.val ? c.val(r) : r[c.k];
  function draw() {
    let rs = rows.slice();
    const c = sort && col(sort);
    if (c) {
      const m = dir === 'asc' ? 1 : -1;
      rs.sort((a, b) => { let x = val(c, a), y = val(c, b); if (c.l) return m * String(x).localeCompare(String(y)); return m * (num(x) - num(y)); });
    }
    last = rs;
    el.innerHTML = `<div class="tw"><table><thead><tr>${rank ? '<th>#</th>' : ''}${cols.map((c, j) => `<th class="s ${c.l ? 'l' : ''} ${j ? '' : 'stk'} ${sort === c.k ? dir : ''}" data-k="${c.k}" title="${esc(c.title || '')}">${c.label}</th>`).join('')}</tr></thead>
      <tbody>${rs.slice(0, shown).map((r, i) => `<tr class="${href ? 'click' : ''} ${rowCls ? rowCls(r, i, sort) : ''}" ${href ? `data-href="${href(r)}"` : ''}>${rank ? `<td class="mute">${i + 1}</td>` : ''}${cols.map((c, j) => `<td class="${c.l ? 'l' : 'num'} ${j ? '' : 'stk'} ${sort === c.k ? 'sorted' : ''}">${c.fmt ? c.fmt(r, i) : esc(r[c.k])}</td>`).join('')}</tr>`).join('') || `<tr><td class="l mute" colspan="99">Nothing to show.</td></tr>`}</tbody></table></div>
      ${rs.length > shown ? `<div style="padding:10px;text-align:center"><button data-more>Show more (${rs.length - shown} left)</button></div>` : ''}
      ${tools ? `<div class="ttools"><button data-csv>Download CSV</button><details><summary>Glossary</summary><div class="gloss">${cols.filter(c => c.title).map(c => `<span><b>${c.label}</b> ${esc(c.title)}</span>`).join('')}</div></details><span class="mute small swipe">Swipe the table sideways for more columns</span></div>` : ''}`;
    const tw = el.querySelector('.tw'), upd = () => el.classList.toggle('more', tw.scrollWidth - tw.clientWidth - tw.scrollLeft > 4);
    el.classList.add('twc'); tw.onscroll = upd; upd();
  }
  const csv = () => { const text = h => String(h ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), q = v => `"${text(v).replace(/"/g, '""')}"`;
    const out = [cols.map(c => q(c.label)).join(','), ...last.map((r, i) => cols.map(c => q(c.fmt ? c.fmt(r, i) : r[c.k])).join(','))].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([out], { type: 'text/csv' })); a.download = name + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  el.onclick = e => {
    const th = e.target.closest('th.s'), more = e.target.closest('[data-more]'), tr = e.target.closest('tr[data-href]');
    if (e.target.closest('[data-csv]')) return csv();
    if (th) { const k = th.dataset.k, c = col(k); if (sort === k) dir = dir === 'asc' ? 'desc' : 'asc'; else { sort = k; dir = c.l || c.asc ? 'asc' : 'desc'; } draw(); }
    else if (more) { shown += page * 2; draw(); }
    else if (tr && !e.target.closest('a')) location.hash = tr.dataset.href;
  };
  draw();
  return { set(r) { rows = r; shown = page; draw(); } };
}

/* Bar + cumulative line chart over a sequence of games. pts: [{v, tip, href}] */
export function seqChart(pts, { h = 150, line = true, color = 'var(--acc)' } = {}) {
  if (!pts.length) return '<div class="empty">No games yet.</div>';
  const W = 800, pad = 22, padR = line ? 64 : 22, n = pts.length, bw = (W - pad - padR) / n, top = 12, foot = 10;
  let cum = 0; const vals = pts.map(p => p.v), cums = vals.map(v => cum += v);
  // the zero line sits where the data needs it, so there is no dead space above or below
  const up = Math.max(1, ...vals), down = Math.max(0, ...vals.map(v => -v)), room = h - top - foot, neg = down > 0;
  const scale = room / (up + down), base = top + up * scale;
  const cs = Math.min((base - top) / Math.max(1, ...cums), cums.some(c => c < 0) ? (h - foot - base) / Math.max(...cums.map(c => -c)) : Infinity);
  const bars = pts.map((p, i) => { const bh = Math.abs(p.v) * scale; return `<a href="${p.href || 'javascript:void 0'}"><rect data-tip="${esc(p.tip)}" x="${pad + i * bw + 1}" y="${p.v >= 0 ? base - bh : base}" width="${Math.max(1, bw - 2)}" height="${Math.max(bh, 1.5)}" rx="1.5" fill="${p.v < 0 ? 'var(--bad)' : p.color || color}" opacity=".85"/><rect data-tip="${esc(p.tip)}" x="${pad + i * bw}" y="0" width="${bw}" height="${h}" fill="transparent"/></a>`; }).join('');
  const path = cums.map((c, i) => `${i ? 'L' : 'M'}${(pad + i * bw + bw / 2).toFixed(1)},${(base - c * cs).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto"><line x1="${pad}" x2="${W - padR}" y1="${base}" y2="${base}" stroke="var(--line)"/>${bars}${line ? `<path d="${path}" fill="none" stroke="var(--text)" stroke-width="2" pointer-events="none"/><text x="${W - padR + 4}" y="${(base - cum * cs + 5).toFixed(1)}" style="font-size:15px;font-weight:700;fill:var(--text)">${cum > 0 && neg ? '+' : ''}${Math.round(cum * 100) / 100}</text>` : ''}</svg>`;
}

/* Scatter plot. pts: [{x,y,tip,href,color}] */
export function scatter(pts, { xl = '', yl = '', h = 320 } = {}) {
  const W = 800, p = 34, mx = Math.max(1, ...pts.map(q => q.x)), my = Math.max(1, ...pts.map(q => q.y));
  const X = x => p + x / mx * (W - p * 2), Y = y => h - p - y / my * (h - p * 2);
  const ticks = (m, f) => [0, .25, .5, .75, 1].map(t => f(Math.round(m * t))).join('');
  return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto">
    ${ticks(mx, v => `<text x="${X(v)}" y="${h - p + 14}" text-anchor="middle">${v}</text>`)}${ticks(my, v => `<text x="${p - 6}" y="${Y(v) + 3}" text-anchor="end">${v}</text><line x1="${p}" x2="${W - p}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-dasharray="2 4"/>`)}
    <text x="${W / 2}" y="${h - 4}" text-anchor="middle">${xl}</text><text x="10" y="12">${yl}</text>
    ${pts.map(q => `<a href="${q.href}"><circle data-tip="${esc(q.tip)}" cx="${X(q.x).toFixed(1)}" cy="${Y(q.y).toFixed(1)}" r="4" fill="${q.color || 'var(--acc)'}" opacity=".55"/></a>`).join('')}</svg>`;
}

// global tooltip for [data-tip]
const tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; document.body.appendChild(tip);
document.addEventListener('mousemove', e => {
  const t = e.target.closest?.('[data-tip]');
  if (!t) { tip.hidden = true; return; }
  tip.textContent = t.dataset.tip; tip.hidden = false;
  tip.style.left = Math.min(e.clientX + 12, innerWidth - 270) + 'px'; tip.style.top = e.clientY + 14 + 'px';
});
export const hideTip = () => { tip.hidden = true; };

const ALLOWED = new Set(['UL', 'OL', 'LI', 'P', 'BR', 'B', 'STRONG', 'I', 'EM']);
export function safeHtml(html) {
  const doc = new DOMParser().parseFromString(html || '', 'text/html');
  const walk = n => [...n.childNodes].map(c => c.nodeType === 3 ? esc(c.textContent) : c.nodeType === 1 && !['SCRIPT', 'STYLE'].includes(c.tagName) ? (ALLOWED.has(c.tagName) ? `<${c.tagName.toLowerCase()}>${walk(c)}</${c.tagName.toLowerCase()}>` : walk(c)) : '').join('');
  return walk(doc.body);
}
// hide images that fail to load (missing logo) instead of showing a broken icon
document.addEventListener('error', e => { const t = e.target; if (t.tagName === 'IMG' && !t.getAttribute('onerror')) t.style.visibility = 'hidden'; }, true);

export const storyCard = n => `<a class="story" href="${esc(n.url)}" target="_blank" rel="noopener"><div class="im">${n.image ? `<img loading="lazy" src="${esc(n.image)}" alt="">` : ''}</div><div class="bd"><div class="dt">${dstr(n.date, { weekday: 'long', month: 'long', day: 'numeric' })}</div><div class="tt">${esc(n.title)}</div><span class="btn">Read story on echl.com ↗</span></div></a>`;

export const PAL = ['#002d72', '#c8102e', '#1a9b5f', '#e08a1e', '#7b3fb3', '#0a9bb5', '#5a6474', '#b5127a', '#6b8e23', '#444'];
/* Step-line race chart. series: [{name, code, color, href, pts:[{t,y}]}] */
export function raceChart(series, { h = 340 } = {}) {
  const all = series.flatMap(s => s.pts); if (!all.length) return '<div class="empty">No games played yet.</div>';
  const W = 800, pl = 30, pr = 48, pt = 10, pb = 22, t0 = Math.min(...all.map(p => p.t)), t1 = Math.max(...all.map(p => p.t)), my = Math.max(1, ...all.map(p => p.y));
  const X = t => pl + (t - t0) / ((t1 - t0) || 1) * (W - pl - pr), Y = y => h - pb - y / my * (h - pt - pb);
  const labels = series.map(s => ({ s, y: Y(s.pts.at(-1)?.y || 0) })).sort((a, b) => a.y - b.y);
  labels.forEach((l, i) => { if (i && l.y - labels[i - 1].y < 11) l.y = labels[i - 1].y + 11; });
  return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto">
    ${[0, .25, .5, .75, 1].map(f => { const v = Math.round(my * f); return `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl - 5}" y="${Y(v) + 3}" text-anchor="end">${v}</text>`; }).join('')}
    ${[0, .25, .5, .75, 1].map(f => { const t = t0 + (t1 - t0) * f; return `<text x="${X(t)}" y="${h - 6}" text-anchor="middle">${new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</text>`; }).join('')}
    ${series.map(s => `<a href="${s.href}"><path class="ln" data-tip="${esc(`${s.name} — ${s.pts.at(-1)?.y || 0} pts in ${s.pts.length} GP`)}" d="M${X(t0)},${Y(0)}${s.pts.map(p => `H${X(p.t).toFixed(1)}V${Y(p.y).toFixed(1)}`).join('')}" fill="none" stroke="${s.color}" stroke-width="2.2"/></a>`).join('')}
    ${labels.map(l => `<text x="${W - pr + 5}" y="${l.y + 3}" style="fill:${l.s.color};font-weight:700">${esc(l.s.code)}</text>`).join('')}</svg>`;
}
/* Cumulative shots through a game with goal markers. */
export function flowChart(events, { H, V, name }) {
  const sec = e => { const [m, s] = String(e.time_formatted || e.time || '0:00').split(':').map(Number); return (num(e.period_id) - 1) * 1200 + (m || 0) * 60 + (s || 0); };
  const ev = events.filter(e => (e.event === 'shot' && !e.game_goal_id) || e.event === 'goal').map(e => ({ t: sec(e), home: e.home === '1', goal: e.event === 'goal', e })).sort((a, b) => a.t - b.t);
  const W = 800, h = 220, pl = 28, pr = 64, pb = 20, T = Math.max(3600, ...ev.map(e => e.t)), cnt = { true: 0, false: 0 }, path = { true: '', false: '' }, dots = [];
  const my = Math.max(1, ev.filter(e => e.home).length, ev.filter(e => !e.home).length), X = t => pl + t / T * (W - pl - pr), Y = y => h - pb - y / my * (h - pb - 10);
  for (const e of ev) { const n = ++cnt[e.home]; path[e.home] += `H${X(e.t).toFixed(1)}V${Y(n).toFixed(1)}`; if (e.goal) dots.push(`<circle data-tip="${esc(`GOAL ${e.home ? H.code : V.code} — ${name(e.e) || ''} · P${e.e.period_id} ${e.e.time_formatted || e.e.time}`)}" cx="${X(e.t)}" cy="${Y(n)}" r="6" fill="${e.home ? 'var(--acc)' : 'var(--away)'}" stroke="#fff" stroke-width="2"/>`); }
  const per = []; for (let t = 0, i = 1; t < T; t += 1200, i++) per.push(`<line x1="${X(t)}" x2="${X(t)}" y1="6" y2="${h - pb}" stroke="var(--line)"/><text x="${X(Math.min(T, t + 1200) / 2 + t / 2)}" y="${h - 5}" text-anchor="middle">${i > 3 ? 'OT' : 'Period ' + i}</text>`);
  return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto">${per.join('')}<line x1="${pl}" x2="${W - pr}" y1="${h - pb}" y2="${h - pb}" stroke="var(--mute)"/>
    ${[[true, 'var(--acc)', H], [false, 'var(--away)', V]].map(([k, col, T2]) => `<path d="M${X(0)},${Y(0)}${path[k]}H${X(T)}" fill="none" stroke="${col}" stroke-width="2.5"/><text x="${W - pr + 5}" y="${Y(cnt[k]) + 3}" style="fill:${col};font-weight:700">${esc(T2.code)} ${cnt[k]}</text>`).join('')}${dots.join('')}</svg>`;
}

// Longer bar = better. Lower-is-better stats (goals against, league rank) are flipped; a minus value never beats a plus.
export const cmpRow = (l, a, b, low) => { const x = num(a), y = num(b), w = x === y ? '' : (low ? x < y : x > y) ? 'a' : 'b', lo = Math.min(x, y), hi = Math.max(x, y);
  const wd = v => x === y ? 100 : lo < 0 ? Math.max(4, (v - lo) / (hi - lo) * 100) : low ? (v ? lo / v * 100 : 100) : v / hi * 100;
  return `<div class="cmp-row"><div class="a"><b class="${w === 'a' ? 'win' : ''}">${esc(a)}</b><span class="bar"><i style="width:${wd(x)}%"></i></span></div><div class="lab">${l}</div><div class="b"><b class="${w === 'b' ? 'win' : ''}">${esc(b)}</b><span class="bar"><i style="width:${wd(y)}%"></i></span></div></div>`; };
export const cmpText = (l, a, b) => `<div class="cmp-row"><div class="a"><b>${esc(a)}</b></div><div class="lab">${l}</div><div class="b"><b>${esc(b)}</b></div></div>`;
