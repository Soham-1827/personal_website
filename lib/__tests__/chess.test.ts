import { describe, expect, it } from "vitest";
import { applyMove, initialBoard, positionsAfter, squareToCoords } from "../chess";

describe("chess board", () => {
  it("starts with 32 pieces in the standard setup", () => {
    const board = initialBoard();
    expect(Object.keys(board)).toHaveLength(32);
    expect(board.e1).toEqual({ color: "w", type: "k" });
    expect(board.d8).toEqual({ color: "b", type: "q" });
    expect(board.g1).toEqual({ color: "w", type: "n" });
  });

  it("moves a piece without mutating the original board", () => {
    const board = initialBoard();
    const next = applyMove(board, { from: "e2", to: "e4" });
    expect(next.e4).toEqual({ color: "w", type: "p" });
    expect(next.e2).toBeUndefined();
    expect(board.e2).toEqual({ color: "w", type: "p" });
    expect(board.e4).toBeUndefined();
  });

  it("captures by replacing the target square", () => {
    const board = applyMove(initialBoard(), { from: "d1", to: "d7" });
    expect(board.d7).toEqual({ color: "w", type: "q" });
    expect(Object.keys(board)).toHaveLength(31);
  });

  it("throws on a move from an empty square", () => {
    expect(() => applyMove(initialBoard(), { from: "e4", to: "e5" })).toThrow(/empty square e4/);
  });

  it("returns one position per move plus the start", () => {
    const positions = positionsAfter([
      { from: "e2", to: "e4" },
      { from: "e7", to: "e5" },
    ]);
    expect(positions).toHaveLength(3);
    expect(positions[2].e5).toEqual({ color: "b", type: "p" });
  });

  it("maps squares to zero-based file/rank coordinates", () => {
    expect(squareToCoords("a1")).toEqual({ file: 0, rank: 0 });
    expect(squareToCoords("h8")).toEqual({ file: 7, rank: 7 });
    expect(() => squareToCoords("z9" as never)).toThrow();
  });
});
