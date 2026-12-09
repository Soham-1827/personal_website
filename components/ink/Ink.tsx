import type { CSSProperties } from "react";
import type { Sketch } from "./sketches";

type Props = {
  sketch: Sketch;
  className?: string;
  /** Accessible name. Omit for decorative drawings. */
  title?: string;
  strokeWidth?: number;
  /** Seconds before the first stroke starts drawing. */
  delay?: number;
  animate?: boolean;
};

/** A pen-and-ink line drawing. Strokes draw themselves on once. */
export function Ink({ sketch, className = "", title, strokeWidth = 1.6, delay = 0, animate = true }: Props) {
  const step = Math.min(0.08, 1.2 / Math.max(sketch.paths.length, 1));
  return (
    <svg
      viewBox={sketch.viewBox}
      className={`${animate ? "ink-draw" : ""} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {sketch.paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          style={{ "--ink-delay": `${delay + i * step}s` } as CSSProperties}
        />
      ))}
    </svg>
  );
}
