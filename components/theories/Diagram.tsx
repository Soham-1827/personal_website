import type { Paradox } from "@/data/paradoxes";

const cell = "border border-chalk/30 px-3 py-2 text-center tabular";

/** Small chalk diagrams; tables where the idea is numbers. */
export function Diagram({ kind }: { kind: Paradox["diagram"] }) {
  switch (kind) {
    case "stag":
      return (
        <table className="text-sm">
          <caption className="mb-1 text-left font-hand text-chalk-dim">payoffs (me, you)</caption>
          <thead>
            <tr><td /><th scope="col" className="px-3 pb-1 font-hand font-normal">you: stag</th><th scope="col" className="px-3 pb-1 font-hand font-normal">you: hare</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row" className="pr-3 text-right font-hand font-normal">me: stag</th><td className={cell}>4, 4</td><td className={cell}>0, 3</td></tr>
            <tr><th scope="row" className="pr-3 text-right font-hand font-normal">me: hare</th><td className={cell}>3, 0</td><td className={cell}>3, 3</td></tr>
          </tbody>
        </table>
      );
    case "simpson":
      return (
        <table className="text-sm">
          <caption className="mb-1 text-left font-hand text-chalk-dim">success rate</caption>
          <thead>
            <tr><td /><th scope="col" className="px-3 pb-1 font-hand font-normal">A</th><th scope="col" className="px-3 pb-1 font-hand font-normal">B</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row" className="pr-3 text-right font-hand font-normal">small</th><td className={`${cell} text-brass-300`}>93%</td><td className={cell}>87%</td></tr>
            <tr><th scope="row" className="pr-3 text-right font-hand font-normal">large</th><td className={`${cell} text-brass-300`}>73%</td><td className={cell}>69%</td></tr>
            <tr><th scope="row" className="pr-3 text-right font-hand font-normal">all</th><td className={cell}>78%</td><td className={`${cell} text-brass-300`}>83%</td></tr>
          </tbody>
        </table>
      );
    case "petersburg":
      return (
        <table className="text-sm">
          <caption className="mb-1 text-left font-hand text-chalk-dim">first heads on flip…</caption>
          <tbody>
            {[1, 2, 3, 4].map((k) => (
              <tr key={k}><th scope="row" className="pr-3 text-right font-hand font-normal">{k}</th><td className={cell}>${2 ** k}</td><td className={cell}>1/{2 ** k}</td><td className={cell}>+$1</td></tr>
            ))}
            <tr><th scope="row" className="pr-3 text-right font-hand font-normal">…</th><td className={cell} colSpan={3}>forever</td></tr>
          </tbody>
        </table>
      );
    case "braess":
      return (
        <svg viewBox="0 0 260 130" className="w-full max-w-[18rem]" role="img" aria-label="Two routes from start to end through A and B, each with one congestion road and one 45-minute road, plus a new free link from A to B">
          <g className="stroke-chalk" fill="none" strokeWidth="1.6" strokeLinecap="round">
            <path d="M20 65L130 15L240 65" /><path d="M20 65L130 115L240 65" />
            <path d="M130 15L130 115" className="stroke-brass-300" strokeDasharray="5 5" />
          </g>
          <g className="fill-chalk font-hand text-[11px]">
            <text x="4" y="69">start</text><text x="226" y="58">end</text>
            <text x="124" y="10">A</text><text x="124" y="128">B</text>
            <text x="40" y="30">T/100</text><text x="190" y="30">45</text>
            <text x="50" y="112">45</text><text x="180" y="112">T/100</text>
            <text x="136" y="68" className="fill-brass-300">0 min</text>
          </g>
        </svg>
      );
    case "newcomb":
      return (
        <svg viewBox="0 0 240 110" className="w-full max-w-[16rem]" role="img" aria-label="A clear box with $1,000 and a closed box that may hold $1,000,000">
          <g className="stroke-chalk" fill="none" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M20 40L100 40L100 100L20 100Z" /><path d="M20 40L36 26L116 26L100 40" /><path d="M116 26L116 86L100 100" />
            <path d="M140 40L220 40L220 100L140 100Z" /><path d="M140 40L156 26L236 26L220 40" /><path d="M236 26L236 86L220 100" />
            <path d="M146 46L214 94M146 58L202 98M158 44L214 82" className="opacity-50" />
          </g>
          <g className="fill-chalk font-hand text-[12px]">
            <text x="38" y="75">$1,000</text><text x="168" y="20" className="fill-brass-300">$1M?</text>
          </g>
        </svg>
      );
    default:
      return null;
  }
}
