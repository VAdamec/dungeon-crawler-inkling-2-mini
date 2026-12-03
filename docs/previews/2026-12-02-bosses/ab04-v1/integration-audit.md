# AB-04 future integration contract — no runtime implementation

**AB-07 update (2026-12-02):** [Runtime integration/evidence](../../../reviews/2026-12-02-ab07-art/README.md) now wires these approved exports into candidate art/status/cinematics. Milestones remain unavailable; legacy art is preserved. The immutable approval/manifest and preparation-time preview-only wording below describe this original source collection, not current integration status. Native GR-09 remains unverified.


**Subsequent visual approval (2026-12-02):** the user approved the selected AB-04 artwork before requesting AB-05A. [Exact approved asset hashes](approval.json). Preparation-time pending/candidate wording and captured labels below are historical; artwork is now approved, runtime integration remains unimplemented/unrequested. Native GR-09 remains unverified.

Candidate assets are prepared, not visually accepted or baked. The existing game still uses the old Medusa/Dark Wizard sprites; Golem is absent from runtime. AB-05A campaign/save compatibility audit precedes later selected implementation phases. Do not copy this collection over `characters-v1` or invoke the runtime baker to integrate it implicitly.

## Identities and geometry

| Future role | Prepared asset | Current consumer / integration requirement |
| --- | --- | --- |
| Medusa enemy | `medusa` | Existing `BOSSES`, `monsterVisual`, `actorAnimationPose`, `BOSS_ANIMATIONS.medusa`, strict save definitions and companion identity `medusa`; preserve released-run definitions under AB-05A. |
| Dark Wizard enemy | `darkWizard` | Existing sprite `darkWizard`, boss kind/companion ID `wizard`. Preview alias `wizard → darkWizard` is a mapping, not a second exported character. Preserve the distinction in save/boss lookups. |
| Golem enemy | `golem` | New role; no current runtime entry/animation/save identity. AB-07 must explicitly add role, boss kind, arena/bar/bubble/culling/intro/defeat and reward/unlock rules after AB-05A. |
| Frozen hero status | `petrifiedHero` | New four-direction **candidate status variant**, not a playable class or a new knight base. It is not a silhouette-exact recolor of existing pixels; review it beside the current knight before integration. Wire only under the future freeze status and keep normal hero anchors/input/progression. |
| Freeze aura | `freezeAura` | New independent visual effect, four frames. Use only when the future status is known/active; no hazard/damage trigger inferred. |
| Ineffective incoming spell | `magicDissipation` | New independent four-frame visual. No reflected outgoing projectile or reflected damage. Existing self-heal/defensive spell behavior must follow AB-06, not an icon in the reference. |
| Golem rubble | `golemRubble` | Preview alias to Golem's direction-specific `defeat` pose; no duplicate asset or blocking obstacle. |

Every PNG has source density 2. Source anchor and per-frame RGBA bounds are explicit. Medusa/Dark Wizard use 128² cells, `[64,116]` feet and proposed world scale 2. Golem uses 128² cells, `[64,118]` feet and proposed world scale **2**, so its 108-source-pixel envelope is 108 world pixels, comparable to the current dragon. Do not apply a second ART_DENSITY or MAP_ZOOM conversion. All 24 frames share a family scale and feet. Defeated poses stay low at the same ground point.

`union` includes all directions/poses. Future follower sizing must use the AB-03 half-hero union contract; keep picker portraits independently sized. A tiny Golem in the review is a scale mock-up only; its unlock is not decided by this artwork.

## Frames and authored animation

For each front/back/left/right row, indices are **0 idle / 1 step A / 2 passing / 3 step B / 4 cast or slam wind-up / 5 defeated**. Walk/slither is `[0,1,2,3]`, cast demonstration `[0,4,0]`, intro composition `[0,4]`, defeat demonstration `[0,5]`. Statue has one frozen idle pose per direction; each effect has four frames.

Current `actorAnimationPose()` cycles **0–3** for prepared moving actors, so indices 4/5 need explicit cinematic/combat-state routing, not a `%6` walking cycle. The current character exporter/baker expects four-direction walking families; extend/validate the approved source contract for named poses before baking. This manifest is **not a drop-in replacement** for that schema. Keep raw caches keyed by source role/direction/frame and anchors independent of display scale.

| Current/future scene | Authored art available | Later integration obligation |
| --- | --- | --- |
| Medusa intro / gaze | idle / cast, all directions | Identity-bound intro clock and captured feet/facing; no new gameplay trigger in art callbacks. |
| Medusa defeat phases `gaze/petrify/shatter` | cast / slumped defeat; stone status and aura separate | Reuse existing particle motif or explicitly scope any new shatter art; do not imply a separately authored multi-frame body-shattering strip. |
| Wizard intro / `cast/burst/banish` defeat | idle/cast / kneeling defeat; dissipation separate | Retain boss kind `wizard`; existing particle/rune/fade treatment can bridge the authored poses. No separately authored full-body dissolve sequence is claimed. |
| Golem intro / attack / defeat | idle / raised-fist wind-up / direction-specific rubble | Attack contact/timing and full slam mechanics are future gameplay work; the cast frame does not implement a slam or immunity. Reuse scoped procedural dust if later approved; no standalone dust strip was authored here. |
| Finale | No new replacement needed | Depth-100 dragon/princess/twist/sunset remain current art/logic. Do not substitute any new boss or statue into the ending. |

The preview's intro/defeat panels are staged compositions, not implementations of the game's cinematic clocks, skip handling, hidden-tab behavior or rewards. The four-frame walk loops are authored art; cast/defeat sequences reuse idle plus one authored action/defeat pose. Additional in-between cinematic art may be requested after visual review; it is not falsely represented as present.

## Scope and acceptance

The preview loads only art-runtime/sprite helpers into its own disposable state, local manifest JS and PNGs. It never loads game.js or saved games. Arena layouts, positions and two simultaneous starter companions are authored review fixtures; the actual game still allows one follower. All preview lighting is neutral for comparing sprite colors. Browser checks use restricted HTTP/offline after bootstrap, not native file://. Native GR-09 remains **unverified**.
