# Refreshed human alpha pack — revised early campaign

[Download the revised ZIP](downloads/dungeon-crawler-human-alpha-revised-2026-12-03.zip) · [Player start](PLAYER_START.md) · [Eight scenarios](SCENARIOS.md) · [Short results form](RESULTS.md) · [Save cards](SAVE-CARDS.md)

This separate **unreleased local test pack** contains the unchanged five-file working game,13 plain JSON checkpoints from the revised earned progression, player instructions/hints/cards/results and unchanged repository credits. Extract it before opening `game/index.html`. Its game label remains2.1.0; the distinct `BUILD-ID.txt` identifies this runtime/pack family and `manifest.json` hashes the exact ZIP. No release or human acceptance is implied.

Every checkpoint is an exact gzip decompression of a retained `milestones-20-v2` earned file. No stats, supplies, positions, flags, profile or JSON bytes were edited. Scope is town/depths1–26, with Hydra10/Cook15/Mimic20/Bartender25, no boss before10, and actual key25/descent progress. It contains no relabelled original-profile40–100 saves and no ending checkpoint.

The [original pack](../2026-12-03-human/README.md), **all its files and its ZIP**, remain unchanged. Keep both packages separate. Original-profile checkpoints still work as their own adventures, but do not validate revised early progression. The current loader understands their saved profile; the older executable will refuse the newer profile. This refresh supplies the correct executable with the revised saves.

Developer material stays outside the player instructions:

- [Selection/balance review and open questions](BALANCE_REVIEW.md)
- [Exact runtime/save provenance and archive manifest](manifest.json)
- [Preparation verification and remaining gaps](verification.json)
- [Earned run evidence, original controller failure and recovery](../../reviews/2026-12-03-earned-early/README.md)
- [Human/platform acceptance still open](../../reviews/2026-12-02-milestone-activation/manual-acceptance.md)

Reproduce with `python3 docs/alpha/2026-12-03-revised/build-pack.py`, then `verify-pack.py`, the public-save verifier and browser verifier. These development tools are not runtime dependencies. The archive is deterministic; its credits retain source links into the full repository, which is not required for play.

Runtime/tests and the complete original-pack tree are hash-checked unchanged. This task made no index writes; pre-existing staged changes were cleared externally during preparation, as recorded in verification.json, and the current Git state was left intact. Existing385/385 game and33/33 artwork results are reused from the matching earned-progression source, **not rerun for packaging**. Preparation validates archive/source identity, public saves and selected actual browser file UI; it does not execute human scenarios, native file:// or OS chooser, physical devices, listening, other-engine/final-art/full-campaign acceptance. **Native GR-09 remains UNVERIFIED.** No runtime changes, tuning, version bump, commits or publishing.
