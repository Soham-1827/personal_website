import { describe, expect, it } from "vitest";
import { bestHand, parseCard } from "../poker";
import { pokerStories } from "@/data/poker";

describe("poker hand evaluation", () => {
  it("parses cards", () => {
    expect(parseCard("Ac")).toEqual({ rank: 14, suit: "c" });
    expect(parseCard("Td")).toEqual({ rank: 10, suit: "d" });
    expect(() => parseCard("1x")).toThrow();
  });

  it("finds a royal flush from seven cards", () => {
    expect(bestHand(["Ac", "7d", "Kc", "Qc", "Jc", "Tc", "2h"]).name).toBe("royal flush");
  });

  it("ranks quads over a full house", () => {
    const board = ["Ts", "Th", "8d", "3c", "Ks"];
    const full = bestHand(["8s", "8h", ...board]);
    const quads = bestHand(["Td", "Tc", ...board]);
    expect(full.name).toBe("full house");
    expect(quads.name).toBe("four of a kind");
    expect(quads.score).toBeGreaterThan(full.score);
  });

  it("recognises other categories", () => {
    expect(bestHand(["2c", "3d", "4h", "5s", "Ac", "9d", "Kh"]).name).toBe("straight");
    expect(bestHand(["2c", "2d", "4h", "5s", "9c", "Jd", "Kh"]).name).toBe("one pair");
    expect(bestHand(["2c", "7d", "4h", "5s", "9c", "Jd", "Kh"]).name).toBe("high card");
  });

  it("every story on the site makes the hand it claims", () => {
    for (const story of pokerStories) {
      for (const player of story.players) {
        expect(bestHand([...player.hole, ...story.board]).name, `${story.id}/${player.name}`).toBe(player.made);
      }
    }
  });
});
