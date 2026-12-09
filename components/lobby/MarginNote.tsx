import Link from "next/link";
import { Ink } from "@/components/ink/Ink";
import type { Sketch } from "@/components/ink/sketches";

type Props = { sketch: Sketch; note: string; sub?: string; href: string; delay?: number; tilt?: number };

/** An ink sketch in the margin of the table with a handwritten note. Each one leads somewhere. */
export function MarginNote({ sketch, note, sub, href, delay = 0, tilt = 0 }: Props) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-1 rounded-lg p-2 text-chalk transition-colors duration-200 hover:text-brass-300"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <Ink sketch={sketch} className="h-auto w-[7.5rem] opacity-90 group-hover:opacity-100" delay={delay} strokeWidth={1.5} />
      <span className="font-hand text-[1.15rem] leading-snug">{note}</span>
      {sub && <span className="text-sm text-chalk-dim group-hover:text-brass-300/80">{sub}</span>}
    </Link>
  );
}
