import { describe, expect, it } from "vitest";
import { sharedBirthdayProbability } from "../birthday";

describe("birthday paradox", () => {
  it("matches known values", () => {
    expect(sharedBirthdayProbability(1)).toBe(0);
    expect(sharedBirthdayProbability(23)).toBeCloseTo(0.5073, 4);
    expect(sharedBirthdayProbability(70)).toBeGreaterThan(0.999);
    expect(sharedBirthdayProbability(366)).toBe(1);
  });

  it("rejects invalid group sizes", () => {
    expect(() => sharedBirthdayProbability(0)).toThrow();
    expect(() => sharedBirthdayProbability(2.5)).toThrow();
  });
});
