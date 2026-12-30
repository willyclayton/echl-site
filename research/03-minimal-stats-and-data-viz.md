# Research 03: Minimal, user-friendly stats and data presentation

Prepared for the Hockey Explorer team, 30 December 2026. This is research for discussion only. Nothing on the site was changed.

## How to read this document (evidence labels)

The research session had very limited web access. Almost every site on the study list was blocked by the network, so pages could not be opened directly. Most findings below come from **search-result excerpts**, which quote parts of a page but not the whole page. Each claim carries one of three labels:

- **[Read]**: read in full during this session. Only three things qualify: two FiveThirtyEight data files on GitHub, the "fivethirtyeight" chart style file that ships with the matplotlib charting library, and Hockey Explorer's own code.
- **[Excerpt]**: seen in search-result excerpts of the named source during this session. The quoted point is real, but the full page was not read, so context may be missing.
- **[Unverified]**: background knowledge that could not be checked in this session. Treat as a lead to confirm, not as a fact.

## Key findings

- **The "538 feel" is mostly restraint.** One headline number per row, probabilities instead of raw model output, a grey-and-one-colour look, and a plain-language "how this works" page. Their own designers said the most design effort went into the single headline chart, and that showing uncertainty was the hardest part to get right. [Excerpt]
- **Percentiles and ranks beat raw numbers for casual fans.** Baseball Savant and JFresh's hockey cards both convert unfamiliar stats into "better than X% of the league". JFresh's stated reason: fans know what a good goal total looks like, but nobody has a feel for a raw advanced number. [Excerpt]
- **A stats table is for looking up exact values; a chart is for seeing a pattern.** Stephen Few and Datawrapper both say this. So the best tables stay tables, and add only a small visual aid (a bar or shading) to the one or two columns that matter most. [Excerpt]
- **On a phone, show fewer columns and keep the name column and header pinned.** NN/g, Datawrapper and an Adobe study point the same way. [Excerpt]
- **Give people a simple default and a way to go deeper.** Sports Reference does it with views (Totals, Per Game, Advanced), and every good stats site has a glossary. [Excerpt]
- **Summary numbers have a known downside.** Guides to both Savant and player cards warn that people look only at the colours or the one rating and skip the context. A summary should sit next to the real stats, not replace them. [Excerpt]
- **Hockey Explorer can credibly do a FiveThirtyEight-style team rating and playoff odds from scores alone.** FiveThirtyEight's NHL model used only game results, margin and home ice. The recipe is public. [Excerpt, and Read for the data layout]
- **The site already has more than box scores.** The league feed supplies play-by-play with shot locations, which the site uses for a shot map. That opens up shot-share stats, but anything more ambitious needs care. [Read]

---

## 1. What made FiveThirtyEight's sports pages feel clear and minimal

### What could be confirmed

**Probabilities were the product, not the model output.** The NHL forecast listed each team's Elo rating alongside odds to make the playoffs and to win the Stanley Cup, "based on 50,000 simulations of the regular season and playoffs". A later season's table used the columns: Elo rating, make playoffs, make final, win Cup. That is four numbers per team. [Excerpt: FiveThirtyEight launch article and 2022-23 preview]

**One rating number per team.** Everything hung off a single Elo rating. The published data file shows what sat behind each game: a pregame rating for each team, a win probability for each team, the chance of overtime, and expected standings points. [Read: FiveThirtyEight `nhl-forecasts` README on GitHub]

**Games were rated too.** Each game got a "quality" score (how good the two teams are), an "importance" score (how much the result moves playoff odds), and an overall score that averages the two, all on a 0 to 100 scale. This is a neat, casual-friendly way to answer "which game should I watch tonight?" [Read: same README]

**Methodology was a separate, plainly written page.** Every forecast linked to a "How our predictions work" article. The NHL one states its settings in ordinary sentences: home ice is worth 50 rating points, a blowout "is worth more than eking out a close win", teams keep 70 percent of last season's rating. The interactive page itself stayed clean because the explanation lived elsewhere. [Excerpt: FiveThirtyEight NHL methodology page]

**The data was published.** Every forecast had a downloadable file with a column-by-column description. This built trust without adding anything to the page. [Read]

**Uncertainty was treated as a design problem.** The 2020 election forecast is the best-documented case, and it is not a sports page, but the same team built both. Points from their write-up and from coverage of it:
- The designers explored dozens of ideas for the headline win-chance chart, the part that "gets the most design attention". Early layouts were rejected because "uncertainty was missing". [Excerpt: FiveThirtyEight design article; lead designer Anna Wiederkehr's thread]
- They ended up with a "ball swarm": 100 dots, each one a possible outcome from the model, so readers see a spread of results instead of a single figure. They said they invented formats like this "to address frequent misreading of the forecast". [Excerpt: Information is Beautiful Awards entry]
- They used "minimal use of percentages, opting for fuzzier sounding odds". [Excerpt: FlowingData]
- A cartoon fox in the margin gave short tips on how to read the forecast. [Excerpt: The Hill]
- The page was arranged as a story to read from top to bottom, not as a set of unrelated boxes. [Excerpt: FiveThirtyEight design article]
- A staff designer said design choices were "backed by research on how people perceive numbers". [Excerpt: Study Hall Q&A]
- Not everyone agreed it worked. One critic argued the design smoothed away too much of the uncertainty. [Excerpt: Real Life magazine]

**Typography and colour.**
- Headlines were set in Atlas Grotesk; chart labels and annotations in Decima Mono, a narrow monospaced font. Axis labels were slightly faded so they did not compete with the data. [Excerpt: a third-party font critique and a third-party style replication]
- The widely copied "fivethirtyeight" chart style gives the flavour: a light grey background (#f0f0f0), slightly darker grey gridlines (#cbcbcb), no tick marks, no chart border, thick lines, and a small set of colours led by one blue (#008fd5) and one red-orange (#fc4f30). Note this is an outside imitation of their look, not an official style guide. [Read: matplotlib style file]
- No official FiveThirtyEight style guide was found. [Excerpt]

### What could not be confirmed (Unverified)

These match the common memory of the sports pages but could not be checked, because the pages are offline and the archive was blocked:
- Probability cells shaded from white to a team or accent colour, darker for higher chances, so the table read like a heatmap.
- Very small and very large chances shown as "<1%" and ">99%" instead of 0 and 100.
- A small line chart of each team's rating over the season, and a per-game list with win chances for upcoming games.
- Tables sorted by rating by default with tap-to-sort headers.
- No decimals on probabilities.

### What was left out

From the confirmed material: no raw model internals on the page, no long stat tables, only a handful of columns, and methodology moved to its own page. Player-level detail was absent from the team forecast pages. [Excerpt for the column list; the rest is inference from it]

---

## 2. Table design that does not overwhelm

**Start by asking what the table is for.** NN/g names four jobs a table does: find records that match something, compare data, view a single row, and act on records. A stats site mostly needs the first two: find a player or team, and compare. [Excerpt: NN/g "Data Tables: Four Major User Tasks"]

**Tables for exact values, charts for patterns.** Tables are best "for looking up individual values, comparing individual values, or when precise values are required". Charts are best "when the message is in the pattern". [Excerpt: a workshop summary of Stephen Few's "Show Me the Numbers"; Datawrapper says the same]

**Alignment.** Right-align numbers, left-align text, and line the header up with its data. Avoid centring. Use the same number of decimal places down a column. [Excerpt: Matthew Ström's "Design better data tables" and a secondary summary of it; A List Apart]

**Use "tabular" figures.** These are digits that all have the same width, so columns of numbers line up and are easier to scan. Ström says they make scanning large tables "significantly easier and less error-prone". In CSS this is one line: `font-variant-numeric: tabular-nums`. [Excerpt for the advice; the CSS line is standard practice, Unverified here]

**Fewer lines.** Ström: if data is aligned properly, ruling lines "become redundant". Keep light horizontal lines only. [Excerpt]

**Zebra stripes are a matter of taste, not evidence.** Ström dislikes them but calls it a "personal, unsubstantiated opinion". Datawrapper says striping helps long tables with many columns and is unnecessary in small ones. An Adobe study on phones found stripes and row borders did not make people faster, though people preferred them. [Excerpt]

**Short headers.** Long labels eat space. Use short codes with a definition available on tap. [Excerpt: Ström]

**Bars and shading inside cells, sparingly.** Datawrapper suggests bars "only for the most important number column(s)", not every column. Heatmap shading makes values "jump out visually" in a big grid. Small line charts in a cell ("sparklines") show a trend over time. [Excerpt: Datawrapper guide and heatmap post]

**Sparklines.** Edward Tufte defines them as "data-intense, design-simple, word-sized graphics", and his own showcase example is a baseball team's season as a row of win and loss ticks. A critic notes that if you only want the win-loss total, the sparkline gets in the way, so show the number as well. [Excerpt: Tufte's notebook; Design Observer]

**Colour scales.** Use a one-direction scale (light to dark) for amounts, and a two-direction scale (for example blue to red through a neutral middle) only when there is a meaningful midpoint such as league average. [Excerpt: Atlassian heatmap guide. No colour-blindness guidance was found in this session.]

**Mobile.**
- Freeze the header row and the first column when a table is wider or taller than the screen; a frozen first column helps people keep track of which row they are on. [Excerpt: NN/g]
- "Consider showing fewer columns on mobile." [Excerpt: Datawrapper docs]
- Lock headers and let people choose a subset of the data; group related fields under collapsible headings. [Excerpt: NN/g mobile tables, partial]
- Smaller cell padding and frozen headers led to faster task completion on phones. [Excerpt: Adobe Research study]

**Sorting.** No source text on sorting was captured in this session. Common practice [Unverified]: every column sortable by tapping the header, a visible arrow on the sorted column, first tap sorts best-first, and a sensible default sort (points for skaters, standing for teams).

**Column grouping.** Not covered by the sources reached. Common practice [Unverified]: a thin label above a group of columns (for example "Scoring", "Special teams", "Discipline") so a wide table reads as three small ones.

---

## 3. "One number" and summary patterns

| Pattern | Where | Why it works for casual fans | Watch out for |
|---|---|---|---|
| **Percentile bubbles / sliders** | Baseball Savant player pages | 0 to 100 is instantly understood. Blue means low, red means high, deeper colour means more extreme. Sits at the top of the page like "the back of a baseball card". [Excerpt] | A guide to Savant warns that many users "look only at the red or blue bubbles" and miss the underlying stats. Only players above a playing-time minimum are ranked. [Excerpt] |
| **Player cards** | JFresh hockey cards | Percentiles chosen because "hockey fans have a good idea of how many goals or points is 'good'", but not for advanced numbers. [Excerpt] | A reader critique says a single overall rating leads people to "base a player's value solely off of that". JFresh himself says the number "should not be taken as a definitive measure". Percentiles are also not evenly spaced: the gap between 95th and 100th is much bigger than between 50th and 55th. [Excerpt] |
| **Single team rating** | FiveThirtyEight Elo; kenpom's net rating | One sortable number that answers "who is actually good?". kenpom's headline is "simple subtraction": offence minus defence. [Excerpt] | The number has no natural meaning (what is 1540?). Needs rank and a plain anchor such as "average is 1500". |
| **Playoff / title odds** | FiveThirtyEight, MoneyPuck, Opta | Directly answers the question fans ask. Opta shows a predicted table plus chances, from 10,000 simulated seasons; FiveThirtyEight used 50,000. [Excerpt] | People read 90% as "certain". See below. |
| **Power score from named parts** | MoneyPuck power rankings | The score is described as a team's chance of beating an average team, built from three named parts: ability to win, scoring chances, goaltending. Naming the parts explains the number. [Excerpt] | Needs shot-quality data that the ECHL may not support. |
| **"Who deserved to win"** | MoneyPuck "Deserve To Win O'Meter" | A fun, single-question framing of a complicated model. [Excerpt] | Depends on a shot-quality model. |
| **"100 is average" index** | FanGraphs wRC+ | "League average is 100, and every point above 100 is a percentage point above league average." 125 means 25% better than average. Very easy to explain. [Excerpt] | Only worth it for stats that need adjusting. |
| **Win probability chart (in-game)** | ESPN and others | Good as a recap of how a finished game swung. [Excerpt: Defector] | Disliked as a live graphic: fans called it "un-fun, annoying or misleading". A cognitive scientist said such numbers are "easy to misinterpret". [Excerpt] |

**Which are most understandable?** Putting the sources together:

1. **Rank and percentile** are the safest. They need no explanation and rely on something fans already do (compare players).
2. **Playoff odds** are the most wanted, and the easiest to misread. The research on wording is mixed: one review found people "make better choices" with frequencies such as "1 out of 10"; another said it is unclear and depends on the task. A data-visualisation textbook advises that for a general audience, designs that give "a strong intuitive impression of the uncertainty" are better, even at some cost in precision. FiveThirtyEight's answer was dots and rounder language. [Excerpt]
3. **Abstract ratings** (Elo, a power score) work only with a rank and an anchor next to them.
4. **Composite "value" numbers** (WAR and similar) are the least intuitive on their own, which is exactly why the card makers convert them to percentiles. [Excerpt]

---

## 4. Progressive disclosure: simple first, depth on request

"Progressive disclosure" means showing the essentials first and putting advanced or rarely used material one step away. The term comes from Jakob Nielsen of NN/g. [Excerpt: secondary sources quoting NN/g]

Patterns seen:

- **Named views of the same table.** Basketball-Reference offers Totals, Per Game, Per 36 Minutes, Per 100 Possessions and Advanced as separate views of one set of players. A casual fan stays on Per Game; an enthusiast switches. [Excerpt]
- **Summary on top, detail below.** Savant puts the percentile snapshot "front-and-center" with the detailed tables further down the page. [Excerpt]
- **Filters and comparison as optional tools.** Savant's percentile leaderboard has an "Edit Filters" button and a separate player comparison tool. They are available but not in the way. [Excerpt]
- **A free simple tier, a deeper paid tier.** Sports Reference keeps the reference pages simple and puts the heavy query tools in Stathead. kenpom is free with an optional paid tier. (Not a model for Hockey Explorer, but it shows where these sites draw the line between "everyone" and "enthusiast".) [Excerpt]
- **Methodology on its own page.** FiveThirtyEight's "How our predictions work". [Excerpt]
- **Mobile-first as a discipline.** The Pudding says starting with mobile "forces you to pare down your experience to the nuts and bolts, leaving only the necessities". [Excerpt]
- **Row selection.** Sports Reference lets you pick rows and "Show Only Selected Rows", a simple way to compare a few players without a separate tool. [Excerpt]

Not confirmed in this session [Unverified]: FanGraphs' "Dashboard / Standard / Advanced" tabs; Natural Stat Trick's many filter drop-downs (situation, score state, rates vs counts); Cleaning the Glass's approach of showing every stat as a colour-coded percentile.

---

## 5. Explaining stats in plain language

- **A glossary is standard.** Basketball-Reference, Hockey-Reference, FanGraphs (a whole "Library"), kenpom, ESPN and HockeyStats.com all have one. Good entries are one line: "Per Game: a statistic (e.g., assists) divided by games." [Excerpt]
- **Say what a good number looks like.** FanGraphs' "100 is average, 125 is 25% better" is the model. [Excerpt]
- **Translate into rank.** JFresh: "The percentile value of a category indicates what percent of the league that player is superior to." [Excerpt]
- **State the comparison group and the cut-off.** Savant lists the minimum playing time needed to be ranked. Without that, a player with three games tops every list. [Excerpt]
- **Use the unit fans already use.** Hockey-Reference expresses strength of schedule in "goals above/below average, where zero is average". Goals are a unit every fan understands. [Excerpt]
- **Explain the luck stats honestly.** PDO is "the sum of a team's shooting percentage and its save percentage" and is "considered a measure of luck by many analysts". That sentence is all a casual fan needs. [Excerpt: Wikipedia]
- **Admit limits.** JFresh says outright that his headline number is "by no means perfect". This kind of candour is part of why these sites are trusted. [Excerpt]
- **A guide character.** FiveThirtyEight's fox gave reading tips in the margin. A lighter version is a small "How to read this" line under a chart. [Excerpt]

Not confirmed [Unverified]: Sports Reference showing a definition when you hover a column header. On phones, hover does not exist, so any tooltip pattern must also work on tap.

---

## 6. Charts that work for sports on a phone, and ones that do not

Evidence here is thinner than for tables. What was found:

- A chart can be tuned for a small screen only up to a point; after that, switch to a different chart type. [Excerpt: EU Data Visualisation Guide]
- Bar charts and line charts are the recommended types for phones. Limit the number of bars so each can be tapped. Scatter plots should have "a minimal number of data points". Pie charts should have about three slices at most. [Excerpt: Spotfire small-screen guide]
- NPR swapped an annotated line chart for a heatmap on small screens. [Excerpt: EU guide]
- A plain data table is a good fallback and helps accessibility. [Excerpt: EU guide]
- For multi-step visual stories, choose between "keep it scrolly, or stack it". Stacking (one simple chart after another) is the safer phone option. [Excerpt: The Pudding]
- HockeyViz charts need a learned convention ("top right is good, bottom left is bad"), and fans have written primers on how to read them. If a chart needs a primer, it is an enthusiast chart. [Excerpt]

**Likely to work on a phone** (the first three are supported above; the rest are judgement, Unverified):
- Horizontal bars, sorted, with the value printed at the end.
- A single line over time (points pace, rating over the season).
- Word-sized charts inside a row: last-10 pills, a tiny trend line.
- Percentile bars stacked vertically (one stat per line).
- A row of 100 dots for odds ("makes the playoffs in 62 of 100 simulated seasons").
- Small multiples: one tiny chart per team, all on the same scale, stacked in a list.

**Likely to struggle on a phone** (judgement, Unverified unless noted):
- Scatter plots with many labelled points (supported by the Spotfire guidance). Hockey Explorer currently has two of these on its stats page, with details shown on hover. [Read]
- Radar or spider charts.
- Wide heatmap grids with a column per team.
- Multi-line charts with one line per team (16 or more lines).
- Anything that needs hover to be understood.
- Shot maps with small touch targets.

---

## 7. Hockey specifically

### What casual hockey fans look at

No survey of casual fans was found, so this section rests on what beginner guides choose to explain and on what the mainstream box score contains.

- Beginner guides (Sports Illustrated, The Hockey News, NHL.com, DNVR) all start from goals, assists, points, plus-minus and save percentage, and then introduce shot-based stats as the next step. [Excerpt]
- Plus-minus is familiar but weak. Guides caution that it is shared by everyone on the ice and can be inflated by teammates or the goalie. [Excerpt]
- Shot attempts (called Corsi) are described as "plus-minus with shots instead of goals" and stand in for puck possession. [Excerpt]
- PDO (shooting % plus save %) is the standard "is this team lucky?" check. [Excerpt]
- Likely casual-fan list [Unverified, judgement]: standings and points, playoff position, last 10, streaks, goals and points leaders, goalie wins / save % / goals-against average, power play and penalty kill percentages, home and away records.

### What the ECHL feed actually provides

From Hockey Explorer's own code [Read]:
- **Teams:** standings, schedule and results, streaks.
- **Skaters:** games, goals, assists, points, plus-minus, penalty minutes, power-play goals, short-handed goals, game-winning goals, shots, shooting %, points per game.
- **Goalies:** games, minutes, wins, losses, overtime and shootout losses, goals against, shots against, saves, save %, goals-against average, shutouts.
- **Per game:** game summary, box score, and play-by-play that includes shot and goal events with rink coordinates (already used for a shot map).

What is missing: ice time for skaters, shot attempts that missed or were blocked, who was on the ice for each event, and any tracking data. That rules out most modern "advanced" hockey stats.

### What can credibly be offered

**Strong footing (results only):**

1. **Elo team rating.** FiveThirtyEight's NHL recipe, as published: every team starts around 1500; the home team gets +50 points; after each game the winner takes points from the loser; the update speed (the "K-factor") is 6, much lower than the 20 used for football and basketball because single hockey games are noisy; bigger wins count more, with shrinking returns (multiplier 0.6686 × ln(goal margin) + 0.8048); regulation, overtime and shootout wins are treated the same; between seasons a team keeps 70% of its rating and moves 30% back toward 1505. [Excerpt: FiveThirtyEight methodology and Neil Paine's write-up]
2. **Playoff odds by simulation.** Play out the rest of the schedule thousands of times using the ratings and count how often each team qualifies. FiveThirtyEight ran 50,000; a community NHL app runs 1,000; Opta and Squawka run 10,000. [Excerpt]
3. **Win chance for each upcoming game**, and **game quality / importance scores** to flag "game of the night". [Read: FiveThirtyEight data layout]
4. **Goal-difference based ratings.** Hockey-Reference's Simple Rating System combines goal difference and schedule strength, in goals. A Yale student group applying Elo to college hockey found goal difference "more predictive than just considering wins and losses". [Excerpt]
5. **"Expected record" from goals** (the Pythagorean formula). A published paper finds it "applies just as well to hockey as it does to baseball", with an exponent of roughly 1.9 to 2. A team well above its expected record has probably been lucky. [Excerpt: Dayaratna and Miller; Hockey Writers]
6. **Points pace.** Current points projected over a full season, as a single line against the playoff cut line. Simple arithmetic.
7. **PDO as a luck gauge.** Needs only team shooting % and save %. [Excerpt for the definition]
8. **Special-teams index.** Power play % plus penalty kill %, with 100 as roughly break-even. [Unverified: this is a long-standing hockey rule of thumb, not found in a source this session. It also needs team power-play totals, which were not seen in the feeds the site currently calls; they may be derivable from game summaries.]
9. **Percentile bars for players**, using the stats already shown (goals, assists, points per game, shots, shooting %; save % and goals-against for goalies), with a minimum-games cut-off.

**Possible with care (uses the play-by-play):**

10. **Shot share**: a team's share of all shots on goal in its games. This is a rough stand-in for possession. It is weaker than the NHL version, which also counts missed and blocked attempts.
11. **Shot-location summaries**, such as share of shots from close range. The coordinates exist, but their accuracy at ECHL rinks is unknown.

**Not credible with this data:**

- Expected goals models comparable to the NHL's, player WAR or "value" ratings, on-ice shot shares per player, per-60-minute rates for skaters (no ice time), and anything based on zone entries, passes or tracking.

**ECHL-specific cautions** [Unverified, background]: rosters change far more than in the NHL because players are called up and sent down through the season, so a team's past results say less about its future. A team rating should probably react faster than the NHL setting, or be presented with less confidence. Any model should be back-tested on past ECHL seasons before odds are shown publicly.

---

## Site profiles: what each does well and what to borrow

**FiveThirtyEight (sports forecasts; now closed)**
- Does well: one rating, a few probability columns, separate plain-language methodology, published data, serious thought about uncertainty. [Excerpt / Read]
- Borrow: the four-column forecast table; "how this works" page; game quality and importance scores; dots or rounded odds instead of false precision.

**Baseball Savant**
- Does well: a percentile snapshot at the top of every player page, with one colour rule (blue low, red high); a comparison tool; filters hidden behind one button; a public changelog of new features. [Excerpt]
- Borrow: percentile bars as the top of the player page; minimum-games cut-off stated; keep the full stat table underneath.

**Sports Reference (Hockey-Reference, Basketball-Reference, FBref)**
- Does well: the same table offered as Totals / Per Game / Advanced; one-line glossary; select-rows-to-compare; export and share. Plain, fast, predictable. [Excerpt]
- Borrow: Totals vs Per Game toggle; the glossary format; goals as the unit for team ratings.

**JFresh player cards / HockeyStats.com**
- Does well: turns intimidating numbers into percentiles; splits a player into a few named parts (offence, defence, finishing); publishes an explainer for each card version and is frank about limits. [Excerpt]
- Borrow: the explainer habit and the honesty. Do not borrow the single overall rating; the data cannot support it.

**MoneyPuck**
- Does well: fan-question framing ("deserve to win"), a power score made of three named parts, playoff odds through each round, an "about" page describing the model. [Excerpt]
- Borrow: name the ingredients of any composite number; phrase features as questions.

**kenpom**
- Does well: one deliberately plain ranked table whose headline number is offence minus defence; a short ratings glossary. Used by coaches and the tournament committee, which shows a plain table can carry real authority. [Excerpt]
- Borrow: the confidence to ship one good table instead of a dashboard.

**FanGraphs**
- Does well: a full library of plain-language stat explanations; "100 is average" indexes. [Excerpt]
- Borrow: the "100 = average" convention for any adjusted stat.

**Datawrapper (a tool, not a sports site, but its table guidance is the most practical)**
- Does well: tables with a bar or heatmap on the key column, sparklines, fewer columns on mobile. [Excerpt]
- Borrow: its table rules, more or less whole.

**HockeyViz**
- Does well: rich, original hockey charts covering games, seasons and teams. [Excerpt]
- Borrow with caution: fans needed primers to read them. Good inspiration for an enthusiast corner, not for defaults.

**The Pudding**
- Does well: mobile planned from the start; stacked or step-by-step stories on small screens. [Excerpt]
- Borrow: design the phone version first.

Not profiled for lack of evidence this session: Cleaning the Glass, Natural Stat Trick, Evolving-Hockey, EliteProspects, Understat, Dunks & Threes, Bball-Index, and the NYT Upshot. Searches returned nothing usable on their design. See Gaps.

---

## Principles checklist

Hold any stats page against these questions.

**Purpose**
- [ ] Can you say in one sentence what question this page answers for a fan?
- [ ] Is the answer visible without scrolling on a phone?

**Tables**
- [ ] Six or fewer columns showing by default on a phone?
- [ ] Name column and header row stay in view while scrolling?
- [ ] Numbers right-aligned, in equal-width digits, with consistent decimals?
- [ ] Sorted by the stat most people care about, with every column sortable?
- [ ] At most one or two columns carrying bars or shading?
- [ ] Light horizontal lines only; no boxes around cells?

**Meaning**
- [ ] Does every abbreviation have a one-line definition reachable by tap?
- [ ] Does every unfamiliar number come with a rank, a percentile, or a comparison to league average?
- [ ] Is the comparison group stated (for example "skaters with 10+ games")?

**Depth**
- [ ] Is there a simple default and a clear way to see more (Totals / Per game / More stats)?
- [ ] Does the summary sit beside the real stats, not in place of them?

**Charts**
- [ ] Does the chart work at phone width with no hover?
- [ ] Is it a bar, a single line, or a small in-row chart? If not, is there a strong reason?
- [ ] Is there a one-line "how to read this" where needed?

**Honesty**
- [ ] Are probabilities rounded sensibly, never shown as 0% or 100% while still possible?
- [ ] Is there a plain-language "how this works" page for any model?
- [ ] Are known limits stated?

---

## What this means for Hockey Explorer

These are options for the team to discuss, not decisions. They are grouped by how much they change the site. Effort guesses are rough.

### Group A: presentation fixes with no new stats (lowest risk)

1. **Trim default columns on phones.** The career table on a player page currently has 12 stat columns for skaters and 12 for goalies, plus season and team. [Read; other tables were not counted] Option: show about five by default (for skaters: GP, G, A, PTS, +/-) with a "More stats" switch.
2. **Totals / Per game switch** on player tables, following Sports Reference.
3. **Glossary plus tap-for-definition** on every column header. One line each.
4. **Check the table basics**: pinned name column, equal-width digits, right alignment, a visible sort arrow. The stylesheet already uses sticky positioning in places; worth confirming it covers the first column on every table. [Read]
5. **Add rank context** to team and player pages: "3rd in the division in goals for", "12th in the league in points".
6. **Rethink the two scatter plots** on the stats page for phones. They rely on hover to show who each dot is. [Read] Options: replace with sorted bars on small screens, or label only the top handful of players.

### Group B: summary patterns built from data the site already has

7. **Percentile bars at the top of player pages**, Savant-style, for five or six familiar stats. Needs a minimum-games rule and a line saying who the comparison group is.
8. **In-row mini charts** in standings: the last-10 pills already exist on team pages [Read]; a tiny goal-difference trend could sit in the standings row.
9. **Points pace line** against the playoff cut line. The site already has a "Playoff race" view to build on. [Read]
10. **"Luck check" on team pages**: actual record against expected record from goals, and PDO, each with a one-sentence explanation.

### Group C: a FiveThirtyEight-style forecast (highest interest, highest care)

11. **Team strength rating (Elo)** from scores, using the published NHL recipe as a starting point.
12. **Playoff odds** from simulating the rest of the season.
13. **Win chance on each upcoming game**, and a "game of the night" pick from quality and importance scores.
14. **A plain-language "How this works" page** and a visible "last updated" time.

Points to settle before committing to Group C:
- **Back-testing.** Would the ratings have predicted past ECHL seasons better than simply using the standings? If not, do not publish odds.
- **Where the calculation runs.** The site is static and loads live data in the browser. Simulating thousands of seasons on a phone on every visit may be slow. Alternatives are a smaller number of simulations, or a script that computes results ahead of time into a data file (the way the news file is produced today).
- **Playoff format and tie-breakers.** The simulation must follow the ECHL's actual qualification rules, including any use of points percentage. These were not researched here.
- **How to show the odds.** Rounded percentages, "about 3 in 5", or a row of dots. Research on which wording is best is mixed, so this is a design choice worth testing with a few real fans.
- **Tone.** The site is unofficial. Odds should be clearly labelled as a fan-built estimate.

### Group D: enthusiast extras (only if there is appetite)

15. **Shot share** by team, from the play-by-play.
16. **A dedicated "Analytics" area** so deeper material never crowds the default pages.

### A suggested order for discussion

Group A first, because it improves every existing page and carries no risk of being wrong. Then items 7 and 9 from Group B, which give the biggest "feels like a modern stats site" gain. Group C is what the owner's "538-style" ambition points at, and it is feasible, but it should follow a back-test and deserves its own short plan.

---

## Sources

Read in full this session:
- FiveThirtyEight NHL forecast data description: https://github.com/fivethirtyeight/data/tree/master/nhl-forecasts
- FiveThirtyEight NBA forecast data description: https://github.com/fivethirtyeight/data/tree/master/nba-forecasts
- matplotlib "fivethirtyeight" style file (a third-party imitation of the look): https://github.com/matplotlib/matplotlib/blob/main/lib/matplotlib/mpl-data/stylelib/fivethirtyeight.mplstyle
- Hockey Explorer source code (`js/api.js`, `js/app.js`, `css/style.css`)

Seen as search-result excerpts only (pages could not be opened):

FiveThirtyEight and forecasting
- How we designed the look of our 2020 forecast: https://fivethirtyeight.com/features/how-we-designed-the-look-of-our-2020-forecast
- How our NHL predictions work: https://fivethirtyeight.com/methodology/how-our-nhl-predictions-work/
- What our new NHL forecast says about this season: https://fivethirtyeight.com/features/what-our-new-nhl-forecast-says-about-this-season
- Anna Wiederkehr's design thread: https://x.com/wiederkehra/status/1287872080474603521
- Information is Beautiful Awards entry: https://www.informationisbeautifulawards.com/showcase/5638-fivethirtyeight-s-2020-election-forecast
- FlowingData on the 2020 forecast: https://flowingdata.com/2020/08/12/fivethirtyeight-launches-2020-election-forecast/
- The Hill on the forecast and the fox: https://thehill.com/opinion/campaign/515291-theres-more-than-meets-the-eye-in-2020-election-forecasts/
- Study Hall Q&A with Jasmine Mithani: https://studyhall.xyz/qa-jasmine-mithani-visual-journalist-at-fivethirtyeight/
- Real Life, "What the Chart Wants" (critique): https://reallifemag.com/what-the-chart-wants/
- Neil Paine, how my NHL Elo ratings and forecast work: https://neilpaine.substack.com/p/how-my-nhl-elo-ratings-and-forecast
- Font critique of a FiveThirtyEight graphic: https://harukihill.github.io/FontCritique.html
- Replicating 538's plot styles: https://camdavidsonpilon.github.io/2014/11/02/Replicating-538's-plot-styles-in-Matplotlib.html
- Opta season predictions: https://theanalyst.com/articles/opta-football-predictions
- MoneyPuck about page and power rankings: https://moneypuck.com/about.htm and https://moneypuck.com/power.htm

Tables and charts
- Matthew Ström, Design better data tables: https://matthewstrom.com/writing/tables
- Datawrapper, What to consider when creating tables: https://www.datawrapper.de/blog/guide-what-to-consider-when-creating-tables
- Datawrapper, Heatmaps for tables: https://www.datawrapper.de/blog/heatmaps-for-tables/
- Datawrapper docs, How to create a table: https://www.datawrapper.de/docs/how-to-create-a-table
- NN/g, Data Tables: Four Major User Tasks: https://www.nngroup.com/articles/data-tables/
- NN/g, Mobile Tables: https://www.nngroup.com/articles/mobile-tables/
- NN/g, Progressive Disclosure: https://www.nngroup.com/articles/progressive-disclosure/
- Adobe Research, Web table formatting affects readability on mobile devices: https://research.adobe.com/publication/web-table-formatting-affects-readability-on-mobile-devices
- A List Apart, Web Typography: Tables: https://alistapart.com/article/web-typography-tables/
- Stephen Few workshop summary: https://www.southeast.edu/about/files/designing-effective-tables-charts-201206.pdf
- Edward Tufte, Sparkline theory and practice: https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/
- EU Data Visualisation Guide, choosing charts by medium: https://data.europa.eu/apps/data-visualisation-guide/choosing-charts-the-medium
- Spotfire small-screen guide: https://docs.tibco.com/pub/spotfire/general/Design/SmallScreen/small_screens_guide/topics/types_of_visualizations_optimized_for_mobile_experience.html
- The Pudding, Responsive scrollytelling best practices: https://pudding.cool/process/responsive-scrollytelling/
- Claus Wilke, Visualizing uncertainty: https://clauswilke.com/dataviz/visualizing-uncertainty.html
- Review of uncertainty communication research: https://pmc.ncbi.nlm.nih.gov/articles/PMC7159394

Summary patterns and stat sites
- MLB.com on the Savant player pages: https://www.mlb.com/news/baseball-savant-statcast-player-pages-new-look
- Baseball Savant percentile leaderboard and changelog: https://baseballsavant.mlb.com/leaderboard/percentile-rankings and https://baseballsavant.mlb.com/changelog/2026-07-20-player-comparison-tool
- How to analyze a hitter's Savant page: https://tdabaseball.com/post/how-to-analyze-a-hitter-s-baseball-savant-page
- JFresh player card explainers: https://jfresh.substack.com/p/2022-nhl-player-cards-explainer and https://jfresh.substack.com/p/player-card-20-explainer
- Reader-written player card explainer (critique): https://sid813.substack.com/p/player-card-explainer
- HockeyStats.com glossary: https://hockeystats.com/about/glossary
- Basketball-Reference glossary: https://www.basketball-reference.com/about/glossary.html
- Hockey-Reference glossary: https://www.hockey-reference.com/about/glossary.html
- Sports Reference, how to share data: https://www.sports-reference.com/blog/2012/08/how-to-share-s-r-stats/
- FanGraphs Library, wRC and wRC+: https://library.fangraphs.com/offense/wrc
- kenpom ratings explanation and glossary: https://kenpom.com/blog/ratings-explanation/ and https://kenpom.com/blog/ratings-glossary/
- HockeyViz primer by a fan blog: https://fogsquad.blogspot.com/2018/03/hockeyviz-primer.html
- Defector on win probability graphics: https://defector.com/espns-win-probability-graphic-wants-to-give-you-gambling-brain
- Awful Announcing on fan reaction: https://awfulannouncing.com/espn/many-fans-not-pleased-espn-showing-win-probability-cardinals-cubs.html
- FlowingData, Calculating win probabilities: https://flowingdata.com/2022/04/20/calculating-win-probabilities

Hockey
- Sports Illustrated fancy stats primer: https://www.si.com/nhl/2014/09/29/fancy-stats-primer-advanced-analytics-corsi-fenwick-pdo-qualcomp
- DNVR, Demystifying hockey analytics: https://thednvr.com/avalanche/demystifying-hockey-analytics-part-1-intro-and-the-basics/
- Sports Reference, What the heck is Corsi?: https://www.sports-reference.com/blog/2016/10/what-the-heck-is-corsi-a-primer-on-advanced-hockey-statistics/
- Wikipedia, Analytics (ice hockey): https://en.wikipedia.org/wiki/Analytics_(ice_hockey)
- Dayaratna and Miller, Pythagorean formula in hockey: https://arxiv.org/abs/1208.1725
- Hockey Graphs, Exceeding Pythagorean Expectations: https://hockey-graphs.com/2015/09/15/exceeding-pythagorean-expectations-part-2/
- Yale Daily News on Elo for college hockey: https://yaledailynews.com/?p=138318
- Community NHL odds app: https://github.com/steodose/NHL-Odds

---

## Gaps and caveats

- **Almost nothing was read first-hand.** The network blocked every site on the study list, plus the Internet Archive. Findings marked [Excerpt] rest on search snippets. Before acting on any single point, open the source.
- **No screens were looked at.** This document describes design from text. It contains no first-hand observation of how any of these sites look or behave on a phone today. A useful next step is for someone to spend an hour on a phone with Baseball Savant, Hockey-Reference, MoneyPuck and an archived FiveThirtyEight NHL page, taking screenshots.
- **FiveThirtyEight's sports design was never documented by them, as far as could be found.** The detailed design write-up is for the election forecast. Applying it to sports pages is a reasonable inference, not a quoted fact. The specific table details most people remember (shaded probability cells, "<1%", rating trend lines) are unverified.
- **Sites with no usable evidence:** Cleaning the Glass, Natural Stat Trick, Evolving-Hockey, EliteProspects, Understat, Dunks & Threes, Bball-Index, NYT Upshot. They are not profiled for that reason, not because they are less instructive.
- **Thin areas:** mobile chart guidance (two general sources, neither sports-specific); sorting and column grouping (no source text captured); colour-blind-safe palettes (nothing found); Tufte and Few (secondary summaries only).
- **"What casual fans care about" is inferred**, from what beginner guides cover. No survey or usage data was found. The site's own analytics, if any exist, would be better evidence.
- **No ECHL-specific analytics work was found.** All modelling evidence is from the NHL or college hockey. Whether Elo-style ratings predict ECHL results well is untested. Comments about roster churn are background knowledge, not sourced.
- **The special-teams index** (power play % plus penalty kill %) is a rule of thumb that was not sourced, and the team totals it needs were not confirmed to be in the feed.
- **Shot coordinates** exist in the feed, but their accuracy was not assessed.
- **ECHL playoff format and tie-break rules** were not researched and matter for any playoff-odds feature.
- Some search results came through a summarising tool. Quotations are reproduced as the tool gave them and could contain small transcription errors.
