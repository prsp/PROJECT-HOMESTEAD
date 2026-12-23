import { describe, expect, it } from "vitest";
import { generateWorld } from "../src/world/WorldGenerator";

describe("generateWorld", () => {
  it("generates identical maps for identical seeds", () => {
    expect(generateWorld(42)).toEqual(generateWorld(42));
  });

  it("generates maps with the configured dimensions", () => {
    const world = generateWorld(42);
    expect(world.tiles).toHaveLength(world.height);
    expect(world.tiles.every((row) => row.length === world.width)).toBe(true);
  });

  it("keeps the spawn area clear of generated obstacles", () => {
    const world = generateWorld(42);
    const cx = Math.floor(world.width / 2) * 32 + 16;
    const cy = Math.floor(world.height / 2) * 32 + 16;
    const blocked = world.obstacles.some((o) => Math.abs(o.x - cx) < 5 * 32 && Math.abs(o.y - cy) < 5 * 32);
    expect(blocked).toBe(false);
  });
});
