# First-boss schedule correction — 3 December 2026

New adventures have **no bosses or boss arenas before depth10**. The first encounter is Hydra10; optional Cook moves to15 and Bartender to25. Main Mimic20/Medusa40/Wizard60/Golem80/Dragon100 and optional Boar30/King50 stay as before. Hydra10 and other optional bosses remain bypassable with the floor key; this request does not add a mandatory gate at10.

## Compatibility decision

The original shared themed schedule caused Cook3/Bartender7 to appear in both legacy and milestone runs. Editing that shared object would reinterpret unseen floors and invalidate strict boss-definition validation for existing saves. `milestones-20-v2` therefore owns the revised themed map and becomes the new-game/R default. `legacy-2.1` and `milestones-20-v1` retain their existing generated and future floors, rewards, status, companions and combat. Imported runs are never silently relabelled. Their preview labels distinguish the original and revised milestone schedules.

Both milestone IDs use the existing source-aware damage, petrification, prepared boss artwork and reach-aware retaliation. No formulas, main-boss stats, save fields/format/limits, art payload, game version or release changed. Cook15 now scales through the existing themed formula to380HP/62ATK/9DEF/885XP/590gold; Bartender25 to580/92/11/1410/940, with the same four-tile beer attack. Arena protection, key carrier selection, optional bypass, once-only rewards and companion unlocks remain.

Existing files open in the updated loader with their original profile. New revised-profile files require this loader; an older executable correctly rejects the unknown profile. Restarting creates a new revised adventure and discards current in-memory progress as usual; it does not migrate a saved run.

## Regression and compatibility evidence

- [Pre-fix reproduction](pre-fix.txt): the fresh-default/no-early-boss and relocated-encounter tests both fail on the original runtime. The first finds the old profile; the second finds no Cook at15.
- Four new `Schedule` regression groups cover two-seed early floors and exact roster, relocated arena/reachability/hazard safety/key bypass/rewards/companion/permanent defeat/reload, original fixtures/portal/future floors/restart, and strict wrong-profile rejection plus preview Cancel/confirmed load. Historical original-profile fixtures stay explicit; actual-default activation/combat/art tests now exercise the revised profile. Unknown-profile fixtures use an actually unknown ID.
- [Five original-profile fixtures](fixture-manifest.json) were captured against hash-pinned pre-fix working code, before editing runtime. They cover town, living Cook/Bartender, defeated Cook and a Bartender Scroll return. These are staged compatibility fixtures, **not earned play**. Public parse/commit/exact round-trip coverage does not edit their DTOs.
- [Old/new compatibility](compatibility.json): all200 generated floors/encounters and following RNG values match exactly across legacy and original milestone profiles, seed713. This covers future generation as well as loaded floor contents. [Runner](check-compatibility.cjs); its temporary baseline must match [before hashes](before-hashes.json).
- **382/382 full game tests pass**, including all four new schedule groups; **33/33 artwork tests pass** (27 prepared-source + six boss-art). [Full game results](game-tests.txt), [prepared-source tests](preview-tests.txt), [boss-art tests](boss-art-tests.txt), [non-writing bake](bake.txt), [syntax](syntax.txt).
- [Browser evidence](browser.json): actual keyboard console travel through1–9/10/15/25, no early bosses/arenas, current save download/reload, original Cook FileReader preview/Cancel/confirmed load, original future Bartender7/no Cook15 and R→revised schedule. Native timers/rAF, offline after restricted five-file loopback bootstrap and storage disabled; zero page errors, failed requests or external requests. Debug travel checks definitions, **not earned progression or human fairness**.
- [Final scope/hashes](verification.json) record unchanged shell/styles/sprites/art, preserved staging, test counts and archive identity. Full game testing also retains the existing legacy golden migration and earned original-profile regressions.

The first focused run exposed a test-harness mistake: its snapshot was attempted while a load session was open. Moving the snapshot before opening the dialog corrected that fixture; no runtime relaxation was made. The initial focused result is retained in `focused.txt`; final results are in `game-tests.txt`.

## Remaining acceptance and next work

Native **GR-09 remains UNVERIFIED**. No native file://, OS chooser, physical-device, listening, final subjective art, full new-schedule earned progression or human-balance acceptance is claimed here. The old external smoke script is absent; the filesystem VM/browser checks and full game tests are separately labelled replacements, not a pass from that unavailable script.

The [human alpha ZIP](../../alpha/2026-12-03-human/README.md) is archived with its original executable and earned v1-profile saves. Its bytes/manifests remain unchanged. Those checkpoints still load into current code as original campaigns, but cannot validate revised early progression. Next balance work should earn fresh revised-profile checkpoints through Hydra10/Cook15/Mimic20/Bartender25, retain failures/costs, then refresh a separately identified alpha pack. Do not edit or relabel old earned files to manufacture revised progression.

Player README/guide, developer/profile notes, plan correction notices, tasks and handover reflect this distinction. No staging, commits, publishing or release action.
