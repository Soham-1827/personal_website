"use client";

import { useState } from "react";
import { FlipCard } from "@/components/cards/FlipCard";
import { Suit } from "@/components/cards/Suit";
import { Ink } from "@/components/ink/Ink";
import { appWindow, lantern, openBox, screenPlay, trophy, type Sketch } from "@/components/ink/sketches";
import type { Project } from "@/data/projects";

const SKETCH: Record<Project["sketch"], Sketch> = { eye: screenPlay, lantern, box: openBox, window: appWindow, trophy };

function Corners({ rank }: { rank: string }) {
  return (
    <>
      <span className="absolute left-3 top-3 flex flex-col items-center font-display text-2xl leading-none text-ink">
        {rank}
        <Suit suit="c" className="mt-1 h-4 w-4" />
      </span>
      <span className="absolute bottom-3 right-3 flex rotate-180 flex-col items-center font-display text-2xl leading-none text-ink">
        {rank}
        <Suit suit="c" className="mt-1 h-4 w-4" />
      </span>
    </>
  );
}

/** A project as a playing card: the pitch on the face, the details on the reverse. */
export function ProjectCard({ project, tilt = 0 }: { project: Project; tilt?: number }) {
  const [flipped, setFlipped] = useState(false);
  const face = "relative flex h-full w-full flex-col rounded-[1.1rem] border border-card-shade bg-card text-ink shadow-[var(--shadow-card)]";

  const front = (
    <div className={`${face} px-12 pb-14 pt-6`}>
      <Corners rank={project.rank} />
      <Ink sketch={SKETCH[project.sketch]} className="mx-auto h-24 w-28 text-ink" animate={false} strokeWidth={1.6} />
      <h2 className="mt-3 font-display text-[1.65rem] leading-[1.05]">{project.title}</h2>
      <p className="mt-2 text-[0.97rem] leading-snug text-ink-soft">{project.hook}</p>
      <p className="mt-auto pt-3 text-sm text-ink-soft">
        {project.stack.join(" · ")} · <span className="tabular">{project.when}</span>
      </p>
      <button
        type="button"
        onClick={() => setFlipped(true)}
        className="mt-3 self-start rounded-full border border-ink/30 px-4 py-1.5 text-sm font-medium hover:border-card-red hover:text-card-red"
      >
        Turn over for details
      </button>
    </div>
  );

  const back = (
    <div className={`${face} bg-[oklch(0.93_0.03_84)] px-7 py-6`}>
      <h2 className="font-display text-xl leading-tight">{project.title}</h2>
      <ul className="mt-3 grid gap-2 text-[0.93rem] leading-snug">
        {project.points.map((p) => (
          <li key={p} className="pl-3.5 -indent-3.5 before:mr-1.5 before:text-card-red before:content-['♣']">
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
        {project.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-card-red underline decoration-card-red/40 hover:decoration-card-red"
          >
            {l.label}
          </a>
        ))}
        {project.links.length === 0 && <span className="text-sm text-ink-soft">Code private; happy to walk through it.</span>}
        <button
          type="button"
          onClick={() => setFlipped(false)}
          className="ml-auto rounded-full border border-ink/30 px-4 py-1.5 text-sm font-medium hover:border-ink"
        >
          Turn back
        </button>
      </div>
    </div>
  );

  return (
    <div className="transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-2" style={{ rotate: `${tilt}deg` }}>
      <FlipCard flipped={flipped} front={front} back={back} className="aspect-[5/7] w-full" />
    </div>
  );
}
