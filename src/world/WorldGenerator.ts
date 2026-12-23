import { SeededRandom } from "../core/SeededRandom";
import { TILE_SIZE, WORLD_TILES_HIGH, WORLD_TILES_WIDE } from "../core/constants";

export type Terrain = "grass" | "path" | "water" | "tree";

export interface WorldData {
  seed: number;
  width: number;
  height: number;
  tiles: Terrain[][];
  obstacles: Array<{ x: number; y: number; width: number; height: number }>;
}

/** Deterministic starter map generator. This is a prototype, not final biome generation. */
export function generateWorld(seed: number): WorldData {
  const random = new SeededRandom(seed);
  const width = WORLD_TILES_WIDE;
  const height = WORLD_TILES_HIGH;
  const tiles: Terrain[][] = Array.from({ length: height }, () =>
    Array.from({ length: width }, () => "grass" as Terrain)
  );

  // A winding, deterministic path.
  let pathX = Math.floor(width / 2);
  for (let y = 0; y < height; y += 1) {
    if (y % 5 === 0) pathX = Math.max(5, Math.min(width - 6, pathX + random.int(-1, 1)));
    for (let dx = -1; dx <= 1; dx += 1) {
      if (pathX + dx >= 0 && pathX + dx < width) tiles[y]![pathX + dx] = "path";
    }
  }

  // Keep a clear spawn area, then scatter small obstacles.
  const obstacles: WorldData["obstacles"] = [];
  const spawnTile = { x: Math.floor(width / 2), y: Math.floor(height / 2) };
  for (let i = 0; i < 190; i += 1) {
    const tx = random.int(2, width - 3);
    const ty = random.int(2, height - 3);
    if (Math.abs(tx - spawnTile.x) < 5 && Math.abs(ty - spawnTile.y) < 5) continue;
    if (tiles[ty]![tx] === "path") continue;
    if (random.next() < 0.58) {
      tiles[ty]![tx] = "tree";
      obstacles.push({
        x: tx * TILE_SIZE + TILE_SIZE / 2,
        y: ty * TILE_SIZE + TILE_SIZE / 2,
        width: 18,
        height: 18
      });
    }
  }

  return { seed, width, height, tiles, obstacles };
}
