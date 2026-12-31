# Site review: UI, navigation and motion

Ten expert reviewers (AI agents, each given one area) went through the live site on 31 December 2026, at 1440px and 390px wide, against the live feed. Each finding names what was seen and a concrete fix. Impact and effort are the reviewer's own ratings. Nothing here is decided; the short list is in `PROJECT.md`.

## Desktop navigation

Desktop navigation is well organised but not yet crisp: the top bar no longer fits the new 900px column and causes sideways scrolling below 1440px, and the menus, search palette and season picker open with no transitions and have several small dead ends and duplicates.

### 1. Top bar overflows the 900px column and makes the whole page scroll sideways

- **Impact:** high · **Effort:** small
- **Where:** All pages, header.top at desktop widths; css/theme.css @media(min-width:901px) .top{padding-left/right:var(--edge)}
- **Problem:** The header is padded to the 900px page column (864px of room) but its contents need about 1150px (brand 274 + nav 483 + tools 366). At 1440 the brand starts at x=288 in line with the content, but the season picker ends at x=1437, 285px past the content edge (1152) and 3px from the window edge. Below 1440 the header pushes the document wider than the window: scrollWidth is 1357 at a 1280 window, 1297 at 1160, 1064 at 1024, 1012 at 920, so the season picker is cut off and the page gets a horizontal scrollbar.
- **Fix:** Give the header its own wider container and let it shrink: in theme.css replace the .top padding with `.top{padding-inline:max(18px,calc((100vw - 1200px)/2))}`, add `.top{min-width:0} nav{flex:0 1 auto;min-width:0} #seasonSel{max-width:150px;text-overflow:ellipsis}`, hide `.brand small` below 1280px (`@media(max-width:1280px){.brand small{display:none}}`) and `.search-btn span` below 1180px. If the brand must stay aligned with the 900px column instead, drop the 'unofficial ECHL' pill, make Search icon-only (36px) and cap the season picker at 130px. Add `html{overflow-x:clip}` as a safety net.

### 2. Teams and More menus snap open with no transition, close on a diagonal mouse move, and wrap seven team names

- **Impact:** high · **Effort:** small
- **Where:** #nav .dd .menu and #teamMenu (css/style.css lines 120-124)
- **Problem:** Menus toggle with display:none/block, so they appear and vanish instantly. The mega menu is offset left:-260px (spans x=602-1382 under a 72px trigger at x=862), so moving the mouse from 'Teams' towards the North column crosses 'Stats' and the menu closes (measured: display back to 'none' after a move from 898,30 to 700,80). Columns are 176px wide, so 7 of 30 names wrap to two lines (Greensboro Gargoyles, Kansas City Mavericks, New Mexico Goatheads, Tahoe Knight Monsters, Greenville Swamp Rabbits, Savannah Ghost Pirates, South Carolina Stingrays), giving uneven 32px/49px rows. The dropdown shadow (0 14px 30px) is also the only heavy shadow left in the flat Navy Standard theme.
- **Fix:** Replace the display toggle with `.menu{display:block;opacity:0;visibility:hidden;transform:translateY(-4px);transition:opacity .14s ease,transform .14s ease,visibility 0s linear .2s}` and `.dd:hover .menu,.dd:focus-within .menu{opacity:1;visibility:visible;transform:none;transition-delay:0s}` (the .2s visibility delay is the hover grace period; keep `nav.shut .menu{visibility:hidden!important;opacity:0}`). Widen the mega menu to `width:880px;left:-300px` and add `.mega a{white-space:nowrap}` so every team is one 32px row. Soften the shadow to `box-shadow:0 8px 20px rgba(16,28,51,.10)`. Wrap the transition in `@media(prefers-reduced-motion:no-preference)`.

### 3. Search palette: no open animation, duplicate players, Enter does nothing, page scrolls behind it

- **Impact:** high · **Effort:** small
- **Where:** #palette / .palette-box (css/style.css 72-75) and palette() in js/app.js 489-508
- **Problem:** Observed: (1) the palette appears instantly (animation-name: none) over a 60% black backdrop; (2) searching 'preston' lists Quinn Preston, Preston Briggs, Jordie Preston, Preston Callander and Preston Shupe twice each; (3) on open sel = -1, so pressing Enter does nothing, and typing a query then Enter before results arrive also does nothing; (4) after Escape focus drops to BODY instead of back on the Search button; (5) the mouse wheel scrolls the page behind the open palette (scrollY went 0 to 600); (6) no role=dialog, no Esc hint or footer, and rows are 40-44px with a tiny grey 'Team' label as the only type cue.
- **Fix:** JS: dedupe results with `const seen=new Set(); r=r.filter(x=>!seen.has(x.player_id)&&seen.add(x.player_id))`; set `sel=0; mark()` in open(); in open() remember `const prev=document.activeElement` and in close() call `prev?.focus()`; toggle `document.documentElement.style.overflow='hidden'` on open and '' on close; add `role="dialog" aria-modal="true" aria-label="Search"` on #palette. CSS: `.palette{background:rgba(16,28,51,.45);animation:pfade .12s ease-out}.palette-box{animation:ppop .16s cubic-bezier(.2,.8,.2,1);box-shadow:0 16px 40px rgba(16,28,51,.18)}@keyframes pfade{from{opacity:0}}@keyframes ppop{from{opacity:0;transform:translateY(-8px) scale(.98)}}`. Add 'Teams' / 'Players' group headings (reuse the .quick h6 style) and a footer hint row: `↑↓ to move · Enter to open · Esc to close` at 12px var(--mute).

### 4. Season picker is a flat 73-item list, and an old season sticks with no warning

- **Impact:** medium · **Effort:** medium
- **Where:** #seasonSel in header.top; init() and setSeason() in js/app.js 510-518
- **Problem:** The native select lists 73 options in one run mixing Regular Season, Preseason, Kelly Cup Playoffs and All-Star Game ('2026-27 Regular Season, 2026 Preseason, 2026 Kelly Cup Playoffs, 2026 All-Star Game, 2025-26 ...'). The choice is saved in localStorage, so after picking '2025 Preseason' the homepage later shows Toledo '1-1-0 · 3rd in the Central', 'Next game —' and a 2-point playoff race with nothing but the small select to say you are looking at an old season. It is also the widest control in the bar (190px) for something used rarely.
- **Fix:** Group the options: build `<optgroup label="Regular season">`, `<optgroup label="Playoffs">`, `<optgroup label="Preseason & All-Star">` by testing season_name. When state.season is not the default season, add class 'old' to the select (`#seasonSel.old{background:var(--tint);border-color:var(--acc);font-weight:600}`) and render a one-line strip under the header: 'Viewing 2025 Preseason · Back to 2026-27' (`.season-note{background:var(--tint);font-size:13px;padding:6px 18px;text-align:center}`) whose link calls setSeason(def.season_id). Consider not persisting non-current seasons across visits (store in sessionStorage instead of localStorage).

### 5. Sub-pages reached from More have no way back or sideways (Scoring streaks, Playoff chances)

- **Impact:** medium · **Effort:** small
- **Where:** #/stats?tab=streaks, #/standings?tab=playoffs, plus the More trigger itself (index.html nav)
- **Problem:** 'Scoring streaks' opens as a standalone page: the Stats tab row (Skaters / Goalies ...) is gone and there is no breadcrumb, so the only way back to the stats tables is the top bar. The More trigger is itself a link to #/league, the same page as its second item 'League records & trends', so clicking 'More' unexpectedly navigates (measured: click More -> #/league) instead of just opening the menu; the footer 'Go deeper' column repeats five of the seven More items in a different order with different labels ('Records & trends' vs 'League records & trends'). The palette's 'Playoff race' uses #/standings?view=race while the menu uses #/standings?tab=playoffs for the same page.
- **Fix:** Add a crumb above the banner on tab-style sub-pages: `<div class="crumbs"><a href="#/stats">Stats</a> / Scoring streaks</div>` and `<a href="#/standings">Standings</a> / Playoff chances` (or keep the tab row visible with Streaks as a tab marked .on). Turn the More trigger into `<button type="button" aria-haspopup="true" aria-expanded="false">More</button>` styled like the nav links (`background:none;border:0;font:inherit;font-weight:600`), toggling aria-expanded on hover/focus. Use one label and one URL per destination everywhere (menu, footer, palette) and keep the same order.

### 6. Footer team list is squeezed into 96px columns so half the names wrap

- **Impact:** medium · **Effort:** small
- **Where:** footer .foot-in and #footTeams (css/style.css 154-155; theme.css .foot-in{max-width:var(--page)})
- **Problem:** After the page was narrowed to 900px the footer grid kept `grid-template-columns:1.3fr .7fr .8fr 2fr`. The Teams block is 323px wide in three columns, so each link is 96px wide at 13px and 14 names break onto two lines (44px rows next to 25px rows: 'Adirondack / Thunder', 'Greenville / Swamp Rabbits'). The list is ragged and hard to scan, and the footer is 514px tall on a 900px screen. The brand puck is also nearly invisible (navy on #0b1a33).
- **Fix:** `.foot-in{grid-template-columns:1fr 1fr;gap:28px 40px}` with `.foot .about{grid-column:1/-1;display:flex;gap:24px;align-items:baseline}` and `.fteams{grid-column:1/-1}`; then `#footTeams{columns:4;column-gap:24px}` and `#footTeams a{white-space:nowrap;break-inside:avoid;padding:4px 0;font-size:13.5px}` (4 x ~200px columns fit every name on one line). Add `.foot a{transition:color .12s}` and `.foot .puck{background:#fff}`.

### 7. No Home item or 'you are here' cue on several pages; unknown addresses leave a stale page title

- **Impact:** medium · **Effort:** small
- **Where:** header nav on #/, #/player/9297 and #/nope; route() in js/app.js 425
- **Problem:** On desktop there is no Home link: the wordmark is the only way home and nothing in the bar is marked active on #/ (the phone bar has Home, the desktop bar does not). On a player page no nav item is lit (on: []) even though the breadcrumb says the player belongs under a team. An unknown address (#/nope) shows a single unstyled line 'Page not found. Go home' while the tab title still reads the previous page ('Latest News · Hockey Explorer'). The team badge button (#favLink, 38px circle with a 2px navy ring) has no label, so its meaning ('My team') is only in a hover title.
- **Fix:** Add `<a href="#/" data-nav="home">Home</a>` as the first nav item (route() already toggles data-nav === name). In route(), treat 'player' like 'team' for the Teams item: `(a.dataset.nav==='teams' && ['team','player'].includes(name))`. In the not-found branch set `document.title='Page not found · Hockey Explorer'` and render a proper empty state: h1 'Page not found', a line of text, and two buttons 'Go home' and 'Search' (the second calling the palette open). Give #favLink a visible label at >=1200px: `<img><span>My team</span>` with `.favlink{width:auto;padding:0 12px 0 6px;border-radius:5px;gap:6px;font-weight:600;font-size:14px}`.

### 8. Breadcrumbs are tiny and top-bar links lack crisp hover and focus states

- **Impact:** low · **Effort:** small
- **Where:** .crumbs on #/player/9297 and #/team/21 (css/style.css line 39); nav>a, .search-btn, #seasonSel
- **Problem:** Breadcrumb text is 12px with a 17px-tall link ('Toledo Walleye' measures 78x17px) sitting directly above a 34px heading, and the separator is a bare ' / ' with the current page in 70% white. The player crumb skips the Teams level that the team page has ('Toledo Walleye / Quinn Preston' vs 'Teams / Toledo Walleye'). Nav links use `transition:.15s` on everything, and their hover draws a grey underline (#b9c0cc) that is the same shape as the navy active underline, so hover and current page look alike. The Search button's hover switches to a white fill with a border, which shifts its look abruptly, and there are two competing focus rings (style.css 3px #ffb81c, v4.css 2px navy).
- **Fix:** `.crumbs{font-size:13.5px;line-height:20px;display:flex;gap:8px;align-items:center}.crumbs a{padding:6px 0;text-underline-offset:3px}.crumbs a:hover{text-decoration:underline}`; render separators as `<span aria-hidden="true">›</span>` at 60% opacity and make the player crumb 'Teams › Toledo Walleye › Quinn Preston'. Nav: `nav>a,.dd>a{transition:background-color .15s ease,color .15s ease,box-shadow .15s ease}` and `nav>a:hover,.dd:hover>a{background:var(--tint);color:var(--acc);box-shadow:none}` so only the current page carries the 3px bar. Search button: `.search-btn{transition:background-color .15s,box-shadow .15s}.search-btn:hover{background:var(--soft)!important;box-shadow:inset 0 0 0 1px var(--ctl)}`. Keep one focus style: `:focus-visible{outline:2px solid var(--acc);outline-offset:2px;border-radius:4px}` and delete the yellow rule.

## Phone navigation

Phone navigation is structurally sound (a five-item bottom bar with 78x59px targets, whole table rows that tap through to players and teams, a 16px search input, scroll position kept on Back), but the top bar is overcrowded to the point that the hamburger is half off-screen, and the menu, search and tab strips open and close with no motion, no press feedback and no way to dismiss by tapping away, so it does not yet feel like a polished modern app.

### 1. Top bar overflows at 390px: hamburger is half cut off and the page is 2px too wide

- **Impact:** high · **Effort:** small
- **Where:** Every page at 390x844, header.top (css/style.css line 161/179, css/v4.css line 109)
- **Problem:** Measured: brand 147px + .tools 187px (team badge 38, search 33, season select 104) + menu button 44px + 12px gaps + 24px padding = about 426px in a 390px bar. The result is #menuBtn rendered at x=370 with only 22px of its 44px width, its three-line icon clipped at the screen edge, and document scrollWidth 392 vs clientWidth 390 (the bottom bar also measures 392px wide). The season select shows a truncated '2026-27 Regu'.
- **Fix:** Take the season select out of the phone top bar and stop the button shrinking. In the max-width:900px block: `.top #seasonSel{display:none}` and render the same select as the first row inside #nav (or in the footer of the open menu); `.menu-btn{flex:0 0 44px}`; `.tools{flex:0 1 auto;min-width:0}`; `.brand{min-width:0}`. If the select must stay, cap it with `#seasonSel{max-width:84px}` and drop the team badge from the header (it duplicates 'My team' in the bottom bar): `.top .favlink{display:none}`. Confirm documentElement.scrollWidth === 390 afterwards.

### 2. Hamburger menu pops in with no animation, no backdrop, and cannot be dismissed by tapping outside

- **Impact:** high · **Effort:** medium
- **Where:** #nav.open on phone (css/style.css line 78 `nav{display:none}` / `nav.open{display:flex}`; js/app.js line 520)
- **Problem:** The menu toggles display none/flex, so it appears instantly (computed transition-duration 0s, animation none). It is position:fixed from top=201px to bottom=62px, leaving the page and score strip visible and live above it; a tap at (195,150) on that uncovered area left the menu open (class still 'open'). The button has no aria-expanded and its icon never changes to a close X, so the only way to close it is to find the hamburger again, which is itself half off-screen.
- **Fix:** Animate with visibility instead of display: `nav{display:flex;visibility:hidden;opacity:0;transform:translateY(12px);transition:opacity .18s ease,transform .22s cubic-bezier(.2,.8,.2,1),visibility 0s .22s}` and `nav.open{visibility:visible;opacity:1;transform:none;transition-delay:0s}`. Add a scrim: `body.nav-open::before{content:"";position:fixed;inset:54px 0 0;background:rgba(16,28,51,.45);z-index:19}` (fade it with the same .18s). In JS: `menuBtn.onclick=()=>{const o=nav.classList.toggle('open');document.body.classList.toggle('nav-open',o);menuBtn.setAttribute('aria-expanded',o)}`, plus `document.addEventListener('click',e=>{if(!e.target.closest('#nav,#menuBtn'))close()})` and close on Escape. Swap the SVG path to an X (`M6 6l12 12M18 6L6 18`) while open. Wrap the motion in `@media(prefers-reduced-motion:no-preference)`.

### 3. No press feedback anywhere in the navigation; taps show the default blue Android highlight

- **Impact:** medium · **Effort:** small
- **Where:** .bnav a, #menuBtn, #searchBtn, .tabs a, .chip, table rows (all stylesheets)
- **Problem:** There is not a single :active rule for the bottom bar, header buttons or menu links (checked every loaded stylesheet), and -webkit-tap-highlight-color is the browser default rgba(51,181,229,.4), a light-blue flash that clashes with the navy theme. Bottom-bar links and tabs have transition-duration 0s, so the active tab colour and the 3px indicator bar jump rather than move.
- **Fix:** `a,button,select,[role=button],tr{-webkit-tap-highlight-color:transparent}`; `.bnav a{transition:color .15s ease,transform .12s ease}` `.bnav a:active{transform:scale(.94);color:var(--acc)}`; `.bnav a::before{content:"";position:absolute;top:0;left:50%;width:36px;height:3px;margin-left:-18px;background:var(--acc);transform:scaleX(0);transition:transform .2s cubic-bezier(.2,.8,.2,1)}` `.bnav .on::before{transform:scaleX(1)}`; `.menu-btn:active,.search-btn:active{background:var(--line)!important;transform:scale(.94)}`; `#nav a:active,.palette-results a:active,tbody tr:active{background:var(--panel2)}`; `.chip:active{transform:scale(.97)}`.

### 4. Search is a 33px button in the hardest-to-reach corner, and the search sheet has no close control or entrance

- **Impact:** medium · **Effort:** small
- **Where:** #searchBtn in header.top; .palette / .palette-box (css/style.css lines 72-75, 179)
- **Problem:** Search is the fastest way to reach a player, but #searchBtn measures 33x33px (below the 44px minimum), has no aria-label (only a title), and sits at the top of an 844px screen. The overlay appears instantly (transition 0s, animation none), contains zero buttons, and on a phone can only be closed by tapping the dark backdrop, since Esc does not exist on a touch keyboard. The empty state is a blank white box with just the input.
- **Fix:** `.search-btn{width:44px;height:44px;padding:0;justify-content:center}` and add `aria-label="Search players and teams"`. In the palette add a Cancel button beside the input: `.palette-box{display:grid;grid-template-columns:1fr auto}` with `<button class="palette-x">Cancel</button>` styled `min-height:52px;padding:0 16px;border:0;background:none;color:var(--acc);font-weight:600` wired to close(), results spanning both columns. On phone make it a full-width top sheet: `@media(max-width:900px){.palette{padding-top:0}.palette-box{width:100vw;border-radius:0 0 8px 8px}}` and animate: `@keyframes palIn{from{opacity:0;transform:translateY(-8px)}}` `.palette-box{animation:palIn .18s ease-out}` `.palette{animation:fadeIn .15s}`. Raise result rows from 44px to `min-height:52px`. Show the user's team and a 'Type a player or team name' hint when the input is empty.

### 5. No back control on deep pages, and the only way up is a 12px breadcrumb 17px tall

- **Impact:** medium · **Effort:** small
- **Where:** #/player/9297 and #/team/21, breadcrumb link at top of the navy hero ('Toledo Walleye / Quinn Preston', 'Teams')
- **Problem:** On a player page the bottom bar has no active item (.bnav .on is empty) and there is no back button, so in a home-screen/standalone install there is no way back except the breadcrumb. That link measures 78x17px at font-size 12px on the player page and 33x17px ('Teams') on the team page: far under the 44px touch minimum and at the very top of the screen.
- **Fix:** Give breadcrumb links a real hit area without changing layout: `.crumbs a{display:inline-flex;align-items:center;min-height:44px;padding:0 8px;margin:-12px -8px;font-size:13px}`. Add a chevron back button as the first breadcrumb item on player/team/game routes: `<button class="backbtn" aria-label="Back">` with `width:44px;height:44px;margin-left:-12px;border:0;background:none;color:#fff` and `onclick=()=>history.length>1?history.back():location.hash='#/'`. In the router (js/app.js line 425) keep a parent section lit on deep pages: treat `player` as `stats` and `game` as `scores` for the `[data-nav]` toggle so the bottom bar always shows where you are.

### 6. Scores date strip opens scrolled to the wrong end: selected day and 'Today' are off-screen

- **Impact:** medium · **Effort:** medium
- **Where:** #/scores, the `.bar` row of `.chip` date buttons under the hero
- **Problem:** The strip is 1126px wide inside a 378px container and loads with scrollLeft=0. The selected chip ('Thu, Dec 31', class 'chip on') starts at x=443 and the 'Today' chip at x=1062, both out of view; what the user sees first is '← Wed, Dec 30 | Mon, Dec 28 | Tue, Dec 29' with a chip cut mid-word and no fade to hint that it scrolls. Chips are 37px tall.
- **Fix:** After render, centre the selected chip: `document.querySelector('.bar .chip.on')?.scrollIntoView({inline:'center',block:'nearest'})`. Move the prev/next arrows and 'Today' out of the scroller so they stay pinned: `.bar{display:grid;grid-template-columns:44px minmax(0,1fr) 44px auto;gap:6px}` with only the seven day chips inside an inner `overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none` strip (`.chip{scroll-snap-align:center;min-height:44px}`). Add an edge fade on the inner strip: `mask-image:linear-gradient(90deg,transparent,#000 16px,#000 calc(100% - 16px),transparent)`.

### 7. Team page tab strip hides its last tab with no scroll cue

- **Impact:** low · **Effort:** small
- **Where:** #/team/21, `.tabs` (Overview, Roster, Games, Player stats, Splits)
- **Problem:** The tab row is 416px of content in a 366px container (overflow-x:auto, no mask). 'Splits' starts at x=360 and runs to 428, so only a sliver shows at the right edge and it reads as a clipped layout rather than a scrollable strip. Tabs switch with transition-duration 0s, so the underline jumps.
- **Fix:** Fit all five at 390px by tightening the tab padding on phone: `@media(max-width:900px){.tabs a{padding:0 10px;font-size:14px}}` (5 tabs then total about 350px). As a fallback for longer strips add `.tabs{scrollbar-width:none;mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}` and scroll the active tab into view on route with `scrollIntoView({inline:'center',block:'nearest'})`. Animate the indicator: `.tabs a{transition:color .15s,border-color .15s}`.

### 8. Open menu is a long flat list that duplicates the bottom bar and buries Teams

- **Impact:** medium · **Effort:** medium
- **Where:** #nav.open at 390px (Scores, Schedule, Standings, Stats, Teams, More + 7 sub-links, News)
- **Problem:** The open menu is 586px tall and lists 13 links at 14.5px in one column; its first four rows (Scores, Standings, Stats and effectively Home) repeat what is already one thumb-tap away in the bottom bar directly beneath it. 'Teams' is a plain row that navigates to #/teams, so reaching any team other than your own takes menu, Teams, then a pick: three taps, starting from the top-right corner. The 'More' sub-links sit in a grey box with 36px rows, smaller than the 44px rows above them.
- **Fix:** On phone hide the duplicated rows: `@media(max-width:900px){#nav>a[data-nav=scores],#nav>a[data-nav=standings],#nav>a[data-nav=stats]{display:none}}`. Use the freed space to show the team grid inline: `#nav .menu.mega{display:grid!important;position:static;grid-template-columns:repeat(4,1fr);gap:4px;box-shadow:none;padding:8px 0}` with each team as a 44px logo tile (hide the name text, keep it as aria-label), so any team is two taps away. Give the remaining links consistent `min-height:48px;font-size:16px` and group them under small uppercase labels ('Teams', 'League') at `font:600 11px/1 inherit;letter-spacing:.06em;color:var(--mute);padding:14px 12px 6px`.

## Motion and transitions

Motion is the weakest part of the polish: the only real animations are one 280ms page fade and a skeleton shimmer, and both misfire (the fade replays the whole page on every tab click, and the smooth scroll fights the page swap), while menus, the search overlay, the playoff row and most buttons and tabs change state with no transition at all, and reduced-motion is only half honoured.

### 1. Tab and segment switches re-fade the entire page, header included

- **Impact:** high · **Effort:** small
- **Where:** #/standings (Standings / Playoff chances tabs, Division / Conference / League segment), #/team/21 and #/player/9297 tabs; js/app.js route() lines 429-431; css/style.css:149 `#app.anim>*{animation:fade .28s ease both}`
- **Problem:** In route(), `app.classList.toggle('anim', !silent)` runs one line BEFORE `silent` is set to true for same-path changes, so the `anim` class stays on. When the view re-renders with innerHTML, every child of #app restarts the fade. Measured on both viewports after clicking a tab or segment: the navy `.head` banner itself goes from opacity 0.13 at 50ms to 0.51 at 100ms to 1.0 at 300ms, sliding up 6px. So the page title, the tab bar and the control the user just pressed all blink and bob on every toggle; only the content under the tabs should change.
- **Fix:** Swap the two lines so the class reflects the final value: compute `if (r.path === lastPath && ...) silent = true;` first, then `app.classList.toggle('anim', !silent)`. Then give only the changing content a light fade on same-path switches: add a class in route() (`app.classList.toggle('swap', sameRoute)`) and CSS `#app.swap > :not(.crumbs):not(.head):not(.tabs):not(.x-bar){animation:fade .18s cubic-bezier(.2,0,0,1) both}` with the keyframe reduced to `from{opacity:0;transform:translateY(4px)}`.

### 2. Smooth scroll-to-top fights the page change

- **Impact:** high · **Effort:** small
- **Where:** Any route change from a scrolled position (tested Home scrolled to 600px then #/standings, both viewports); css/style.css:3 `html{scroll-behavior:smooth}` plus `scrollTo(0, 0)` in js/app.js:431
- **Problem:** Because of the global smooth scrolling, the scroll to top takes about 350-400ms, while the new page is swapped in immediately (data is cached). Measured after navigation: at 50ms scrollY was still 417 (desktop) / 525 (mobile) with the new page already fading in, 139 at 150ms, 0 only at 400ms. The user sees the middle of the new page first and then gets dragged up to its top while it is also fading and sliding 6px: three motions stacked. It was also recorded as a 0.55-0.57 layout shift.
- **Fix:** Make the route jump instant: `scrollTo({ top: 0, left: 0, behavior: 'instant' })` in route(). Better, remove `html{scroll-behavior:smooth}` altogether (nothing on the site uses in-page anchors) and opt in per call where a glide is wanted, e.g. the score strip arrows with `box.scrollBy({ left: 300, behavior: 'smooth' })`.

### 3. prefers-reduced-motion only switches off transitions, not animations or smooth scroll

- **Impact:** high · **Effort:** small
- **Where:** css/v4.css:115 `@media(prefers-reduced-motion:reduce){*{transition:none!important}}`
- **Problem:** Tested with reduced motion emulated (media query matched): the page-entry `fade` animation still ran (animation-name `fade`, 0.28s, element at opacity 0.13-0.25 at 60ms), the skeleton `shim` shimmer still ran, `html` still computed `scroll-behavior: smooth` (scrollY 407-413 at 60ms after a route change), and the live-game `pulse` dot and `sp` spinner are untouched. The rule lives in v4.css, and covers almost none of the motion that actually exists.
- **Fix:** Replace it, in css/theme.css (loads last), with: `@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.sk{animation:none!important;background:#e3e7ee}.sb-game.live .st:after{animation:none!important}}`. Keep opacity-only fades if desired by overriding `@keyframes fade` to drop the translateY inside the same media query.

### 4. No pressed or pending feedback on tabs while data loads

- **Impact:** high · **Effort:** medium
- **Where:** #/team/21 tab bar (Overview to Roster), same pattern on player and game tabs; `.tabs a` in css/theme.css:35-36; route() in js/app.js
- **Problem:** Tabs are re-rendered by the view only after its data arrives, and same-path changes skip the skeleton. With the stats feed delayed 1.5s (a normal mobile round trip for an uncached tab), the click produced nothing for 1.6s on desktop and 1.8s on mobile: 'Overview' stayed highlighted, the old content stayed put, then the whole page blinked. `.tabs a` also has transition-duration 0s and no :hover or :active style, so even the press itself is invisible.
- **Fix:** In route(), before awaiting the view on a same-path change, move the highlight immediately: `const t = app.querySelector('.tabs a[href="' + location.hash + '"]'); if (t) { app.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a === t)); }` and mark the body pending with `app.classList.add('busy')` (removed in ctx.html). CSS: `.tabs a{transition:color .15s cubic-bezier(.2,0,0,1),border-color .15s cubic-bezier(.2,0,0,1),background-color .15s}` `.tabs a:hover{color:var(--text);border-bottom-color:var(--ctl)}` `.tabs a:active{background:var(--panel2)}` `#app.busy > .tabs ~ *{opacity:.5;transition:opacity .15s linear .12s}` (the 120ms delay stops a flicker on cached tabs).

### 5. Playoff-chances row snaps open; no height or fade transition

- **Impact:** medium · **Effort:** medium
- **Where:** #/standings?tab=playoffs, `tr.x-exp` under each `tr.tap` (js/views4.js:44 toggles the `hidden` attribute; css/v4.css `.x-exp[hidden]{display:none}`)
- **Problem:** Clicking a team inserts a 375px (desktop) / 297px (mobile) panel in a single frame: document height jumped 1900 to 2276 instantly and every row below teleports down. The only motion is the chevron's 150ms rotate, so the chevron finishes turning after the content has already appeared. Closing is equally abrupt. This is the one showpiece interaction on the page ('Tap a team to see its pace').
- **Fix:** Wrap the panel content in a div and animate a grid row instead of using `hidden`: markup `<tr class="x-exp"><td colspan="5"><div class="x-exp-in"><div>...</div></div></td></tr>`; CSS `.x-exp-in{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .24s cubic-bezier(.2,0,0,1),opacity .18s linear}.x-exp-in>div{overflow:hidden;min-height:0}.x-po tr.open + .x-exp .x-exp-in{grid-template-rows:1fr;opacity:1}` and make the accent `box-shadow` on `.x-exp td` apply only under `tr.open`. In open(), drop `ex.hidden = !on` (keep `aria-expanded`) and set `inert` on the closed panel so its link is not focusable. Bump the chevron to the same .24s so both finish together.

### 6. Menus and the search overlay appear and vanish in one frame

- **Impact:** medium · **Effort:** medium
- **Where:** Desktop Teams mega menu and More dropdown (`.menu`, css/style.css:120-121, `display:none` to `display:block` on `.dd:hover`); mobile hamburger panel (`nav.open`, 586px tall, display none to flex); search overlay `#palette` (hidden attribute, both viewports)
- **Problem:** Measured: `.menu` transition-duration 0s, animation none; `#nav` 0s; `.palette` and `.palette-box` 0s, opacity 1 at 40ms. The Teams menu is a 780px-wide panel that pops the instant the cursor crosses 'Teams' on its way to Search, with no hover-intent delay, and disappears just as hard. The mobile menu drops a 586px sheet over the page with no slide and no dimmed backdrop. The search overlay slams a 60% black scrim on in one frame. These are the three most-used pieces of navigation chrome.
- **Fix:** Dropdowns: replace display toggling with `.menu{display:block;visibility:hidden;opacity:0;transform:translateY(-4px);transition:opacity .14s cubic-bezier(.2,0,0,1),transform .14s cubic-bezier(.2,0,0,1),visibility 0s linear .14s}` and `.dd:hover .menu,.dd:focus-within .menu{visibility:visible;opacity:1;transform:none;transition-delay:.08s,.08s,.08s}` (80ms open delay = hover intent); keep `nav.shut .menu{visibility:hidden!important;opacity:0}`. Mobile nav (inside the max-width:900px block): same pattern with `transform:translateY(-8px)`, .2s, plus a `body:has(nav.open)::after{content:"";position:fixed;inset:0;background:rgba(16,28,51,.35);z-index:15}` scrim. Palette: `.palette:not([hidden]){animation:pfade .16s ease-out both}.palette:not([hidden]) .palette-box{animation:ppop .2s cubic-bezier(.2,0,0,1) both}@keyframes pfade{from{opacity:0}}@keyframes ppop{from{opacity:0;transform:translateY(-8px) scale(.98)}}`.

### 7. Skeleton does not match the pages it stands in for, so content jumps on arrival

- **Impact:** medium · **Effort:** medium
- **Where:** `SKELETON` constant in js/app.js:420 (navy banner `.sk.b`, four `.sk.r` cards, one `.sk.t` block), most visible on Home (#/) at 1440 and 390
- **Problem:** One generic skeleton is used for every route. The Navy Standard home page has no navy banner and no cards (team lockup, two rows, a four-row table, one story), so on load a 120px navy band and four grey tiles flash and are replaced by a completely different layout. The skeleton is also shorter than a screen on mobile, so the dark footer sits in view under it and is then thrown off-screen: layout shift of 0.17-0.19 recorded on every cold mobile load (source `.foot` moving from y=669), 0.07 on desktop Standings. On fast cached navigations it is shown for under 50ms, which reads as a flicker.
- **Fix:** (1) Reserve height so the footer never shows during load: `#app{min-height:calc(100vh - 135px)}` (135px = header + score strip). (2) Pick the skeleton per route: `const SK = { home: '<div class="sk-home"><div class="sk" style="height:72px;width:60%"></div><div class="sk" style="height:48px"></div><div class="sk" style="height:48px"></div><div class="sk" style="height:260px"></div></div>' }` and `app.innerHTML = SK[name] || SKELETON`, with `.sk-home{display:grid;gap:12px;max-width:450px}`. (3) Do not paint the skeleton unless loading is actually slow: `.sk{opacity:0;animation:shim 1.2s linear infinite,skin .2s ease-out .15s forwards}@keyframes skin{to{opacity:1}}`.

### 8. Buttons and links have no consistent hover/press transition; several use `transition: all`

- **Impact:** medium · **Effort:** small
- **Where:** Computed on Home and Standings: `button`, `.search-btn`, `.menu-btn`, `.sb-arrow`, `.x-pills a`, `.menu a`, `.bnav a`, `.x-t tr`, `tr.tap td`, `.foot a`, `.palette-results a` all report transition-duration 0s; `nav>a`, `.sb-game`, `.game`, `.team-tile`, `.btn`, `.perf a` use `transition:.15s` (property `all`, easing `ease`); only `.x-seg a` uses the `--ease` token
- **Problem:** Hover colour changes snap on most controls (search button background flips grey to white with a border, score-strip arrows flip #343c49 to navy, table rows flip to #e6ebf5), while a few neighbours ease over 150ms, so the header feels uneven. `transition: all` on nav links and cards also animates layout properties and font weight when the `.on` state changes. There is no press state on any button or on the mobile bottom bar (`.bnav a` has only the default grey tap flash, rgba(0,0,0,.18)), and `.btn:hover{filter:brightness(1.25)}` washes the navy button out rather than deepening it.
- **Fix:** Add one shared rule at the end of css/theme.css using the existing token (`--ease:150ms cubic-bezier(.2,0,0,1)`): `a,button,select,.chip,.x-pills a,.menu a,.sb-game,.sb-arrow,.search-btn,tbody tr,.palette-results a{transition:background-color var(--ease),border-color var(--ease),color var(--ease),box-shadow var(--ease),transform var(--ease)}` and change the six `transition:.15s` / `.12s` declarations in style.css to the same list. Press feedback: `button:active,.btn:active,.chip:active,.x-pills a:active{transform:scale(.97)}` `.bnav a,.bnav button{-webkit-tap-highlight-color:transparent}.bnav a:active,.bnav button:active{background:var(--panel2)}.bnav svg{transition:transform var(--ease)}.bnav a:active svg{transform:scale(.9)}`. Replace `.btn:hover{filter:brightness(1.25)}` with `.btn:hover{background:#0c2347}`.

## Buttons and controls

The controls share one sound visual language (navy, 5px radius, 1px #a9b4c8 border), but they are not crisp yet: most have no hover, pressed or transition at all, keyboard focus rings are clipped or navy-on-navy, heights range from 29 to 42px in the same row, and the header controls overflow the page column on both desktop and phone.

### 1. Header controls spill outside the page column (desktop) and crush the Menu button (phone)

- **Impact:** high · **Effort:** small
- **Where:** All pages, .top bar: #seasonSel, #searchBtn, #menuBtn (css/theme.css desktop block at the end; css/v4.css:109)
- **Problem:** At 1440px the page column ends at x=1152, but the season select runs from 1247 to 1437 (190px wide), so Search and the season select hang 285px to the right of everything else and nearly touch the window edge. At 1100px wide the select ends at 1102 and the page scrolls sideways (scrollWidth 1102 vs 1100). At 390px the Menu button is declared 44px wide but measures 22px (x=370 to 392), is cut off by the screen edge, and also causes a 2px sideways scroll; the season select is squeezed to 104px and reads "2026-27 Regu".
- **Fix:** Desktop: give the header its own wider limit rather than the 900px text column, e.g. `@media(min-width:901px){.top{padding-left:max(18px,calc((100vw - 1180px)/2));padding-right:max(18px,calc((100vw - 1180px)/2))} #seasonSel{width:168px;flex:none} .brand small{display:none}}` and hide the `/` kbd hint below 1200px so the row fits. Phone: `.menu-btn{flex:0 0 44px} .search-btn{flex:0 0 40px;width:40px;height:40px} #seasonSel{flex:0 1 112px;min-width:0;text-overflow:ellipsis} .top{gap:6px}` and shorten option labels on phones (e.g. "26-27 Reg") in the JS that fills #seasonSel.

### 2. Most controls have no hover, no pressed state and no transition

- **Impact:** high · **Effort:** small
- **Where:** .tabs a, .x-seg a, button[data-more] (Show more), .sb-arrow, #searchBtn, select, input, .chip.on on #/standings, #/stats, #/scores
- **Problem:** Measured hover vs default computed styles: tabs, segmented toggle options, Show more, selects and inputs change nothing on hover. #searchBtn and .sb-arrow only change border-color, but their border is 0px wide, so nothing is visible (theme.css forces `.search-btn{background:var(--panel2)!important}`, cancelling the white hover in style.css:125, and sets .sb-arrow to the same navy as its hover colour). Chips only change border colour. transition is `all 0s` on every button, select, input and tab; only .chip (0.12s) and .x-seg a (0.15s) animate. Only .x-seg has an :active rule, so clicks feel dead.
- **Fix:** Add to theme.css: `button,select,input,.chip,.tabs a,.x-seg a,.btn{transition:background-color .15s ease,border-color .15s ease,color .15s ease,box-shadow .15s ease,transform .08s ease}`; `.tabs a:not(.on):hover{color:var(--text);border-bottom-color:var(--ctl)}`; `.x-seg a:not(.on):hover,.chip:not(.on):hover{background:var(--tint)}`; `select:hover,input:hover{border-color:#7f8ca6}`; `.search-btn:hover{background:var(--line)!important}`; `button[data-more]:hover,.sb-arrow:hover,.chip.on:hover,.x-seg a.on:hover{background:#1b4384}`; `button:active,.chip:active,.btn:active{transform:scale(.98)}`; wrap the transform in `@media(prefers-reduced-motion:reduce){*{transition:none!important}}`.

### 3. Keyboard focus ring is clipped or invisible on the main controls

- **Impact:** high · **Effort:** small
- **Where:** #/stats and #/standings: .x-seg a, .tabs a, button[data-more], .chip.on, .sb-arrow; .head .chip on #/team/21 and #/player/9297 (css/v4.css:6)
- **Problem:** The global ring is `outline:2px solid var(--acc); outline-offset:2px` (navy). In focused screenshots the ring on both segmented-toggle options is not visible, because `.x-seg{overflow:hidden}` cuts it off; the tab ring is cut at the top by `.tabs{overflow-x:auto}`. On navy controls (Show more, selected chip, score-strip arrows, chips in the navy banner) the ring is navy against navy with only a 2px gap, so it barely reads, and inside the banner it is navy on navy and effectively invisible.
- **Fix:** `.x-seg a:focus-visible,.tabs a:focus-visible{outline-offset:-3px}`; `.x-seg a.on:focus-visible{outline-color:#fff}`; `.tabs{padding-inline:2px}`; for filled navy controls use a two-tone ring: `button[data-more]:focus-visible,.chip.on:focus-visible,.sb-arrow:focus-visible,.btn:focus-visible{outline:2px solid #fff;outline-offset:-4px;box-shadow:0 0 0 2px var(--acc)}`; in the banner `.head :focus-visible,.crumbs :focus-visible{outline-color:#fff}`.

### 4. Control heights differ in the same row (29 to 42px)

- **Impact:** medium · **Effort:** small
- **Where:** #/scores filter row (.chip vs #dp), header (#searchBtn/.favlink/#seasonSel), #/stats (.x-seg, .x-filt, button[data-more]), .head .chip
- **Problem:** Measured at 1440px: date chips 29px next to the date input 40px and a 29px Today chip, so the Scores row looks ragged. Header: Search 36px, team badge 38px, season select 39px. Segmented toggle 42px (40 + border) directly above filters at 40px; banner chips 35px; filter inputs in the banner 38px; Show more 42px; news button 41px. Font sizes also vary: 13px chips/toggles, 14px .x-filt, 15px selects. Phone chips become 37px.
- **Fix:** Define one scale in theme.css `:root{--ctl-h:40px;--ctl-h-sm:32px}` and apply: `select,input,button,.btn{height:var(--ctl-h);padding-block:0;box-sizing:border-box;font-size:15px}`; `.x-seg{height:var(--ctl-h)} .x-seg a{height:100%}`; `.x-filt>*{font-size:15px}`; `.chip{display:inline-flex;align-items:center;height:var(--ctl-h-sm);padding:0 12px}`; `.head .chip{height:36px}`; on #/scores make the row one height: `.bar #dp{height:var(--ctl-h-sm);padding:0 8px;font-size:13px}`; phone: `.chip{height:40px;padding:0 14px}`.

### 5. Phone inputs are under 16px (iOS zooms the page on tap) and the Search button is a 33px target

- **Impact:** medium · **Effort:** small
- **Where:** 390px: #seasonSel (13px), #f-team/#f-pos/#f-name on #/stats (14px), #dp, #nf, #tf, input[data-slot] (15px), #searchBtn (33x33px)
- **Problem:** iOS Safari zooms the whole page when a focused input or select has a font-size below 16px, and the user then has to pinch back out. Every field on the site except the search palette (16px) and the home team picker (16px) is 13 to 15px. The header Search button measures 33x33px, below the 44px touch guideline, and sits 6px from the team badge.
- **Fix:** `@media(max-width:900px){select,input,.x-filt>*{font-size:16px} .x-filt>*{padding:0 8px} .search-btn{width:40px;height:40px;padding:0;display:grid;place-items:center;position:relative} .search-btn::after{content:"";position:absolute;inset:-4px}}`. Because 16px text is wider, let the Stats filter row wrap: `.x-filt{flex-wrap:wrap} .x-filt>input{flex-basis:100%}`.

### 6. Selected tab uses two selection styles at once and jumps on click

- **Impact:** medium · **Effort:** small
- **Where:** .tabs a.on on #/stats, #/standings, #/team/21, #/player/9297 (css/style.css:43, css/theme.css:35-36)
- **Problem:** The active tab shows a grey filled box (background #f3f5f9 from style.css `.tabs .on{background:var(--panel2)}`) plus a 3px navy underline plus bold navy text; the grey box has square corners and reads like a leftover button. Weight changes 500 to 700 on selection, so neighbouring tabs shift (measured: second tab left edge 369px to 367px, third 448 to 447 when switching Skaters to Goalies). No hover state, and the underline appears instantly.
- **Fix:** `.tabs a.on{background:none}`; keep one weight to stop the shift: `.tabs a{font-weight:600} .tabs a.on{font-weight:600;color:var(--acc)}` (or reserve bold width with `.tabs a::after{content:attr(data-l);font-weight:700;height:0;visibility:hidden;display:block}`); animate the bar: `.tabs a{transition:color .15s ease,border-color .15s ease}`; hover as in finding 2.

### 7. News cards each carry a full-width solid navy button that is off-system

- **Impact:** medium · **Effort:** small
- **Where:** #/news, a.btn "Read story on echl.com" (css/style.css:85, js/ui.js:119)
- **Problem:** Every card ends in a 394x41px solid navy block, so the page shows a column of heavy primary buttons competing with the headlines. It also breaks the control system: radius 3px (everything else 5px), hover is `filter:brightness(1.25)` which turns navy into a washed purple-blue, and `transition:.15s` animates all properties. The only other primary button, Show more, uses different padding (10px 20px vs 10px 14px).
- **Fix:** Make it a quiet secondary control: `.btn{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border:1px solid var(--ctl);border-radius:5px;background:#fff;color:var(--acc)!important;font-weight:600;font-size:14px;transition:background-color .15s ease,border-color .15s ease} .btn:hover{filter:none;background:var(--tint);border-color:var(--acc)}`. The whole card can stay clickable. Keep solid navy only for Show more.

### 8. Selects use the browser's default arrow, and prev/next day look like ordinary date chips

- **Impact:** low · **Effort:** small
- **Where:** #seasonSel, #f-team, #f-pos, #tsel (all pages); #/scores chips "← Wed, Dec 30" and "Fri, Jan 1 →" (js/app.js:90-91)
- **Problem:** All selects render the native black chevron tight against the right border (the season select's arrow sits 9px from the edge, text runs into it at 390px), which looks dated beside the custom segmented toggles. On Scores the previous/next controls are the same chip style as the seven day chips and repeat dates already in the row (Wed, Dec 30 and Fri, Jan 1 each appear twice), so the row reads as nine identical pills, then wraps onto a second line with the date input and Today.
- **Fix:** `select{appearance:none;-webkit-appearance:none;padding-right:34px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%2356617a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E") no-repeat right 10px center/14px}`. On Scores render prev/next as icon-only square buttons: `.chip.nav{width:32px;padding:0;justify-content:center}` with just the arrow and an aria-label ("Previous day"), and place the date input and Today on the same line with `margin-left:auto`.

## Typography and spacing

The font choice (Source Sans 3) and the 48px table rows are solid, but the site has no real type or spacing scale: 17 font sizes, five section-heading styles, four table-header styles and six different block gaps are in play, and the desktop header does not fit inside the new 900px column (the season picker is cut off at 1280px wide).

### 1. Desktop header overflows the 900px column and clips the season picker

- **Impact:** high · **Effort:** medium
- **Where:** All pages, header.top at 901px and wider (css/theme.css line 108: .top{padding-left:var(--edge);padding-right:var(--edge)})
- **Problem:** The header is padded to the 864px content column, but its contents (brand + nav + team badge + search + season select) need about 1150px. They start at the column's left edge and spill right: at 1440px the select ends at x=1438 while page content ends at x=1152; at 1280px the select runs from 1168 to 1358 and is cut off by the viewport (only '2026-27 Regular' is visible); at 1100px it ends at 1103. The header therefore never lines up with the page's right edge and looks lopsided.
- **Fix:** Let the header use a wider box than the reading column and shrink its contents to fit. In theme.css inside @media(min-width:901px): .top{padding-left:max(18px,calc((100vw - 1200px)/2));padding-right:max(18px,calc((100vw - 1200px)/2));gap:12px} .top .tools{margin-left:auto;flex:0 1 auto;min-width:0} #seasonSel{max-width:150px}. Then at @media(max-width:1180px) hide the 'UNOFFICIAL ECHL' pill (.brand small{display:none}) and the search label (show the icon only) so everything fits down to 901px. If the header must align to the 900px column instead, move the season select into the More menu.

### 2. Five different section-heading styles, three of them on one page

- **Impact:** high · **Effort:** small
- **Where:** Home .n-h; .x-h cards (standings, player); player career card h2; team page h2 / h2.sec; card h3 (Notes, Top scorers, Goal differential)
- **Problem:** Measured section headings: home 'Central playoff race' 21px/700/26px, -0.21px tracking; 'Central Division', 'How good is he?', 'Fun facts' 17px/700/22px; player 'Regular season' / 'Playoffs' 20px/800/29px; team 'Up next' / 'Latest results' 18px/700/26.1px; 'Notes', 'Top scorers', 'Goal differential' 14px/700 uppercase with 0.84px tracking. The player page alone shows 17px/700, 20px/800 and 14px uppercase for sibling cards, so the hierarchy reads as random. The h1 is also 34px on every page but 26px for the team name on Home.
- **Fix:** Define two heading tokens in theme.css and apply them everywhere: :root{--h2:700 18px/24px 'Source Sans 3',sans-serif;--h3:700 15px/20px 'Source Sans 3',sans-serif} then .n-h,.x-h,main h2,h2.sec,.card>h2{font:var(--h2);letter-spacing:-.01em;text-transform:none} and .card h3,.card h3 a{font:var(--h3);letter-spacing:0;text-transform:none;color:var(--text)}. Drop the 800 weight and the uppercase card titles; keep uppercase only for 11px micro-labels.

### 3. Tables use four header styles and four body sizes

- **Impact:** high · **Effort:** medium
- **Where:** Home .n-t; standings and 'Last five games' .x-t; stats leaderboard table; player career/playoff tables
- **Problem:** Table headers: home 13px/500, no caps; .x-t 12px/600 with 0.72px tracking; career tables and stats '#' 12px/700 with 0.6px tracking; stats sortable th.s 11px/700 with 0.55px tracking (so '#' and 'PLAYER' in the same header row are 12px and 11px). Body cells: home 16px; standings 15px/500; stats 13px names and numbers; career 13.5px/400. All sit in the same 47-48px rows, so the stats leaderboard looks sparse (13px text in a 48px row) next to standings at 15px, and on the player page 'Last five games' (15px/600) sits above the career table (13.5px/400). First-column padding also differs: 16px in .x-t, 10px in career tables, 0 on Home.
- **Fix:** One table spec in theme.css: main table th{font-size:11px;line-height:16px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)} main table td{font-size:14px;line-height:20px;font-weight:400;font-variant-numeric:tabular-nums} main table td.l a{font-weight:600} main table td.k,main table td.sorted{font-weight:700} main table th:first-child,main table td:first-child{padding-left:16px} main table th:last-child,main table td:last-child{padding-right:16px}. Set row height to 44px for the dense stats and career tables (td{height:44px}) and keep 48px for standings. Remove the 13.5px and 16px one-offs.

### 4. Three different right edges inside the same page column

- **Impact:** medium · **Effort:** small
- **Where:** #/standings and #/stats at 1440px (theme.css lines 114-115: max-width:640px and 760px)
- **Problem:** On Standings the tab underline (.tabs) runs from x=288 to 1152, but the Division/Conference/League control and every table stop at x=928 (640px cap), leaving 224px of dead space on the right. On Stats the tab rule ends at 1152, the Totals/Basic controls end at 928 and the filters plus table end at 1048 (760px cap). Three ragged right edges stacked on top of each other make the page look unaligned rather than compact.
- **Fix:** Pick one width per page and apply it to everything under the hero. Standings: .tabs,.x-seg,.x-sec,.x-tip{max-width:640px} or, better, centre the whole block: main>.tabs,main>.x-seg,main>.x-sec,main>.x-tip{max-width:640px;margin-left:auto;margin-right:auto}. Stats: make .x-seg rows, .x-filt and .x-fit all max-width:760px (the controls currently inherit 640px) and cap .tabs to the same 760px. Alternatively drop both caps so tables fill the 864px column; the 56px numeric columns already keep them tight.

### 5. Uppercase labels and stat numerals have no shared style

- **Impact:** medium · **Effort:** small
- **Where:** Scorebar .st, brand pill, table headers, .stat labels (team), player stat strip, game-card headers, footer h4, card h3
- **Problem:** Eight size/tracking combinations for uppercase labels: 10px at 0.5px and 1px; 11px at 0.55px and 0.66px; 12px at 0.6px, 0.72px and 1.2px; 14px at 0.84px. The same kind of label differs between pages: player strip 'GP' is 11px/600 with 0.66px tracking, team tile 'GP' is 11px/400 with 0.55px. Big numbers are just as mixed: player strip 22px/800, percentile values 20px/800, team tiles 20px/700, top-scorer points 18px/800, game scores 20px/900, scorebar scores 13px/900. Weights 700, 800 and 900 all appear for the same job.
- **Fix:** Add one label class and one numeral rule in theme.css and point the existing selectors at them: .st,.stat span,.x-t th,.sb-day,.game .hd span,footer h4{font-size:11px;line-height:16px;font-weight:600;letter-spacing:.06em;text-transform:uppercase} (keep the 10px scorebar status only if it must fit, with the same .06em). For numbers: .stat b,.x-crl b,.game b,.sb-row b{font-weight:700;font-variant-numeric:tabular-nums} with sizes limited to 20px (tiles, scores) and 13px (scorebar). Remove weights 800 and 900 entirely.

### 6. Fractional line heights and cramped, over-long prose

- **Impact:** medium · **Effort:** small
- **Where:** body (style.css line 4: font:15px/1.45); player 'Notes' card list; footer .legal
- **Problem:** The 1.45 ratio produces sub-pixel line boxes everywhere: 21.75px (15px text), 19.575px (13.5px), 18.85px (13px), 17.4px (12px), 15.95px (11px), 21.025px (14.5px nav links), mixed with hand-set 16/20/22/26px values, so baselines never share a rhythm. The Notes list on the player page is 15px/21.75px with li margin 0 and nested bullets, in lines up to 790px wide (about 125 characters) at 1440px; items run together. The footer legal line is 12px in a single line about 1070px wide.
- **Fix:** Use whole-pixel line heights on a 4px grid: body{line-height:1.4667} is still fractional, so set per size instead: 15px/22px, 14px/20px, 13px/20px, 12px/16px, 11px/16px (e.g. body{font:15px/22px ...}; .small,.mute.small{font-size:12px;line-height:16px}). Change nav links from 14.5px to 14px/20px and tables from 13.5px to 14px. For prose: .card ul{max-width:68ch;padding-left:20px} .card li{line-height:24px;margin:0 0 6px} .card li ul{margin-top:4px} and .legal{max-width:72ch;margin:0 auto;line-height:18px}.

### 7. Block spacing uses six unrelated gaps

- **Impact:** medium · **Effort:** small
- **Where:** Team, player and standings pages: .card margin-top:22px, .g2 gap:16px, .x-sec margin-bottom:12px, .stat grid gap:8px, .tabs margin:-6px 0 16px, hero margin-bottom:24px, home .n-home gap:48px
- **Problem:** Measured gaps between stacked blocks: 8px (player summary grid to tabs), 12px (standings division cards), 16px (grid columns, tabs to content), 22px (stat tiles to chart card, career to playoffs card, 'Latest results' heading top margin), 24px (hero to content), 48px (home columns). On the team page the tile grid sits 16px under the tabs, the chart card 22px under the tiles, and the two columns 22px below that with a 16px gutter between them. Nothing repeats, so the page has no vertical rhythm.
- **Fix:** Adopt a 4/8/16/24/32 scale. In theme.css: :root{--gap:16px;--gap-lg:24px} .card,.x-sec,.g2,.g21{margin-top:0;margin-bottom:var(--gap)} main h2.sec{margin:var(--gap-lg) 0 12px} .tabs{margin:0 0 var(--gap)} .stat-grid (the team tile grid){gap:8px;margin-bottom:var(--gap)} .n-home{gap:32px}. Replace every 22px margin with 16px (between sibling cards) or 24px (before a new headed section), and change the 12px standings gap to 16px.

### 8. Mobile gutters disagree and the player meta line is off baseline

- **Impact:** medium · **Effort:** small
- **Where:** 390px: page hero h1, cards, header .menu-btn; player hero 'Toledo Walleye · Forward' line at both widths
- **Problem:** At 390px the hero title sits at x=18 while Home content starts at x=12 and cards at x=13, so headings and content have different left edges. The hamburger button's box runs from x=370 to 392: document scrollWidth is 392px on every page, the icon is flush against the screen edge with no right gutter, and it is clipped by 2px. In the player hero the '· Forward' text sits about 6px lower than the 'Toledo Walleye' team link beside it, because the link is an inline-flex item with a 22px logo and the text is a separate block aligned to its bottom.
- **Fix:** In the max-width:900px block: make the hero padding match main (padding-left:12px;padding-right:12px, or raise main and .top to 16px so all three agree), and .top{padding-right:4px} .menu-btn{width:40px;height:44px;margin-right:0;flex:0 0 40px} so the 44px target ends 4px inside the viewport and scrollWidth returns to 390. For the player meta line, wrap team link and position in one flex row: display:flex;align-items:center;gap:6px, and set the logo to height:20px so both texts share the 22px line box.

## Homepage

The homepage content itself is tidy and well ranked (team, next/last game, race, one story), but the shell around it is not: the desktop header no longer fits the new 900px column and overflows the window on common laptop widths, the score strip drifts so cards are always half-cut, and almost nothing tappable on the page reacts to hover or press.

### 1. Desktop header overflows the narrowed page: season picker is cut off at 1280px and hugs the window edge at 1440px

- **Impact:** high · **Effort:** small
- **Where:** header.top on #/ (every page), css/theme.css line 108 `.top{padding-left:var(--edge);padding-right:var(--edge)}`
- **Problem:** The header's contents (brand 274px + nav 483px + tools 366px + gaps = about 1148px) are forced into the 864px content column. Measured with a favourite team set: at 1440 wide the brand starts at x=288 (aligned with content) but #seasonSel ends at x=1436, 284px past the content's right edge (1152) and 4px from the window edge. At 1280 wide .tools spans 990-1356, so the season picker is clipped and document scrollWidth is 1356 (the whole page scrolls sideways by 76px). At 960 wide scrollWidth is 1031. Without a favourite it is 46px better but still overflows at 1280.
- **Fix:** Give the header its own wider, symmetric container instead of the page column: in the `@media(min-width:901px)` block replace the .top rule with `.top{padding-left:max(18px,calc((100vw - 1180px)/2));padding-right:max(18px,calc((100vw - 1180px)/2))}`. Then make it shrink safely below about 1220px: `@media(max-width:1220px){.brand small,.search-btn span,.search-btn kbd{display:none}#seasonSel{max-width:150px}}` and add `.tools{flex:none}` plus `nav#nav{min-width:0}`. Result at 1440: brand at x=130, picker ends at x=1310, both sides balanced; no horizontal scroll at 1280 or 960.

### 2. Phone header overflows when a favourite team is set: menu button crushed to 22px and the page scrolls sideways

- **Impact:** high · **Effort:** small
- **Where:** header.top at 390x844 with fav=21: #menuBtn, #favLink, #seasonSel
- **Problem:** Adding the 38px team badge leaves no room: #menuBtn measures 22x44 at x=370-392 (it is 44x44 at x=334-378 without a favourite), so the hamburger icon touches the screen edge, the tap target is halved, and document scrollWidth is 392 on a 390 viewport (the whole page can be nudged sideways). The season picker also shows a truncated '2026-27 Regu'.
- **Fix:** In the `@media(max-width:900px)` block: `.menu-btn{flex:none}` and `.tools{min-width:0;flex:0 1 auto}` so the button never shrinks; free the space by narrowing the picker `#seasonSel{max-width:84px;text-overflow:ellipsis}` and dropping the duplicate badge on phones, `.top .favlink{display:none}` (the bottom bar's 'My team' tab already shows the same logo and goes to the same place). Add `html,body{overflow-x:clip}` as a guard.

### 3. Score strip auto-scrolls, so cards are always cut in half and today's date label slides away

- **Impact:** high · **Effort:** medium
- **Where:** #scorebar on #/, js/app.js ticker() (pos += dt*0.035) and scorebar() initial scrollLeft
- **Problem:** The strip is first aligned to today's date label, then drifts left at about 35px/s (scrollLeft went 2326 to 2396 in 2 seconds). Within 3 seconds of load the '31 Thu' label is off-screen, so nothing says these are today's games, and at every moment the first and last cards are sliced by the navy arrows (screenshot at 1280: a card showing only '1 / 0' with no teams on the left; at 1440: 'TOL/KAL' cut on the right; on phone the live game shows only its score). A constantly moving element next to static content also reads as dated rather than clean.
- **Fix:** Stop the continuous drift and snap instead: remove the `ticker()` call (or gate it behind hover-free idle of 30s+), and add `.scorebar{scroll-snap-type:x proximity;scroll-behavior:smooth}` `.sb-game,.sb-day{scroll-snap-align:start}`. Keep the day visible while scrolling with `.sb-day{position:sticky;left:0;z-index:1}`. With the loop gone, drop the duplicated aria-hidden `.sb-set` copies (scrollWidth is currently 22122px for about 40 games).

### 4. Most tappable things on the home page give no hover or press feedback, and nothing transitions

- **Impact:** high · **Effort:** small
- **Where:** .n-team, .n-row, .n-h a, .n-story, #sbL/#sbR, #searchBtn, #favLink on #/ at 1440
- **Problem:** Hovering each of these produced an identical computed style before and after (background, colour, underline, shadow all unchanged); only the cursor changes. transition-duration is 0s on all of them. The only element that reacts is the race table row, and it jumps instantly to #e6ebf5. The search button's hover is cancelled by theme.css `background:var(--panel2)!important`, and the strip arrows have the same navy for normal and hover. There are also no :active styles for touch on the phone.
- **Fix:** Add to theme.css: `.n-team,.n-row,.n-h a,.n-story,.n-t tbody tr,.sb-arrow,.search-btn,.favlink{transition:background-color .15s ease,color .15s ease,box-shadow .15s ease}`; `.n-row,.n-team{margin:0 -10px;padding-left:10px;padding-right:10px;border-radius:6px}` `.n-row:hover,.n-team:hover{background:var(--tint)}` `.n-row:active,.n-team:active,.n-t tbody tr:active{background:#e3e9f4}`; `.n-row .x-cv,.n-h .x-cv{transition:transform .15s ease,color .15s}` `.n-row:hover .x-cv,.n-h a:hover .x-cv{transform:translateX(3px);color:var(--acc)}`; `.n-h a:hover span,.n-story:hover b{color:var(--acc);text-decoration:underline;text-underline-offset:3px}`; `.sb-arrow:hover{background:#1c478a}`; `.search-btn:hover{background:var(--soft)!important}`; `.favlink:hover{box-shadow:0 0 0 3px var(--acc)}`.

### 5. Right column on desktop is mostly empty: one headline, then about 400px of white

- **Impact:** medium · **Effort:** small
- **Where:** .n-home second .n-col (.n-lead) on #/ at 1440x900, both states
- **Problem:** The left column is 543px tall (team, two rows, race table); the right column is 367px wide but .n-lead is only 138px tall, leaving 405px blank beside the table. Even when the news photo loads (367 x 229 plus 12px margin) it would end about 165px short. Below that, main's `min-height:70vh` (630px) adds another 65-130px of white before the footer, so the bottom third of the first screen is empty.
- **Fix:** Fill the column with the next headlines that are already fetched in home.js (`nw.items`): after the top story render 3 more as plain rows, e.g. `<a class="n-more" href=url><b>title</b><small>date</small></a>` styled `.n-more{display:block;padding:12px 0;border-top:1px solid var(--line);color:var(--text)}.n-more b{display:block;font-size:16px;line-height:22px;font-weight:600}.n-more small{font-size:13px;color:var(--mute)}` with `.n-story{padding-bottom:16px}`. Also set `body.home main{min-height:0;padding-bottom:40px}` so the footer follows the content.

### 6. No-team first impression is a bare dropdown plus an unexplained 'South playoff race'

- **Impact:** medium · **Effort:** medium
- **Where:** #/ with no fav: section.n-pick (#x-pick, 449x48 native select) and the race table below it
- **Problem:** A new visitor's first screen leads with a system select listing 30 team names, with no logos and no line saying what the site is; the next block is the South division race, chosen only because Florida has the most points, which looks arbitrary. On phone the select opens the OS picker wheel, a slow way to pick one of 30 teams. The h2 'Pick your team' (21px) is the largest text on the page, so there is no real headline.
- **Fix:** Replace the select with a logo grid of buttons using the same `st` data: `.n-teams{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px}` `.n-teams button{display:grid;place-items:center;gap:4px;height:72px;border:1px solid var(--line);border-radius:6px;background:#fff;font-size:11px;font-weight:600;color:var(--mute);transition:border-color .15s,background-color .15s}` `.n-teams button:hover{border-color:var(--acc);background:var(--tint)}` `.n-teams img{width:32px;height:32px;object-fit:contain}` (logo + three-letter code; click sets localStorage fav and redraws, as the select does now). Put a one-line intro above it (`font-size:26px;line-height:30px;font-weight:700`, e.g. 'ECHL scores, standings and stats') and, with no team, label the table 'League leaders' with the top four overall rather than one division.

### 7. Race table has leftover zebra stripes that touch the text on both edges

- **Impact:** medium · **Effort:** small
- **Where:** .n-t tbody tr on #/ (rows 2 and 4), css/style.css line 51 `tbody tr:nth-child(even){background:#f6f7f9}`
- **Problem:** theme.css tries to remove striping (`.n-t td{background:none!important}`) but the stripe is on the tr, so even rows still compute to rgb(246,247,249). Because the cells have `padding:0`, the grey band starts exactly at the logo's left edge (x=288) and ends exactly at the '>99%' text's right edge, which looks unfinished and contradicts the page's 'no boxes, thin rules' style. The favourite team's row is marked only by bold text, so it is easy to miss next to the striped rows.
- **Fix:** `.n-t tbody tr:nth-child(n){background:none}` and keep the hover with breathing room: `.n-t td:first-child{padding-left:10px}.n-t td:last-child,.n-t th:last-child{padding-right:10px}.n-t th:first-child{padding-left:10px}` then `.n-t tbody tr:hover{background:var(--tint)}`. Mark the user's team clearly: `.n-t tr.me{background:var(--tint);box-shadow:inset 3px 0 0 var(--acc)}`.

### 8. Score strip details: 10px status text, text-character arrows, and arrows that skip games

- **Impact:** medium · **Effort:** small
- **Where:** .sb-game .st, .sb-arrow (#sbL/#sbR) on #/; js/app.js lines 524-525
- **Problem:** Game time/status text (.sb-game .st) is 10px uppercase at line-height 14.5px, the smallest text on the page and hard to read on a phone. The arrows are the characters '‹' '›' at 22px in a 30x74 solid navy block, heavier than anything else in the header area. Each click scrolls `innerWidth*.6` = 864px at 1440 wide while the visible strip is only 802px, so about half a card of games is never shown when paging. The favourite's card is marked only by a pale tint that is easy to confuse with hover.
- **Fix:** `.sb-game .st{font-size:11px;letter-spacing:.03em;margin-bottom:4px}`; `.sb-row{font-size:14px}`. Arrows: `.sb-arrow{width:32px;background:#fff;color:var(--acc);border-left:1px solid var(--line);border-right:1px solid var(--line);transition:background-color .15s}.sb-arrow:hover{background:var(--tint)}` and use an inline SVG chevron (16px, stroke-width 2) like the page's `.x-cv` instead of the text glyph. Paging: change both handlers to `scrollBy({left: ±Math.floor($('#scorebar').clientWidth*.8/150)*150, behavior:'smooth'})` so it moves by whole 150px cards. Favourite: `.sb-game.fav .sb-row{color:var(--acc)}` in addition to the existing top bar.

## Standings and playoff chances

The simple standings and playoff-chances views are tidy and readable at both 1440 and 390 wide, but "Show every column" drops you into what looks like a different site, and the toggles, row expansion and chance badges are static and visually flat.

### 1. "Show every column" switches to a different-looking page and lands you at the bottom

- **Impact:** high · **Effort:** medium
- **Where:** #/standings -> footnote link a.lnk (href #/standings?cols=all); wide table in div.tw
- **Problem:** The only way into the full table is a 12px, 17px-tall grey text link under the last division. Clicking it left the window at scrollY 1778, so at 1440x900 you see the last table and the footer, not the top. The wide view also drops the Standings / Playoff chances tabs, swaps the 40px segmented control for small pill buttons plus a "Simple view" pill, reorders divisions (North first instead of Central), uses full team names and loses the star on your team. The table is 1143px wide inside an 862px .tw, so it scrolls sideways on a 1440px screen with 290px of empty margin each side; the hint says "Swipe" on desktop.
- **Fix:** Move the switch into .x-bar as a real control beside the segmented control (e.g. a button "All columns" / "Simple", height 40px, border 1px solid var(--ctl), border-radius 5px, padding 0 14px, font 600 13px), and keep .tabs and .x-seg rendered in both modes. Call scrollTo(0,0) when cols changes. For the wide mode at min-width 1240px, let the container grow: main max-width 1180px (or .tw margin 0 -140px) so all 22 columns fit without scrolling. Keep the same division order and the .me row highlight and star.

### 2. Playoff row expands and collapses instantly, with no motion

- **Impact:** high · **Effort:** medium
- **Where:** #/standings?tab=playoffs -> tr.tap / tr.x-exp (js/views4.js line 44, css/v4.css line 67)
- **Problem:** Opening a team toggles the hidden attribute, so 375px of content (three stats, 504x252 chart, link) pops in and pushes every row below down in one frame; computed animation on .x-exp td is none. Only the chevron rotates. Opening a second team leaves the first open (2 open panels measured), so the table quickly grows to several screens.
- **Fix:** Wrap the panel content in a div and animate it: .x-exp td > .x-in{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s cubic-bezier(.2,0,0,1)} .x-exp.show td > .x-in{grid-template-rows:1fr} .x-in > div{overflow:hidden}; add opacity 0 -> 1 over .18s on the inner content. In open(), remove hidden, then add .show on the next frame; on close remove .show and set hidden on transitionend. Close any other open row first (accordion). Draw the pace line in with stroke-dasharray/stroke-dashoffset from path length to 0 over .5s. Wrap all of it in @media (prefers-reduced-motion: no-preference).

### 3. Chance badges all look the same and look like buttons

- **Impact:** medium · **Effort:** small
- **Where:** #/standings?tab=playoffs -> span.x-od in the CHANCE column
- **Problem:** >99%, 72%, 23% and <1% are all rendered as identical white boxes with a 1px navy border, 5px radius, 15px bold navy text (55x32px). They read as seven clickable buttons, and the column gives no at-a-glance sense of who is safe and who is out; you have to read each number.
- **Fix:** Drop the border and encode the value in the fill: .x-od{border:0;border-radius:4px;min-width:52px;text-align:center;padding:4px 8px;font-variant-numeric:tabular-nums}. Set an inline style from the probability p, e.g. background: rgba(18,48,95, 0.06 + 0.8*p) with color #fff when p >= 0.5 and var(--acc) otherwise; for p < 0.05 use background #f1f3f7 and color #56617a. Alternatively keep plain bold text and add a 4px-tall bar under it with width p*100%.

### 4. Tab underline and lead text run 224px wider than the content column

- **Impact:** medium · **Effort:** small
- **Where:** #/standings and ?tab=playoffs at 1440px -> .tabs (864px wide), .x-lead (864px) vs .x-bar, .x-sec, .x-tip (640px)
- **Problem:** The tables, segmented control and footnote are capped at 640px and left-aligned, but the .tabs bottom border and the lead paragraph span the full 864px of main. The hairline sticks out past the cards on the right and the whole block sits left of centre under a centred header, leaving an unexplained empty strip on the right.
- **Fix:** In the same min-width media query as css/theme.css line 114, give everything on this page one measure and centre it: .tabs,.x-bar,.x-lead,.x-sec:has(>.x-st),.x-sec:has(>.x-po),.x-tip,.x-foot{max-width:640px;margin-left:auto;margin-right:auto}. Also align the page title to the same column (or instead widen the column to 720px and left-align the title with it).

### 5. Division / Conference / League switch and row hover have no transition

- **Impact:** medium · **Effort:** medium
- **Where:** #/standings -> .x-seg a, .tabs a, .x-t tbody tr
- **Problem:** Clicking a segment re-renders the whole main area: the old tables vanish and the new ones appear in one frame, and the navy active fill jumps rather than slides (main has animation: none after a switch). Row hover changes background from transparent to rgb(230,235,245) with no duration, and .tabs a has no transition either, so the page feels abrupt compared with the 0.15s easing already defined on .x-seg a.
- **Fix:** Add .x-t tbody tr{transition:background-color .12s ease} and .tabs a{transition:color .15s ease,border-color .15s ease,background-color .15s ease}. On view change, re-render only the table container and fade it: .x-view{animation:xfade .18s cubic-bezier(.2,0,0,1)} @keyframes xfade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}. For the segmented control, add a ::before pill on .x-seg (position:absolute;width:33.333%;height:100%;background:var(--acc);transition:transform .2s cubic-bezier(.2,0,0,1)) moved with translateX(0/100%/200%) and make a.on background transparent.

### 6. Pace chart labels scale up on desktop and the legend floats mid-plot

- **Impact:** medium · **Effort:** medium
- **Where:** #/standings?tab=playoffs, expanded row -> .x-chart svg (viewBox 340x170)
- **Problem:** The SVG is stretched to 504x252 on desktop, so its 11px axis and label text renders at about 16px, larger than the 11px stat captions directly above it, and line widths grow 1.5x; on mobile the same text is about 11px. The "Playoff line" label is placed inside the plot under the red line and "TOL pace" above the top gridline, both right at the data, rather than in a consistent legend. The red dashed line and navy dotted projection rely on colour alone at the right edge.
- **Fix:** Stop scaling the text: render the SVG at the container's pixel width (set viewBox width from clientWidth, keep height 190) or cap .x-chart{max-width:400px}. Set font-size 12 for axis text and add vector-effect:non-scaling-stroke to the lines. Move labels to the right end of each line (text-anchor end, y = line end minus 6) or replace them with a small legend row above the chart: display:flex;gap:16px;font-size:12px;color:#56617a with 14px line swatches (solid navy "Actual", dotted navy "Pace", dashed red "Playoff line").

### 7. Division tables repeat a header row four times and the page is long for five columns

- **Impact:** medium · **Effort:** small
- **Where:** #/standings division view at 1440px -> section.x-sec, h2.x-h, thead, tbody tr
- **Problem:** Each of the four cards has a 48px title plus a 30px header row, every data row is 48px tall, and the team cell is 358px wide with 56px number columns, so team names sit up to 250px away from their numbers. The page is 2160px tall for 30 teams; on a 900px-high screen you see one and a half divisions. Rank numbers are 12px in a 14px box while everything else is 15px.
- **Fix:** At min-width 1000px lay the cards out two-up: wrap them in a grid, display:grid;grid-template-columns:1fr 1fr;gap:16px, with the container at max-width 900px (the existing main width). Reduce desktop row height to 40px (.x-st td{height:40px}) and header to 28px, keep 48px at max-width 640px for touch. Set the number columns to width 44px and the rank to font-size 13px;width:18px;text-align:right. This shows all four divisions in about one screen.

### 8. Page scrolls 2px sideways on phones; cut line disappears with no explanation in other views

- **Impact:** low · **Effort:** small
- **Where:** 390x844, all standings views -> button.menu-btn (right edge at 392px); #/standings?view=conference and ?view=league footnote
- **Problem:** document scrollWidth is 392 on a 390px viewport because the header menu button ends at x=392, so the page can be nudged sideways and full-page content sits slightly off. Separately, in Conference and League views the dashed cut line and its legend are both removed (0 tr.cut rows), so 15- and 30-row lists have no playoff marker and the footnote shrinks to just the star explanation; the wide view words the same legend differently ("hold playoff position" vs "hold a playoff place").
- **Fix:** Fix the overflow at source: reduce the header's right padding/gap at max-width 420px so .menu-btn ends at or before 390px (e.g. header gap 6px and the season select max-width 96px), and add html,body{overflow-x:clip} as a guard. In Conference and League views, mark qualifying teams instead of a line: add a 6px dot or a small "x"-style marker (span with width:6px;height:6px;border-radius:50%;background:var(--acc)) after the name for teams in their division's top four, with the footnote "Dot: currently in a playoff place". Use one legend sentence in all views.

## Stats tables

The stats tables are tidy and readable at rest, but they behave like a static printout: the column header never sticks, filter/sort state is thrown away by every toggle and by Back, and the Streaks table is an unlinked, older-styled page that hides half its columns on a phone.

### 1. Column headings never stick, so a 50-150 row table loses its labels after one screen

- **Impact:** high · **Effort:** small
- **Where:** #/stats (all three tabs), thead th inside #tbl.x-fit; css/style.css:48, css/theme.css:49, css/v4.css:113
- **Problem:** th is declared position:sticky; top:0, but it never sticks at either viewport. After scrolling 1200px the th sits at y=-745 (desktop) and y=-843 (390px) while only the Skaters/Goalies/Teams tab strip stays pinned (bottom edge at 114px desktop, 108px mobile). Two causes: on desktop .tw has overflow-x:auto, which makes it the sticky scroll container even though it does not scroll (scrollWidth 758 = clientWidth 758); on mobile the wrapper section #tbl has overflow:hidden. Also theme.css sets `.x-t th,.x-fit th{background:none}`, so the header is transparent and rows would show through it if it did stick. With GP / G / A / PTS or +/- / PIM / PPG / S / S% columns that are all bare numbers, the reader cannot tell which column is which past row 8.
- **Fix:** Let the page be the scroll container and pin the header under the tab strip: `.x-fit .tw{overflow:visible}` at all widths (the table already fits: 758/758 and 364/364), `#tbl.x-sec{overflow:visible}` (or `overflow:clip`), then `.x-fit thead th{position:sticky;top:114px;z-index:5;background:#fff;box-shadow:0 1px 0 var(--line)}` and inside `@media(max-width:900px)` `top:108px`. Keep the 4px corner radius by adding `.x-fit thead th:first-child{border-top-left-radius:4px}` and the matching last-child rule.

### 2. Filters, sort and 'show more' are wiped by every toggle and by the Back button

- **Impact:** high · **Effort:** medium
- **Where:** #/stats, .x-seg links (Totals/Per game, Basic/Advanced), #f-team, #f-pos, #f-name, sortable th; js/views4.js stats(), js/ui.js mountTable
- **Problem:** Observed: choose Toledo in the team select and type 'a' (22 skaters), then click Advanced: URL becomes #/stats?adv=1 and the table is back to 916 skaters with both filters empty. Same with Per game. Sort a column (Goals), open a player, press Back: sort is PTS again, team filter empty, 50 rows. The code reads c.q.sort but nothing ever writes it, and the filters live only in the DOM that the route change replaces. Comparing one team's basic and advanced numbers, the commonest use of this page, needs the filter re-entered each time.
- **Fix:** Keep the state in the hash without adding history entries. In views4.js stats(): prefill from the query (`$('#f-team').value = c.q.team || ''`, same for pos and name) before calling filt(), and in upd() call `history.replaceState(null,'',k.withQ({team:t||null,pos:ps||null,name:nm||null}))`. Because the segmented links are built with withQ, re-render their href in upd() so they carry the filters. In mountTable add an `onSort(k,dir)` callback fired from the th click and use it to replaceState `sort` and `dir`; read `dir` back with `dir: c.q.dir || 'desc'`. replaceState does not fire hashchange, so no re-render happens.

### 3. Scoring streaks is an orphan page in the old table style and hides five of eight columns on a phone

- **Impact:** high · **Effort:** medium
- **Where:** #/stats?tab=streaks; js/app.js:135-140, .card.pad0 #tbl table
- **Problem:** The streaks route renders with no tab strip at all (no .tabs element), so there is no way to reach it from Stats or get back to Skaters, and the Stats tabs do not list it. It uses the legacy table styling rather than .x-fit: 862px wide on desktop against 760px for the other stats tables, 38px rows against 48px, a tinted sorted column the other tables do not have. At 390px the table is 666px wide inside a 364px box, so only #, Player and Team are visible; Games, G, A, PTS, From and To, which are the whole point of the page, are off screen behind a grey edge fade. The Team column spends 163px on full names such as 'Trois-Rivieres Lions'.
- **Fix:** Add it as a fourth tab: in views4.js pass `[['skaters','Skaters'],['goalies','Goalies'],['teams','Teams'],['streaks','Streaks']]` and have the streaks branch in app.js emit the same `k.tabs('streaks', ...)` and an `<section class="x-sec x-fit" id="tbl">` wrapper. Reuse the `who` cell (name with a small 'TOL' code line underneath) instead of a separate Team column, and merge From/To into one left-aligned cell formatted 'Nov 21 - Nov 28' (drop the year, show 'now' for active streaks). That leaves Player, GP, G, A, PTS, Dates: six columns that fit 364px with no sideways scroll.

### 4. Desktop controls and table end at four different right edges; rank column wastes 72px

- **Impact:** medium · **Effort:** small
- **Where:** #/stats at 1440x900: .tabs, .x-bar, .x-filt, #tbl.x-fit, .x-tip; css/theme.css:114-117
- **Problem:** Measured widths in the 864px content column: tab strip 864, segmented-control row 640, filter row 760, table 760, caption 640. The tab underline therefore runs 104px past the table's right edge and the toggles stop 120px short of the filters directly beneath them, which reads as ragged rather than as one panel. Inside the table the rule `.x-fit th:not(.stk):not(.l){width:72px}` also catches the '#' rank column, so a 1-3 digit rank gets a 72px cell and the player names start 78px in from the card edge (rank number is right-aligned at x=355, card starts at 289).
- **Fix:** In the min-width:901px block use one measure for the whole stats stack: `.x-bar,.x-filt,.x-fit,.x-fit+.x-tip{max-width:760px}` and constrain the tab strip on this page to match, e.g. wrap the stats view in a `.x-stats{max-width:760px}` container (or centre it with `margin-inline:auto` so it sits in the middle of the 900px page instead of hugging the left). Fix the rank column with `.x-fit th:first-child,.x-fit td:first-child{width:44px;padding-left:16px;text-align:right}` placed after the 72px rule.

### 5. Sortable headings give almost no hover, focus or keyboard feedback

- **Impact:** medium · **Effort:** small
- **Where:** #/stats thead th.s; css/style.css:49, css/v4.css:84-85, js/ui.js:55
- **Problem:** Only the active column shows an arrow. Hovering another heading changes the text colour from rgb(86,97,122) to rgb(16,28,51) with background staying transparent and transition-duration 0s, so on an 11px uppercase label the change is barely visible and nothing says 'clickable' apart from the cursor. The headings are plain th elements: tabIndex is -1, there is no aria-sort and no role, so they cannot be reached or operated from the keyboard. The page instead explains it in a 12px caption under the table ('Tap a column heading to sort'), which on the Skaters tab sits 2400px below the header.
- **Fix:** CSS: `.x-fit th.s{transition:color 150ms cubic-bezier(.2,0,0,1),background-color 150ms cubic-bezier(.2,0,0,1);user-select:none}` `.x-fit th.s:hover{background:#f2f6fd;color:var(--text)}` `.x-fit th.s:not(.asc):not(.desc):hover::after{content:" \25BE";color:#a9b2c0}` `.x-fit th.s:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}`. JS in mountTable: render each sortable th with `tabindex="0"` and `aria-sort="${sort===c.k?(dir==='asc'?'ascending':'descending'):'none'}"`, and add `el.onkeydown = e => { if ((e.key==='Enter'||e.key===' ') && e.target.matches('th.s')) { e.preventDefault(); e.target.click(); } }`; after draw() refocus the th with the same data-k.

### 6. Advanced view opens on a meaningless leaderboard (one-shot players at 100.0 S%)

- **Impact:** medium · **Effort:** small
- **Where:** #/stats?adv=1, default sort column S%; js/views4.js sort default `adv ? 'sp' : 'points'` and minGp
- **Problem:** Clicking Advanced on Skaters sorts by shooting percentage with no qualifier (minGp is 0 for skater totals). The first screen is: 1. Luke Cavallin (a goalie, 1 shot) 100.0, 2. Joey Berkopec (1 shot) 100.0, then four players with 2-4 shots at 50.0. The caption says '916 skaters'. The league's real leaders are nowhere on the first page, so the Advanced toggle looks broken on first click.
- **Fix:** Either default the advanced skater sort to shots (`adv ? 'shots' : 'points'`), or keep S% and add a qualifier the way goalies and per-game already do: `const minS = adv && tab==='skaters' ? Math.ceil(Math.max(0,...rows.map(r=>num(r.shots)))*.25) : 0`, filter with `num(r.shots) >= minS` only while the sort key is 'sp', and append ' with N+ shots' to the caption. Also exclude position 'G' from the skaters list.

### 7. 'Show more' rebuilds the whole table, jumps the scroll position on mobile, and needs nine taps for 916 rows

- **Impact:** medium · **Effort:** small
- **Where:** #/stats, button[data-more] below the table; js/ui.js:57 and :69
- **Problem:** The button calls draw(), which replaces el.innerHTML for the entire table each time. At 390px, clicking it at scrollY 3062 left the page at scrollY 2401 (a 661px jump back up, because the document briefly collapses and the scroll is clamped); on desktop the position held at 2699. Each click adds 100 rows, so reaching the end of 916 skaters takes nine clicks and nine full re-renders. The button itself has transition-duration 0s and no hover or pressed state beyond the border colour, so there is no click feedback.
- **Fix:** Append instead of redrawing: on click build only rows `shown..shown+100` and `tbody.insertAdjacentHTML('beforeend', html)`, then update the button label (or remove it when none are left). That removes the scroll jump with no other change. Better still, drop the button and use an IntersectionObserver on a 1px sentinel after the table with `rootMargin:'600px'` to append the next 100 automatically. If the button stays: `button[data-more]{transition:background-color 150ms,transform 150ms}` `button[data-more]:hover{background:#0f2850}` `button[data-more]:active{transform:scale(.98)}` and label it 'Show 100 more' with the remaining count in the caption.

### 8. Mobile filter row: three 117px controls with 14px text (iOS zooms on focus) and no way to clear

- **Impact:** medium · **Effort:** small
- **Where:** #/stats at 390x844, .x-filt select#f-team, select#f-pos, input#f-name; css/v4.css:81
- **Problem:** The three controls share one row at 117px wide each and 40px tall. 'All positions' fills its select edge to edge with the arrow, long team names in the closed select are cut (e.g. 'Greenville Swamp Rabbits' in 117px), and the search placeholder 'Find a player...' just fits. Font-size is 14px on all three, which makes iOS Safari zoom the page when any of them is focused. There is no clear button on the search, and the empty state is a bare 'Nothing to show.' row with no way back except deleting the text. Separately the header menu button's right edge is at 392px on a 390px viewport (document scrollWidth 392), giving the page a 2px sideways wobble.
- **Fix:** Inside `@media(max-width:900px)`: `.x-filt{display:grid;grid-template-columns:1fr 1fr;gap:8px}` `.x-filt>input{grid-column:1/-1;order:-1}` `.x-filt>*{height:44px;font-size:16px}`. Make the input `type="search"` with `inputmode="search" autocomplete="off"` so it gets a native clear button, and debounce upd() by ~120ms for the name box. Empty state: render 'No players match "zzzz".' plus a `<button data-reset>Clear filters</button>` that empties the three controls and calls upd(). For the 2px overflow add `.top{overflow-x:clip}` or reduce the header's right padding by 2px at this breakpoint.

## Player and team pages

The player and team pages are solid and readable at 900px, but they still look like two generations of design stitched together (three card-heading styles, two stat-tile styles) and the tabs are the weakest part: no hover, no transition, a silent 250ms full-page swap, and on the player page they sit 1,100-1,700px down the page.

### 1. Player page tabs are buried below the 'How good is he?' block

- **Impact:** high · **Effort:** small
- **Where:** #/player/9297 - .tabs (Career / Game log / Splits), rendered after .x-ptop in js/views4.js line 148 / js/app.js player view
- **Problem:** The tab bar starts at y=1099px on desktop (1440x900) and y=1700px on mobile (390x844), i.e. more than one full screen (two on mobile) below the hero. On the team page the same .tabs sits directly under the hero at y=310. A visitor landing on a player has no visible sign that Game log and Splits exist, and after clicking a tab the percentile cards, fun facts and last-five table stay above it on every tab, so the page reads as 'tabs in the middle of a page'.
- **Fix:** Render tabs(...) immediately after the .head hero on the player page, exactly as the team page does, and show .x-ptop (stat line, percentiles, fun facts, last five) only when tab === 'career' (it is the Career/overview content). If the overview must stay on every tab, at minimum move the .tabs above .x-ptop so it sits at the same y (about 310px) as on #/team/21; the existing position:sticky; top:60px (54px mobile) then keeps it reachable while scrolling.

### 2. Tabs have no hover state, no transition, and the click gives no feedback for ~250ms

- **Impact:** high · **Effort:** small
- **Where:** #/team/21 and #/player/9297 - .tabs a (css/theme.css lines 34-36, css/style.css lines 41-43), route() in js/app.js line 421-431
- **Problem:** Measured: .tabs a has transition-duration 0s and there is no .tabs a:hover rule in any stylesheet (only tbody tr:hover, .game:hover, a.stat:hover exist). Clicking a tab leaves the old tab highlighted and the old content in place for about 250ms, then the whole #app innerHTML (hero and h1 included - the h1 node is replaced) is swapped in one frame; route() sets silent=true for same-path changes so the .anim fade class is removed and nothing animates. Page height also jumps (2878px -> 2391px) in that frame.
- **Fix:** CSS: .tabs a{transition:color .15s ease,border-color .15s ease,background-color .15s ease} .tabs a:hover{color:var(--text);background:var(--panel2);border-bottom-color:var(--ctl)} .tabs a:active{background:#e6ebf5}. JS: in the tabs click path (delegate on '.tabs a'), immediately move the .on class to the clicked link before the data loads, and fade only the content below the tabs: wrap everything after .tabs in <div class="tab-body"> and add .tab-body{animation:fade .2s ease both} (the fade keyframes already exist in style.css line 149: opacity 0 + translateY(6px)). Keep it under prefers-reduced-motion: @media(prefers-reduced-motion:reduce){.tab-body{animation:none}}.

### 3. Top scorers card stretches to 1,425px with about 960px of empty white space

- **Impact:** high · **Effort:** small
- **Where:** #/team/21 Overview, desktop - .grid.g21.sec > .card (Top scorers), css/style.css line 32
- **Problem:** The grid is 565px + 283px with align-items:normal (stretch), so the Top scorers card is stretched to the height of the Up next + Latest results column: card box is 283x1425px but its last row ends about 461px in. The result is a tall empty bordered box running down the right side of the page next to eight game cards.
- **Fix:** .g21{align-items:start} (or .g21>.card{align-self:start}). Better, make use of the space: .g21>.card{align-self:start;position:sticky;top:124px} so the scorers stay in view while the games column scrolls (124px clears the 60px header plus the 55px sticky tab bar). Optionally show 10-12 scorers instead of 8 to balance the two columns.

### 4. Splits tables are clipped on desktop inside 424px half-width cards

- **Impact:** high · **Effort:** small
- **Where:** #/team/21?tab=splits - .grid.g2.sec > .card.pad0 > .tw > table
- **Problem:** At 1440px each card is 424px wide (wrapper 422px) but the tables are 442, 462, 459, 432 and 546px wide, so 5 of 6 cards scroll sideways on a desktop screen: the DIFF column is cut mid-word in 'How games ended' and 'By weekday', GA/DIFF are hidden in 'Margin' and 'By month', and 'By opponent' loses four columns. Cells use padding 9px 10px across 10 columns. Cards in a row are also unequal in content (Home/Away has 2 rows, How games ended 3) leaving a blank band, and the three attendance tiles above stop at half width.
- **Fix:** Tighten these tables so they fit 422px: .g2 .tw td,.g2 .tw th{padding:9px 6px;font-size:13px} .g2 .tw td:first-child,.g2 .tw th:first-child{padding-left:16px} (10 columns x 8px saved = 80px, enough for the first five). For 'By opponent' (546px) either span it full width with .g2>.card:last-child{grid-column:1/-1} or use the team abbreviation instead of the full name. Add .g2{align-items:start} so short cards do not stretch with an empty band.

### 5. Three different card-heading styles and two stat-tile styles on the same pages

- **Impact:** medium · **Effort:** medium
- **Where:** #/player/9297 and #/team/21 - h2.x-h, .card>h2, .card h3, h2.sec; .x-sline vs .stats .stat
- **Problem:** Measured heading styles: 'How good is he?' / 'Fun facts' / 'Last five games' (h2.x-h) are 17px/700 sentence case with a 48px ruled header row; 'Regular season' / 'Playoffs' (.card>h2) are 20px/800 with a 4px navy left bar; 'Notes', 'Top scorers', 'Goal differential...', 'Staff' and all Splits titles (.card h3) are 14px/700 UPPERCASE with 0.84px letter-spacing in grey; 'Up next' / 'Latest results' are 18px/700 with no card at all. Headline numbers differ too: the player uses one bordered strip with dividers (.x-sline, 422x80), the team uses 12 separate tiles with a 3px navy top border and a drop shadow (.stat, box-shadow 0 1px 3px) while every other card has box-shadow:none.
- **Fix:** Pick the newer .x-h look as the single card heading and apply it in theme.css: .card>h2,.card h3,h2.sec{font-size:17px;line-height:22px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--text);border-left:0;margin:0 0 12px} and for .card.pad0>h2{padding:13px 16px;border-bottom:1px solid var(--line);margin:0}. Shorten the chart title to 'Goal differential' and move 'hover or click a bar' into a 12px .mute caption. For tiles: .stat{border-top:1px solid var(--line);box-shadow:none} so they match the flat 1px-border cards, or render the team's 12 numbers as two .x-sline strips like the player page.

### 6. Chart label overlaps the line on desktop and is about 4px tall on mobile

- **Impact:** medium · **Effort:** small
- **Where:** #/team/21 Overview 'Goal differential' card and #/player/9297?tab=log points chart - seqChart() in js/ui.js lines 77-87, the <text> 'cumulative: +65'
- **Problem:** The label is SVG text at x=W-22, y=12 inside a viewBox of 800x150 with the svg set to width:100%. On desktop it sits right on top of the end of the cumulative line (label at 1044,607; line ends at the same corner) so the two collide. On mobile the svg is 332x62px, so the 10px text is scaled by 0.415 to roughly 4px and the 2px line to under 1px - unreadable. The chart card also has about 80px of dead space under the bars on desktop because negative bars force base = h/2.
- **Fix:** Remove the <text> from the SVG and print the total as HTML in the card header, e.g. <h3>Goal differential <b class="num">+65</b></h3>. On the svg add preserveAspectRatio="none" with style="width:100%;height:150px" (height:120px under 640px) and vector-effect="non-scaling-stroke" on the path so bars stretch horizontally but the line stays 2px and the chart keeps a usable height on phones. For the baseline use base = h - 14 - (maxNegative * scale) instead of h/2 so the space is split by the actual data range.

### 7. Mobile: tab bar cuts off 'Splits' with no cue, and the page scrolls 2px sideways

- **Impact:** medium · **Effort:** small
- **Where:** #/team/21 at 390x844 - .tabs (scrollWidth 416 vs clientWidth 366); header button.menu-btn (right edge at 392px)
- **Problem:** The five team tabs need 416px but the bar is 366px wide, so 'Player stats' is cut at the edge and 'Splits' is fully off-screen with no fade or arrow to hint that the row scrolls; the active tab is also not scrolled into view when you land on ?tab=splits. Separately, document.scrollWidth is 392 on a 390px viewport on every player/team page because .menu-btn (44px wide, v4.css line 109) ends at x=392, which lets the whole page wobble sideways.
- **Fix:** Tabs: @media(max-width:640px){.tabs a{padding:12px 12px;font-size:14px}} brings the five tabs to about 376px; add a fade cue with .tabs{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);scrollbar-width:none} and after render call document.querySelector('.tabs .on')?.scrollIntoView({inline:'center',block:'nearest'}). Overflow: in the mobile block set .top{padding:0 10px 0 12px} or .menu-btn{width:40px;margin-right:0}, and add html,body{overflow-x:clip} as a guard.

### 8. Hero banner details: misaligned position text, tiny bio line, and small buttons

- **Impact:** medium · **Effort:** small
- **Where:** #/player/9297 and #/team/21 - .head (hero), .head .chip buttons, player meta lines under the h1
- **Problem:** On the player hero the line reads 'Toledo Walleye . Forward' with the dot and 'Forward' sitting about 6px lower than the team name (the team link is an inline-flex logo+name, the rest is baseline text). The bio line ('5-11 - 188 lb - Shoots R - Age 29' and 'Trenton, MI') is 12px at 78% white on navy, the smallest text on the page for some of its most-read facts. The hero buttons (Following, Full schedule, Compare with...) are 35px tall with 13px text and a 5px radius while cards and tiles use 4px; on mobile they are below the 44px touch size and 'Compare with...' drops under the photo on its own row with a 24px gap.
- **Fix:** Meta row: make the wrapper .head .mute:first-of-type{display:flex;align-items:center;flex-wrap:wrap;gap:6px} and replace the ' . ' text with a middot span so team and position share one centre line. Bio: .head .small{font-size:13.5px;line-height:20px;color:rgba(255,255,255,.85);margin-top:4px}. Buttons: .head .chip{height:40px;padding:0 16px;font-size:14px;border-radius:4px;display:inline-flex;align-items:center;gap:6px;transition:background-color .15s ease,color .15s ease,border-color .15s ease} .head .chip:active{transform:translateY(1px)} and @media(max-width:640px){.head .chip{height:44px;flex:1;justify-content:center}} so the mobile buttons form one even full-width row.

## Scores, schedule, game and news

Scores, Schedule, News, Teams and the game page already inherit the Navy Standard colours, font and 900px column, so they are not far behind, but they still run on the older component set (small 29px chips, 14px uppercase card headings, shadowed hover-lift cards, a 960px schedule table that does not fit) and a handful of small CSS overrides in css/theme.css would make them match the homepage/standings pages.

### 1. Schedule table does not fit the page on desktop or phone

- **Impact:** high · **Effort:** medium
- **Where:** #/schedule, the table inside main (below the month chips); measured at 1440x900 and 390x844
- **Problem:** At 1440 the table is 960px wide inside an 864px column, so the Venue column is cut off mid-word ('Credit Union of Texas Event C') behind a fade and needs sideways scrolling. At 390 the table is 930px wide in a 366px column: only Date, Time and Visitor are visible, so the score and the home team (the point of the page) are off-screen for every row. Cells are 13.5px while the redesigned standings table (.x-t) uses 15px.
- **Fix:** Desktop (min-width:901px): give the schedule table a class (e.g. .sched) and set `.sched{table-layout:fixed;width:100%}`, `.sched td,.sched th{padding:9px 8px;font-size:15px}`, and truncate venue: `.sched td:nth-child(8){max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`; drop the Status column into the score cell as a small muted suffix ('3-1 Final OT'). Phone (max-width:900px): `.sched th:nth-child(2),.sched td:nth-child(2),.sched th:nth-child(7),.sched td:nth-child(7),.sched th:nth-child(8),.sched td:nth-child(8){display:none}` and render team abbreviations instead of full names (logo + 'SC') so Date / Visitor / Score / Home fit in 366px with no horizontal scroll.

### 2. Scores date bar: selected day is off-screen on phone, duplicates and mixed control heights on desktop

- **Impact:** high · **Effort:** small
- **Where:** #/scores, .bar with .chip links, input#dp and the 'Today' chip
- **Problem:** On 390px the bar scrolls sideways and the selected chip (.chip.on, 'Thu, Dec 31') sits at x=443, outside the viewport, and the date picker is at x=925, so the page opens showing three past dates and no indication of the current one. On desktop the row shows 'Wed, Dec 30' twice (once as '<- Wed, Dec 30') and 'Fri, Jan 1' twice, then wraps to a second row holding a 40px-tall date input next to a 29px-tall 'Today' chip.
- **Fix:** Make prev/next icon-only square buttons (`width:36px;height:36px;padding:0`, aria-label 'Previous day'/'Next day') so the dates are not repeated; move input#dp and Today to the right end of the same row with `margin-left:auto` and remove wrapping on desktop (`.bar{flex-wrap:nowrap}`). After render call `document.querySelector('.bar .chip.on')?.scrollIntoView({inline:'center',block:'nearest'})`. Give every control in the row the same height: `.bar .chip,.bar input,.bar select{height:36px;display:inline-flex;align-items:center}`.

### 3. Chips are the old small button style; the redesigned pages use 40px segmented controls

- **Impact:** medium · **Effort:** small
- **Where:** .chip on #/scores, #/schedule (month chips) and #/news (category chips); css/style.css line 44/145, css/theme.css line 43
- **Problem:** Desktop chips measure 29px tall with 13px text and 4px 11px padding, while the standings toggle (.x-seg a) is 40px tall. Hover only changes the border colour (transition .12s) and there is no pressed state, so the buttons feel soft compared with the standings/stats controls. News chips are <span> elements, so they cannot be reached or operated from the keyboard.
- **Fix:** In theme.css: `.chip{height:36px;padding:0 14px;display:inline-flex;align-items:center;font-size:14px;line-height:1;transition:background-color .15s,border-color .15s,color .15s}` `.chip:hover{background:var(--tint);border-color:var(--acc)}` `.chip:active{background:var(--soft);transform:scale(.98)}` `.chips{gap:8px}`. On phone keep `height:40px`. Change the news chips to `<button type="button" class="chip" aria-pressed>`.

### 4. Game page headings, goal rows and chart labels still use the pre-redesign look

- **Impact:** medium · **Effort:** small
- **Where:** Game page (#/game/25900): .card > h3, .ev.goal, the Game flow <svg viewBox="0 0 800 220">, .tabs
- **Problem:** Card headings are 14px uppercase, letter-spacing .84px, grey (#56617a) ('SCORING', 'PENALTIES', 'TEAM COMPARISON') whereas the theme's section heading (.x-h) is 17px/700 sentence case in --text. Goal rows carry a green gradient (rgba(26,155,95,.12) to transparent), the only green on a navy/white site. On 390px the chart scales to 332x91 so its 10px labels render about 6px tall (unreadable), and the tab row is 394px wide in a 366px box so 'Shot map' is clipped to 'Shot ma' with no scroll hint.
- **Fix:** `main .card>h3{font-size:17px;line-height:22px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--text);margin:0 0 12px}` and shorten the chart title to 'Game flow' with the explanation as a 13px .mute line. `.ev.goal{background:none;box-shadow:inset 3px 0 0 var(--acc);padding-left:12px}`. Phone chart: wrap the svg in a div with `overflow-x:auto` and set `svg{min-width:560px}`, or render with a 400x200 viewBox under 900px so labels stay >=10px. Tabs on phone: `.tabs a{padding:12px 11px}` (4 tabs then total about 366px) or `.tabs{overflow-x:auto;scrollbar-width:none}` plus a right-edge fade mask `mask-image:linear-gradient(90deg,#000 88%,transparent)`.

### 5. Score cards and team tiles keep shadow and lift hover that the flat theme removed elsewhere

- **Impact:** medium · **Effort:** small
- **Where:** #/scores a.game (css/style.css lines 56, 84, 141-142) and #/teams a.team-tile
- **Problem:** theme.css sets `.game{box-shadow:none}` but `.game:hover` still applies `transform:translateY(-2px)` and `box-shadow:0 8px 20px rgba(20,30,50,.18)`, and .team-tile was missed entirely (resting shadow 0 1px 3px, radius 6px vs 4px everywhere else). Each card also repeats the date ('THU, DEC 31') in a grey #f1f3f6 header strip although the page banner already states the date, and cards in one row differ in height (188px with scorer line vs 156px without).
- **Fix:** In theme.css: `.game,.team-tile{box-shadow:none;border-radius:4px;transition:border-color .15s,background-color .15s}` `.game:hover,.team-tile:hover{transform:none;box-shadow:none;border-color:var(--acc);background:#fafbfd}` `.game:active,.team-tile:active{background:var(--tint)}`. Hide the repeated date when the list is a single day: `.games .game .st span:last-child{display:none}`; make the header strip white with a hairline (`.game .st{background:#fff}`; keep `#fdecef` for live). Equalise rows with `.games{grid-auto-rows:1fr}` and `.game{display:flex;flex-direction:column}` `.game .ft{margin-top:auto}`.

### 6. News cards carry 37 full-width navy buttons

- **Impact:** medium · **Effort:** small
- **Where:** #/news, a.story > .bd > span.btn ('Read story on echl.com'), css/style.css lines 87-89
- **Problem:** Every card ends in a 394x42px solid navy button, so the page reads as a column of buttons rather than headlines; the whole card is already one link, and the homepage 'Top story' block shows the same content with no button and no box. Cards are 424px wide in two columns, which makes the 237px image area dominate and puts only two stories on a 900px-tall screen. The date label is 13px uppercase bold navy, another style not used on the redesigned pages.
- **Fix:** `.story .btn{background:none;color:var(--acc);padding:0;font-size:14px;font-weight:600;text-align:left;border:0}` (or remove it and show 'echl.com' with the arrow as muted text next to the date, as the homepage does). `.story .dt{text-transform:none;font-weight:500;font-size:13px;color:var(--mute)}` `.story .tt{font-size:17px;line-height:22px}`. At min-width:901px use three columns: `.news{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}`. Hover: `.story:hover{border-color:var(--acc)}` `.story:hover .tt{text-decoration:underline;text-underline-offset:3px}`.

### 7. Header overflows the 900px column; season picker hangs out to the screen edge

- **Impact:** medium · **Effort:** small
- **Where:** All pages in this area, header.top and its season <select> (theme.css lines 105-108)
- **Problem:** At 1440 the header is padded to the 864px content column (x 288 to 1152) but its contents are wider, so the season select sits at x=1247 to 1437, about 285px outside the column and 3px from the window edge, visibly misaligned with the score strip and page content below. At 390 the header's scrollWidth is 392px, which makes every page scroll sideways by 2px (document width 392 on #/scores, #/schedule, #/news, #/teams).
- **Fix:** Desktop: let the header use a wider track than the content, `@media(min-width:901px){.top{padding-left:max(18px,calc((100vw - 1180px)/2));padding-right:max(18px,calc((100vw - 1180px)/2))}}`, and shrink the picker: `.top select{width:132px;text-overflow:ellipsis}` with option labels shortened to '2026-27'; alternatively hide the 'UNOFFICIAL ECHL' badge and the search label below 1280px. Phone: `.top{gap:8px}` and `.top select{max-width:96px}` (or `html,body{overflow-x:clip}` as a guard) to remove the 2px overflow.

### 8. Game page and Teams page break the page-header and heading pattern

- **Impact:** low · **Effort:** small
- **Where:** Game page top (.crumbs + .card .big-score) and #/teams section headings (main .sec h2)
- **Problem:** Scores, Schedule, News, Teams and Standings all open with the navy .head band, but the game page opens on white with a 12px breadcrumb ('Scores - Sunday, December 27, 2026') as the only way back, a small tap target 17px tall. On #/teams the division headings are 20px weight 800 with a left navy bar, while the redesigned pages use 17-21px weight 700 without the bar. The route fade (`#app.anim>*{animation:fade .28s}`) also still plays under prefers-reduced-motion, because css/v4.css line 115 only disables transitions.
- **Fix:** Game page: make the breadcrumb a proper back control, `.crumbs a{display:inline-flex;align-items:center;gap:6px;min-height:40px;font-size:14px;font-weight:600;color:var(--acc)}` with a left chevron, and put the scoreboard on the navy band (wrap .big-score in .head, `.head .big-score .sc{font-size:44px;color:#fff}`) or at least give the card `border-top:3px solid var(--acc)`. Teams: `main .sec h2{font-size:21px;line-height:26px;font-weight:700;letter-spacing:-.01em;border-left:0;padding-left:0;margin-bottom:12px}`. Motion: `@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`, and shorten the route fade to `.2s cubic-bezier(.2,0,0,1)` with `translateY(4px)`.
