// Thin JSONP client for the league's public HockeyTech stats feed (no CORS headers, so JSONP).
const BASE = 'https://lscluster.hockeytech.com/feed/index.php';
const COMMON = { key: '2c2b89ea7345cae8', client_code: 'echl', lang: 'en', fmt: 'json' };
const cache = new Map();
let seq = 0;

function jsonp(params, ttl = 300) {
  const qs = new URLSearchParams({ ...COMMON, ...params }).toString();
  const hit = cache.get(qs);
  if (hit && Date.now() - hit.t < ttl * 1000) return hit.p;
  const p = new Promise((resolve, reject) => {
    const cb = '__ht' + (++seq);
    const s = document.createElement('script');
    const done = () => { delete window[cb]; s.remove(); clearTimeout(to); };
    const to = setTimeout(() => { done(); reject(new Error('Feed timed out')); }, 30000);
    window[cb] = d => { done(); resolve(d); };
    s.onerror = () => { done(); reject(new Error('Could not reach the stats feed')); };
    s.src = `${BASE}?${qs}&callback=${cb}`;
    document.head.appendChild(s);
  });
  cache.set(qs, { t: Date.now(), p });
  p.catch(() => cache.delete(qs));
  return p;
}
const kit = (view, extra, key, ttl) => jsonp({ feed: 'modulekit', view, ...extra }, ttl).then(d => d?.SiteKit?.[key]);
const feedRows = d => (d?.[0]?.sections || []).flatMap(s => s.data || []).map(x => ({ ...x.row, team_id: x.prop?.team_name?.teamLink || x.prop?.team_code?.teamLink }));
const players = (season, position, team, ttl) => jsonp({ feed: 'statviewfeed', view: 'players', season, team: team || 'all', position, rookies: 0, statsType: 'standard', sort: position === 'goalies' ? 'gaa' : 'points', qualified: 'all', limit: 2500, first: 0, league_id: 1, site_id: 0 }, ttl).then(feedRows).then(r => r.filter(x => x.player_id && !/^\s*(totals|empty net)\s*$/i.test(x.name || ''))); // the feed adds filler rows to team tables

export const api = {
  news: () => (api._news ||= fetch('data/news.json').then(r => r.ok ? r.json() : { items: [] }).catch(() => ({ items: [] }))),
  seasons: () => kit('seasons', {}, 'Seasons', 3600),
  teams: s => kit('teamsbyseason', { season_id: s }, 'Teamsbyseason', 3600),
  scorebar: (back = 3, ahead = 3) => kit('scorebar', { numberofdaysahead: ahead, numberofdaysback: back }, 'Scorebar', 20),
  schedule: s => kit('schedule', { season_id: s }, 'Schedule', 120),
  standings: s => kit('statviewtype', { type: 'standings', stat: 'conference', season_id: s }, 'Statviewtype', 120).then(r => (r || []).filter(x => x.team_id)),
  skaters: (s, team) => players(s, 'skaters', team, 300),
  goalies: (s, team) => players(s, 'goalies', team, 300),
  streaks: s => kit('statviewtype', { type: 'streaks', season_id: s }, 'Statviewtype', 600),
  transactions: s => kit('statviewtype', { type: 'transactions', season_id: s }, 'Statviewtype', 600).then(r => Array.isArray(r) ? r.flatMap(x => x.transactions || []) : r?.transactions || []),
  roster: (team, s) => kit('roster', { team_id: team, season_id: s }, 'Roster', 600),
  profile: id => kit('player', { category: 'profile', player_id: id }, 'Player', 600),
  seasonStats: id => kit('player', { category: 'seasonstats', player_id: id }, 'Player', 300),
  gameLog: (id, s) => kit('player', { category: 'gamebygame', player_id: id, season_id: s }, 'Player', 300),
  search: q => kit('searchplayers', { search_term: q }, 'Searchplayers', 600),
  brackets: s => kit('brackets', { season_id: s }, 'Brackets', 300),
  summary: (id, ttl = 20) => jsonp({ feed: 'gc', tab: 'gamesummary', game_id: id }, ttl).then(d => d?.GC?.Gamesummary),
  pxp: (id, ttl = 20) => jsonp({ feed: 'gc', tab: 'pxpverbose', game_id: id }, ttl).then(d => d?.GC?.Pxpverbose || []),
};
