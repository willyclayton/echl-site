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

`PROJECT.md` is the single tracker.

- An idea, or a suggestion of yours → add it to "Next up" (unticked). Never record your own suggestion as decided.
- The user decides something → add a row to "Decided" and tick the item in "Next up". Do it without being asked, and say so.
- Something ships to `main` → add the `CHANGELOG.csv` row and delete the item from "Next up".
- Asked to build something not yet ticked → check it's decided first. Small fixes need no decision.
