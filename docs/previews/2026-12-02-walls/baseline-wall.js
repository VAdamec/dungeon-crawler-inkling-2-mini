// Frozen AB-01 working-tree painter, preview only. See fixture-manifest.json.
function baselineWallPainter(c, biome, tileX, tileY, mask) {
  const rt = artRuntime();
  if (!rt) return false;
  const env = rt.environment[biome] || rt.environment.crypt;
  if (!env || !env.parts) return false;
  const plan = artWallPlan(mask);
  const [light, dark] = ART_WALL_EDGE_PALETTE[biome] || ART_WALL_EDGE_PALETTE.crypt;
  // Whole wall tile remains opaque. No walkable floor is drawn beneath it.
  c.fillStyle = '#1b2024';
  c.fillRect(0, 0, TILE, TILE);
  artDrawMaterialPart(c, env.parts.top, 0, 0, TILE, TILE);
  c.fillStyle = 'rgba(5,12,20,0.4)';
  c.fillRect(0, 0, TILE, TILE);
  // Exposed face/coping inside this blocked tile only (accepted preview treatment).
  if (plan.edges & 4) {
    artDrawMaterialPart(c, env.parts.face, 0, 20, TILE, 12, 0, 20, 32, 12);
    c.fillStyle = light; c.fillRect(0, 18, TILE, 2);
    c.fillStyle = dark; c.fillRect(0, 31, TILE, 1);
  }
  if (plan.edges & 1) { c.fillStyle = light; c.fillRect(0, 0, TILE, 2); c.fillStyle = dark; c.fillRect(0, 2, TILE, 1); }
  if (plan.edges & 8) { c.fillStyle = light; c.fillRect(0, 0, 2, TILE); c.fillStyle = dark; c.fillRect(2, 0, 1, TILE); }
  if (plan.edges & 2) { c.fillStyle = light; c.fillRect(30, 0, 2, TILE); c.fillStyle = dark; c.fillRect(29, 0, 1, TILE); }
  for (const [cx, cy] of plan.corners) { c.fillStyle = light; c.fillRect(cx, cy, 4, 4); }
  return true;
}

