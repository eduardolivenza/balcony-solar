import type { Country, CountryCode } from "./country";
import type { Offer, Product } from "./product";

export type Orientation = "south" | "east-west" | "north";
export type Mounting = "railing" | "wall" | "ground" | "flat-roof";

export interface QuizAnswers {
  country: CountryCode;
  orientation: Orientation;
  mounting: Mounting;
  annualConsumptionKwh: number;
  budget: number;
  wantsBattery: boolean;
  pricePerKwh?: number;
}

/**
 * Yield relative to an ideally tilted, south-facing module (= the country's `yieldPerKwp`),
 * by how the modules are mounted and which way they face.
 *
 * Source: PVGIS 5.3 (EU JRC, SARAH3, 14 % system loss), queried 2026-12-10 for 11 cities
 * (Hamburg, Berlin, Munich, Vienna, Graz, Innsbruck, Madrid, Barcelona, Seville, Valencia,
 * Bilbao), each divided by that city's optimum yield, then averaged. "east-west" = average
 * of east and west. Per-city values are in docs/RESEARCH.md ("Orientation and tilt").
 * - vertical (90°, railing or wall): south 0.69 (0.64–0.73), east/west 0.48 (0.45–0.50),
 *   north 0.15 (0.12–0.19)
 * - tilted (35°, ground stand or flat roof): south 1.00, east/west 0.78 (0.74–0.79),
 *   north 0.50 (0.45–0.54)
 * Not modelled: shade, railings tilted with brackets (e.g. 60°: south 0.95, east/west 0.67,
 * north 0.30), local horizon beyond what PVGIS includes.
 */
export const YIELD_FACTOR: Record<"vertical" | "tilted", Record<Orientation, number>> = {
  vertical: { south: 0.69, "east-west": 0.48, north: 0.15 },
  tilted: { south: 1, "east-west": 0.78, north: 0.5 },
};
export const MOUNTING_TILT: Record<Mounting, keyof typeof YIELD_FACTOR> = {
  railing: "vertical",
  wall: "vertical",
  ground: "tilted",
  "flat-roof": "tilted",
};

/** Share of the ideal yield for a mounting and direction (see YIELD_FACTOR). */
export const yieldFactor = (mounting: Mounting, orientation: Orientation) =>
  YIELD_FACTOR[MOUNTING_TILT[mounting]][orientation];

/**
 * Share of the kit's production used at home, as a function of
 * ratio = annual production / annual household consumption.
 *
 * Source: ADAC, 17.09.2026, examples calculated with the HTW Berlin
 * Stecker-Solar-Simulator: 880 Wp kit producing 808 kWh/year, with and without
 * a 2 kWh battery, for households using 2,400 and 1,200 kWh/year.
 * https://www.adac.de/rund-ums-haus/energie/versorgung/balkonkraftwerk-speicher/
 * See docs/RESEARCH.md ("Batteries").
 *
 * Between the two points the share is interpolated linearly. Outside them it is
 * held at the nearest point (no extrapolation beyond the source data), so very
 * large kits in small households are still somewhat optimistic.
 */
export const SELF_USE_POINTS = {
  noBattery: [
    { ratio: 808 / 2400, share: 0.51 },
    { ratio: 808 / 1200, share: 0.33 },
  ],
  battery: [
    { ratio: 808 / 2400, share: 0.88 },
    { ratio: 808 / 1200, share: 0.73 },
  ],
} as const;

/** Ranges of SELF_USE_POINTS in whole percent, for page text. */
export function selfUseRanges() {
  const pct = (v: number) => Math.round(v * 100);
  const n = SELF_USE_POINTS.noBattery;
  const b = SELF_USE_POINTS.battery;
  return { noLow: pct(n[1].share), noHigh: pct(n[0].share), battLow: pct(b[1].share), battHigh: pct(b[0].share) };
}

/** Share (0–1) of the production used at home. */
export function selfUseShare(productionKwh: number, consumptionKwh: number, hasBattery: boolean): number {
  const [lo, hi] = hasBattery ? SELF_USE_POINTS.battery : SELF_USE_POINTS.noBattery;
  const ratio = consumptionKwh > 0 ? productionKwh / consumptionKwh : Infinity;
  if (ratio <= lo.ratio) return lo.share;
  if (ratio >= hi.ratio) return hi.share;
  return lo.share + ((ratio - lo.ratio) / (hi.ratio - lo.ratio)) * (hi.share - lo.share);
}

export interface Estimate {
  product: Product;
  offer: Offer;
  annualYieldKwh: number;
  annualSavings: number;
  /** null when the price is not known (e.g. Amazon offers). */
  paybackYears: number | null;
}

export function estimate(product: Product, offer: Offer, c: Country, a: QuizAnswers): Estimate {
  const effectiveKwp = Math.min(product.modulesWp, product.inverterW * 1.25) / 1000;
  const rawYield = effectiveKwp * c.yieldPerKwp * yieldFactor(a.mounting, a.orientation);
  const selfShare = selfUseShare(rawYield, a.annualConsumptionKwh, product.batteryKwh > 0);
  const usedKwh = Math.min(rawYield * selfShare, a.annualConsumptionKwh);
  const annualSavings = usedKwh * (a.pricePerKwh ?? c.defaultPricePerKwh);
  const paybackYears =
    offer.shop === "specialist" && annualSavings > 0
      ? Math.round((offer.price / annualSavings) * 10) / 10
      : null;
  return {
    product,
    offer,
    annualYieldKwh: Math.round(rawYield),
    annualSavings: Math.round(annualSavings),
    paybackYears,
  };
}

export interface Recommendations {
  /** Best matches: known payback first (shortest first), then unknown-price offers by savings. */
  top: Estimate[];
  /**
   * Further matching Amazon offers not in `top`: kits including the chosen mounting first, then
   * by estimated savings. Amazon offers have no price (Amazon policy), so they can't compete on
   * payback and would otherwise rarely show.
   */
  amazon: Estimate[];
}

/** `c` must be the country selected in `a.country`. */
export function recommend(
  products: Product[],
  c: Country,
  a: QuizAnswers,
  limit = 3,
  amazonLimit = 2,
): Recommendations {
  const matches = products
    .filter((p) => p.inverterW <= c.maxInverterW)
    .filter((p) => c.maxModulesWp === undefined || p.modulesWp <= c.maxModulesWp)
    .filter((p) => p.mounting.length === 0 || p.mounting.includes(a.mounting))
    .filter((p) => (a.wantsBattery ? p.batteryKwh > 0 : true))
    .flatMap((p) => {
      const offer = p.offers[a.country];
      if (!offer) return [];
      // Amazon offers have no known price, so they can't be excluded by budget.
      if (offer.shop === "specialist" && offer.price > a.budget) return [];
      return [estimate(p, offer, c, a)];
    })
    .sort((x, y) => {
      if (x.paybackYears !== null && y.paybackYears !== null) return x.paybackYears - y.paybackYears;
      if (x.paybackYears !== null) return -1;
      if (y.paybackYears !== null) return 1;
      return y.annualSavings - x.annualSavings;
    });
  const mountRank = (e: Estimate) => (e.product.mounting.includes(a.mounting) ? 0 : 1);
  const top = matches.slice(0, limit);
  const amazon = matches
    .slice(limit)
    .filter((e) => e.offer.shop === "amazon")
    // Kits that include the chosen mounting first, then by savings.
    .sort((x, y) => mountRank(x) - mountRank(y) || y.annualSavings - x.annualSavings)
    .slice(0, amazonLimit);
  return { top, amazon };
}
