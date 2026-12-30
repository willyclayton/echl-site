export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
export const logo = id => `https://assets.leaguestat.com/echl/logos/${id}.png`;
const NOPHOTO = 'https://lscluster.hockeytech.com/img/nophoto.png';
export const photo = (id, cls = '') => `<img class="${cls}" loading="lazy" src="https://assets.leaguestat.com/echl/120x160/${esc(id)}.jpg" onerror="this.onerror=null;this.src='${NOPHOTO}'" alt="">`;
export const tm = (id, name) => `<a class="tm" href="#/team/${esc(id)}"><img loading="lazy" src="${logo(esc(id))}" alt="">${esc(name)}</a>`;
export const pl = (id, name) => `<a href="#/player/${esc(id)}">${esc(name)}</a>`;
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const dstr = (ymd, o = { weekday: 'short', month: 'short', day: 'numeric' }) => ymd ? new Date(ymd + 'T12:00:00').toLocaleDateString(undefined, o) : '';
export const tstr = iso => iso ? new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '';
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

export function gameCard(g) {
  const s = started(g), hw = s && g.hg > g.vg, vw = s && g.vg > g.hg;
  return `<a class="game ${isLive(g) ? 'live' : ''}" href="#/game/${g.id}">
    <div class="st"><span>${esc(statusText(g))}</span><span>${dstr(g.date)}</span></div>
    <div class="row ${isFinal(g) && !vw ? 'lose' : ''}"><img src="${logo(g.v)}" alt=""><span>${esc(g.vn)}</span><b>${s ? g.vg : ''}</b></div>
    <div class="row ${isFinal(g) && !hw ? 'lose' : ''}"><img src="${logo(g.h)}" alt=""><span>${esc(g.hn)}</span><b>${s ? g.hg : ''}</b></div>
    <div class="ft">${esc(g.venue || '')}${g.att ? ` · ${g.att.toLocaleString()} fans` : ''}</div></a>`;
}

/* Sortable, paged table. cols: {k,label,title,l,fmt(row,i),val(row),asc} */
export function mountTable(el, cfg) {
  let { cols, rows, sort, dir, page = 50, rank = false, href, rowCls } = cfg;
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
    el.innerHTML = `<div class="tw"><table><thead><tr>${rank ? '<th>#</th>' : ''}${cols.map(c => `<th class="s ${c.l ? 'l' : ''} ${sort === c.k ? dir : ''}" data-k="${c.k}" title="${esc(c.title || '')}">${c.label}</th>`).join('')}</tr></thead>
      <tbody>${rs.slice(0, shown).map((r, i) => `<tr class="${href ? 'click' : ''} ${rowCls ? rowCls(r, i, sort) : ''}" ${href ? `data-href="${href(r)}"` : ''}>${rank ? `<td class="mute">${i + 1}</td>` : ''}${cols.map(c => `<td class="${c.l ? 'l' : 'num'} ${sort === c.k ? 'sorted' : ''}">${c.fmt ? c.fmt(r, i) : esc(r[c.k])}</td>`).join('')}</tr>`).join('') || `<tr><td class="l mute" colspan="99">Nothing to show.</td></tr>`}</tbody></table></div>
      ${rs.length > shown ? `<div style="padding:10px;text-align:center"><button data-more>Show more (${rs.length - shown} left)</button></div>` : ''}`;
  }
  el.onclick = e => {
    const th = e.target.closest('th.s'), more = e.target.closest('[data-more]'), tr = e.target.closest('tr[data-href]');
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
  const W = 800, pad = 22, n = pts.length, bw = (W - pad * 2) / n;
  const vals = pts.map(p => p.v), maxAbs = Math.max(1, ...vals.map(Math.abs)), neg = vals.some(v => v < 0);
  const base = neg ? h / 2 : h - 14, scale = (neg ? h / 2 - 10 : h - 26) / maxAbs;
  let cum = 0; const cums = vals.map(v => cum += v);
  const cmax = Math.max(1, ...cums.map(Math.abs)), cs = (neg ? h / 2 - 10 : h - 26) / cmax;
  const bars = pts.map((p, i) => { const bh = Math.abs(p.v) * scale; return `<a href="${p.href || 'javascript:void 0'}"><rect data-tip="${esc(p.tip)}" x="${pad + i * bw + 1}" y="${p.v >= 0 ? base - bh : base}" width="${Math.max(1, bw - 2)}" height="${Math.max(bh, 1.5)}" rx="1.5" fill="${p.v < 0 ? 'var(--bad)' : p.color || color}" opacity=".85"/><rect data-tip="${esc(p.tip)}" x="${pad + i * bw}" y="0" width="${bw}" height="${h}" fill="transparent"/></a>`; }).join('');
  const path = cums.map((c, i) => `${i ? 'L' : 'M'}${(pad + i * bw + bw / 2).toFixed(1)},${(base - c * cs).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto"><line x1="${pad}" x2="${W - pad}" y1="${base}" y2="${base}" stroke="var(--line)"/>${bars}${line ? `<path d="${path}" fill="none" stroke="var(--text)" stroke-width="2" pointer-events="none"/><text x="${W - pad}" y="12" text-anchor="end">cumulative: ${cum > 0 && neg ? '+' : ''}${Math.round(cum * 100) / 100}</text>` : ''}</svg>`;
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
