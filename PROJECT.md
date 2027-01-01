# Project tracker

One file. Ideas go in **Next up**, agreements go in **Decided**, and what ships goes in [CHANGELOG.csv](CHANGELOG.csv).

Rule of thumb: decide it before building it (small fixes excepted), and change one thing at a time.

## Decided

| Date | What | Why |
|---|---|---|
| 2026-12-31 | Score strip no longer scrolls by itself; it opens on today and the arrows move it by whole cards. Reverses the round 3 auto-scroll decision. | Will, after the site review: the drift cut cards in half and hid today's label. |
| 2026-12-31 | Player page opens on an Overview tab (stat line, How good is he?, fun facts, last five); Career, Game log and Splits sit beside it under the header. | Will, after the site review: the tabs were a full screen down the page. |
| 2026-12-30 | Theme is "Navy Standard" (navy on white, square, Source Sans) and the homepage is "My team" (your team, next and last game, playoff race top four, one story). Replaces the League modernised theme and the round 3 homepage order. | Will's pick from V7; the judges' panel put Navy Standard first and My team joint first. |
| 2026-12-30 | Theme options narrow to blues, light blues and neutrals: no green, maroon, burgundy or heavy black. The player photo keeps its ring. | Jake's call after V6. |
| 2026-12-30 | New theme options stay on a white or near-white base, with nothing childish. | Jake's call after V5; liked the live look and V5's H and Z. |
| 2026-12-30 | Theme is "League, modernised": the league's white, grey, navy and red with rounder cards, pill toggles and a bold featured game. | Will's pick from the round 4 looks. |
| 2026-12-30 | Build the site now from what's decided; settle the theme in round 4. | So we can try it on our phones. |
| 2026-12-30 | Homepage: scores on top (small, scrolling on their own), a smaller featured game with no photo, the playoff race, one big photo story. | H2 + H4 + H5 combined. |
| 2026-12-30 | Player page: Top % with the rank; the number comes first ("1.34 points per game"); order is points, goals, assists per game. | Reads more naturally. |
| 2026-12-30 | Playoff chance is an outlined number with no bar. No pace or "vs. line" columns in the table. | Bar plus percent says the same thing twice; A-2 was confusing. |
| 2026-12-30 | Standings carry no playoff-chance card, and playoff chances is not a separate page behind a button. | "Navigation nightmare." |
| 2026-12-30 | Phone bar is team-first (Home, Scores, Standings, Stats, My team), five icons at most. How to reach players is still open. | Everyone comes for their team. Replaces "Search players" in the bar. |
| 2026-12-30 | Homepage is A1: featured game, scores, your team, stories, leaders. | Unanimous; big-league feel with your team still visible. |
| 2026-12-30 | Player page: "Top 3%" wording, no bubbles or stat boxes, darker scale with a black caret, fun facts at the bottom. | Simpler and easier to read. |
| 2026-12-30 | Playoff chances is the simple table (version A); the pace chart opens on a tap; no explainer box; calmer colours; linked from standings. | More is not better. |
| 2026-12-30 | Standings and stats mock-ups approved. | |
| 2026-12-30 | Phone bar: Home, Scores, Standings, Stats, Search players. | Makes players easy to reach. (Replaces "My team in the phone bar" below — to confirm.) |
| 2026-12-30 | Keep a homepage; don't open straight onto scores. Shrink the big featured box. | People get confused without one; the box is too tall. |
| 2026-12-30 | News moves to the end of the menu. | Scores and stats are why people come. |
| 2026-12-30 | "My team" goes in the phone bar, and your team is highlighted throughout the site. | Everyone who visits has a team. |
| 2026-12-30 | Stats table: five columns, Totals / Per game, an Advanced switch; Skaters, Goalies, Teams tabs; no headshots. | Less noise on a phone. |
| 2026-12-30 | Player pages get a "how good is he?" section in plain words on a red → yellow → green scale, plus bio details and all his stats. | A bare "100" confused people. |
| 2026-12-30 | Show playoff chances (every division) and points pace, with an explanation of how teams qualify. No "rating" or "projection". | The playoff chance is the number that means something. |
| 2026-12-30 | Standings switch between division, conference and league. | See the whole league, not just one division. |
| 2026-12-30 | The scrolling score strip comes off the inner pages on phones. | It takes too much room. |
| 2026-12-30 | Finished work goes straight to `main`. | It deploys the live site. |
| 2026-12-30 | Track what each of us ships in `CHANGELOG.csv`. | So we both know what the other pushed. |
| 2026-12-30 | No design changes until we've reviewed the research together. | Avoid redesigning on a hunch. |

The top two rows were added after V5 and V6. The next seven are from rounds 3 and 4 (notes in [meetings/12-30-v4-meeting](meetings/12-30-v4-meeting/README.md)); the next five are from round 2 (notes in [meetings/12-30-v3-meeting](meetings/12-30-v3-meeting/README.md)); the next eight are from round 1 (notes in [meetings/12-30-v2-meeting](meetings/12-30-v2-meeting/README.md)).

## Next up

✅ = decided and ready to build. Delete an item once it ships.

Waiting on [round 4](meetings/12-30-v4-meeting/README.md) ([mock-ups](meetings/12-30-v4-meeting/mockups.html)):

- [ ] Menu — how to reach players with five icons (M1, M2 or M3)
- [ ] Where playoff chances live (now a tab on Standings — Claude's choice, to confirm)
- [ ] Player page — the right-hand side (Top % and rank) still feels heavy
- [ ] Phone feedback on the rebuilt site

Waiting on [V7](meetings/12-30-v7-meeting/README.md) ([mock-ups](meetings/12-30-v7-meeting/mockups.html)):

- [ ] Jake to confirm Will's V7 picks now live: Navy Standard theme and the My team homepage
- [ ] Vote on the V8 look: five themes A to E, each tryable on the live site ([voting page](meetings/12-31-v8-meeting/mockups.html), [Jake's checklist](JAKE-REVIEW.md))

From the 1 January site audit (Claude's suggestions, not decided yet):

- [ ] Fuller homepage: keep My team on top, then tonight's games, headlines, league leaders with headshots, all four divisions, hot streaks, team logos
- [ ] Wider page on computers, with tables that fill it
- [ ] Publish only the site files; keep planning files elsewhere
- [ ] Game flow, shot map: a different colour for each team
- [ ] Goalie tables: drop the "Totals" and "Empty Net" rows
- [ ] Player rankings: leave goalies out of the forwards group
- [ ] Schedule: sort games by actual start time; show the time zone
- [ ] Player page: show something useful when a player has no games this season
- [ ] News: refresh automatically
- [ ] Compare: start with two players filled in; fix the bar lengths
- [ ] Navigation: Home link, highlight the section on game and player pages, Back returns to the same spot
- [ ] Kelly Cup Playoffs as a real bracket
- [ ] Small polish: third star, player header line, cut-off tables, repeated dates, footer logo, season picker
- [ ] About, contact and privacy pages; own web address; share picture

Later:

- [ ] Show NHL / AHL affiliation
- [ ] Player journey map on the player page (from Will's hockey map project)
- [ ] Atlanta Gladiators Easter eggs
- [ ] Check the ECHL's playoff rules — the live playoff chances assume the top four per division
- [ ] Test the playoff odds against past seasons
- [ ] Ask a team for its fan profile, to settle whether the audience skews older

Other ideas (from Claude, not discussed yet):

- [ ] Visitor counts — so we can tell if changes help, and have numbers for a pitch
- [ ] A page for every player, team and game that Google can find
- [ ] Fix the two Stats-page charts that don't work on phones
- [ ] One-page pitch for a team or the league
- [ ] Check we're allowed to earn money using league data, logos and photos

Background reading is in [research/](research/README.md).
