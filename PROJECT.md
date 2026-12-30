# Project tracker

One file. Ideas go in **Next up**, agreements go in **Decided**, and what ships goes in [CHANGELOG.csv](CHANGELOG.csv).

Rule of thumb: decide it before building it (small fixes excepted), and change one thing at a time.

## Decided

| Date | What | Why |
|---|---|---|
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

The top five rows are from round 2 (notes in [meetings/12-30-v3-meeting](meetings/12-30-v3-meeting/README.md)); the next eight are from round 1 (notes in [meetings/12-30-v2-meeting](meetings/12-30-v2-meeting/README.md)).

## Next up

✅ = decided and ready to build. Delete an item once it ships.

Ready to build:

- [x] ✅ Move News to the end of the menu
- [x] ✅ Stats table: five columns, Basic / Advanced swap, three tabs, no score strip
- [x] ✅ Standings: mark your team, no score strip, link to playoff chances
- [x] ✅ Highlight the favourite team everywhere it appears
- [x] ✅ Make every player name a link to his page

Waiting on [round 3](meetings/12-30-v3-meeting/README.md) ([mock-ups](meetings/12-30-v3-meeting/mockups.html)):

- [ ] Homepage — pick one of the five takes on A1
- [ ] Player page — pick P1, P2 or P3
- [ ] Playoff chances — pick A-1, A-2 or A-3
- [ ] Phone bar — confirm Players replaces My team

Later:

- [ ] Show NHL / AHL affiliation
- [ ] Player journey map on the player page (from Will's hockey map project)
- [ ] Atlanta Gladiators Easter eggs
- [ ] Check the ECHL's playoff rules before showing odds to anyone
- [ ] Test the playoff odds against past seasons
- [ ] Ask a team for its fan profile, to settle whether the audience skews older

Other ideas (from Claude, not discussed yet):

- [ ] Visitor counts — so we can tell if changes help, and have numbers for a pitch
- [ ] A page for every player, team and game that Google can find
- [ ] Fix the two Stats-page charts that don't work on phones
- [ ] One-page pitch for a team or the league
- [ ] Check we're allowed to earn money using league data, logos and photos

Background reading is in [research/](research/README.md).
