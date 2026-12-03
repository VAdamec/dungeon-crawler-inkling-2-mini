# Human alpha-test pack — 3 December 2026

**Archived build notice — schedule revision:** this ZIP retains its original game and `milestones-20-v1` saves, including early Cook3/Bartender7. Current new games use a separately versioned schedule with no bosses before10 and Cook15/Bartender25. Existing checkpoints still load with their original rules; do not relabel them or report them as revised early-progression evidence. Archive bytes and manifests are unchanged. New revised-profile exports require the current loader; the archived executable will refuse that unknown profile. See [schedule fix](../../reviews/2026-12-03-boss-schedule/README.md).

[Download the local test ZIP](downloads/dungeon-crawler-human-alpha-2026-12-03.zip) · [Player start](PLAYER_START.md) · [Scenarios](SCENARIOS.md) · [Short results form](RESULTS.md) · [Save cards](SAVE-CARDS.md)

The ZIP is self-contained for play: the unchanged five-file offline game, nine unedited earned JSON saves, player instructions/scenarios/hints, a copyable result form and separate credits. Credit source links refer to the full repository; source artwork is not required for play. Extract it before opening `game/index.html`. This is an **unreleased working-build test pack**, with game label2.1.0; it is not the previously published2.1.0 release or a new release. `BUILD-ID.txt` identifies the runtime build; `manifest.json` identifies the exact archive. No human acceptance has been recorded by preparing the pack.

Player-facing material contains play instructions. Developer evidence/provenance and decisions stay here:

- [Balance review and proposed decision process](BALANCE_REVIEW.md)
- [Build/save provenance and exact archive hashes](manifest.json)
- [Preparation validation and remaining gaps](verification.json)
- [Existing human/platform checklist](../../reviews/2026-12-02-milestone-activation/manual-acceptance.md)

Build locally with `python3 docs/alpha/2026-12-03-human/build-pack.py`. It copies runtime files and decompresses original save bytes without editing values. The archive is deterministic; validation checks byte identity, ZIP CRC/extraction, public save admission/hydration, and selected actual browser file UI. Browser loopback automation does not establish native file:// or OS-chooser/physical-device acceptance.

Runtime and regression-test source are unchanged. Latest existing behavioral evidence remains378/378; that suite is not claimed rerun for this packaging-only task. **GR-09 native background/minimize remains UNVERIFIED.** No staging, commits, publishing, version bump, balance tuning or release action.
