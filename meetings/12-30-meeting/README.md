# 12/30 one-on-one: site design and content

**Who:** Will and Jake · **Length:** about 45 minutes · **Goal:** leave with a yes/no on each item below.

- Mock-ups to point at: [mockups.html](mockups.html) — live at https://willyclayton.github.io/echl-site/meetings/12-30-meeting/mockups.html
  - Grey "Today" phones are the real site running in a frame. Green "Suggested" phones are mock-ups using real ECHL data from Dec 30 (`data.js`).
  - Drag the Real ↔ Wireframe slider to strip any mock-up back to its bare layout.
  - The ratings and playoff chances in mock-up 5 are a rough first draft: not tested against past seasons, and they assume the top four per division qualify.
- Background: [research overview](../../research/README.md). Its evidence is second-hand (the sites couldn't be opened), so treat it as a guide, not proof.

## Before the meeting (10 minutes each, on a phone)

- [ ] Open NHL.com and SofaScore. Note what's first on the homepage and what's in the bottom bar.
- [ ] Open our site. Try: find your team's score, find a player's stats, read the stats table.

## Agenda

Suggested answers are Claude's read of the research, there to react to — not decisions.

| # | Min | Decide | Options | Suggested | Mock-up |
|---|---|---|---|---|---|
| 1 | 10 | **What leads the homepage?** | A. Keep the front-page layout (featured game, stories) · B. Scores first: tonight's games, playoff race, leaders, then headlines | B | [1](mockups.html#t1) |
| 2 | 5 | **How much news do we show?** Stories all open on echl.com. | A. Keep News first in the menu · B. Move it after Teams, shrink to headline links | B | [2](mockups.html#t2) |
| 3 | 5 | **Phone bottom bar slots** | A. Home, Scores, Standings, Stats, More · B. Swap Home for "My team" | B, changed once | [2](mockups.html#t2) |
| 4 | 5 | **Stats tables on phones** | A. Show every column, scroll sideways · B. Five columns, Totals/Per game switch, "More stats" | B | [3](mockups.html#t3) |
| 5 | 10 | **Percentiles on player pages?** If yes: which 5–6 stats, and the minimum games to qualify | A. Numbers only · B. Percentile bars + "3rd in the league" above the numbers | B | [4](mockups.html#t4) |
| 6 | 5 | **Team ratings and playoff odds?** | A. 538-style forecast table (needs a test against past seasons first) · B. Points pace vs. cut line (simple arithmetic) · C. Neither | B now, test A | [5](mockups.html#t5) |
| 7 | 5 | **How much should picking a team change?** | Your game first in the strip · your row marked in standings · last/next game on Home | All three | [6](mockups.html#t6) |

**If we run short:** 1, 4 and 5 matter most. 2, 3 and 7 can be settled in a text.

## Parking lot (not today unless there's time)

- The two scatter plots on the Stats page rely on hover, which doesn't work on phones.
- Add simple visitor counts, so we can tell whether changes help.
- A permanent page with a clear title for every player, team and game (how people find us from Google).
- Dark mode that follows the phone's setting.
- Showing a player's NHL/AHL affiliation.

## Decisions (fill in during the meeting)

Afterwards these get copied into [DECISIONS.md](../../DECISIONS.md), and the approved work into [BACKLOG.md](../../BACKLOG.md). Easiest way: record the meeting, paste the transcript to Claude and ask it to update both.

| # | Decision | Owner | Notes |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |

## Next steps (fill in at the end)

| What | Who | By when |
|---|---|---|
| | | |
