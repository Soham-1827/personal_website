export type Paradox = Readonly<{
  id: string;
  name: string;
  hook: string;
  body: readonly string[];
  aside?: string;
  diagram: "stag" | "simpson" | "braess" | "newcomb" | "petersburg" | "theseus";
}>;

/** Interactive ones (Monty Hall, birthday) live in their own components. */
export const paradoxes: readonly Paradox[] = [
  {
    id: "stag-hunt",
    name: "The Stag Hunt",
    hook: "Two hunters. Hunt the stag together and both feast. Chase a hare alone and you eat, but barely.",
    body: [
      "Both choices are stable. If you trust me, the stag is best for both of us; if you don't, the hare is the safe call. Game theory says either outcome can stick, so the whole game is about trust.",
    ],
    aside: "This one is my research: GPT agents playing the Stag Hunt. Collaboration went from 63% to 80%.",
    diagram: "stag",
  },
  {
    id: "simpson",
    name: "Simpson's paradox",
    hook: "A treatment can win in every group and still lose overall.",
    body: [
      "In a 1986 kidney-stone study, treatment A beat B for small stones (93% vs 87%) and for large stones (73% vs 69%). Pooled together, B looked better: 83% vs 78%.",
      "A was given mostly to the hard cases. How you group the data changes the story it tells.",
    ],
    diagram: "simpson",
  },
  {
    id: "braess",
    name: "Braess's paradox",
    hook: "Add a free shortcut and everyone's commute gets slower.",
    body: [
      "4,000 drivers split across two routes, 65 minutes each. Open a zero-minute link between them and every driver rationally takes it. New commute for everyone: 80 minutes.",
      "Selfish choices find an equilibrium, not an optimum.",
    ],
    diagram: "braess",
  },
  {
    id: "newcomb",
    name: "Newcomb's problem",
    hook: "A near-perfect predictor has already filled the boxes. Do you take one or both?",
    body: [
      "The clear box holds $1,000. The opaque box holds $1,000,000 only if the predictor foresaw you taking the opaque box alone.",
      "The money is already there or it isn't, so take both. But the people who take one box keep walking away millionaires.",
    ],
    diagram: "newcomb",
  },
  {
    id: "petersburg",
    name: "The St. Petersburg paradox",
    hook: "A game with infinite expected value that nobody would pay $100 to play.",
    body: [
      "Flip a coin until it lands heads. The pot starts at $2 and doubles with every tail. Each round adds $1 to the expected value, forever.",
      "Expected value is not the whole decision. Every poker player learns this about bankrolls.",
    ],
    diagram: "petersburg",
  },
  {
    id: "theseus",
    name: "The Ship of Theseus",
    hook: "Replace every plank, one at a time. Is it still the same ship?",
    body: [
      "And if someone builds a second ship from the old planks, which one is Theseus's?",
    ],
    aside: "This website is one. Every component replaced, same address.",
    diagram: "theseus",
  },
];
