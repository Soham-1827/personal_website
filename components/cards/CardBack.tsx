/** The house card back: oxblood lattice, ivory border, monogram medallion. */
export function CardBack({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[7%/5%] border border-card-shade bg-card p-[6%] shadow-[var(--shadow-card)] ${className}`}
      aria-hidden="true"
    >
      <div
        className="relative h-full w-full rounded-[5%/3.5%] bg-rail-700"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(0.9 0.03 85 / 0.55) 0 1px, transparent 1px 9px), repeating-linear-gradient(-45deg, oklch(0.9 0.03 85 / 0.55) 0 1px, transparent 1px 9px)",
        }}
      >
        <div className="absolute inset-[22%_16%] grid place-items-center rounded-full border-2 border-card/80 bg-rail-800">
          <span className="font-display text-[clamp(1rem,2.4vw,1.6rem)] leading-none text-card">SC</span>
        </div>
      </div>
    </div>
  );
}
