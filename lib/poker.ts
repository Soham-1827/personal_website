export type Suit = "c" | "d" | "h" | "s";
export type Card = Readonly<{ rank: number; suit: Suit }>;
export type HandName =
  | "high card" | "one pair" | "two pair" | "three of a kind" | "straight"
  | "flush" | "full house" | "four of a kind" | "straight flush" | "royal flush";

const RANKS = "23456789TJQKA";
const CATEGORY: Record<HandName, number> = {
  "high card": 0, "one pair": 1, "two pair": 2, "three of a kind": 3, straight: 4,
  flush: 5, "full house": 6, "four of a kind": 7, "straight flush": 8, "royal flush": 9,
};

export function parseCard(code: string): Card {
  const rankIndex = RANKS.indexOf(code[0]);
  const suit = code[1] as Suit;
  if (code.length !== 2 || rankIndex < 0 || !"cdhs".includes(suit)) throw new Error(`Invalid card: ${code}`);
  return { rank: rankIndex + 2, suit };
}

function straightHigh(ranks: number[]): number | null {
  const unique = [...new Set(ranks)].sort((a, b) => b - a);
  if (unique.includes(14)) unique.push(1);
  for (let i = 0; i + 4 < unique.length; i++) {
    if (unique[i] - unique[i + 4] === 4) return unique[i];
  }
  return null;
}

function evaluateFive(cards: Card[]): { name: HandName; score: number } {
  const ranks = cards.map((c) => c.rank).sort((a, b) => b - a);
  const flush = cards.every((c) => c.suit === cards[0].suit);
  const high = straightHigh(ranks);
  const counts = [...ranks.reduce((m, r) => m.set(r, (m.get(r) ?? 0) + 1), new Map<number, number>())]
    .sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const shape = counts.map(([, n]) => n).join("");
  const kickers = counts.map(([r]) => r);

  let name: HandName;
  let tiebreak = kickers;
  if (flush && high !== null) { name = high === 14 ? "royal flush" : "straight flush"; tiebreak = [high]; }
  else if (shape === "41") name = "four of a kind";
  else if (shape === "32") name = "full house";
  else if (flush) { name = "flush"; tiebreak = ranks; }
  else if (high !== null) { name = "straight"; tiebreak = [high]; }
  else if (shape === "311") name = "three of a kind";
  else if (shape === "221") name = "two pair";
  else if (shape === "2111") name = "one pair";
  else { name = "high card"; tiebreak = ranks; }

  const score = tiebreak.reduce((acc, r) => acc * 15 + r, CATEGORY[name]) * 15 ** (5 - tiebreak.length);
  return { name, score };
}

function combinations<T>(items: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (items.length < k) return [];
  const [first, ...rest] = items;
  return [...combinations(rest, k - 1).map((c) => [first, ...c]), ...combinations(rest, k)];
}

/** Best five-card hand from five to seven card codes such as "Ac" or "Td". */
export function bestHand(codes: readonly string[]): { name: HandName; score: number } {
  const cards = codes.map(parseCard);
  if (cards.length < 5) throw new Error("Need at least five cards");
  return combinations(cards, 5)
    .map(evaluateFive)
    .reduce((best, hand) => (hand.score > best.score ? hand : best));
}
