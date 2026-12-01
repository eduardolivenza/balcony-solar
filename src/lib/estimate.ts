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
export const SELF_CONSUMPTION_NO_BATTERY = 0.6;
export const SELF_CONSUMPTION_WITH_BATTERY = 0.85;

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
  const selfShare =
    product.batteryKwh > 0 ? SELF_CONSUMPTION_WITH_BATTERY : SELF_CONSUMPTION_NO_BATTERY;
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

/** `c` must be the country selected in `a.country`. */
export function recommend(products: Product[], c: Country, a: QuizAnswers, limit = 3): Estimate[] {
  return products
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
    // Known payback first (shortest first), then unknown-price offers by savings.
    .sort((x, y) => {
      if (x.paybackYears !== null && y.paybackYears !== null) return x.paybackYears - y.paybackYears;
      if (x.paybackYears !== null) return -1;
      if (y.paybackYears !== null) return 1;
      return y.annualSavings - x.annualSavings;
    })
    .slice(0, limit);
}
