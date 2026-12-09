import { describe, expect, it } from "vitest";
import { emptyTally, recordRound, revealDoor, winRate } from "../monty";

describe("Monty Hall", () => {
  it("never reveals the player's pick or the prize", () => {
    for (let prize = 0; prize < 3; prize++) {
      for (let pick = 0; pick < 3; pick++) {
        for (const r of [0, 0.49, 0.99]) {
          const shown = revealDoor(prize, pick, () => r);
          expect(shown).not.toBe(prize);
          expect(shown).not.toBe(pick);
        }
      }
    }
  });

  it("picks between both empty doors when the player picked the prize", () => {
    expect(revealDoor(0, 0, () => 0)).toBe(1);
    expect(revealDoor(0, 0, () => 0.9)).toBe(2);
  });

  it("records rounds immutably and computes win rates", () => {
    const start = emptyTally();
    const a = recordRound(start, { switched: true, won: true });
    const b = recordRound(a, { switched: true, won: false });
    const c = recordRound(b, { switched: false, won: true });
    expect(start).toEqual(emptyTally());
    expect(c.switch).toEqual({ played: 2, won: 1 });
    expect(c.stay).toEqual({ played: 1, won: 1 });
    expect(winRate(c.switch)).toBe(0.5);
    expect(winRate({ played: 0, won: 0 })).toBeNull();
  });

  it("switching wins about two thirds of the time over many rounds", () => {
    let seed = 7;
    const rng = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    let wins = 0;
    const n = 6000;
    for (let i = 0; i < n; i++) {
      const prize = Math.floor(rng() * 3);
      const pick = Math.floor(rng() * 3);
      const shown = revealDoor(prize, pick, rng);
      const switched = [0, 1, 2].find((d) => d !== pick && d !== shown)!;
      if (switched === prize) wins++;
    }
    expect(wins / n).toBeGreaterThan(0.63);
    expect(wins / n).toBeLessThan(0.7);
  });
});
