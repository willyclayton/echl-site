# 12/30 meeting, round 2: pick from the new mock-ups

**Goal:** choose a homepage, a player-page style and a playoff-odds view, so building can start.
**Length:** about 30 minutes.

- Mock-ups: [mockups.html](mockups.html) — live at https://willyclayton.github.io/echl-site/meetings/12-30-v2-meeting/mockups.html
- Round 1 agenda and mock-ups: [12-30-meeting](../12-30-meeting/README.md)

## Agenda

| # | Min | Decide | Options | Mock-up |
|---|---|---|---|---|
| 1 | 12 | **Which homepage?** Pick a direction, then a version. | A Big league, slimmed · B Around the league · C My team first · D By the numbers · E Game night — two versions of each | [1](mockups.html#h) |
| 2 | 6 | **How do we say "how good is he?"** | A "Top 1% of forwards" · B "1st of 486 forwards" · C a word (Elite, Average…) | [2](mockups.html#p) |
| 3 | 3 | **How do people get to a player?** | Search button in the header · every player name is a link · Stats page lists players first · team page shows its top players | — |
| 4 | 5 | **Which playoff view(s)?** And where does it live — its own page, the homepage, the team page? | A odds table · B in / bubble / out · C bars · D points pace | [3](mockups.html#f) |
| 5 | 2 | **Score strip:** off every inner page, or keep it somewhere? | Off everywhere but Home and Scores · also keep it on Standings | [4](mockups.html#s) |
| 6 | 2 | **Phone bar:** Home and My team both in, with More moved to the ☰ button? | Yes · or keep More and move Stats into it | [6](mockups.html#m) |
| 7 | — | **Sign off** the finished stats table and standings. | Yes / changes | [4](mockups.html#s), [5](mockups.html#t) |

## What we said in round 1

Taken from the recording. Speaker names weren't in the transcript; from context, Speaker A is Will and Speaker C is Jake — correct this if that's wrong.

### Agreed

- **Keep a homepage.** Don't open straight onto scores; people get confused without one.
- **Shrink the big featured box** on the homepage. It doesn't need to be that tall.
- **News moves to the end of the menu.**
- **"My team" goes in the phone bar.** Jake: it's the most important one — everyone who visits has a team.
- **Stats table: option B** (five columns, Totals / Per game). Skaters, Goalies, Teams as the three tabs. No offence/defence split. No headshots in the table. An "advanced stats" switch for the extra columns.
- **Percentiles on player pages: yes**, but not as shown. "100" on its own confused people.
  - Say it in words — Jake suggested "Top 1%".
  - Show the real number next to it (points per game *and* where that ranks).
  - Heat scale: dark red for worst, yellow in the middle, dark green for best — not red-good / blue-bad.
  - Keep the highlight bubbles ("1st in goals").
- **Player page needs more:** height, weight, birth date, hometown, and all his stats.
- **Playoff odds: yes to the idea.** The playoff chance is the useful number; "rating" and "projection" meant nothing to us. It must cover every division, not just Central.
- **Points pace vs. the cut line: yes**, with a plain explanation of how teams qualify (points, by division).
- **Picking a team should change a lot.** Highlight it throughout the site.
- **Standings:** switch between division, conference and league.
- **Cut the clutter on phones.** The scrolling score strip comes off the inner pages; no extra text.
- **The homepage is the most important page.** Make five clearly different mock-ups, each with two versions.

### Raised, not settled

- **Score strip on Standings?** Jake thought it might belong there, maybe as a manual scroll. Will wasn't sure it belongs on a phone. → item 5.
- **Getting to a player is too hard.** Today it's team → stats → scroll. → item 3.
- **Homepage look.** Will prefers the big-league feel and wants a whole-league view; Jake found the current one "more AI-looking" and would rather see scores. → item 1.
- **Real fan feedback on pro team sites** — Jake asked whether we can find any. The closest we have is the redesign-backlash section in [research/02](../../research/02-design-and-organization.md) (section 6). A proper search of app-store reviews and fan forums hasn't been done.

### For later

- **NHL and AHL affiliation** shown on team and player pages. (The mock-up shows it for three teams, typed by hand — to be checked.)
- **Player journey map** on the player page, reusing Will's hockey map project. That project isn't connected to this workspace yet, so nothing has been looked at.

## About the mock-ups

- Real teams, scores, standings and player stats from Dec 30 (`data.js`). Not live.
- Standings follow the league's own order (by points).
- Playoff chances are a rough first draft: built from every result so far, not tested against past seasons, and they assume the top four in each division qualify. **That rule and the points system in the "How do teams make the playoffs?" box still need checking against the ECHL's rules.**
- News photos come from echl.com.

## Decisions (fill in during the meeting)

| # | Decision | Notes |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |

Afterwards, paste the notes or a transcript to Claude and ask it to update [PROJECT.md](../../PROJECT.md).
