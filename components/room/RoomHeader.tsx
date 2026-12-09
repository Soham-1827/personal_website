import type { ReactNode } from "react";

type Props = { title: string; children?: ReactNode; note?: string };

/** The opening of every room after the Lobby: a big name and one plain line. */
export function RoomHeader({ title, children, note }: Props) {
  return (
    <header className="mx-auto max-w-[1240px] px-4 pb-10 pt-14 sm:px-6 sm:pt-20">
      <h1 className="font-display text-[clamp(3rem,2rem+5vw,6rem)] leading-[0.95] tracking-[-0.01em] text-chalk">{title}</h1>
      {children && <p className="mt-5 max-w-[60ch] text-lg text-chalk-dim">{children}</p>}
      {note && <p className="mt-3 font-hand text-xl text-brass-300 -rotate-1">{note}</p>}
    </header>
  );
}
