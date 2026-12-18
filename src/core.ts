
export interface Attempt { experiment: string; attempts: number; successes: number; preregistered?: boolean; open_data?: boolean }
export function analyze(input: unknown) {
  const raw: Attempt[] = Array.isArray(input) ? input as Attempt[]
    : ((input as {items?: Attempt[]})?.items ?? []);
  if (!raw.length) throw new Error("expected a non-empty JSON array of replication records");
  const items = raw.map((r) => {
    if (!r.experiment) throw new Error("each record needs an experiment name");
    if (!(r.attempts > 0) || r.successes < 0 || r.successes > r.attempts)
      throw new Error(`invalid attempts/successes for ${r.experiment}`);
    const rate = r.successes / r.attempts;
    // Reproducibility score: success rate dominates; preregistration/open data
    // add transparency; more attempts shrink the small-sample discount.
    const transparency = (r.preregistered ? 8 : 0) + (r.open_data ? 7 : 0);
    const sampleFactor = Math.min(1, r.attempts / 12);
    const score = Math.round(Math.min(100, rate * 85 * (0.55 + 0.45 * sampleFactor) + transparency));
    const category = score >= 75 ? "Strong" : score >= 50 ? "Mixed" : "Fragile";
    return { name: r.experiment, category, score,
      detail: `${r.successes}/${r.attempts} replicated (${Math.round(rate * 100)}%) · preregistered: ${r.preregistered ? "yes" : "no"} · open data: ${r.open_data ? "yes" : "no"}`,
      attempts: r.attempts, successes: r.successes, rate: Math.round(rate * 1000) / 1000 };
  }).sort((x, y) => y.score - x.score);
  const categories: Record<string, number> = {};
  for (const it of items) categories[it.category] = (categories[it.category] ?? 0) + 1;
  const totalAttempts = items.reduce((s, x) => s + x.attempts, 0);
  const totalSuccesses = items.reduce((s, x) => s + x.successes, 0);
  return { total: items.length,
    average_score: Math.round(items.reduce((s, x) => s + x.score, 0) / items.length * 10) / 10,
    top: items[0].name, categories, items,
    overall_rate: Math.round(totalSuccesses / totalAttempts * 1000) / 1000,
    total_attempts: totalAttempts, total_successes: totalSuccesses };
}
export const DEMO_INPUT: Attempt[] = [{"experiment": "Stroop effect", "attempts": 24, "successes": 22, "preregistered": true, "open_data": true}, {"experiment": "Priming word task", "attempts": 18, "successes": 7, "preregistered": true, "open_data": false}, {"experiment": "Catalyst yield A", "attempts": 9, "successes": 8, "preregistered": false, "open_data": true}, {"experiment": "Sleep & recall", "attempts": 12, "successes": 10, "preregistered": true, "open_data": true}, {"experiment": "Alloy fatigue curve", "attempts": 6, "successes": 3, "preregistered": false, "open_data": false}];
export function demo() { return analyze(DEMO_INPUT); }
export function chart(): string {
  const d = demo(); const h = 90 + d.items.length * 44;
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="${h}" viewBox="0 0 860 ${h}"><rect width="860" height="${h}" fill="#0b1220"/><text x="36" y="48" font-family="sans-serif" font-size="28" font-weight="bold" fill="#fff">ARA 1697 · reproducibility score</text>`;
  d.items.forEach((it, i) => { const y = 78 + i * 44; const w = Math.round(it.score / 100 * 520);
    out += `<text x="36" y="${y + 17}" font-family="sans-serif" font-size="16" fill="#cbd5e1">${esc(it.name)}</text><rect x="300" y="${y}" width="${w}" height="24" rx="8" fill="#a3e635"/><text x="${312 + w}" y="${y + 17}" font-family="sans-serif" font-size="16" fill="#fff">${it.score}</text>`; });
  return out + "</svg>\n";
}
