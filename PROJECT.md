# Project tracker

One file. Ideas go in **Next up**, agreements go in **Decided**, and what ships goes in [CHANGELOG.csv](CHANGELOG.csv).

Rule of thumb: decide it before building it (small fixes excepted), and change one thing at a time.

## Decided

| Date | What | Why |
|---|---|---|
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

The first eight rows are from the 12/30 meeting — notes in [meetings/12-30-v2-meeting](meetings/12-30-v2-meeting/README.md).

## Next up

✅ = decided and ready to build. Delete an item once it ships.

Ready to build:

- [x] ✅ Move News to the end of the menu
- [x] ✅ Stats table: five columns, Advanced switch, three tabs, no score strip
- [x] ✅ Standings: mark your team; no score strip
- [x] ✅ Highlight the favourite team everywhere it appears

Waiting on [round 2](meetings/12-30-v2-meeting/README.md) ([mock-ups](meetings/12-30-v2-meeting/mockups.html)):

- [ ] Homepage — pick one of the ten mock-ups
- [ ] Player page — pick the wording (Top 1% / 1st of 486 / Elite)
- [ ] An easier way to get to a player
- [ ] Playoff chances and points pace — pick the view, and where it lives
- [ ] Phone bar layout (Home and My team both in?)
- [ ] Score strip: keep it on Standings or not

Later:

- [ ] Show NHL / AHL affiliation
- [ ] Player journey map on the player page (from Will's hockey map project)
- [ ] Look for real fan feedback on pro team sites
- [ ] Check the ECHL's playoff rules before showing odds to anyone
- [ ] Test the playoff odds against past seasons

Other ideas (from Claude, not discussed yet):

- [ ] Visitor counts — so we can tell if changes help, and have numbers for a pitch
- [ ] A page for every player, team and game that Google can find
- [ ] Fix the two Stats-page charts that don't work on phones
- [ ] One-page pitch for a team or the league
- [ ] Check we're allowed to earn money using league data, logos and photos

Background reading is in [research/](research/README.md).
