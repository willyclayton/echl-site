# Hockey Explorer

**Live site: https://willyclayton.github.io/echl-site/**

Unofficial, fan-built explorer for ECHL scores, schedules, standings, stats, teams, players and game detail.
Static site (no build step) — plain HTML, CSS and ES modules, data loaded live in the browser from the league's public HockeyTech stats feed via JSONP.

Run locally: `python3 -m http.server` and open http://localhost:8000. Deployed with GitHub Pages from `main` — every push to `main` goes live at the address above within a few minutes.

Not affiliated with or endorsed by the ECHL or its teams.

News: `scripts/fetch-news.mjs` collects headlines (title, date, link, thumbnail) from echl.com/news into `data/news.json`; run it by hand to refresh (echl.com refuses requests from GitHub's servers, so there is no schedule). Stories open on echl.com.

Changelog: `CHANGELOG.csv` lists what Will and Jake have each pushed to `main` — one row per feature (date and time, who, feature).

Project tracking: start with `PROJECT.md` (where everything goes). `DECISIONS.md` (what we agreed and why), `BACKLOG.md` (what's next), `CHANGELOG.csv` (what shipped), `research/` and `meetings/` (background and agendas).
