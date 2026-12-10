// Figures for the city yield pages (src/pages/[lang]/yield/), from src/lib/city-yields.ts (PVGIS).
import type { Country } from "./country";
import { CITY_YIELDS, type CityYieldData } from "./city-yields";
import { selfUseShare } from "./estimate";

/** Kit size and household shown on the city pages (same household as the kit comparisons). */
export const CITY_KWP = 0.8;
export const CITY_CONSUMPTION = 2500;
/** Rules guide per country. */
export const rulesGuide = { DE: "germany-rules", AT: "austria-rules", ES: "spain-rules" } as const;

export const cityPath = (c: Pick<CityYieldData, "slug">) => `yield/${c.slug}`;
export const cityBySlug = (slug: string) => CITY_YIELDS.find((c) => c.slug === slug);

export function cityFigures(c: CityYieldData, country: Country) {
  const k = (v: number) => Math.round(v * CITY_KWP);
  const v = k(c.vertical.south);
  // Savings of the vertical south kit, as in estimate(): share used at home (no battery) × price.
  const used = Math.min(v * selfUseShare(v, CITY_CONSUMPTION, false), CITY_CONSUMPTION);
  return {
    v,
    t: k(c.tilted.south),
    ew: k((c.vertical.east + c.vertical.west) / 2),
    save: Math.round(used * country.defaultPricePerKwh),
    vertical: { south: k(c.vertical.south), east: k(c.vertical.east), west: k(c.vertical.west), north: k(c.vertical.north) },
    tilted: { south: k(c.tilted.south), east: k(c.tilted.east), west: k(c.tilted.west), north: k(c.tilted.north) },
    monthsVertical: c.monthsVertical.map((m) => m * CITY_KWP),
    monthsTilted: c.monthsTilted.map((m) => m * CITY_KWP),
    /** City's ideal-tilt yield vs the country figure the quiz uses, in %. */
    diffPct: Math.round((c.optimum / country.yieldPerKwp - 1) * 100),
  };
}
