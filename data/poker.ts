import type { HandName } from "@/lib/poker";

export type PokerStory = Readonly<{
  id: string;
  title: string;
  verdict: "won" | "lost";
  story: string;
  board: readonly string[];
  players: readonly { name: string; hole: readonly string[]; made: HandName }[];
  note: string;
}>;

// The A♣ (royal flush) and 8s-full-of-10s vs quad 10s are Soham's real hands.
// Kickers and off-suit board cards are illustrative fill.
export const pokerStories: readonly PokerStory[] = [
  {
    id: "royal",
    title: "The royal flush",
    verdict: "won",
    story: "I had one club in my hand: the ace. The board brought the other four.",
    board: ["Kc", "Qc", "Jc", "Tc", "2h"],
    players: [{ name: "Me", hole: ["Ac", "7d"], made: "royal flush" }],
    note: "one card. that's all it took.",
  },
  {
    id: "bad-beat",
    title: "The bad beat",
    verdict: "lost",
    story: "Eights full of tens. I was not folding that. He had the other two tens.",
    board: ["Ts", "Th", "8d", "3c", "Ks"],
    players: [
      { name: "Me", hole: ["8s", "8h"], made: "full house" },
      { name: "Him", hole: ["Td", "Tc"], made: "four of a kind" },
    ],
    note: "still thinking about it.",
  },
];
