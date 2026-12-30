# Research 02: Design, layout and site organization of the major sports sites

Prepared 30 December 2026 for the Hockey Explorer team. This is a write-up for discussion only. No website code was changed.

**How to read the evidence labels.** This session's network blocked every direct page load (NHL.com, NBA.com, MLB.com, NFL.com, ESPN, CBS, Yahoo, BBC, NN/g, the Wayback Machine and others all failed). Only web search worked. So nothing below was seen on a live page.

- **[S]** = read this session in a search result's summary of the cited source. I did not open the full page, so wording and detail are second-hand.
- **[U]** = unverified. From background knowledge of these sites. They change layout often, so check on a phone before relying on it.

---

## Key findings

1. **The same six sections appear almost everywhere, in almost the same order: Scores, Schedule, Standings, Stats, Teams, Players.** ESPN's league sections use "Home, Scores, Schedule, Standings, Stats, Teams" [S]. NHL.com and NBA.com menus lead with the same group before news, video, fantasy and shop [S].
2. **Scores come first, and fans punish sites that bury them.** The loudest backlash on record (NHL.com 2016, Yahoo Sports 2013, ESPN's 2025 box score) was all about utility being made harder: scores slow or oversized, endless scrolling, hard-to-read dark styling, familiar stat columns reordered [S].
3. **Don't reorder what fans read by habit.** ESPN changed the column order of NBA box scores in 2025 and reverted after weeks of complaints and public criticism from its own analyst [S]. Stat tables are a convention, not a canvas.
4. **On phones, visible navigation beats hidden navigation.** NN/g's 179-person study found hidden (hamburger) menus cut discoverability almost in half [S]. BBC Sport tested a bottom tab bar against no bar and saw 7.4–8.5% more content read or watched [S]. SofaScore replaced its hamburger with a bottom bar [S].
5. **"Follow my team" is the main personalization feature on every big product**, and it mostly does two things: puts your team's games first and gives you a one-tap route to the team page (ESPN, NBA, NHL app, BBC My Sport, Yahoo, The Athletic, SofaScore, FlashScore) [S].
6. **Wide stat tables are kept as tables, not turned into cards.** The accepted pattern is sideways scroll with the first column (team or player) frozen, a visible hint that more columns exist, and a few key columns first (NN/g, Sports Reference, Chrome guidance) [S].
7. **Sports sites are slow mostly because of ads, trackers and video, not data.** A 2016 Radware test found only 6% of top sports sites interactive in under 3 seconds [S]. A small static fan site can beat the big sites on speed, and speed is the thing fans notice.
8. **Redesign rollouts fail when they launch mid-season, all at once, with no way back.** NHL.com 2016 launched on 1 February, mid-season, and drew criticism "well beyond the expected" [S].

---

## Comparison table

Cells marked [U] could not be checked this session.

| Site | Homepage order (top down) | Primary nav (order) | Mobile nav pattern | Standout feature |
|---|---|---|---|---|
| **NHL.com** | Score strip across the top, then featured stories/video [U]. Scores "across the top" confirmed historically (2014, 2016 reports) [S] | Scores, Schedule, Stats, Standings, EDGE, News, Video, Players, Fantasy, NHL Unites, Teams (from cached pages; order has varied) [S] | Web: hamburger [U]. App: "Latest" feed as hub, favourite-team icon [S] | EDGE puck/player tracking stats; date-based URLs for schedule and standings [S] |
| **NBA.com** | Score strip, featured game/video, headlines [U] | Games, Schedule, Watch, League Pass, News, NBA Cup, Stats, Standings, Teams, Players, then Fantasy, Store, Tickets [S] | App: tab bar with vertical "For You" video feed [S for the feed, U for the bar] | Favourite teams and players drive the feed; each game has its own tabbed pages (box score, game charts) [S] |
| **MLB.com** | Score strip, lead story, video [U] | Not confirmed. An older review found Standings tucked under the Stats mega-menu [S, dated] | [U] | Gameday game page with several views (story, box score, video, inning-by-inning) and persistent navigation at the bottom [S, 2010 source] |
| **NFL.com** | [U] | Not confirmed | [U] | 2024–25 rebuild by Code and Theory "reorganized around high-intent moments: scores, schedules, standings and game details"; app has a "game switcher" [S, agency's own account] |
| **ESPN** | Persistent scoreboard, then top headlines and a personalized feed (2015 redesign) [S] | League sections: Home, Scores, Schedule, Standings, Stats, Teams [S] | 2015: score bar collapses to a dropdown for sport/league/date on small screens [S]. App tabs [U] | Favourites: 40M+ fans had picked a team by 2015; users can add, remove and reorder sports in the nav [S] |
| **The Athletic** | Top stories, upcoming games, recent scores (app home) [S] | Scores tab on the nav bar; leagues and teams via a "Following" panel [S] | Bottom tab bar for main sections, scrolling top bar for sub-sections [S] | Follow teams, leagues and authors; article-first, few tables [S/U] |
| **CBS Sports** | [U] | League sections similar to ESPN's [S, thin] | [U] | Nothing verified this session |
| **Yahoo Sports** | [U] | [U] | App: "My Teams" favourites [S]. Fantasy app: three sections, Teams, News, Scores [S] | 2024 fantasy redesign goal was "refine, not reinvent" [S] |
| **BBC Sport** | Lead story and live coverage; scores/fixtures have their own destination pages [S, 2012] | Horizontal bar of the most popular sports, plus a "More Sports" dropdown [S, 2012] | App: bottom tab bar, adopted after testing [S] | My Sport: one page of news and scores for chosen teams, reorderable [S] |
| **FlashScore** | Scores list is the homepage [U] | Sports across the top, leagues down the side [U] | [U] | Star any match or team (up to 200 each); match detail moved from a small pop-up to a full page [S] |
| **SofaScore** | Matches list with pinned leagues and "Recommended for you" on top [S] | Bottom bar: Sport, Favourites, Feed, Fantasy [S] | Bottom bar, replaced an earlier hamburger [S] | Star (follow) and bell (notify) are separate actions; starred teams rise to the top on game day [S] |
| **theScore** (app) | Favorites feed, then Discover [S, 2017] | — | Bottom navigation bar [S] | Cautionary tale: 2017 redesign brought a wave of bad reviews [S] |

---

## 1. Homepage structure

**What was confirmed [S]**

- ESPN's 2015 redesign was built around "prominently displaying scores" in a persistent scoreboard, with promoted content below. ESPN's product lead said his biggest worry was whether users would adapt from looking "above the fold" to scrolling.
- The NHL's 2014 homepage used a larger navigation bar carrying the scores and clock of every game in play. Its 2019 homepage was "redesigned from the ground up" to make games, scores, standings and teams easier to follow (league's own words).
- The NFL.com rebuild was framed around what fans arrive wanting on a game day: scores, schedule, injuries and how to watch.
- BBC Sport's 2012 research found live content was being missed because the homepage could not promote it well. The fix was dedicated pages for live scores, results, fixtures and tables.
- The Athletic's app home shows top content, upcoming games and recent scores.
- SofaScore's home is the match list itself, with your pinned leagues and favourites first.

**The shared pattern [partly U]**

1. Slim header: logo, main menu, search, favourite team.
2. Score strip or scoreboard for today (yesterday's finals in the morning, tonight's games later).
3. One featured item: the biggest live game or the top story.
4. Headlines.
5. A compact standings or leaders block.
6. Video, then everything else.

The two families differ on step 2. League and media sites (NHL, NBA, ESPN) use a thin strip and give the page to stories and video. Score products (FlashScore, SofaScore) make the full scoreboard the homepage. A site with no original journalism is closer to the second family.

## 2. Navigation and information architecture

**Menu order [S].** Results first, then reference, then content and commerce:

- ESPN league pages: Home, Scores, Schedule, Standings, Stats, Teams.
- NHL.com: Scores, Schedule, Stats, Standings, EDGE, News, Video, Players, Fantasy, NHL Unites, Teams.
- NBA.com: Games, Schedule, Watch, League Pass, News, NBA Cup, Stats, Standings, Teams, Players, then Fantasy, Store, Tickets.

**Scores vs Schedule.** They are separate items on NHL.com and ESPN. NBA.com uses "Games" plus "Schedule". Scores is "one day, with results". Schedule is "many days, by date or by team". URLs seen in search results show the day in the address, for example `nhl.com/schedule/2025-02-14` and `nhl.com/standings/2026-03-25/league`, and a team filter on `nba.com/schedule/hawks` [S]. So any day or team view can be linked and shared.

**How teams are reached.** A "Teams" menu item opening a grid or list by division [S for NHL.com having a Teams dropdown; grid layout U]. Team logos in the score strip and every table row also link to the team [U].

**Lessons from BBC Sport's testing [S].** A horizontal bar cannot hold everything, so show the most-used items and put the rest in one clearly marked "More" dropdown. Placing a "Live Scores" link beside the dropdown made users miss the dropdown. Mixing two kinds of thing (events and sports) in one bar confused people.

**Search.** Not covered by any source I could read. [U]: a magnifier icon in the header that finds teams and players by name, with players the most common target.

**Follow my team [S].**

- ESPN: favourites since at least 2013; 40M+ fans had picked a team by 2015; nav can be reordered.
- NBA app: favourite teams and players shape the feed.
- NHL app: the "Latest" feed can focus on your team; favourite-team icon; goal alerts.
- BBC My Sport: one page for your teams; needs a BBC account.
- SofaScore: star to follow, bell to be notified, kept separate. Starred teams appear at the top of the match list on game day.
- FlashScore: star matches and teams; finished matches clear themselves from the list.

**Bottom tab bar vs hamburger [S].**

- NN/g (2015, 179 participants): hidden navigation is found and used less, tasks take longer, and they recommend visible or partly visible navigation.
- BBC Sport app, four-week test: two bottom-bar versions raised content consumption 7.4% and 8.5% against no bar. Time in app fell about 4%, which may simply mean people found things faster.
- SofaScore: bottom bar replaced the hamburger.
- Smashing Magazine (secondary): no more than five items in a tab bar; a hamburger is fine for secondary items.
- Caution: theScore's 2017 bottom bar was among the things users complained about. Changing navigation people already know has a cost.

## 3. Core page designs

Little of this could be verified without opening pages. Verified items are marked.

**Scoreboard and game cards.** [U]: two stacked rows (logo, short team name, score), a status line (start time, "2nd 14:32", "Final/OT"), the loser dimmed, and the whole card tappable. Extras such as scorers or records are optional. [S]: NHL fans complained in 2016 that scores across the top were "too big" and that there was "no obvious link to a game recap". A 2016 app change that showed only six games before scrolling was also criticized. The lesson is to show every game of the day at a glance and make the route into each game obvious.

**Game detail.** [S]: NHL.com game addresses end in a named view (`/gamecenter/…/recap`), NBA.com has `/game/…/box-score` and `/game/…/game-charts`, and MLB game pages have long offered story, box score, video and inning-by-inning views with persistent navigation. So the pattern is a fixed score header with tabs below, each tab linkable. [U]: usual tab order is Summary (scoring by period, goals, three stars), Box score, Play-by-play, then extras. Summary is the default. [S]: SofaScore users said Details and Lineups are the tabs that matter and objected when a new Commentary tab was placed second. FlashScore moved match detail from a pop-up window to a full page.

**Box scores.** [S]: ESPN's 2025 change moved points beside minutes and pushed shooting numbers to the far end. Fans and ESPN's own analyst objected, and ESPN restored "points first, field-goal shooting next". Keep the order fans know.

**Standings.** [S]: NHL.com standings addresses include a date and a view (`/league`), so there are switchable views (division, conference, league, [U] wild card) and standings as of a date. [U]: default view is by division or conference; default columns are games played, record, points and a few more; the rest sit to the right or behind an "expanded" switch; a line marks the playoff cut-off.

**Schedule.** [S]: one address per day and a team filter. [U]: a row of dates to step through, a calendar jump, and a team's schedule on its own page with results filled in.

**Team page.** [U]: header with logo, record and standing; then next game and last game; then sub-tabs for Schedule, Roster, Stats and News.

**Player page.** [U]: header with headshot, number, position and basic bio; a row of this-season numbers; then tabs for season-by-season totals and game log. [S]: Sports Reference found its in-page navigation was "easy to overlook", so users kept asking for features that already existed. In 2025–26 it moved that navigation to a sidebar that opens on tap and made it the same on phone and desktop.

## 4. Mobile behaviour

- **Sticky headers.** NN/g advises making navigation sticky for easy access, and has an article on keeping sticky headers small [S, title and summary only]. [U]: keep it to one slim row on a phone.
- **Wide tables.** NN/g: sideways scrolling is "somewhat acceptable" for big tables on phones if the table visibly continues off-screen, for example a column cut off at the edge. NN/g also recommends freezing the header row and first column so people keep their place, with light borders or zebra striping. Sports Reference freezes the left column on wide tables and repeats header rows inside long tables. One counterpoint: a frozen column eats width on narrow screens, so keep it narrow (team code, or surname) [S].
- **Small-screen score bar.** ESPN replaced the full score bar with a dropdown for sport, league and date [S].
- **Swipeable date pickers.** No source found. [U]: a horizontal strip of days centred on today is the common app pattern.
- **Dark mode.** NN/g: popular but not critical, and users think of it as a phone-wide setting rather than a per-site choice [S]. Yahoo Sports forced a dark background with lighter text on everyone in 2013 and got eye-strain and readability complaints [S]. Follow the device setting and offer a switch.
- **Loading states.** NN/g: skeleton screens suit full-page loads and reduce perceived wait; spinners and progress bars suit other cases [S].
- **Layout shift.** Content that loads late and pushes the page down is penalized by Google's page metrics and annoys readers [S, DebugBear]. Reserve space for scores before they arrive.

## 5. Visual design

Mostly background knowledge, because no pages could be viewed.

- **Colour.** [U]: neutral page (white or near-black), one brand accent, and team colour carried by logos and small accents rather than large text areas. [S]: SIDEARM Sports (college athletics sites) says brand colours often fail contrast checks and targets 4.5:1 for all text. FotMob, often praised by users, is described as mostly white with one green accent so that "content is the dominant visual focal point".
- **Typography.** [U]: plain sans-serif, numbers set so digits line up in columns, condensed bold type for scores. League sites use custom brand fonts. Not verified.
- **Density.** [S]: both extremes draw complaints. Yahoo 2013: bigger text and endless scrolling. FlashScore redesign: "too much spacing" between games. SofaScore: can "feel overwhelming". Fans of score products want compact rows.
- **Logos and headshots.** [U]: small logos in every score row and table row; headshots on player pages and leader lists, not in dense tables.
- **Cards vs tables.** [U/S]: cards for things you tap (games, players, news); real tables for things you compare (standings, stats). Chrome's guidance does describe stacking table rows into cards on small screens, but NN/g and the sports sites favour keeping comparison tables as tables.

## 6. Published research, critiques and backlash

| Case | What changed | What users said | Lesson |
|---|---|---|---|
| NHL.com, Feb 2016 [S] | Full relaunch mid-season on new technology | "Looks more like a blog than a useful site"; scores slow and "too big"; "huge amount of scrolling"; no clear link to recaps; standings page "horrible"; a former player complained publicly | Utility before editorial. Don't relaunch mid-season. |
| NHL stats section, 2015 [S] | Redesigned stats pages | "More difficult to navigate"; failures at launch | Stats users are the least tolerant of change. |
| Yahoo Sports, Aug 2013 [S] | Dark background, larger lighter text, endless scroll | Thousands asked for the old design; eye strain; clutter; one fan said it "took the fun out of" watching box scores update | Don't force dark. Don't inflate text at the cost of density. |
| ESPN box scores, 2025 [S] | Stat columns reordered | Weeks of complaints; reverted | Keep conventional stat order. |
| ESPN.com, 2015 [S] | Persistent scores, personal feed, one design across devices | Mixed; some harsh reader comments; no evidence of a rollback | A scores-first redesign can land if scores stay easy. |
| theScore, 2017 [S] | New interface, Favorites feed, Discover, bottom bar | Flood of poor reviews on Android | Regular users dislike relearning; roll out gradually. |
| BBC Sport, 2012 [S] | Left menu became a horizontal bar; new live scores pages; bold yellow | "Mixed reaction"; yellow called hard on the eyes | Test navigation before launch (they did, and changed it). Go easy on strong brand colour. |
| NHL app 2023, Premier League 2025 [S] | Rebuilt apps | Some App Store reviews call them a "downgrade" | Thin evidence (individual reviews), but the pattern repeats. |
| SofaScore favourites [S] | Favourites tab redesigned | A user said league tables became harder to reach | Check that the common routes still work after reorganizing. |

Research bodies:

- **NN/g** [S]: hidden navigation hurts discoverability; sticky navigation helps; big tables may scroll sideways on phones if the cut-off is visible; freeze header row and first column; skeleton screens for page loads; dark mode is nice to have.
- **Baymard**: nothing sports-specific found (it studies online shops). Not used.
- **Smashing Magazine** [S]: "no universal solution" for responsive tables; scroll and stack are the two main approaches; five items at most in a tab bar.

## 7. Accessibility and performance

**Tables [S]**

- Use real table markup with a caption that says what the table shows.
- Mark header cells with their scope (column or row). Make the team or player cell a row header, so a screen reader says "Toledo, points, 54" instead of a bare "54".
- For a table that scrolls sideways, Adrian Roselli's pattern: wrap it in a container that can take keyboard focus (`tabindex="0"`), give it `role="region"` and a name taken from the caption, and set `overflow-x: auto`. Keyboard users can then scroll with arrow keys.

**Live updates [S]**

- A "polite" live region announces changes without interrupting; "assertive" interrupts and should be rare (MDN).
- Advice differs on whether scores should announce at all. A sensible middle: announce only goals and finals in one hidden polite region, never every clock tick.
- [U]: update numbers in place rather than re-drawing the page, and never move the reader's scroll position on refresh.

**Contrast [S]**: 4.5:1 for text is the usual target. Team colours often fail it as text or as a background behind text.

**Performance [S]**

- Radware 2016, top 50 sports sites: only 6% interactive under 3 seconds; 34% took twice that; average 195+ requests; ads, trackers, video and analytics named as causes. Old, desktop-only, but the cause has not gone away.
- Web Almanac 2025 (secondary reports, figures vary): median mobile page about 2.4–2.6 MB, around 630–700 KB of JavaScript, 72 requests.
- For scale: Hockey Explorer's own HTML, CSS and JavaScript total about 156 KB before logos and data (measured in the repository this session).

---

## Patterns worth copying

1. Menu order: Scores, Schedule, Standings, Stats, Teams, then the rest.
2. Today's games visible without scrolling on every page, or one tap away.
3. A favourite team that needs no account, puts that team's game first and gives a one-tap link to the team page.
4. Visible navigation on phones: four or five labelled items, the rest under a clear "More".
5. Game page: fixed score header, tabs below, Summary by default, each tab with its own link.
6. Day and view in the address, so any scoreboard, schedule day or standings view can be shared.
7. Stat tables kept as tables: first column frozen, key columns first, a visible hint of more to the right.
8. Neutral background, one accent colour, team identity through logos.
9. Skeleton placeholders that reserve space so the page does not jump.
10. Follow the device's light or dark setting, with a switch.

## Mistakes to avoid

1. Reordering stat columns or renaming familiar labels.
2. Making scores bigger and prettier but fewer per screen.
3. Leading with stories or video on a site people open for results.
4. Forcing dark mode, or strong brand colour behind text.
5. Hiding all navigation behind a hamburger on phones.
6. Putting a new link next to a dropdown so the dropdown gets missed; mixing different kinds of item in one bar.
7. In-page navigation that is easy to overlook.
8. Launching a full redesign mid-season, all at once, with no way back.
9. Reorganizing favourites or menus without checking the most common routes still work.
10. Adding trackers, embeds or autoplay video that slow the first load.

---

## What this means for Hockey Explorer

Options for discussion, not decisions. A look at the code this session (`index.html`, `js/app.js`) shows the site already follows much of the common pattern:

- Top menu: News, Scores, Schedule, Standings, Stats, Teams (menu by division), More.
- Phone bottom bar: Home, Scores, Standings, Stats, More.
- A score strip, a saved favourite team (no account), search with quick links, and loading skeletons.
- The `mockups/` folder already holds four directions (game night, front page, my team, NHL-style).

So the research mostly supports the current structure. The options below are about tuning it, and about not breaking what already matches fan habits.

**Priority 1: likely high value, low risk**

- **A. Menu order: one small question.** The top menu matches the convention except that News comes first. The big sites put results first (ESPN: Scores first; NHL.com: Scores first, News sixth). Since the news stories open on echl.com, the team could discuss moving News after Teams, or leaving it.
- **B. Bottom bar slots.** The phone bar already uses the pattern the research favours. Two things to discuss: Teams and Schedule are reached through More on phones, and "Home" takes a slot. Would Teams (or your favourite team's logo, once picked) earn a slot more than Home does? Try it on your own phones before changing; theScore shows regulars dislike navigation changes.
- **C. Table audit on a phone.** For standings, stats, roster and game log: is the first column frozen, is it narrow, do the key columns show without scrolling, is it obvious there is more to the right, and do the tables have captions and proper header cells?
- **D. Favourite team pay-off.** Once a team is picked: its game first in the strip, its row highlighted in standings, and its next and last game on the homepage.

**Priority 2: worth discussing**

- **E. Which homepage family?** The site has headlines that open on echl.com but no original stories. The research suggests a scores-first homepage (today's games, then standings or playoff race, then leaders, then headlines) fits better than a front-page layout. Mockups 1 and 3 are closest to this; a blend is possible.
- **F. Game page tabs.** Confirm a fixed score header, Summary first, and a shareable link per tab.
- **G. Shareable day and view links** for scores, schedule and standings, if not already in the address.
- **H. Light and dark.** Follow the device setting with a manual switch; check contrast in both.

**Priority 3: later, or only if cheap**

- **I. Live-update announcements** for screen readers (goals and finals only).
- **J. A speed budget.** Record today's page weight and agree not to exceed it. Speed is the easiest way for a small site to beat the big ones.
- **K. Roll-out habit.** Make larger layout changes in the off-season or one page at a time, and note them in `CHANGELOG.csv` so the two of you can trace any complaint to a change.

**Before deciding anything:** spend 20 minutes each on a phone with NHL.com, ESPN's NHL section, SofaScore and FlashScore, and fill in the [U] cells of the comparison table. That closes the biggest gap in this document.

---

## Sources

Read as search-result summaries only (see labels above).

Site structure and redesigns
- NHL.com sample pages showing menu and URL patterns: https://www.nhl.com/schedule , https://www.nhl.com/standings , https://www.nhl.com/gamecenter/dal-vs-edm/2022/04/20/2021021229/recap
- NHL 2019 digital changes: https://www.nhl.com/news/nhl-dss-unveil-new-changes-on-digital-platforms-309946574
- NHL 2014 homepage: https://www.sportsbusinessdaily.com/Journal/Issues/2014/03/31/Leagues-and-Governing-Bodies/NHL-home-page.aspx
- NHL 2023 relaunch: https://csimagazine.com/csi/NHL-revamps-app-and-online.php , https://www.advanced-television.com/2023/10/23/nhl-launches-nhl-edge-relaunches-app/ , https://www.deltatre.com/about/news-and-insights/deltatre-to-power-digital-experience-for-national-hockey-league
- NBA.com sample pages: https://www.nba.com/schedule , https://www.nba.com/game/phi-vs-det-0022000243/game-charts
- NBA 2020 redesign: https://www.nba.com/news/nba-digital-debuts-redesigned-digital-products-league-pass-enhancements-for-2020-21-season , https://www.sportsbusinessdaily.com/Daily/Issues/2020/12/18/Technology/NBA-Digital
- NBA app 2022: https://pr.nba.com/nba-launches-reimagined-app-the-all-in-one-destination-for-nba-fans-of-every-team
- MLB game pages (2010): https://niemanlab.org/?p=103095 ; MLB At Bat critique: https://www.subtraction.com/2010/07/26/settling-scores-with-mlb-at-bat
- NFL.com and app (Code and Theory): https://www.codeandtheory.com/work/transformed-nfl-web-experience , https://www.codeandtheory.com/work/nfl , https://www.fastcompany.com/91182211/how-new-nfl-app-keeps-you-hooked-on-football-all-week , https://www.mediapost.com/publications/article/399030/code-and-theory-apply-digital-lead-relaunch-of-nf.html
- ESPN site map (NHL section): https://www.espn.com/espn/sitemap/_/sport/nhl
- ESPN 2015 redesign: https://www.newscaststudio.com/2015/04/02/espn-unveils-new-website , https://techcrunch.com/2015/03/31/espn-launches-a-big-redesign-for-its-web-versions , https://www.sportsbusinessdaily.com/Journal/Issues/2015/03/30/Media/ESPNcom-redesign.aspx , https://medium.com/@ryanspoon/this-is-the-new-espn-com-cb239d68fe8f
- ESPN app 2025: https://espnpressroom.com/feature/dtc-launch-week-a-sports-fans-guide-to-the-enhanced-espn-app/ , https://awfulannouncing.com/espn/new-app-looks-same-as-always-good-thing.html
- The Athletic: https://thenewyorktimeshelpcenter.helpjuice.com/the-athletic/navigating-the-athletic , https://www.designrush.com/best-design/the-athletic
- Yahoo: https://help.yahoo.com/kb/SLN8090.html , https://www.yahooinc.com/press/award-winning-yahoo-fantasy-app-unveils-new-design-and-1-million-giveaway-for-2024-season
- BBC Sport 2012: https://pressgazette.co.uk/news/bbc-sport-launches-first-redesign-in-a-decade/ , https://www.huffingtonpost.co.uk/amp/entry/bbc-sport-website-launches-to-mixed-reaction_n_1246171/ , https://digitalbydefault.com/2012/02/16/learning-from-the-bbc-sport-redesign/ , mirrors of the BBC's own posts (check against bbc.co.uk): https://bbcstreaming.pages.dev/blogs/bbcinternet/2012/02/bbc_sport_user_testing.html , https://bbcbreakingnews.pages.dev/sport/0/16788740
- BBC Sport app bottom bar test: https://medium.com/bbc-product-technology/navigating-change-on-the-bbc-sport-app-f47c32cc6c91 , https://medium.com/bbc-product-technology/multi-variate-testing-on-the-bbc-sport-app-cd9a67f6b395
- SofaScore: https://www.sofascore.com/news/sofascores-new-home-screen-a-smarter-faster-way-to-follow-sports , https://www.sofascore.com/news/?p=62536 , https://www.sofascore.com/news/?p=70242 , https://sofascore.helpscoutdocs.com/article/156-how-to-pin-and-manage-your-leagues-on-main-screen
- FlashScore: https://www.flashscore.com/faq/capabilities , https://www.flashscore.com/news/new-look-match-details-on-flashscore-a-full-page-instead-of-a-small-window/QJg8Wtgg
- FotMob critique: https://ixd.prattsi.org/2021/09/design-critique-fotmob-android-app/ , https://www.designrush.com/best-designs/apps/soccer-scores-pro-fotmob
- Sports Reference: https://www.sports-reference.com/blog/2025/11/in-page-navigation-redesign-on-basketball-reference/trackback/ , https://www.sports-reference.com/blog/2017/02/baseball-reference-com-relaunches-with-a-new-responsive-template/
- Webby listings: https://winners.webbyawards.com/2026/websites-and-mobile-sites/general-desktop-mobile-sites/sports/380879/nfl-no-guessing-just-game , https://winners.webbyawards.com/2024/websites-and-mobile-sites/general-desktop-mobile-sites/sports/280838/citius-mag

Backlash
- NHL.com 2016: https://www.cantechletter.com/2016/02/how-terrible-is-the-new-nhl-com-website/ , https://awfulannouncing.com/2016/even-former-nhl-players-dont-like-the-nhls-new-website.html , https://community.fans.flames.nhl.com/topic/21958-nhl-website-redesign/ , https://www.pensionplanpuppets.com/nhl-launches-new-gamecentre-apps-rogers-android-playstation-iphone
- NHL stats 2015: https://puckprose.com/2015/08/21/nhl-player-stats-page-redesign-lacking , https://sports.yahoo.com/blogs/nhl-puck-daddy/what-we-learned--nhl-new-stats-site-has-failures-at-launch-145930377.html
- Yahoo Sports 2013: https://awfulannouncing.com/2013/real-tweets-from-real-people-yahoo-sports-redesign-complaints.html , https://news.slashdot.org/story/13/08/27/1422223/yahoo-sports-redesign-sparks-controversy-disdain-from-users , https://news.ycombinator.com/item?id=6287077
- ESPN box scores 2025: https://www.si.com/nba/espn-changes-nba-box-scores-again-public-criticism-from-analyst-tim-legler , https://awfulannouncing.com/espn/tim-legler-cant-stand-new-look-nba-box-scores.html , https://awfulannouncing.com/espn/fans-rejoice-old-nba-box-score-format.html
- theScore 2017: https://www.droid-life.com/2017/09/27/thescore-sports-releases-biggest-update-ever-boy-users-unhappy/ , https://www.androidheadlines.com/2017/09/sports-fans-not-happy-updates-thescore-app.html
- Premier League 2025: https://www.premierleague.com/en/news/4337361/premier-league-launches-new-fan-facing-platforms-as-part-of-digital-transformation , https://www.consultancy.uk/news/41215/ai-ux-fantasy-premier-league-overhaul-leaves-some-fans-disenchanted

UX research, accessibility, performance
- NN/g: https://www.nngroup.com/articles/hamburger-menus/ , https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ , https://www.nngroup.com/articles/mobile-navigation-patterns/ , https://www.nngroup.com/articles/mobile-tables/ , https://nngroup.com/articles/data-tables , https://www.nngroup.com/videos/big-tables-small-screens/
- Smashing Magazine: https://smashingmagazine.com/2017/05/basic-patterns-mobile-navigation , https://smashingmagazine.com/2022/12/accessible-front-end-patterns-responsive-tables-part1
- Chrome responsive tables: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/responsive-table
- Adrian Roselli: https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html , https://adrianroselli.com/2017/11/a-responsive-accessible-table.html
- Live regions: https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions , https://opensource.ebay.com/evo-web/accessibility/techniques/live-region , https://www.uxpin.com/studio/blog/aria-live-regions-for-dynamic-content/
- Table accessibility: https://w3.org/WAI/tutorials/tables/tips , https://www.mass.gov/info-details/creating-html-tables-for-websites-and-applications
- Contrast: https://sidearmsports.com/accessibility
- Performance: https://www.radware.com/blog/applicationdelivery/why-are-sports-sites-striking-out-in-web-performance , https://almanac.httparchive.org/en/2025/page-weight , https://www.debugbear.com/blog/media-publisher-web-performance-gaming

---

## Gaps and caveats

- **No site was viewed directly.** Every direct page load was blocked by the session's network settings, including the Wayback Machine. All [S] items come from search-result summaries, which can misquote or miss context. To redo this properly, the hosts for the studied sites and for nngroup.com would need to be allowed.
- **Homepage order, mobile menus, card contents, tab names, fonts and colours** for NHL, NBA, MLB, NFL, ESPN, CBS, Yahoo and FlashScore are mostly [U].
- **CBS Sports, Yahoo's main site, MLB.com's menu and NFL.com's menu:** nothing useful verified.
- **Menu lists for NHL.com and NBA.com** come from cached page text of varying dates. Order may have changed.
- **Agency and league sources** (Code and Theory, NHL, NBA, ESPN press material) describe their own work favourably.
- **Backlash evidence is anecdotal** (forum posts, tweets, app reviews). Loud users are not all users. Only the ESPN box score case ended in a confirmed reversal.
- **Several sources are old** (BBC 2012, Yahoo 2013, ESPN 2015, NHL and Radware 2016, NN/g 2015–16). The principles hold up better than the specifics.
- **BBC blog posts** were found on mirror sites, not bbc.co.uk.
- **Not found:** Baymard material on sports; Awwwards or Sports Emmy winners with design write-ups; anything on swipeable date pickers; current performance figures for named sports sites; any fan reaction to NBA.com's redesigns.
- **Web Almanac 2025 numbers** differ between secondary reports. Check the original chapter before quoting.
