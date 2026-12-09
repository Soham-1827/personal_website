import { profile } from "@/data/profile";
import { CHESS_PROFILE_URL } from "@/lib/chesscom";
import { Ink } from "@/components/ink/Ink";
import { record } from "@/components/ink/sketches";
import { NoteForm } from "./NoteForm";

const links = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "chess.com", href: CHESS_PROFILE_URL },
  { label: profile.email, href: profile.links.email },
];

/** The bar at the back of the room: contact, links, what's playing. */
export function Bar() {
  return (
    <footer id="bar" className="relative mt-24 border-t-[10px] border-rail-800 bg-walnut text-card">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-8">
          <h2 className="font-display text-[clamp(2.2rem,1.6rem+2.5vw,3.5rem)] leading-none">The bar</h2>
          <p className="max-w-[42ch] text-card/85">
            Recruiting, collaborating, or just want to argue about the Monty Hall problem? Pull up a stool.
          </p>
          <ul className="grid gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("mailto") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="underline decoration-brass-400/60 hover:text-brass-300 hover:decoration-brass-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 text-card/85">
            <Ink sketch={record} className="h-16 w-20 shrink-0 text-brass-300" animate={false} strokeWidth={1.4} />
            <p className="font-hand text-lg leading-snug">
              On the speakers: {profile.music}
            </p>
          </div>
        </div>
        <NoteForm />
      </div>
      <p className="border-t border-card/10 py-5 text-center text-sm text-card/70">
        © {new Date().getFullYear()} {profile.name}. Drawn by hand, dealt in Next.js.
      </p>
    </footer>
  );
}
