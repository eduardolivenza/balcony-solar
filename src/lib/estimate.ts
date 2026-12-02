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

// Rough planning assumptions — unverified, from training. Tune with real data.
export const ORIENTATION_FACTOR: Record<Orientation, number> = {
  south: 1,
  "east-west": 0.8,
  north: 0.5,
};
export const MOUNTING_FACTOR: Record<Mounting, number> = {
  railing: 0.75, // near-vertical modules
  wall: 0.75,
  ground: 0.95,
  "flat-roof": 0.95,
};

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
  const rawYield =
    effectiveKwp * c.yieldPerKwp * ORIENTATION_FACTOR[a.orientation] * MOUNTING_FACTOR[a.mounting];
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
