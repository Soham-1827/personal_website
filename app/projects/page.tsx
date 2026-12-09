import type { Metadata } from "next";
import { royalFlush, sidePots } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { RoomHeader } from "@/components/room/RoomHeader";

export const metadata: Metadata = { title: "Projects", description: "Soham Choulwar's best five projects, dealt as a royal flush." };

const TILTS = [-3, 0.5, 3, -1.5, 2];

export default function ProjectsPage() {
  return (
    <>
      <RoomHeader title="Projects" note="A K Q J 10, all clubs. the only hand that can't lose.">
        My best five, dealt as a royal flush. Turn a card over for the details and links.
      </RoomHeader>

      <section aria-label="The royal flush" className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {royalFlush.map((p, i) => (
            <li key={p.id} className={`mx-auto w-full max-w-[22rem] ${i === 3 ? "lg:col-start-1 lg:translate-x-1/2" : ""} ${i === 4 ? "lg:translate-x-1/2" : ""}`}>
              <ProjectCard project={p} tilt={TILTS[i]} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="side-pots" className="mx-auto mt-28 max-w-[1240px] px-4 sm:px-6">
        <h2 id="side-pots" className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none">Side pots</h2>
        <p className="mt-3 text-chalk-dim">Smaller bets, still worth a look.</p>
        <ul className="mt-8 divide-y divide-chalk/15 border-y border-chalk/15">
          {sidePots.map((p) => (
            <li key={p.id} className="grid gap-1 py-5 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline md:gap-8">
              <h3 className="font-display text-xl text-chalk">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="hover:text-brass-300">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
                {p.status && <span className="ml-3 font-hand text-base text-brass-300">{p.status}</span>}
              </h3>
              <p className="text-chalk/85">{p.line}</p>
              <p className="text-sm text-chalk-dim">{p.stack}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
