import type { Metadata } from "next";
import { paradoxes } from "@/data/paradoxes";
import { Birthday } from "@/components/theories/Birthday";
import { Diagram } from "@/components/theories/Diagram";
import { MontyHall } from "@/components/theories/MontyHall";
import { RoomHeader } from "@/components/room/RoomHeader";

export const metadata: Metadata = { title: "Theories", description: "Paradoxes Soham can't stop thinking about, two of them playable." };

export default function TheoriesPage() {
  return (
    <>
      <RoomHeader title="Theories" note="the ones that broke my intuition first.">
        Paradoxes and strange results I keep coming back to. Two of them you can play.
      </RoomHeader>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="rounded-md border-8 border-walnut bg-slate p-3.5 sm:border-[12px] shadow-[inset_0_0_60px_oklch(0.12_0.02_175/0.8),var(--shadow-lift)] sm:p-10 lg:p-14" style={{ backgroundImage: "var(--felt-nap)" }}>
          <section aria-labelledby="monty-h">
            <h2 id="monty-h" className="font-display text-[clamp(2.2rem,1.6rem+2.5vw,3.75rem)] leading-none text-chalk">The Monty Hall problem</h2>
            <p className="mt-3 max-w-[60ch] text-lg text-chalk/85">
              It wrecked professional mathematicians in 1990. Here it is with cards instead of doors.
            </p>
            <div className="mt-10">
              <MontyHall />
            </div>
          </section>

          <hr className="my-14 border-dashed border-chalk/20" />

          <section aria-labelledby="bday-h" className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <h2 id="bday-h" className="font-display text-[clamp(1.8rem,1.4rem+1.6vw,2.75rem)] leading-tight text-chalk">The birthday paradox</h2>
              <p className="mt-3 max-w-[48ch] text-chalk/85">
                How many people before two share a birthday? Not 183. Every new person can match everyone already there, and
                the pairs pile up fast.
              </p>
            </div>
            <Birthday />
          </section>

          <hr className="my-14 border-dashed border-chalk/20" />

          <div className="columns-1 gap-12 md:columns-2">
            {paradoxes.map((p) => (
              <article key={p.id} id={p.id} className="mb-12 break-inside-avoid">
                <h2 className="font-display text-[1.75rem] leading-tight text-chalk">{p.name}</h2>
                <p className="mt-2 font-hand text-xl leading-snug text-brass-300">{p.hook}</p>
                <div className="mt-4 text-chalk">
                  <Diagram kind={p.diagram} />
                </div>
                {p.body.map((b) => (
                  <p key={b} className="mt-3 max-w-[56ch] text-chalk/85">{b}</p>
                ))}
                {p.aside && <p className="mt-3 border-t border-dashed border-chalk/25 pt-3 font-hand text-lg text-chalk">{p.aside}</p>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
