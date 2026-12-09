export type PieceType = "k" | "q" | "r" | "b" | "n" | "p";
export type Color = "w" | "b";
export type Piece = Readonly<{ color: Color; type: PieceType }>;
export type File = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h";
export type Rank = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";
export type Square = `${File}${Rank}`;
export type Board = Readonly<Partial<Record<Square, Piece>>>;
export type Move = Readonly<{ from: Square; to: Square }>;

export const FILES: readonly File[] = ["a", "b", "c", "d", "e", "f", "g", "h"];
export const RANKS: readonly Rank[] = ["1", "2", "3", "4", "5", "6", "7", "8"];

const BACK_RANK: readonly PieceType[] = ["r", "n", "b", "q", "k", "b", "n", "r"];

export function initialBoard(): Board {
  const entries: [Square, Piece][] = FILES.flatMap((file, i) => [
    [`${file}1`, { color: "w", type: BACK_RANK[i] }],
    [`${file}2`, { color: "w", type: "p" }],
    [`${file}7`, { color: "b", type: "p" }],
    [`${file}8`, { color: "b", type: BACK_RANK[i] }],
  ]);
  return Object.fromEntries(entries) as Board;
}

/** Returns a new board with the move applied. No legality checks: moves are authored data. */
export function applyMove(board: Board, move: Move): Board {
  const piece = board[move.from];
  if (!piece) throw new Error(`No piece to move: empty square ${move.from}`);
  const rest = Object.fromEntries(Object.entries(board).filter(([sq]) => sq !== move.from));
  return { ...rest, [move.to]: piece } as Board;
}

export function positionsAfter(moves: readonly Move[]): Board[] {
  return moves.reduce<Board[]>((acc, move) => [...acc, applyMove(acc[acc.length - 1], move)], [initialBoard()]);
}

export function squareToCoords(square: Square): { file: number; rank: number } {
  const file = FILES.indexOf(square[0] as File);
  const rank = RANKS.indexOf(square[1] as Rank);
  if (file < 0 || rank < 0 || square.length !== 2) throw new Error(`Invalid square: ${square}`);
  return { file, rank };
}
