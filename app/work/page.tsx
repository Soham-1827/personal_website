import type { Metadata } from "next";
import { jobs, skills } from "@/data/experience";
import { profile } from "@/data/profile";
import { ChessGame } from "@/components/work/ChessGame";
import { RoomHeader } from "@/components/room/RoomHeader";

export const metadata: Metadata = { title: "Work", description: "Soham Choulwar's experience: Qualcomm, Walnutech, ASU CodeLab, Bayer, V2Stech." };

export default function WorkPage() {
  const edu = profile.education;
  return (
    <>
      <RoomHeader title="Work" note="five moves in. no blunders yet.">
        Five jobs, played in order as an opening. Latest: AI engineering at Qualcomm, building coding-agent harnesses
        for 200+ engineers.
      </RoomHeader>

      <ChessGame jobs={jobs} />

      <section id="education" aria-labelledby="edu-h" className="mx-auto mt-24 max-w-[1240px] px-4 sm:px-6">
        <div className="-rotate-[0.4deg] rounded-sm bg-card p-8 text-ink shadow-[var(--shadow-lift)] sm:p-12">
          <h2 id="edu-h" className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none">The board I learn on</h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xl font-semibold">{edu.school}</p>
              <p className="mt-1 text-ink-soft">{edu.degree}</p>
              <p className="mt-1 text-ink-soft">
                {edu.place} · Graduating {edu.graduation} · GPA <span className="tabular">{edu.gpa}</span>
              </p>
              <p className="mt-4 font-hand text-xl text-card-red">{edu.honors.join(" · ")}</p>
            </div>
            <div>
              <h3 className="font-hand text-xl text-ink-soft">Coursework</h3>
              <p className="mt-2 leading-relaxed">{edu.coursework.join(", ")}.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-h" className="mx-auto mt-24 max-w-[1240px] px-4 sm:px-6">
        <h2 id="skills-h" className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none">Pieces I play with</h2>
        <dl className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="border-t border-chalk/15 pt-4">
              <dt className="font-hand text-xl text-brass-300">{s.group}</dt>
              <dd className="mt-1 text-chalk/90">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
