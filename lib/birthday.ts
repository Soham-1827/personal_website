/** Probability that at least two of n people share a birthday (365 equally likely days). */
export function sharedBirthdayProbability(n: number): number {
  if (!Number.isInteger(n) || n < 1) throw new Error(`Group size must be a positive integer, got ${n}`);
  if (n > 365) return 1;
  let allDifferent = 1;
  for (let k = 0; k < n; k++) allDifferent *= (365 - k) / 365;
  return 1 - allDifferent;
}
