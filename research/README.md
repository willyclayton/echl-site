# Research: what the best sports websites do

Background reading for Will and Jake **before** any design or organization changes to Hockey Explorer.
Nothing here has been applied to the site. Everything under "options" is for discussion, not a decision.

## Read this first: how solid is the evidence?

This session's network blocked almost every site being studied (ESPN, NHL.com, NBA.com, Similarweb,
FiveThirtyEight, the Internet Archive, Nielsen Norman Group and others). So:

- **No site was looked at live.** Findings come from search-result summaries and excerpts, not opened pages.
- **Traffic numbers are second-hand** and stitched from different tools and months; treat them as rough sizes, not exact ranks.
- **Each file labels its claims** as read in a source this session or as unverified background knowledge.
  Much of the "current layout" comparison table in file 02 is unverified.
- Before deciding anything, spend 20 minutes each on a phone with NHL.com, ESPN's NHL section,
  SofaScore and FlashScore, and check the claims that matter to the decision.

## The files

| File | Angle | Length |
|---|---|---|
| [01-traffic-and-engagement.md](01-traffic-and-engagement.md) | Which sports sites are most visited, and what people come for | ~4,000 words |
| [02-design-and-organization.md](02-design-and-organization.md) | Homepages, menus, core pages and redesign backlash at the big league and media sites | ~4,800 words |
| [04-echl-fan-demographics.md](04-echl-fan-demographics.md) | Who ECHL fans are, and what that means for how simple the design should be | ~3,700 words |
| [05-site-ui-review.md](05-site-ui-review.md) | Ten reviewers' findings on the live site: navigation, motion, buttons, spacing, page by page | 80 findings |
| [03-minimal-stats-and-data-viz.md](03-minimal-stats-and-data-viz.md) | FiveThirtyEight-style clarity: tables, summaries, charts, and which analytics the ECHL data supports | ~6,500 words |

Each has "Key findings" at the top, a "What this means for Hockey Explorer" section, sources and a list of gaps.

## Where the three agree

1. **Scores are the front door.** Score sites get 60–85% of visits direct (people bookmark them), and the
   worst redesign backlashes were about scores and stats getting slower or harder to reach.
2. **Phone first.** Most sports traffic is mobile; visits are short (3–5 pages, 3–7 minutes).
   Visible navigation (a bottom bar) beats hidden menus; wide tables should stay tables, with the name column pinned.
3. **Stick to the conventional sections.** Scores, Schedule, Standings, Stats, Teams, Players — in roughly
   that order — and don't reorder familiar stat columns.
4. **Show less, explain more.** The FiveThirtyEight feel is restraint: a few columns, one rating, plain-language
   method notes. Percentiles and ranks ("3rd in the league") are the easiest summaries for casual fans,
   shown beside the real numbers, not instead of them.
5. **Every player, team and game deserves its own permanent, linkable page.** Reference sites get ~40%+ of visits
   from search; that is the realistic growth path for a small stats site.
6. **Speed is our edge.** Big sports sites are slow because of ads, trackers and video. Ours carries none.
7. **Not supported for a site our size:** news, video, fantasy and betting as traffic drivers.

Hockey Explorer already does much of this (bottom tab bar, score strip, followed team, pinned columns,
glossary), so most options are tuning rather than rebuilding.

## Questions for the team to settle

- Should News stay first in the top menu, or should scores lead?
- Which items earn the phone bottom-bar slots?
- Scores-first homepage, or the current front-page layout?
- Should picking a favourite team do more (your team's games first everywhere)?
- Do the two hover-dependent scatter plots on the stats page work on phones?
- Do we want a 538-style team rating and playoff odds? It is feasible from scores alone, but should be
  back-tested on past ECHL seasons before it is shown to anyone.
- Not credible with our data: expected-goals models, WAR-style ratings, per-60 rates (no ice-time data).

## To firm this up later

Allowing these hosts in the session's network settings would let the research be redone against the real pages:
similarweb.com, semrush.com, nhl.com, nba.com, mlb.com, espn.com, nngroup.com, web.archive.org,
fivethirtyeight.com, datawrapper.de, baseballsavant.mlb.com, hockey-reference.com, moneypuck.com.
