# 12/30 meeting, round 4: pick the look

**Goal:** choose the site's theme and settle the menu. Layout is decided and built; this round is about how it looks.
**Length:** about 15 minutes.

- Mock-ups: [mockups.html](mockups.html) — live at https://willyclayton.github.io/echl-site/meetings/12-30-v4-meeting/mockups.html
- The rebuilt site, to try on your phones first: https://willyclayton.github.io/echl-site/
- Earlier rounds: [1](../12-30-meeting/README.md) · [2](../12-30-v2-meeting/README.md) · [3](../12-30-v3-meeting/README.md)

> **Update:** Will picked **E · League, modernised** and it is now on the live site. Item 1 below is settled unless Jake objects.

## Agenda

| # | Min | Decide | Options | Mock-up |
|---|---|---|---|---|
| 1 | 6 | **Which look?** | Today · A Broadcast (dark) · B Press Box (light, serif) · C Heritage (navy and red, jersey lettering) · D League (echl.com's style) · E League, modernised — or a mix, e.g. B's toggles with C's lettering | [1–4](mockups.html#h) |
| 2 | 3 | **Menu: how do you reach players with five icons?** | M1 search button up top (live now) · M2 "Stats" becomes "Players" · M3 search box under the top bar | [5](mockups.html#m) |
| 3 | 3 | **Where do playoff chances live?** Now a second tab on the Standings page. | Keep · or something else | live site |
| 4 | 3 | **Phone feedback** on the rebuilt site | Anything that felt wrong in the hand | live site |

## Polish now, or content first?

You asked. My recommendation: **pick the theme now, then go back to content.**

- The layout decisions are built, so a theme has something real to sit on.
- A theme is one layer of colours, fonts and control styles applied everywhere at once. Doing it once now is cheap. Polishing page by page as content arrives is slow and never looks consistent.
- What I would *not* do now is fine-tune individual pages (spacing on one table, one card's wording). That is wasted if the content on that page changes.
- So: choose one of the five looks this round → I apply it site-wide → then content (affiliations, journey map, team pages).

## The five looks

A, B and C were each designed by a separate Claude acting as a visual designer with its own brief. D and E were added afterwards at Will's request and are based on echl.com (details below the table). All five keep the same layout, the red → amber → green player scale, the ★ on your team, text no smaller than 11px and controls at least 44px tall.

| | A · Broadcast | B · Press Box | C · Heritage |
|---|---|---|---|
| Feel | A TV score graphic at night | A good newspaper's sports page | A classic club's own app |
| Background | Near-black navy | Warm paper white | Ice white |
| Lettering | Tall condensed capitals | Serif headlines and numbers | Jersey-style condensed capitals |
| Accent | Ice blue | Midnight navy | Sweater red on navy |
| Toggle | Dark track, lit blue thumb | Grey track, raised navy thumb | Navy plate with a red hem stripe |
| Featured game | Matchup graphic, time in a boxed clock | Rounded navy card, time in large serif | Centre ice with the red line and circle |
| Bottom bar | Black, blue light on the current page | White, soft pill behind the icon | Navy, red-and-white stripe on top |
| Watch out for | Dark only; long tables in dark can tire older eyes | Quietest of the three | Most personality; capitals everywhere |

**D · League** follows the ECHL's own site, read from its live pages and stylesheet: white top bar, grey page, square white cards, Open Sans, flat grey tabs with a navy underline, solid navy buttons and tables with grid lines. It borrows the style only — no league logo or wordmark — and the site still says "unofficial".

**E · League, modernised** keeps the same white, grey, navy and red but rounds the cards, softens the shadows, turns the toggle into a pill with a navy thumb, drops the table grid and makes the featured game a bold navy card with a red corner. Titles and numbers use Manrope; text stays in Open Sans.

Worth weighing for the pitch: D and E look like they belong to the league, which could help when showing it to the ECHL, but D on its own is the least distinctive of the five.

Known rough edges in A, B and C: story photos could not be tested (blocked where I work), two-word cities wrap in the featured game, and the dark theme's shaded-cell variant would need proper colours.

## What we decided in round 3

From the notes and recording.

- **Homepage:** scores on top, kept small and scrolling on their own; a smaller featured game with no photo behind it; the playoff race; one big photo story. (H2 + H4 + H5; H3 rejected.)
- **Player page:** the combined version (Top % with the rank). Put the number first — "1.34 points per game" — in the order points, goals, assists per game. The right-hand side still feels heavy: open.
- **Playoff chances:** A-1. Don't show a bar and a percent together; a subtle outline instead. A-2 rejected.
- **Standings:** no "Toledo >99%" card, and no separate playoff-chances page behind a button.
- **Stats:** approved; names must never cut off and per-game decimals need room.
- **Menu:** the team-first bar from round 1. Players must still be reachable, with five icons at most.
- **Look:** toggles and the whole site need to feel more polished → this round.

## What is now on the live site

Built from rounds 1–3 in today's look:

- New homepage in the agreed order. The score strip on top was already scrolling on its own.
- Standings with slim tables, your team marked, and a **Playoff chances** tab: tap a team for its pace.
- Stats with Skaters / Goalies / Teams, Totals / Per game, Basic / Advanced.
- Player page with the plain stat line, "How good is he?", fun facts and the last five games.
- Phone bar: Home, Scores, Standings, Stats, My team. Search is the magnifier in the top bar. News is last in the menu.
- On phones the score strip shows on the homepage only.

Choices I made that you haven't seen:

- **Playoff chances is a tab on Standings**, not a page behind a button (agenda item 3).
- **Fun facts are worked out from the game log only.** The "ECHL Player of the Month" style lines in the mock-ups were typed by hand and are not on the live site.
- **NHL / AHL affiliation is not shown** — it is still on the "later" list.
- The stats page lost its scatter plot; scoring streaks moved to the More menu.
- The old homepage's sections (team picker with race chart, highlights, goalie leaders) are replaced.
- Playoff chances still assume the top four per division qualify. That rule is unconfirmed, and the estimate is untested against past seasons.

## Decisions (fill in during the meeting)

| # | Decision | Notes |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

Afterwards, paste the notes or a transcript to Claude and ask it to update [PROJECT.md](../../PROJECT.md).
