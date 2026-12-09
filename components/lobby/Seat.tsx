import Link from "next/link";
import { Ink } from "@/components/ink/Ink";
import type { Sketch } from "@/components/ink/sketches";

type Props = { href: string; label: string; detail: string; sketch: Sketch; className?: string };

/** A seat placard on the table rail. Each one is a room. */
export function Seat({ href, label, detail, sketch, className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`group flex min-w-[9.5rem] items-center gap-3 rounded-xl border-2 border-brass-600 bg-walnut px-3.5 py-2.5 text-card shadow-[0_3px_0_oklch(0.16_0.03_55),0_12px_22px_-10px_oklch(0.05_0.03_55/0.9)] transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-brass-400 hover:shadow-[0_5px_0_oklch(0.16_0.03_55),0_18px_28px_-10px_oklch(0.05_0.03_55/0.9)] focus-visible:-translate-y-1 ${className}`}
    >
      <Ink sketch={sketch} className="h-11 w-12 shrink-0 text-brass-300" animate={false} strokeWidth={2.2} />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-xl">{label}</span>
        <span className="text-[0.8rem] text-card/75 group-hover:text-card/90">{detail}</span>
      </span>
    </Link>
  );
}
