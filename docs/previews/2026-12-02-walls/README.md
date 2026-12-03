# AB-02A — standalone wall review

2026-12-02. **Historical AB-02A comparison, subsequently approved by the user for AB-02B integration.** [AB-02B results](../../reviews/2026-12-02-ab02b-walls/README.md). The page is review-only; game code does not load it.

[Open interactive comparison](index.html) · [diagnosis/verification](../../reviews/2026-12-02-ab02a-walls/README.md) · [fixture/source identity](fixture-manifest.json).

## Same-map pairs

| Scene | Before/after pair | Individual images |
| --- | --- | --- |
| Authored room/corridor/corner diagnostic | [Comparison](captures/junctions-comparison.png) | [Current](captures/junctions-before.png) / [Proposed](captures/junctions-after.png) |
| Generated crypt | [Comparison](captures/crypt-comparison.png) | [Current](captures/crypt-before.png) / [Proposed](captures/crypt-after.png) |
| Generated cavern | [Comparison](captures/cavern-comparison.png) | [Current](captures/cavern-before.png) / [Proposed](captures/cavern-after.png) |
| Generated kitchen | [Comparison](captures/kitchen-comparison.png) | [Current](captures/kitchen-before.png) / [Proposed](captures/kitchen-after.png) |
| Generated tavern | [Comparison](captures/tavern-comparison.png) | [Current](captures/tavern-before.png) / [Proposed](captures/tavern-after.png) |
| Generated depth-50 throne boundary | [Comparison](captures/throne-comparison.png) | [Current](captures/throne-before.png) / [Proposed](captures/throne-after.png) |
| Authored fractional-camera / entering strip | [Comparison](captures/fractional-comparison.png) | [Current](captures/fractional-before.png) / [Proposed](captures/fractional-after.png) |

Five generated layouts come from current AB-01 working-tree generation, seed 20261202. Actors/torch positions are staged. Two explicitly authored diagnostic scenes exercise narrow passages, pillars, concave/convex junctions and fractional camera. The pairs always share one fixture; no comparison uses different maps/crops or an independently altered floor palette.

## 47 patterns per biome

Each cell shows a three-by-three neighborhood: current left, proposed right. The outlined center is diagnostic only, not a game outline.

[Crypt](captures/patterns-crypt.png) · [Cavern](captures/patterns-cavern.png) · [Kitchen](captures/patterns-kitchen.png) · [Tavern](captures/patterns-tavern.png) · [Throne](captures/patterns-throne.png).

## How to view

Open index.html locally; it uses relative classic scripts and the existing offline art payload/sprite helpers, no fetch, game.js, save access, dependencies or running simulation. Choose a scene, neutral/torch lighting, fixed fog, collision outline and side-by-side/full-width view. Controls apply equally to both versions. Download pair PNG exports the displayed canvas pixels. At narrow widths the panels stack; [narrow-page capture](captures/narrow-page.png).

The before painter is a frozen verbatim copy of the current function apart from its function name. Source equality is checked and the page warns if that source changes later. The proposal lives only in revised-wall.js; neither it nor the preview is loaded by the game's index.html. Source textures, floors, actors and shadow/fog/light settings are common. The controlled review lighting/poses are not a full native-game screenshot or gameplay acceptance run.

## Review focus

- Bright full-height rails and isolated square highlights replaced with connected cap bevels and stepped concave joints.
- South face starts at row 14 instead of 20, increasing visible face from 12 to 18 native-aspect rows, entirely inside blocked tiles.
- Side cap edges end at the south-face lip; lower exposed sides are shaded instead of continuing a bright line down the face.
- Different muted cap colors support, rather than substitute for, the geometry changes. No collision/map change or face painted onto a floor cell.

The user approved this treatment and requested AB-02B integration. The frozen before/proposed painter and captures remain the visual reference; the page identifies when current runtime matches the approved proposal. Native GR-09 remains **UNVERIFIED**. No commits/publishing/version or runtime changes.
