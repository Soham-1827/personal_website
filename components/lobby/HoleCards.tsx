"use client";

import Image from "next/image";
import { useState } from "react";
import { CardBack } from "@/components/cards/CardBack";
import { FlipCard } from "@/components/cards/FlipCard";
import { Suit } from "@/components/cards/Suit";
import { profile } from "@/data/profile";

function Corner({ rank, suit, red = false, flip = false }: { rank: string; suit: "c" | "s"; red?: boolean; flip?: boolean }) {
  return (
    <span
      className={`absolute flex flex-col items-center font-display text-[1.35rem] leading-none ${
        flip ? "bottom-2 right-2 rotate-180" : "left-2 top-2"
      } ${red ? "text-card-red" : "text-ink"}`}
    >
      {rank}
      <Suit suit={suit} className="mt-0.5 h-3.5 w-3.5" />
    </span>
  );
}

function PortraitCard() {
  return (
    <div className="relative h-full w-full rounded-[7%/5%] border border-card-shade bg-card shadow-[var(--shadow-lift)]">
      <Corner rank="S" suit="s" />
      <Corner rank="S" suit="s" flip />
      <div className="absolute inset-[16%_14%] overflow-hidden rounded-sm border border-ink/70">
        <Image
          src={profile.photo.src}
          alt="Soham Choulwar"
          fill
          sizes="(min-width: 1024px) 120px, 30vw"
          className="object-cover object-[50%_22%] [filter:sepia(0.25)_contrast(1.05)]"
          priority
        />
      </div>
    </div>
  );
}

function AceOfClubs() {
  return (
    <div className="relative h-full w-full rounded-[7%/5%] border border-card-shade bg-card text-ink shadow-[var(--shadow-lift)]">
      <Corner rank="A" suit="c" />
      <Corner rank="A" suit="c" flip />
      <Suit suit="c" className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/** Soham's two hole cards, dealt face down. Visitors turn them over. */
export function HoleCards() {
  const [flipped, setFlipped] = useState(false);
  const cardSize = "w-[clamp(5.75rem,8.5vw,7.75rem)] aspect-[5/7]";

  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={flipped ? "Turn my cards face down" : "Turn over my hand"}
        className="group relative flex items-end rounded-xl p-2"
      >
        <span className="deal-in block [--deal-delay:0.15s] -rotate-[7deg] transition-transform duration-300 group-hover:-translate-y-1.5">
          <FlipCard flipped={flipped} className={cardSize} front={<CardBack />} back={<PortraitCard />} />
        </span>
        <span className="deal-in -ml-5 block [--deal-delay:0.35s] rotate-[6deg] transition-transform duration-300 group-hover:-translate-y-2.5">
          <FlipCard flipped={flipped} className={cardSize} front={<CardBack />} back={<AceOfClubs />} />
        </span>
      </button>

      <p
        aria-live="polite"
        className="pointer-events-none mt-1 min-h-[3.5rem] max-w-[17rem] text-center font-hand text-lg leading-snug text-brass-300"
      >
        {flipped ? (
          <>
            that&apos;s me, and the A♣:
            <br />
            the only card I needed for a royal flush
          </>
        ) : (
          <>my hand. go on, turn it over ↑</>
        )}
      </p>
    </div>
  );
}
