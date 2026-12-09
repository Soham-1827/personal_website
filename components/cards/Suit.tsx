import type { Suit as SuitCode } from "@/lib/poker";

const PATHS: Record<SuitCode, readonly string[]> = {
  h: ["M50 90C22 66 4 48 4 29 4 14 15 4 29 4c10 0 17 6 21 14 4-8 11-14 21-14 14 0 25 10 25 25 0 19-18 37-46 61z"],
  d: ["M50 3 87 50 50 97 13 50z"],
  s: ["M50 3C38 22 6 40 6 61c0 13 10 22 22 22 10 0 17-5 20-12-1 11-6 19-14 25h32c-8-6-13-14-14-25 3 7 10 12 20 12 12 0 22-9 22-22C94 40 62 22 50 3z"],
  c: [
    "M33 26a17 17 0 1 0 34 0a17 17 0 1 0-34 0z",
    "M11 56a17 17 0 1 0 34 0a17 17 0 1 0-34 0z",
    "M55 56a17 17 0 1 0 34 0a17 17 0 1 0-34 0z",
    "M40 38h20v24H40z",
    "M46 52q0 28-13 44h34q-13-16-13-44z",
  ],
};

export const SUIT_NAME: Record<SuitCode, string> = { h: "hearts", d: "diamonds", s: "spades", c: "clubs" };

export function isRed(suit: SuitCode): boolean {
  return suit === "h" || suit === "d";
}

export function Suit({ suit, className }: { suit: SuitCode; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      {PATHS[suit].map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
