# Save cards — revised early campaign

All files use the revised schedule: no boss before Hydra10, Cook15, Mimic20 and Bartender25. Stored values below can change immediately after confirming a load. An approach file is a different snapshot from its active-fight alternative.

| File | Depth / area | Hero level | HP | MP | Potions | Scrolls | Weapon |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| `START-town.json` | 1 / town | 1 | 60/60 | 20/20 | 0 | 0 | None |
| `H10A-approach.json` | 10 / dungeon | 13 | 200/200 | 68/68 | 48 | 2 | Bow |
| `H10B-hydra.json` | 10 / dungeon | 13 | 165/200 | 68/68 | 48 | 2 | Bow |
| `H10K-alternate.json` | 10 / dungeon | 13 | 165/200 | 68/68 | 31 | 0 | Bow |
| `C15A-approach.json` | 15 / dungeon | 16 | 230/230 | 80/80 | 82 | 2 | Bow |
| `C15B-cook.json` | 15 / dungeon | 16 | 193/230 | 80/80 | 85 | 2 | Bow |
| `M20A-approach.json` | 20 / dungeon | 17 | 240/240 | 84/84 | 119 | 3 | Bow |
| `M20B-mimic.json` | 20 / dungeon | 17 | 216/240 | 84/84 | 119 | 3 | Bow |
| `B25A-approach.json` | 25 / dungeon | 19 | 189/260 | 92/92 | 163 | 3 | Bow |
| `B25B-bartender.json` | 25 / dungeon | 19 | 236/260 | 92/92 | 165 | 3 | Bow |
| `B25K-alternate.json` | 25 / dungeon | 18 | 194/250 | 88/88 | 100 | 1 | Bow |
| `B25W-victory.json` | 25 / dungeon | 18 | 192/250 | 88/88 | 99 | 1 | Bow |
| `D26-continuation.json` | 26 / dungeon | 18 | 241/250 | 88/88 | 105 | 4 | Bow |

## Which file to choose

- **START** — Town start; no recruited companion or dungeon exploration yet.
- **H10A** — Hydra approach; new floor, living optional boss.
- **H10B** — Active Hydra encounter.
- **H10K** — Alternate earned Hydra encounter; different map/history, fewer stored potions.
- **C15A** — Cook approach; new floor, living optional boss.
- **C15B** — Active Cook encounter.
- **M20A** — Mimic approach; new floor, living main boss.
- **M20B** — Active Mimic encounter.
- **B25A** — Bartender approach; new floor, living optional boss.
- **B25B** — Active Bartender encounter.
- **B25K** — Alternate earned Bartender encounter; different map/history, fewer stored potions.
- **B25W** — Bartender defeated; real floor25 key still missing.
- **D26** — Earned arrival26; all prior25 keys/descent flags and four victories retained.

The alternate H10K/B25K files have fewer potions than H10B/B25B, but still have substantial supplies. They also have different maps, stats and history; do not treat them as matched experiments or naturally scarce inventories. B25W is a separate victory snapshot, not the result of your own B25B attempt. D26 starts a separate continuation. No ending or late-boss checkpoint is included.
