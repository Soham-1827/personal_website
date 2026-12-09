/** The name printed into the felt, the way a card room prints its own. */
export function ArcName({ name }: { name: string }) {
  return (
    <h1 className="w-full">
      <span className="sr-only">{name}</span>
      <svg viewBox="0 0 640 190" className="w-full overflow-visible" aria-hidden="true" focusable="false">
        <path id="felt-arc" d="M40 178Q320 8 600 178" fill="none" />
        <text
          className="fill-chalk font-display"
          style={{ fontSize: 76, letterSpacing: "0.01em" }}
          textAnchor="middle"
        >
          <textPath href="#felt-arc" startOffset="50%">
            {name}
          </textPath>
        </text>
      </svg>
    </h1>
  );
}
