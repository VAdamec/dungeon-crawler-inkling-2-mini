# AB-08 — full available acceptance and performance execution (2026-12-02)

**Subsequent authorization:** [Milestone activation](../2026-12-02-milestone-activation/README.md) now enables new games and valid milestone saves under a separate user request. This AB-08 execution remains the pre-activation record, including its unavailable-profile restriction and old package hashes. Native GR-09 and all unobserved manual/platform checks remain open; use the [current manual checklist](../2026-12-02-milestone-activation/manual-acceptance.md) for follow-up.


**Available automated acceptance passes. Milestones remain unavailable. Native GR-09 remains UNVERIFIED.** No runtime or behavioral-test change was needed; fixed stale player-guide/status documentation. No commits, staging, publishing, version change or milestone admission/default change. The worktree remains an unreleased2.1.0-alpha development build.

[Acceptance matrix](acceptance-matrix.md) · [Remaining human/platform checklist](manual-acceptance.md) · [Clean review package identity](package.json) · [Environment/limitations](environment.json)

## Functional results

| Check | Result and evidence |
| --- | --- |
| Full behavior / art / deterministic payload | **353/353 game tests**, [game-tests.txt](game-tests.txt); **33/33 source-art tests**, [preview-tests.txt](preview-tests.txt); non-writing [bake](bake.txt) passes. Tests include source-specific damage, contact/status timing, strict schema1/2, aliases/bounds/atomicity, market, portal, bridge/walls, cinematic lifecycle and ending. |
| Legacy preservation | **100** exact before-AB08/current fresh floor/encounter/next-four-RNG matches, **71** archived v1→v2→v2 exact durable matches and **13** exact post-kill DTO/reward/log comparisons. [Data](legacy-model.json), [runner](check-legacy.cjs). |
| Candidate generation/model | **100** valid accumulated floor/run models; main/optional/key/NPC/arena/reachability rules, strict Golem negatives and real King guard collapse pass. A model-valid candidate wire save is still publicly refused. [Data](candidate-model.json), [wire](candidate-wire-v2.json), [runner](check-candidate.cjs). |
| Complete staged campaigns | Legacy and isolated candidate each traverse100 floors, collect99 real carrier drops/keys and resolve once-only bosses/rescue. **15** exact detached-hydration checkpoints include living Medusa contact and dead-Medusa retained deadlines. Final dragon/princess/twist/heal/flight/sunset/no101/restart pass. [Data](campaign.json), [runner](check-campaign.cjs). Teleported positions/scripted lethal damage, no natural-play/balance claim. |
| Desktop/touch-emulated graphics/combat/file UI | Fresh actual downloads and FileReader imports, v1/v2 exactness, Cancel/confirmed15-floor load, candidate refusal, Help/freeze/physical-key/spell behavior and all3 new bosses' arena/status/intro/defeat/follower captures pass. [Data](browser.json), [runner](check-browser.cjs), [captures](screenshots/). Candidate-only rules injected exclusively inside isolated pages. |
| Walls | **1,280** raw-mask×biome pixel matches plus **21** approved map/lighting/fog matches; opacity/bounds/read-only/RNG checks pass. This includes all normalized47-pattern cases, not only a selected screenshot. [Data](walls.json), [runner](check-walls.cjs). |
| Secrecy and all followers | In-viewport unknown Golem/speech/loot/key/flame and hidden spikes on visible floor leave both canvas/chart pixels unchanged. Revealed spikes change canvas as positive control. All**12** candidate followers have exact half-hero union height with correct roles. [Data](secrecy.json), [runner](check-secrecy.cjs). |
| Portable save matrix | **12** freshly generated scenarios, bidirectional real file UI across2 isolated persistent Chrome profiles and a separate five-file path. Includes100 floors/10,000 potions, exact32MiB input, scroll/retreat/cross-floor return,200 guard rows, final rescue readiness and levels83/99/100. Exact durable state, aliases/receiving audio/art and resumed behavior retained. Late invalid map and prototype-sensitive fields rejected without replacing the receiver. [Fixtures](fixtures.json), [data](portability.json), [runner](check-portability.cjs). |
| Recovery while work runs | Real Cancel/Esc/restart during validation/hydration/export at4× CPU slowdown pass on desktop/touch emulation; cancel response14–64ms, no stale commit/download. [Data](cancellation.json), [runner](check-cancellation.cjs). |
| Clean and relocated package | Exact five-file source/copy/ZIP extraction hashes, tracked payload/script order/local references/CRC pass. Actual starter/key/stairs, market Cancel/Confirm, portal, download/reload/import, receiver mute and wall collision pass with browser storage APIs throwing. [Manifest](package.json), [browser](package-chrome.json), [runner](check-package.cjs). |
| Filesystem smoke | Clean and relocated folders load all3 plain scripts through the VM; portal/HP/MP and atomic v1 import/refusal boundary pass. [Data](package-smoke.json), [runner](check-package-smoke.cjs). Historical external smoke script is absent; this replacement is accurately labelled VM, not native-browser smoke. |
| Integrity | All scripts syntax-check; runtime/tests/payload/approved sources are unchanged during AB08, earlier work/staging preserved, docs links and whitespace pass. [File checks](file-checks.json). |

## Performance

[Full paired data](performance.json) · [runner](check-performance.cjs) · [pre-AB07 snapshot hashes](performance-baseline.json). Chrome158.0.8127.91, same process/host, three alternating trials in fresh contexts with seeded RNG, simulation intervals disabled,7 matched legacy scenes,20 warmups and100 draw+minimap samples. Baseline is the **pre-AB07 development snapshot**, not the published2.1.0 release. The final paired run was performed after functional suites/file-work tests finished; warm filesystem/local HTTP measurements are not cold-machine startup guarantees.

| Metric | Pre-AB07 snapshot | Current AB08 source |
| --- | ---: | ---: |
| Five runtime files, bytes | 11,969,563 | 17,212,699 |
| Median launch, ms | 128.9 | 152.9 |
| Median initial script execution, ms | 33.3 | 34.2 |
| Median constructor-compile diagnostic, ms | 58.8 | 86.3 |
| Matched scene p95 median, ms | 0.4–0.6 | 0.4–0.6 |
| Matched dragon-scene JS heap sample | 19,994,468 bytes | 26,972,472 bytes |
| Matched dragon-scene decoded typed buffers | 1,284,736 bytes | 1,284,736 bytes |
| Matched dragon-scene tracked cache canvas RGBA estimate | 1,484,480 bytes | 1,484,480 bytes |
| Active bat animation sample | 22.3fps | 21.6fps |

**21/21** legacy scene state+pixel comparisons match across the3 paired trials. All measured p95 values are below the33.3ms draw budget. Candidate Medusa/Wizard/Golem also measure0.5–0.6ms p95 in staged scenes. All**84** authored frames are warmed and stress-tested at40 varying scales:173 tracked canvases before/after, no scale-dependent growth;500 repeated static draws also plateau. Post-GC JS heap after the authored-art stress is about25.6MB in each trial. The local payload/startup/heap increase is real and recorded; steady matched-scene decoded/cache footprints remain unchanged because new art is lazy.

Canvas figures count tracked dynamically created cache surfaces, excluding HTML-declared canvases; they are backing-size estimates, not total GPU/RSS. JS heap snapshots are not peak process/device memory; typed buffers are reported separately. Constructor compile is a lazy-function diagnostic, not pure eager parse time. Animation is capped at30fps and remained active; these headless samples do not promise exactly30fps on devices. No native background transitions were measured or credited.

### Large-save responsiveness

[9MB file](save-performance.json) · [exact32MiB padded input](save-performance-max-bytes.json) · [runner](check-save-performance.cjs). Each uses100 fully explored floors plus10,000 stored potions; output is8,960,624 compact bytes. Real browser file UI,20ms heartbeat and PerformanceObserver, one sample per1×/4× profile; not a statistical guarantee.

| Input / CPU | Preview ms | Confirmed load ms | Export ms | Largest heartbeat gap ms |
| --- | ---: | ---: | ---: | ---: |
| 9MB /1× | 566 | 518 | 535 | 38.6 |
| 9MB /4× | 2011 | 1746 | 1743 | 120.6 |
| 32MiB /1× | 695 | 511 | 511 | 50.2 |
| 32MiB /4× | 2196 | 1679 | 1700 | 131.2 |

Normal-rate runs observed no long tasks;4× throttling retains occasional50–117ms native/allocation long tasks. Cancellation remains bounded in the separate control checks. This is an observed limitation, not a new zero-stall or physical-mobile performance claim. No runtime regression requiring a fix was reproduced.

## Package and documentation

The review ZIP is**6,735,500 bytes**, exactly5 tracked runtime files, source fingerprint `36bf31b863158ab3c134c16b71025225bb4d82b52a5eb7a895a7f9a8f962cff4`; ZIP SHA-256 `4924c66a871e2ede7e19371456d20abc3b569b9181a097effa0af51236cab041`. Paths and per-file hashes are in [package.json](package.json). This is a local review artifact outside the repository, **not a release/publication**. Regenerate through [package-review.py](package-review.py) if temporary files expire.

Fixed player-guide drift: J returns through a portal from anywhere in town, starters are selected Marmalade/Pip with half-height presentation rather than a huge automatic cat, and the town section now focuses on play. Reconciled current tasks/developer/handover status instead of repeating historical pending combat/art claims. README and Help remain concise and player-facing; unavailable candidate boss details stay in developer evidence. Existing source-art approvals remain unchanged; approval of source art is distinct from human final runtime acceptance.

## Remaining limits / next step

All browser execution used a restricted five-file/explicit-review loopback whitelist, then offline mode after bootstrap. File inputs/FileReader/Blob downloads and storage-free behavior are real; **native file://, OS chooser, physical mobile and native visibility are not observed**. No workaround for the existing file-URL tool policy was attempted. Current WebKit executable is absent; a fresh cross-engine pass is not claimed from historical reports. Audio was exercised through controls/model scheduling, not listening. Staged campaigns and screenshots do not prove natural100-floor balance or final human visual acceptance.

The available AB08 automation is complete. Follow the [manual/platform checklist](manual-acceptance.md), retain **native GR-09 UNVERIFIED**, and keep **milestones unavailable**. Public milestone admission/default activation, commits and release/publishing require a separate user request. No such action was taken.
