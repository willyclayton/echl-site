# 12/30 meeting, round 3: final picks

**Goal:** choose one homepage, one player page and one playoff table from the revised mock-ups, then start building.
**Length:** about 15 minutes.

- Mock-ups: [mockups.html](mockups.html) — live at https://willyclayton.github.io/echl-site/meetings/12-30-v3-meeting/mockups.html
- Earlier rounds: [round 1](../12-30-meeting/README.md) · [round 2](../12-30-v2-meeting/README.md)
- New research: [who are ECHL fans?](../../research/04-echl-fan-demographics.md)

## Agenda

| # | Min | Decide | Options | Mock-up |
|---|---|---|---|---|
| 1 | 5 | **Which take on A1?** | H1 tightened · H2 one big photo story · H3 photo behind the featured game · H4 with playoff race · H5 scores above the featured game | [1](mockups.html#h) |
| 2 | 3 | **Player page** | P1 Top % only · P2 Top % with rank in small print · P3 one line per stat | [2](mockups.html#p) |
| 3 | 3 | **Playoff chances** | A-1 number with slim bar · A-2 points, pace and line in the table · A-3 shaded navy cell | [3](mockups.html#f) |
| 4 | 2 | **Phone bar:** Players takes the fifth slot, and your team's logo moves to the top bar. Right? | Yes · or keep My team in the bar and search up top | [6](mockups.html#m) |
| 5 | 2 | **Build order** — what goes first? | Suggested: menu and score strip → stats and standings → homepage → player page → playoff chances | — |

## Design review and polish pass

After the first draft, an independent design review (a second Claude acting as a UI designer, shown only the screens) listed 35 changes. Most are applied across every mock-up:

- Lighter page background, softer cards with a slight shadow, and one consistent set of text sizes.
- Featured game: deeper navy, bigger logos, the start time in the middle instead of "@", one red rule underneath.
- Scores row: a continuous strip with finished games first, so scores show without swiping.
- My-team card: split into "Last game" and "Next game" instead of one run-on line.
- Tables: taller rows, columns that line up between divisions, a thinner playoff line.
- Player page: a calmer red → amber → green scale, a caret that no longer hangs off the edge, zeros greyed out in the game log.
- Playoff chances: the tap arrow moved to the right; the pace chart uses navy for the team and red for the playoff line, matching the table.
- Red is now used only for the brand accent, the playoff line and the active tab.

Not applied, because they conflict with what we decided: removing the ★ beside your team, and replacing the amber middle of the scale with grey.

### Second pass: app UI basics

Two more reviewers checked the mock-ups against standard app guidelines (Apple, Google's Material Design, and the WCAG accessibility rules — partly confirmed by search, partly from memory). Applied:

- **Text:** seven sizes only, nothing under 11px, small grey text darkened so it passes the contrast rule, one letter-spacing for all capital labels.
- **Spacing:** everything on a 4 / 8 / 12 / 16 grid, with one 16px gutter inside every card.
- **Toggles:** 40px tall and full width. Filter pills are 36px. Tabs are 48px. Rule of thumb: tabs change what the page lists, toggles switch views of the same list, pills filter.
- **Tap targets:** header buttons, section links and table rows are now at least 44px.
- **Corners:** four radii only (4, 8, 12, round); cards are 12.
- **Tables:** 44px rows, 48px where a row opens; team names no longer cut off.
- **Feedback:** pressed and keyboard-focus states added; the score strip snaps as you swipe.

**The reviewer's picks** (one outside opinion, not a decision): homepage **H2**, player page **P1**, playoff table **A-1**, and **My team in the phone bar** with search up top.

## What we decided in round 2

From the notes and recording. Speaker names weren't in the transcript.

### Homepage

- **A1, unanimously.** Featured game, scores, top stories; keeps your team visible in the middle while showing the rest of the league.
- B (around the league) and C (my team first) dropped: confusing, and not the big-league feel.
- Will didn't hate A2 either and liked its photo → five variations, heavily A1 with a little A2.

### Player page

- **"Top 3%" wording**, not "1st of 486". Jake found the rank more impressive and asked about showing both, so P2 tries that.
- **Drop the highlight bubbles** and the stat boxes. Go straight into games played, goals, assists.
- **Drop the green pill**; keep the numbers on the right.
- **Scale:** darker and cleaner, on a solid background. Replace the circle with a solid black caret.
- **Fun facts at the bottom**, e.g. "scored in 10 of his last 11 games", worked into the section with the career table and game log.
- Option C (words like "Elite") rejected.
- Player names should be links wherever they appear.

### Playoff chances

- **Version A**: simple and clean. Not B, C or D as pages.
- **Points, pace and "vs. the line" are the numbers worth keeping.** The pace chart opens when you tap a team; it is not on by default.
- **Fix the colours** on the chance column — the red-to-green looked childish.
- **Cut the "How do teams make the playoffs?" box.**
- **Link it from the standings page.**

### Standings and stats

- Standings: approved as the slim version with your team marked.
- Stats: Totals / Per game are right; "Skaters" stays. The Advanced columns couldn't be reached in round 2 — fixed here by swapping columns in place.
- Drop the "today's live site" comparison phones.

### Menu and other

- **Phone bar: Home, Scores, Standings, Stats, Search players.** Note this drops "My team", which round 1 put in the bar — item 4 above.
- Third voice in the room: what matters most is standings, player stats, divisions and playoff implications. H4 is built around that.
- Find out who ECHL fans are (do they skew older?) → done, see below.
- Hide some Atlanta Gladiators Easter eggs in the site. (Idea, not designed yet.)

## Who are ECHL fans? (short version)

Full write-up: [research/04](../../research/04-echl-fan-demographics.md). Like the earlier research, it rests on search-result excerpts; no source page could be opened.

- **"Skews older" is not proven.** No public ECHL fan profile was found — the league and teams keep that data private.
- NHL fans overall lean older (45% are 55+ in one 2025 survey), but people who actually attend NHL games were mostly under 45.
- Minor-league hockey is sold as an affordable family and group night out, so crowds are mixed-age.
- Phones dominate at every age: 78% of over-65s own a smartphone.
- For older users, the evidence favours plain numbers, tables and simple bar or line charts.
- **Suggested stance:** design for a mixed-age audience with plenty of over-50s — larger text, big tap targets, a number beside every chart, detail behind a tap. The round 2 decisions already point this way.
- Cheapest way to settle it: add visitor counts to our own site, or ask a team's partnerships office for its fan profile.

## About the mock-ups

- Real teams, scores, standings and player stats from Dec 30 (`data.js`). Not live.
- Fun facts: the streaks and "best night" lines are worked out from each player's real game log. The two background lines per player come from the league's own player notes, tidied by hand.
- Playoff chances are still a rough first draft, untested against past seasons, and assume the top four per division qualify — not yet checked against the ECHL's rules.
- NHL / AHL affiliations are typed by hand for three teams and need checking.
- News photos come from echl.com.

## Decisions (fill in during the meeting)

| # | Decision | Notes |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

Afterwards, paste the notes or a transcript to Claude and ask it to update [PROJECT.md](../../PROJECT.md).
