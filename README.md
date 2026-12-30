# Coast Explorer

Unofficial, fan-built explorer for ECHL scores, schedules, standings, stats, teams, players and game detail.
Static site (no build step) — plain HTML, CSS and ES modules, data loaded live in the browser from the league's public HockeyTech stats feed via JSONP.

Run locally: `python3 -m http.server` and open http://localhost:8000. Deployed with GitHub Pages from `main`.

Not affiliated with or endorsed by the ECHL or its teams.

News: `scripts/fetch-news.mjs` collects headlines (title, date, link, thumbnail) from echl.com/news into `data/news.json`; a scheduled GitHub Action refreshes it hourly. Stories open on echl.com.
