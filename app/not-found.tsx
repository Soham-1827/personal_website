import Link from "next/link";
import { CardBack } from "@/components/cards/CardBack";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-col items-center px-4 py-24 text-center">
      <div className="aspect-[5/7] w-32 -rotate-6">
        <CardBack />
      </div>
      <h1 className="mt-10 font-display text-[clamp(3rem,2rem+4vw,5rem)] leading-none">Misdeal.</h1>
      <p className="mt-4 max-w-[40ch] text-lg text-chalk-dim">That page isn&apos;t in the deck. Let&apos;s reshuffle.</p>
      <Link href="/" className="mt-8 rounded-full bg-card px-6 py-3 font-medium text-ink">
        Back to the Lobby
      </Link>
    </section>
  );
}
