# How we run this project

The one page that says where everything goes. Will, Jake and Claude all follow it.

## Where does it go?

| When this happens… | …it goes here | Then |
|---|---|---|
| We learn something (research, a competitor, a fan comment) | `research/` — a new file, or a line in an existing one | If it suggests a change, add it to **Proposed** in `BACKLOG.md` |
| Someone has an idea for the site | `BACKLOG.md` → **Proposed** | It waits for a decision. Nobody builds it yet. |
| We need to talk something through | `meetings/<date>-meeting/README.md` agenda, with a mock-up if it's visual | Decide it in the meeting |
| We agree on something (in a meeting, a text, or a chat with Claude) | `DECISIONS.md` — new row with a D-number and a one-line why | If it means building something, move it to **Ready** in `BACKLOG.md` with its D-number |
| Someone starts building | `BACKLOG.md` → **In progress**, with a name | One item per person at a time |
| A change goes live on `main` | `CHANGELOG.csv` — one row | Delete it from `BACKLOG.md` |
| We change our minds | `DECISIONS.md` — new row; mark the old one "Replaced by D-00X" | Update the backlog to match |
| Something about the pitch or making money | Same path: idea → `BACKLOG.md`, agreement → `DECISIONS.md` | |

## The rules

1. **Nothing gets built without a decision.** Small fixes and bugs are the exception — just fix them.
2. **One change at a time.** Mock-up first for anything visual, ship it, watch it for a week, then keep or undo.
3. **Big layout or menu changes wait for the off-season,** unless we decide otherwise.
4. **The changelog only records what shipped.** Decisions and ideas never go there.
5. **Everything is pushed to `main`.**

## After a meeting

Record it, paste the transcript to Claude, and say "update the project from this meeting". Claude adds the decisions, moves the approved work to **Ready**, and lists anything that was discussed but left open.

## The files

- `DECISIONS.md` — what we agreed and why
- `BACKLOG.md` — what's next, and ideas waiting for a decision
- `CHANGELOG.csv` — what shipped, who, when
- `research/` — background reading
- `meetings/` — agendas and mock-ups
