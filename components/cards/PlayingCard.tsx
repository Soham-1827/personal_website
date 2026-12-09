import { parseCard } from "@/lib/poker";
import { Suit, SUIT_NAME, isRed } from "./Suit";

const RANK_LABEL: Record<number, string> = { 14: "A", 13: "K", 12: "Q", 11: "J", 10: "10" };
const RANK_NAME: Record<number, string> = { 14: "Ace", 13: "King", 12: "Queen", 11: "Jack" };

export function cardLabel(code: string): string {
  const { rank, suit } = parseCard(code);
  return `${RANK_NAME[rank] ?? rank} of ${SUIT_NAME[suit]}`;
}

type Props = {
  code: string;
  size?: "sm" | "md";
  highlight?: boolean;
  className?: string;
};

/** A plain pip card for hand diagrams. */
export function PlayingCard({ code, size = "md", highlight = false, className = "" }: Props) {
  const { rank, suit } = parseCard(code);
  const label = RANK_LABEL[rank] ?? String(rank);
  const dims = size === "sm" ? "w-12 h-[4.2rem] text-sm" : "w-[4.5rem] h-[6.3rem] text-lg";
  return (
    <div
      role="img"
      aria-label={cardLabel(code)}
      className={`relative shrink-0 rounded-md border bg-card shadow-[var(--shadow-card)] ${dims} ${
        isRed(suit) ? "text-card-red" : "text-ink"
      } ${highlight ? "border-brass-400 ring-2 ring-brass-400/70" : "border-card-shade"} ${className}`}
    >
      <span className="absolute left-1.5 top-1 flex flex-col items-center font-display leading-none">
        {label}
        <Suit suit={suit} className="mt-0.5 h-[0.7em] w-[0.7em]" />
      </span>
      <Suit suit={suit} className="absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
