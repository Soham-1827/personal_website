"use client";

import { useState } from "react";
import { CardBack } from "@/components/cards/CardBack";
import { FlipCard } from "@/components/cards/FlipCard";
import { Suit } from "@/components/cards/Suit";
import { emptyTally, otherDoor, recordRound, revealDoor, winRate, type Tally } from "@/lib/monty";

type Phase = { step: "pick" } | { step: "decide"; pick: number; shown: number } | { step: "done"; pick: number; shown: number; final: number };

const pct = (r: number | null) => (r === null ? "—" : `${Math.round(r * 100)}%`);

/** A random card index, 0–2. Kept outside the component so render stays pure. */
const randomCard = () => Math.floor(Math.random() * 3);

function Face({ ace }: { ace: boolean }) {
  return (
    <div className={`relative grid h-full w-full place-items-center rounded-[7%/5%] border border-card-shade bg-card shadow-[var(--shadow-card)] ${ace ? "text-card-red" : "text-ink/35"}`}>
      {ace ? (
        <>
          <span className="absolute left-2 top-1.5 font-display text-xl">A</span>
          <Suit suit="h" className="h-1/3 w-1/3" />
        </>
      ) : (
        <span className="font-hand text-lg">nothing</span>
      )}
    </div>
  );
}

/** Three cards, one ace. Pick, watch the dealer show a dud, then stay or switch. */
export function MontyHall() {
  // The ace is placed on the first pick, never during render, so server and client markup match.
  const [prize, setPrize] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>({ step: "pick" });
  const [tally, setTally] = useState<Tally>(emptyTally);

  function pick(i: number) {
    if (phase.step !== "pick") return;
    const ace = randomCard();
    setPrize(ace);
    setPhase({ step: "decide", pick: i, shown: revealDoor(ace, i) });
  }

  function decide(switched: boolean) {
    if (phase.step !== "decide" || prize === null) return;
    const final = switched ? otherDoor(phase.pick, phase.shown) : phase.pick;
    setTally((t) => recordRound(t, { switched, won: final === prize }));
    setPhase({ step: "done", pick: phase.pick, shown: phase.shown, final });
  }

  function simulate(n: number) {
    let t = tally;
    for (let k = 0; k < n; k++) {
      const p = randomCard();
      const first = randomCard();
      const shown = revealDoor(p, first);
      t = recordRound(t, { switched: false, won: first === p });
      t = recordRound(t, { switched: true, won: otherDoor(first, shown) === p });
    }
    setTally(t);
  }

  function again() {
    setPrize(null);
    setPhase({ step: "pick" });
  }

  const message =
    phase.step === "pick"
      ? "Pick a card. One of them is the ace."
      : phase.step === "decide"
        ? "I've turned over a dud. Stay with your card, or switch to the other one?"
        : phase.final === prize
          ? "Ace. You win."
          : "No ace. The house thanks you.";

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
      <div>
        <div className="flex justify-center gap-3 sm:gap-6">
          {[0, 1, 2].map((i) => {
            const faceUp = (phase.step !== "pick" && phase.shown === i) || phase.step === "done";
            const chosen = phase.step !== "pick" && (phase.step === "done" ? phase.final === i : phase.pick === i);
            return (
              <button
                key={i}
                type="button"
                onClick={() => pick(i)}
                disabled={phase.step !== "pick"}
                aria-label={`Card ${i + 1}${faceUp ? (i === prize ? ", the ace" : ", a dud") : ", face down"}${chosen ? ", your card" : ""}`}
                className={`w-[clamp(4rem,20vw,8rem)] rounded-xl transition-transform duration-300 enabled:hover:-translate-y-2 ${chosen ? "-translate-y-3 ring-2 ring-brass-300 ring-offset-4 ring-offset-slate" : ""}`}
              >
                <FlipCard flipped={faceUp} front={<CardBack />} back={<Face ace={i === prize} />} className="aspect-[5/7] w-full" />
              </button>
            );
          })}
        </div>
        <p role="status" className="mt-6 min-h-[3.5rem] text-center font-hand text-xl text-chalk">{message}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {phase.step === "decide" && (
            <>
              <button type="button" onClick={() => decide(false)} className="rounded-full border border-chalk/50 px-5 py-2 hover:border-chalk">Stay</button>
              <button type="button" onClick={() => decide(true)} className="rounded-full bg-card px-5 py-2 font-medium text-ink">Switch</button>
            </>
          )}
          {phase.step === "done" && (
            <button type="button" onClick={again} className="rounded-full bg-card px-5 py-2 font-medium text-ink">Deal again</button>
          )}
        </div>
      </div>

      <div>
        <table className="w-full text-left">
          <caption className="mb-3 text-left font-hand text-xl text-brass-300">your tally</caption>
          <thead>
            <tr className="text-sm text-chalk-dim">
              <th scope="col" className="pb-2 font-normal">Strategy</th>
              <th scope="col" className="pb-2 font-normal">Played</th>
              <th scope="col" className="pb-2 font-normal">Won</th>
            </tr>
          </thead>
          <tbody className="tabular">
            <tr className="border-t border-chalk/15">
              <th scope="row" className="py-2 font-normal">Stay</th>
              <td>{tally.stay.played}</td>
              <td className="font-display text-2xl">{pct(winRate(tally.stay))}</td>
            </tr>
            <tr className="border-t border-chalk/15">
              <th scope="row" className="py-2 font-normal">Switch</th>
              <td>{tally.switch.played}</td>
              <td className="font-display text-2xl">{pct(winRate(tally.switch))}</td>
            </tr>
          </tbody>
        </table>
        <button type="button" onClick={() => simulate(500)} className="mt-5 rounded-full border border-chalk/50 px-4 py-2 text-sm hover:border-chalk">
          Don&apos;t believe it? Play 500 of each
        </button>
        <p className="mt-4 text-chalk-dim">
          Your first pick is right 1 time in 3, and the dealer&apos;s reveal doesn&apos;t change that. So the other card holds the
          remaining 2 in 3.
        </p>
      </div>
    </div>
  );
}
