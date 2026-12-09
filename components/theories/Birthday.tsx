"use client";

import { useId, useState } from "react";
import { sharedBirthdayProbability } from "@/lib/birthday";

/** Drag the room size; watch the odds of a shared birthday climb far faster than intuition says. */
export function Birthday() {
  const [n, setN] = useState(23);
  const id = useId();
  const p = sharedBirthdayProbability(n);
  return (
    <div>
      <label htmlFor={id} className="block text-chalk/90">
        People in the room: <span className="tabular font-display text-2xl text-chalk">{n}</span>
      </label>
      <input
        id={id}
        type="range"
        min={2}
        max={80}
        value={n}
        onChange={(e) => setN(Number(e.target.value))}
        className="mt-3 w-full accent-[var(--color-brass-400)]"
      />
      <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-felt-950/70" aria-hidden="true">
        <div className="h-full origin-left bg-chalk transition-transform duration-300" style={{ transform: `scaleX(${p})` }} />
      </div>
      <p className="mt-3" aria-live="polite">
        Chance two share a birthday: <span className="tabular font-display text-3xl text-chalk">{(p * 100).toFixed(1)}%</span>
      </p>
      <p className="mt-2 font-hand text-lg text-brass-300">
        {n === 23 ? "23 people: already a coin flip." : n >= 57 ? "past 57 it's over 99%." : "try 23."}
      </p>
    </div>
  );
}
