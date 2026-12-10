// Quiz answers in the URL fragment (#c=DE&o=south&m=railing&kwh=2500&b=800&bat=0), used
// for shareable result links and by the embeddable calculator. The fragment is never sent to
// the server, so shared answers stay in the browser (privacy page: "answers are not sent").
import type { CountryCode } from "./country";
import type { Mounting, Orientation, QuizAnswers } from "./estimate";

export const ORIENTATIONS: Orientation[] = ["south", "east-west", "north"];
export const MOUNTINGS: Mounting[] = ["railing", "wall", "ground", "flat-roof"];
/** Same limits as the quiz sliders. */
export const LIMITS = {
  consumption: { min: 500, max: 8000, step: 100 },
  budget: { min: 100, max: 5000, step: 50 },
} as const;

const clampStep = (v: number, { min, max, step }: { min: number; max: number; step: number }) =>
  Math.min(max, Math.max(min, Math.round(v / step) * step));

export function encodeAnswers(a: QuizAnswers): string {
  const p = new URLSearchParams({
    c: a.country,
    o: a.orientation,
    m: a.mounting,
    kwh: String(a.annualConsumptionKwh),
    b: String(a.budget),
    bat: a.wantsBattery ? "1" : "0",
  });
  return p.toString();
}

/**
 * Reads answers from a fragment ("#c=DE&..." or "c=DE&..."). Returns null unless country,
 * orientation and mounting are valid; numbers are clamped to the slider ranges.
 */
export function decodeAnswers(hash: string, countries: readonly CountryCode[]): QuizAnswers | null {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  const country = p.get("c") as CountryCode | null;
  const orientation = p.get("o") as Orientation | null;
  const mounting = p.get("m") as Mounting | null;
  if (!country || !countries.includes(country)) return null;
  if (!orientation || !ORIENTATIONS.includes(orientation)) return null;
  if (!mounting || !MOUNTINGS.includes(mounting)) return null;
  const num = (key: string, fallback: number) => {
    const v = Number(p.get(key));
    return Number.isFinite(v) && p.get(key) !== null && p.get(key) !== "" ? v : fallback;
  };
  return {
    country,
    orientation,
    mounting,
    annualConsumptionKwh: clampStep(num("kwh", 2500), LIMITS.consumption),
    budget: clampStep(num("b", 800), LIMITS.budget),
    wantsBattery: p.get("bat") === "1",
  };
}
