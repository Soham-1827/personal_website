export type Record_ = Readonly<{ played: number; won: number }>;
export type Tally = Readonly<{ switch: Record_; stay: Record_ }>;

const DOORS = [0, 1, 2] as const;

export function emptyTally(): Tally {
  return { switch: { played: 0, won: 0 }, stay: { played: 0, won: 0 } };
}

/** The host opens a door that is neither the player's pick nor the prize. */
export function revealDoor(prize: number, pick: number, rng: () => number = Math.random): number {
  const options = DOORS.filter((d) => d !== prize && d !== pick);
  return options[Math.min(options.length - 1, Math.floor(rng() * options.length))];
}

export function otherDoor(pick: number, shown: number): number {
  const door = DOORS.find((d) => d !== pick && d !== shown);
  if (door === undefined) throw new Error("No door left to switch to");
  return door;
}

export function recordRound(tally: Tally, round: { switched: boolean; won: boolean }): Tally {
  const key = round.switched ? "switch" : "stay";
  const prev = tally[key];
  return { ...tally, [key]: { played: prev.played + 1, won: prev.won + (round.won ? 1 : 0) } };
}

export function winRate(r: Record_): number | null {
  return r.played === 0 ? null : r.won / r.played;
}
