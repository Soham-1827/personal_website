import type { Metadata } from "next";
import { pokerStories } from "@/data/poker";
import { CHESS_PROFILE_URL, fetchChessStats, type ChessRecord } from "@/lib/chesscom";
import { PokerHand } from "@/components/games/PokerHand";
import { Ink } from "@/components/ink/Ink";
import { court, knight } from "@/components/ink/sketches";
import { RoomHeader } from "@/components/room/RoomHeader";

export const metadata: Metadata = { title: "Games", description: "Hold'em hands, chess.com stats, and pickleball." };

function Row({ label, rec }: { label: string; rec: ChessRecord | null }) {
  if (!rec) return null;
  return (
    <tr className="border-t border-ink/15">
      <th scope="row" className="py-2.5 pr-4 text-left font-normal text-ink-soft">{label}</th>
      <td className="tabular py-2.5 pr-4 font-display text-2xl">{rec.current}</td>
      <td className="tabular py-2.5 pr-4 text-ink-soft">{rec.best ?? "—"}</td>
      <td className="tabular py-2.5 text-ink-soft">
        {rec.win + rec.loss + rec.draw > 0 ? `${rec.win} / ${rec.loss} / ${rec.draw}` : "—"}
      </td>
    </tr>
  );
}

export default async function GamesPage() {
  const chess = await fetchChessStats();
  return (
    <>
      <RoomHeader title="Games" note="the part of the resume that doesn't fit on the resume.">
        Texas hold&apos;em, chess, and pickleball. Two hands I still think about, my live chess numbers, and a court.
      </RoomHeader>

      <section id="poker" aria-labelledby="poker-h" className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <h2 id="poker-h" className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none">Hold&apos;em</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {pokerStories.map((s) => (
            <PokerHand key={s.id} story={s} />
          ))}
        </div>
        <p className="mt-4 text-sm text-chalk-dim">The ace of clubs and the full house versus quads are real. The other cards are filled in from memory&apos;s best guess.</p>
      </section>

      <section id="chess" aria-labelledby="chess-h" className="mx-auto mt-28 grid max-w-[1240px] gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div className="rotate-[0.5deg] rounded-sm bg-card p-7 text-ink shadow-[var(--shadow-lift)] sm:p-10">
          <h2 id="chess-h" className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none">Chess</h2>
          <p className="mt-2 text-ink-soft">
            {chess.live ? "Live from chess.com, refreshed every few hours." : "chess.com didn't answer just now; this is my last known rating."}
          </p>
          <table className="mt-6 w-full text-left">
            <thead>
              <tr className="text-sm text-ink-soft">
                <th scope="col" className="pb-2 font-normal">Format</th>
                <th scope="col" className="pb-2 font-normal">Now</th>
                <th scope="col" className="pb-2 font-normal">Best</th>
                <th scope="col" className="pb-2 font-normal">W / L / D</th>
              </tr>
            </thead>
            <tbody>
              <Row label="Rapid" rec={chess.rapid} />
              <Row label="Blitz" rec={chess.blitz} />
              <Row label="Bullet" rec={chess.bullet} />
            </tbody>
          </table>
          <a
            href={CHESS_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-felt-800 px-5 py-2.5 font-medium text-chalk hover:bg-felt-700"
          >
            Challenge me on chess.com
          </a>
        </div>

        <figure className="flex flex-col gap-5 lg:pt-10">
          <Ink sketch={knight} className="h-40 w-32 text-chalk" strokeWidth={1.4} />
          <blockquote className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.2rem)] leading-snug text-chalk">
            “You must take your opponent into a deep dark forest where 2 + 2 = 5, and the path leading out is only wide
            enough for one.”
          </blockquote>
          <figcaption className="text-chalk-dim">
            Attributed to Mikhail Tal, the Magician from Riga. <span className="font-hand text-lg text-brass-300">my favorite player.</span>
          </figcaption>
        </figure>
      </section>

      <section id="pickleball" aria-labelledby="pb-h" className="mx-auto mt-28 grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <h2 id="pb-h" className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none">Pickleball</h2>
          <p className="mt-4 max-w-[44ch] text-lg text-chalk/90">
            Intermediate. The game is mostly decided in the hatched zone: the kitchen, where you can&apos;t volley.
          </p>
        </div>
        <figure>
          <Ink sketch={court} title="Pickleball court seen from above, with the non-volley kitchen zones hatched" className="w-full text-chalk" strokeWidth={1.3} />
          <figcaption className="mt-2 flex justify-between font-hand text-lg text-brass-300">
            <span>baseline</span>
            <span>kitchen · net · kitchen</span>
            <span>baseline</span>
          </figcaption>
        </figure>
      </section>
    </>
  );
}
