import { PlayingCard } from "@/components/cards/PlayingCard";
import type { PokerStory } from "@/data/poker";

/** One remembered hand, laid out on a strip of felt: board in the middle, hole cards beside the names. */
export function PokerHand({ story }: { story: PokerStory }) {
  const lost = story.verdict === "lost";
  return (
    <article className="rounded-[2rem] border-[10px] border-rail-800 bg-felt-700 p-6 shadow-[inset_0_6px_24px_oklch(0.12_0.04_160/0.7)] sm:p-8" style={{ backgroundImage: "var(--felt-nap)" }}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-none text-chalk">{story.title}</h3>
        <span className={`font-hand text-xl ${lost ? "text-card-red brightness-150" : "text-brass-300"}`}>{lost ? "lost" : "won"}</span>
      </div>
      <p className="mt-3 max-w-[52ch] text-chalk/90">{story.story}</p>

      <div className="mt-6">
        <p className="mb-2 text-sm text-chalk-dim">The board</p>
        <div className="flex flex-wrap gap-2">
          {story.board.map((c) => (
            <PlayingCard key={c} code={c} />
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-x-10 gap-y-5">
        {story.players.map((p) => (
          <div key={p.name}>
            <p className="mb-2 text-sm text-chalk-dim">
              {p.name}: <span className="font-hand text-lg text-chalk">{p.made}</span>
            </p>
            <div className="flex gap-2">
              {p.hole.map((c) => (
                <PlayingCard key={c} code={c} highlight={p.name === "Me"} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 font-hand text-xl text-brass-300 -rotate-1">{story.note}</p>
    </article>
  );
}
