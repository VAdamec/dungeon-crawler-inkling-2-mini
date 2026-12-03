# AB-01 visual evidence

Actual game from the five public runtime files served on restricted loopback HTTP, network offline after bootstrap. Seed42, positions/resources staged, normal intervals stopped. Neither file:// nor native GR-09/physical mobile is established.

Arrival before/after, with the same town/spawn:

- Desktop [before](before-desktop-scroll-arrival.png) / [after](after-desktop-scroll-arrival.png).
- Narrow touch emulation [before](before-touch-scroll-arrival.png) / [after](after-touch-scroll-arrival.png).
- Fresh town [after](after-desktop-fresh-arrival.png): gate landmark without a false saved-return claim.

Existing portal at the gate and retreat's distinct return:

- [Debug portal and destination bubble](after-desktop-cheat-at-gate.png).
- [Retreat destination/Space bubble without an open portal](after-desktop-retreat-at-gate.png).
- [Landscape arrival](after-landscape-scroll-arrival.png).

Small culling edge regression, same main-canvas view/frame:

- Desktop [before](before-desktop-scroll-edge.png) / [after](after-desktop-scroll-edge.png).
- Narrow [before](before-touch-scroll-edge.png) / [after](after-touch-scroll-edge.png).

The edge difference is tiny (6 desktop / 1 narrow changed pixels at the far border), not a new sprite or major art change. [Pixel counts](../edge-pixel-comparison.json). Objective/gate marker is the arrival discoverability fix; the portal stays at its existing world position.

Desktop edge pair, narrow arrival and debug-at-gate images were inspected directly. Other captures support the recorded scenarios; no blanket subjective approval of all artwork is implied. [Report/results](../README.md).
