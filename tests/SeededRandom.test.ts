import { describe, expect, it } from "vitest";
import { SeededRandom } from "../src/core/SeededRandom";

describe("SeededRandom", () => {
  it("produces the same sequence for the same seed", () => {
    const a = new SeededRandom(12345);
    const b = new SeededRandom(12345);
    expect(Array.from({ length: 8 }, () => a.next()))
      .toEqual(Array.from({ length: 8 }, () => b.next()));
  });

  it("keeps integer values inside the inclusive range", () => {
    const random = new SeededRandom(7);
    for (let i = 0; i < 100; i += 1) {
      const value = random.int(3, 9);
      expect(value).toBeGreaterThanOrEqual(3);
      expect(value).toBeLessThanOrEqual(9);
    }
  });

  it("rejects invalid integer ranges", () => {
    expect(() => new SeededRandom(1).int(5, 2)).toThrow(RangeError);
  });
});
