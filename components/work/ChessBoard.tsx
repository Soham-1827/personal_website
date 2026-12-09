import { motion } from "framer-motion";
import { FILES, RANKS, squareToCoords, type Board, type Move } from "@/lib/chess";
import { PIECE_PATHS } from "./pieces";

const S = 40;
const toXY = (sq: Move["from"]) => {
  const { file, rank } = squareToCoords(sq);
  return { x: file * S, y: (7 - rank) * S };
};

type Props = { board: Board; lastMove?: Move; label: string; reduceMotion: boolean };

/** An ink-and-card chessboard. The last move is marked in brass with a red arrow. */
export function ChessBoard({ board, lastMove, label, reduceMotion }: Props) {
  const entries = Object.entries(board) as [Move["from"], NonNullable<Board[Move["from"]]>][];
  const from = lastMove ? toXY(lastMove.from) : null;
  const to = lastMove ? toXY(lastMove.to) : null;

  return (
    <svg viewBox="-14 -4 338 338" className="w-full" role="img" aria-label={label}>
      <rect x="-6" y="-2" width="332" height="332" rx="6" className="fill-walnut" />
      {RANKS.map((_, r) =>
        FILES.map((_, f) => (
          <rect
            key={`${f}${r}`}
            x={f * S}
            y={(7 - r) * S}
            width={S}
            height={S}
            className={(f + r) % 2 === 0 ? "fill-felt-600" : "fill-card"}
          />
        )),
      )}
      {from && to && (
        <>
          <rect x={from.x} y={from.y} width={S} height={S} className="fill-brass-400/55" />
          <rect x={to.x} y={to.y} width={S} height={S} className="fill-brass-400/70" />
        </>
      )}
      {FILES.map((f, i) => (
        <text key={f} x={i * S + S / 2} y={329} textAnchor="middle" className="fill-card/80 text-[9px]">
          {f}
        </text>
      ))}
      {RANKS.map((r, i) => (
        <text key={r} x={-9} y={(7 - i) * S + S / 2 + 3} textAnchor="middle" className="fill-card/80 text-[9px]">
          {r}
        </text>
      ))}
      {entries.map(([sq, piece]) => {
        const { x, y } = toXY(sq);
        const moved = lastMove?.to === sq && from;
        return (
          <motion.g
            key={`${sq}-${lastMove?.from ?? ""}`}
            initial={moved && !reduceMotion ? { x: from.x, y: from.y } : false}
            animate={{ x, y }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <path
              d={PIECE_PATHS[piece.type]}
              className={piece.color === "w" ? "fill-card stroke-ink" : "fill-ink stroke-card/70"}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
          </motion.g>
        );
      })}
      {from && to && (
        <line
          x1={from.x + S / 2}
          y1={from.y + S / 2}
          x2={to.x + S / 2}
          y2={to.y + S / 2}
          className="stroke-card-red"
          strokeWidth={3}
          strokeLinecap="round"
          markerEnd="url(#arrowhead)"
          opacity={0.85}
        />
      )}
      <defs>
        <marker id="arrowhead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" className="fill-card-red" />
        </marker>
      </defs>
    </svg>
  );
}
