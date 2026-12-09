"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { positionsAfter, type Move } from "@/lib/chess";
import type { Job } from "@/data/experience";
import { ChessBoard } from "./ChessBoard";

/** Each job is a move. Scroll or pick a move and the board follows. */
export function ChessGame({ jobs }: { jobs: readonly Job[] }) {
  const [active, setActive] = useState(jobs.length - 1);
  const reduceMotion = useReducedMotion() ?? false;
  const refs = useRef<(HTMLElement | null)[]>([]);

  // White's move for job i is ply 2i+1 in the position list.
  const positions = useMemo(() => {
    const plies: Move[] = jobs.flatMap((j) => (j.reply ? [j.move, j.reply.move] : [j.move]));
    return positionsAfter(plies);
  }, [jobs]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(Number((hit.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const job = jobs[active];
  const board = positions[active * 2 + 1];

  return (
    <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <ChessBoard
          board={board}
          lastMove={job.move}
          reduceMotion={reduceMotion}
          label={`Chessboard after ${active + 1}. ${job.notation}, the move for ${job.org}`}
        />
        <p className="mt-4 font-hand text-xl text-brass-300">
          {active + 1}. {job.notation}
          {job.annotation ?? ""} <span className="text-chalk-dim">· {job.org}</span>
        </p>
        <p className="mt-1 text-sm text-chalk-dim">The Italian Game, one job per move. Black&apos;s replies in grey.</p>
      </div>

      <ol className="flex flex-col gap-6">
        {jobs.map((j, i) => (
          <li
            key={j.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
          >
            <article
              className={`rounded-lg border p-6 transition-[background-color,border-color] duration-300 sm:p-8 ${
                i === active ? "border-brass-400/60 bg-felt-800/70" : "border-chalk/10 bg-felt-900/40"
              }`}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                className="flex items-baseline gap-3 text-left font-hand text-2xl text-brass-300 hover:text-brass-400"
                aria-label={`Show move ${i + 1}, ${j.notation}, on the board`}
              >
                <span className="tabular">{i + 1}.</span>
                <span>
                  {j.notation}
                  {j.annotation ?? ""}
                </span>
                {j.reply && <span className="text-chalk-dim/80">{j.reply.notation}</span>}
              </button>
              <h2 className="mt-3 font-display text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] leading-tight text-chalk">{j.org}</h2>
              <p className="mt-1 text-chalk-dim">
                {j.role} · {j.place} · <span className="tabular">{j.dates}</span>
              </p>
              <ul className="mt-4 grid gap-2.5 text-chalk/90">
                {j.points.map((p) => (
                  <li key={p} className="pl-4 -indent-4 before:mr-2 before:text-brass-400 before:content-['–']">
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
