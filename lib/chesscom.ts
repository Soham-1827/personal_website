export type ChessRecord = Readonly<{ current: number; best: number | null; win: number; loss: number; draw: number }>;
export type ChessStats = Readonly<{
  rapid: ChessRecord | null;
  blitz: ChessRecord | null;
  bullet: ChessRecord | null;
  live: boolean;
}>;

export const CHESS_USERNAME = "bakchodbunty1827";
export const CHESS_PROFILE_URL = `https://www.chess.com/member/${CHESS_USERNAME}`;

/** Shown when chess.com is unreachable: the rating Soham quoted in December 2026. */
export const FALLBACK_STATS: ChessStats = {
  rapid: { current: 1625, best: null, win: 0, loss: 0, draw: 0 },
  blitz: null,
  bullet: null,
  live: false,
};

const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

function parseRecord(raw: unknown): ChessRecord | null | undefined {
  if (raw === undefined) return null;
  if (typeof raw !== "object" || raw === null) return undefined;
  const r = raw as { last?: { rating?: unknown }; best?: { rating?: unknown }; record?: Record<string, unknown> };
  const current = r.last?.rating;
  if (!isNum(current)) return undefined;
  const best = r.best?.rating;
  const rec = r.record ?? {};
  return {
    current,
    best: isNum(best) ? best : null,
    win: isNum(rec.win) ? rec.win : 0,
    loss: isNum(rec.loss) ? rec.loss : 0,
    draw: isNum(rec.draw) ? rec.draw : 0,
  };
}

export function parseChessStats(payload: unknown): ChessStats {
  if (typeof payload !== "object" || payload === null) return FALLBACK_STATS;
  const p = payload as Record<string, unknown>;
  const rapid = parseRecord(p.chess_rapid);
  const blitz = parseRecord(p.chess_blitz);
  const bullet = parseRecord(p.chess_bullet);
  if (rapid === undefined || blitz === undefined || bullet === undefined || rapid === null) return FALLBACK_STATS;
  return { rapid, blitz, bullet, live: true };
}

/** Server-only: fetch public stats, cached for six hours, never throws. */
export async function fetchChessStats(): Promise<ChessStats> {
  try {
    const res = await fetch(`https://api.chess.com/pub/player/${CHESS_USERNAME}/stats`, {
      next: { revalidate: 60 * 60 * 6 },
      headers: { "User-Agent": "personal-site (chess stats widget)" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.warn(`chess.com stats request failed with ${res.status}`);
      return FALLBACK_STATS;
    }
    return parseChessStats(await res.json());
  } catch (error) {
    console.warn("chess.com stats unavailable", error);
    return FALLBACK_STATS;
  }
}
