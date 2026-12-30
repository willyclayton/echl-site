// Collects league headlines (title, date, link, thumbnail) from echl.com/news into data/news.json.
// Only headlines are stored; every item links out to the original story.
import { readFile, writeFile } from 'node:fs/promises';
const OUT = new URL('../data/news.json', import.meta.url);
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

function parse(html) {
  const items = [], re = /href="(https:\/\/echl\.com\/news\/(\d{4})\/(\d{2})\/[^"]+)"[^>]*>(?:(?!<\/a>)[\s\S])*?Read Story/g;
  let m, prev = 0;
  while ((m = re.exec(html))) {
    const block = html.slice(Math.max(prev, m.index - 6000), m.index); prev = m.index;
    const img = [...block.matchAll(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/g)].at(-1);
    const title = [...block.matchAll(/<div class="text-xl font-bold[^"]*">\s*([\s\S]*?)\s*<\/div>/g)].at(-1)?.[1] || img?.[2];
    const d = [...block.matchAll(/(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day,\s+([A-Z][a-z]+)\s+(\d{1,2})/g)].at(-1);
    if (!title) continue;
    const mo = d ? MONTHS.indexOf(d[1].toLowerCase()) + 1 : +m[3];
    items.push({ title: decode(title.replace(/<[^>]+>/g, '')), url: m[1], date: `${m[2]}-${String(mo || +m[3]).padStart(2, '0')}-${String(d ? d[2] : 1).padStart(2, '0')}`, image: img ? decode(img[1]) : '' });
  }
  return items;
}

const fresh = [];
for (const page of [1, 2, 3]) {
  const res = await fetch(`https://echl.com/news?page=${page}`, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; headline-indexer)' } });
  if (!res.ok) { if (page === 1) throw new Error(`echl.com/news returned ${res.status}`); break; }
  const got = parse(await res.text());
  if (!got.length || got.every(g => fresh.some(f => f.url === g.url))) break;
  fresh.push(...got);
}
if (!fresh.length) throw new Error('No headlines parsed — page layout may have changed');
let old = []; try { old = JSON.parse(await readFile(OUT, 'utf8')).items || []; } catch { }
const seen = new Set(), items = [...fresh, ...old].filter(i => !seen.has(i.url) && seen.add(i.url)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 300);
const same = JSON.stringify(items) === JSON.stringify(old);
if (!same) await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), source: 'https://echl.com/news', items }, null, 1));
console.log(`${fresh.length} fetched, ${items.length} stored${same ? ' (no change)' : ''}`);
