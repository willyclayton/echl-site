# Hockey Explorer

## Changelog

`CHANGELOG.csv` tracks what Will and Jake push to `main` (columns: `datetime,who,feature`).
Whenever you push a user-visible change to `main`, add one row at the bottom in the same push:
the date and time of the push as `YYYY-MM-DD HH:MM` in US Central time (24-hour), who the session is for (`Will` = willyclayton, `Jake` = jakeclayton1),
and one short plain-English line describing the feature. One row per feature, not per commit.
Skip merges, tests, data refreshes and tiny fixes. Quote the feature text if it contains a comma.

## Pushing

Always push finished work to `main` (it deploys the live site) — don't leave it on a side branch or ask first.

## How we track work

- `research/` — background reading. `meetings/<date>-meeting/` — agenda and mock-ups for each one-on-one.
- `DECISIONS.md` — what Will and Jake have agreed, and why. Add a row when the user makes or reports a decision; never record a suggestion of yours as a decision.
- `BACKLOG.md` — what is decided but not built ("Ready") and ideas awaiting a decision ("Proposed"). Don't build "Proposed" items without a decision.
- `CHANGELOG.csv` — only what has shipped to `main`. When a backlog item ships, remove it from the backlog and add the changelog row.
