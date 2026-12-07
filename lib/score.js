// Scoring lives here so the server is the authority: the browser may display a
// score, but only this module's result is ever stored.
export const magOf = (pct) => Math.max(1, Math.min(15, 1 + 3.2 * Math.log10(100 / pct)));
export const ptsOf = (mag) => Math.round(1.6 * mag * mag);

export const TIERS = [
  { max: 4.2, name: "Dim" },
  { max: 6.5, name: "Bright" },
  { max: 9.2, name: "Blazing" },
  { max: 99, name: "Supernova" },
];
export const tierOf = (mag) => TIERS.find((t) => mag < t.max) || TIERS[3];

// Authored estimate, pulled toward observed frequency as real answers accumulate.
export function blendedPct(basePct, counts, total) {
  if (!total || total < 20) return { pct: basePct, live: false };
  const observed = Math.max(0.01, ((counts || 0) / total) * 100);
  const w = Math.min(1, total / 300);
  return { pct: basePct * (1 - w) + observed * w, live: w >= 0.3 };
}

export function scoreAnswer(basePct, counts, total) {
  const { pct, live } = blendedPct(basePct, counts, total);
  const mag = magOf(pct);
  return { pct, live, mag, pts: ptsOf(mag), tier: tierOf(mag).name };
}
