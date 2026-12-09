import Link from "next/link";
import { profile } from "@/data/profile";
import { fetchChessStats } from "@/lib/chesscom";
import { Ink } from "@/components/ink/Ink";
import { books, cardFan, chips, knight, lamp, laptop, napkin, paddle, question, record } from "@/components/ink/sketches";
import { ArcName } from "@/components/lobby/ArcName";
import { HoleCards } from "@/components/lobby/HoleCards";
import { MarginNote } from "@/components/lobby/MarginNote";
import { Seat } from "@/components/lobby/Seat";
import { DealerButton } from "@/components/room/Rail";

const seats = [
  { href: "/work", label: "Work", detail: "five jobs, one chess game", sketch: knight, pos: "lg:left-[13%] lg:top-[-4%]" },
  { href: "/projects", label: "Projects", detail: "a royal flush of builds", sketch: cardFan, pos: "lg:right-[13%] lg:top-[-4%]" },
  { href: "/games", label: "Games", detail: "poker, chess, pickleball", sketch: paddle, pos: "lg:left-[-6%] lg:top-[44%]" },
  { href: "/theories", label: "Theories", detail: "paradoxes I can't let go", sketch: question, pos: "lg:right-[-6%] lg:top-[44%]" },
  { href: "#bar", label: "Leave a note", detail: "the bar's open", sketch: napkin, pos: "lg:left-1/2 lg:-translate-x-1/2 lg:bottom-[-7%]" },
] as const;

export default async function Lobby() {
  const chess = await fetchChessStats();
  const rapid = chess.rapid?.current;

  const left = [
    { sketch: laptop, note: "AI engineering at Qualcomm this summer", sub: "before that: Walnutech, Bayer", href: "/work", tilt: -2 },
    { sketch: books, note: "BS + MS, Computer Science", sub: "Arizona State, class of '27", href: "/work#education", tilt: 1.5 },
    { sketch: record, note: "Atif Aslam on repeat", sub: "Bollywood, always", href: "#bar", tilt: -1 },
  ];
  const right = [
    { sketch: chips, note: "Texas hold'em", sub: "ask me about the bad beat", href: "/games#poker", tilt: 2 },
    { sketch: knight, note: rapid ? `${rapid} rapid on chess.com` : "chess, most nights", sub: "Tal is my guy", href: "/games#chess", tilt: -1.5 },
    { sketch: paddle, note: "pickleball, intermediate", sub: "see the court", href: "/games#pickleball", tilt: 1 },
  ];

  return (
    <>
      <section aria-label="The table" className="mx-auto max-w-[1440px] px-4 pb-8 pt-6 sm:px-6 lg:pt-10">
        <div className="grid items-center gap-6 lg:grid-cols-[11rem_1fr_11rem] xl:grid-cols-[13rem_1fr_13rem]">
          <div className="hidden flex-col gap-8 lg:flex">
            {left.map((n, i) => (
              <MarginNote key={n.note} {...n} delay={0.6 + i * 0.25} />
            ))}
          </div>

          {/* The table */}
          <div className="relative mx-auto w-full max-w-[920px]">
            <Ink sketch={lamp} className="absolute left-1/2 top-[-1.5rem] z-10 hidden w-28 -translate-x-1/2 text-brass-300/80 lg:block" delay={0.2} />
            <div className="relative rounded-[2.5rem] border-[14px] border-rail-800 bg-felt-700 shadow-[inset_0_0_0_2px_oklch(0.42_0.1_25),inset_0_10px_40px_oklch(0.12_0.04_160/0.75),0_24px_50px_-20px_oklch(0.06_0.03_160/0.9)] lg:aspect-[1.72/1] lg:rounded-[50%] lg:border-[22px]">
              {/* Lamp pool and the printed betting line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit]"
                style={{
                  backgroundImage:
                    "var(--felt-nap), radial-gradient(ellipse 60% 55% at 50% 38%, oklch(0.5 0.085 150 / 0.75), transparent 72%)",
                }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-[9%_7%] hidden rounded-[50%] border border-dashed border-chalk/25 lg:block" />

              <div className="relative flex flex-col items-center px-4 pb-6 pt-8 lg:absolute lg:inset-0 lg:justify-center lg:px-[14%] lg:pb-[7%] lg:pt-[2%]">
                <div className="w-full max-w-[34rem]">
                  <ArcName name={profile.name} />
                </div>
                <p className="-mt-1 rounded-full border border-chalk/40 px-5 py-1.5 text-center text-[0.95rem] text-chalk sm:text-base">
                  {profile.shortLine}
                </p>
                <div className="mt-4 flex items-end gap-3">
                  <HoleCards />
                  <DealerButton className="mb-[4.5rem] h-9 w-9 text-sm" />
                </div>
              </div>
            </div>

            {/* Seats on the rail. On small screens they line up under the table. */}
            <nav aria-label="Seats at the table" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-0 lg:block">
              {seats.map((s) => (
                <Seat key={s.href} {...s} className={`lg:absolute ${s.pos}`} />
              ))}
            </nav>
          </div>

          <div className="hidden flex-col gap-8 lg:flex">
            {right.map((n, i) => (
              <MarginNote key={n.note} {...n} delay={0.7 + i * 0.25} />
            ))}
          </div>
        </div>

        {/* Margin notes on small screens */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:hidden">
          {[...left, ...right].map((n) => (
            <MarginNote key={n.note} {...n} tilt={0} />
          ))}
        </div>
      </section>

      <section aria-labelledby="tonight" className="mx-auto mt-20 grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:mt-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <h2 id="tonight" className="font-display text-[clamp(2.4rem,1.6rem+3vw,4.25rem)] leading-[1.02] text-chalk">
          Tonight at the table
        </h2>
        <div className="flex max-w-[64ch] flex-col gap-5 text-lg text-chalk/90">
          <p>
            I&apos;m Soham. I build AI systems people actually use: coding-agent harnesses at Qualcomm that turned a
            30-minute analytics job into a one-minute question, an MCP server at Bayer used by 1,500 colleagues, and an
            agentic scholarship matcher at Walnutech.
          </p>
          <p>
            I&apos;m finishing a BS + MS in Computer Science at Arizona State (May 2027). Away from the keyboard: hold&apos;em,
            chess (Tal is my favorite player), pickleball, and whichever paradox I can&apos;t stop thinking about this week.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/work"
              className="rounded-full bg-card px-6 py-3 font-medium text-ink shadow-[0_2px_0_oklch(0.78_0.03_82),0_10px_20px_-8px_oklch(0.06_0.03_160/0.9)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              See the work
            </Link>
            <Link href="/projects" className="text-chalk underline decoration-chalk/40 hover:text-brass-300 hover:decoration-brass-300">
              Or flip through the projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
