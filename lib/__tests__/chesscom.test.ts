import { describe, expect, it } from "vitest";
import { FALLBACK_STATS, parseChessStats } from "../chesscom";

const sample = {
  chess_rapid: { last: { rating: 1604 }, best: { rating: 1646 }, record: { win: 139, loss: 100, draw: 13 } },
  chess_blitz: { last: { rating: 1158 }, best: { rating: 1170 }, record: { win: 131, loss: 84, draw: 7 } },
};

describe("chess.com stats parsing", () => {
  it("extracts ratings and records", () => {
    const stats = parseChessStats(sample);
    expect(stats.rapid).toEqual({ current: 1604, best: 1646, win: 139, loss: 100, draw: 13 });
    expect(stats.blitz?.current).toBe(1158);
    expect(stats.bullet).toBeNull();
    expect(stats.live).toBe(true);
  });

  it("falls back when the payload is malformed", () => {
    expect(parseChessStats(null)).toEqual(FALLBACK_STATS);
    expect(parseChessStats({ chess_rapid: { last: { rating: "x" } } })).toEqual(FALLBACK_STATS);
    expect(FALLBACK_STATS.live).toBe(false);
  });
});
