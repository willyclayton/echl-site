# V8: pick the look

**Goal:** choose the site's theme by vote. Five teams of three AI agents (an art director, a builder and a critic) each designed and built a complete theme, all in ECHL navy, red, white and grey. Will, Jake and the people who use the site vote for one.

- Voting page: [mockups.html](mockups.html) — live at https://willyclayton.github.io/echl-site/meetings/12-31-v8-meeting/mockups.html
- Previous round: [V7](../12-30-v7-meeting/README.md)

These are not pictures. Each theme is a real skin on the live site, switched on by adding `?theme=a` (a to e) to the address, so every page can be tried on a phone. The live site itself has not changed: it still uses Navy Standard.

## The five looks

| | Look | In one line | Try it |
|---|---|---|---|
| A | **Game Night** | Lights down, scoreboard on: your team lit up like the arena at puck drop. | [Try A](https://willyclayton.github.io/echl-site/?theme=a) |
| B | **Home Sweater** | Navy sweater, one red-and-white stripe, and your team's banner hanging from the rafters. | [Try B](https://willyclayton.github.io/echl-site/?theme=b) |
| C | **Fresh Sheet** | Bright as new ice before puck drop, with your team at centre ice. | [Try C](https://willyclayton.github.io/echl-site/?theme=c) |
| D | **The Morning Skate** | Your team on the front page: big headlines, clean box scores, nothing in the way. | [Try D](https://willyclayton.github.io/echl-site/?theme=d) |
| E | **Game Day Poster** | Big, bold and easy to read: every page looks like the poster outside the arena on game night. | [Try E](https://willyclayton.github.io/echl-site/?theme=e) |

## How to vote

1. Open the voting page and tap "Try it on the real site" under each look.
2. Pick one letter, A to E, and a runner-up if it is close.
3. Tell Will or Jake the letter and one thing you liked or did not.

## What was checked

- Each team's critic reviewed its theme on about a dozen pages at phone and computer width and fixed what it found.
- Claude then loaded every theme on seven pages at phone width and four at computer width: no script errors and no sideways scrolling on any of them.
- Not checked: news photos (blocked in the test environment), real iPhones, and the hover and focus effects in a browser.

## Known rough edges

- The season picker is cut short in the top bar on phones in every theme.
- Team E named its theme "Game Night Poster"; it is listed as "Game Day Poster" so it is not confused with A.
- Theme A is dark. Win and loss colours are lightened there so they stay readable on navy.

## After the vote

The winner becomes the site's theme and replaces Navy Standard. The other four files in `css/themes/` and the `?theme=` switch can then be removed.
