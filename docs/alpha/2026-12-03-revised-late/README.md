# Revised late-game human alpha pack

[Download the separate ZIP](downloads/dungeon-crawler-human-alpha-revised-late-2026-12-03.zip) · [Player start](PLAYER_START.md) · [Ten scenario cards](SCENARIOS.md) · [Short results form](RESULTS.md) · [Save cards](SAVE-CARDS.md)

Local **unreleased** test pack containing the unchanged five-file game,16 exact decompressed `milestones-20-v2` earned saves, concise player cards and credits. Scope: Boar30/Medusa40/King50/Wizard60/Golem80/dragon100 approach and active snapshots, real depleted79/low-MP81 recovery, Golem victory with missing key80, and the princess-tile ending boundary. Game label stays2.1.0; `BUILD-ID.txt` identifies this separate pack. No release or human acceptance is implied.

The [original pack](../2026-12-03-human/README.md) and [revised early pack](../2026-12-03-revised/README.md), **every file and both ZIPs**, remain unchanged. The early pack remains the onboarding/1–26 choice; the original contains historical profile-specific scenarios. Do not mix their build IDs or claim original-profile files validate the revised schedule.

Saves are copied by gzip decompression only: no stat, resource, position, flag, profile or JSON-byte edits. Approach files are not guaranteed safe. Active Golem/dragon files can start below a lethal hit; most files carry abundant potions. Only D79R is genuinely zero-potion; D81R has little MP but substantial stock. Files preserve independent route/retry histories and cannot be pooled as matched comparisons. Final dragon files use the corrected visible-warning controller for81–100; older navigation histories had an idle-rock metadata shortcut, and earlier parents are not retroactively certified as human-observable play. All are automated earned mechanical evidence, not human balance acceptance.

Developer material stays outside the player instructions and ZIP:

- [Selection, source limitations and balance questions](BALANCE_REVIEW.md)
- [Exact runtime/save/ZIP manifest](manifest.json)
- [Preparation verification and remaining gaps](verification.json)
- [Latest revised finale evidence](../../reviews/2026-12-03-revised-dragon/README.md)
- [Manual/platform acceptance](../../reviews/2026-12-02-milestone-activation/manual-acceptance.md)

Reproduce using `build-pack.py`, `verify-pack.py`, `verify-saves.cjs`, `verify-browser.cjs` and `verify-scope.py` in this folder. These development tools are not runtime dependencies. The deterministic archive contains plain JSON saves and the five-file game; extraction is required before opening `game/index.html`.

Preparing the package does not run its human cards. Native file://, OS chooser, physical devices, second-engine, listening/final-art/full human campaign acceptance and **native GR-09 remain UNVERIFIED**. Browser transport used for package checks is restricted loopback/offline after bootstrap, not native file URL or OS chooser. Existing399/399 game and33/33 artwork results are reused only if runtime/test hashes match the finale checkpoint; no full suite rerun is claimed for packaging. No runtime/test/art/schema/profile/version change, staging, commits or publishing.
