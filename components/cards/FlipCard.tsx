"use client";

import type { ReactNode } from "react";

type Props = {
  flipped: boolean;
  front: ReactNode;
  back: ReactNode;
  className?: string;
};

/**
 * Two faces on one card. Only the visible face is exposed to assistive tech
 * and the keyboard; the hidden face is inert.
 */
export function FlipCard({ flipped, front, back, className = "" }: Props) {
  return (
    <div className={`flip-scene ${className}`}>
      <div className="flip-card h-full w-full" data-flipped={flipped}>
        <div className="flip-face" inert={flipped} aria-hidden={flipped}>
          {front}
        </div>
        <div className="flip-face flip-face-back" inert={!flipped} aria-hidden={!flipped}>
          {back}
        </div>
      </div>
    </div>
  );
}
