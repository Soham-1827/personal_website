"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { profile, rooms } from "@/data/profile";

export function DealerButton({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-7 w-7 place-items-center rounded-full border border-card-shade bg-card font-display text-[0.8rem] leading-none text-ink shadow-[0_2px_3px_oklch(0.1_0.03_25/0.6)] ${className}`}
    >
      D
    </span>
  );
}

/** The padded table rail. The dealer button sits beside the room you are in. */
export function Rail() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 border-b border-rail-900 bg-rail-800 shadow-[0_8px_18px_-8px_oklch(0.08_0.04_25/0.9)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-1.5 border-b border-dashed border-rail-700/90"
      />
      <div className="mx-auto flex max-w-[1240px] flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-2.5">
        <Link href="/" className="font-display text-lg leading-none text-card hover:text-brass-300">
          {profile.name}
        </Link>
        <nav aria-label="Rooms" className="-mx-1 overflow-x-auto">
          <ul className="flex items-center gap-1 px-1">
            {rooms.map((room) => {
              const active = room.href === "/" ? pathname === "/" : pathname.startsWith(room.href);
              return (
                <li key={room.href} className="relative">
                  <Link
                    href={room.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-2 rounded-md px-3 py-2 text-[0.95rem] transition-colors duration-200 ${
                      active ? "text-brass-300" : "text-card/80 hover:bg-rail-700/60 hover:text-card"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dealer-button"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                        className="-ml-1"
                      >
                        <DealerButton className="h-6 w-6 text-[0.7rem]" />
                      </motion.span>
                    )}
                    {room.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
