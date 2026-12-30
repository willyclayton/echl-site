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

`PROJECT.md` is the routing guide — read it before recording or changing anything. In short:

- **An idea, or something you suggest** → `BACKLOG.md` under Proposed. Never record your own suggestion as a decision.
- **The user makes or reports a decision** (in chat, or in a meeting transcript) → add a row to `DECISIONS.md` with the next D-number, the date, a one-line why and who decided. If it means building something, move it to Ready in `BACKLOG.md`. Do this without being asked, and say that you did.
- **Asked to build something that is only Proposed** → point that out and ask whether it's decided; if the user says go, record the decision first, then build.
- **A change ships to `main`** → add the `CHANGELOG.csv` row and delete the item from `BACKLOG.md`, in the same push.
- **A decision is reversed** → new row; mark the old one "Replaced by D-00X".
- Small fixes and bugs need no decision.
- New research goes in `research/`; meeting agendas and mock-ups in `meetings/<date>-meeting/`.
