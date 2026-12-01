import { countries, type CountryCode } from "../data/countries";
import { products, type Product } from "../data/products";

export type Orientation = "south" | "east-west" | "north";
export type Mounting = Product["mounting"][number];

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
const ORIENTATION_FACTOR: Record<Orientation, number> = {
  south: 1,
  "east-west": 0.8,
  north: 0.5,
};
const MOUNTING_FACTOR: Record<Mounting, number> = {
  railing: 0.75, // near-vertical modules
  wall: 0.75,
  ground: 0.95,
  "flat-roof": 0.95,
};
const SELF_CONSUMPTION_NO_BATTERY = 0.6;
const SELF_CONSUMPTION_WITH_BATTERY = 0.85;

export interface Estimate {
  product: Product;
  annualYieldKwh: number;
  annualSavings: number;
  paybackYears: number;
}

export function estimate(product: Product, a: QuizAnswers): Estimate {
  const c = countries[a.country];
  const effectiveKwp = Math.min(product.modulesWp, product.inverterW * 1.25) / 1000;
  const rawYield =
    effectiveKwp * c.yieldPerKwp * ORIENTATION_FACTOR[a.orientation] * MOUNTING_FACTOR[a.mounting];
  const selfShare =
    product.batteryKwh > 0 ? SELF_CONSUMPTION_WITH_BATTERY : SELF_CONSUMPTION_NO_BATTERY;
  const usedKwh = Math.min(rawYield * selfShare, a.annualConsumptionKwh);
  const annualSavings = usedKwh * (a.pricePerKwh ?? c.defaultPricePerKwh);
  return {
    product,
    annualYieldKwh: Math.round(rawYield),
    annualSavings: Math.round(annualSavings),
    paybackYears: annualSavings > 0 ? Math.round((product.price / annualSavings) * 10) / 10 : Infinity,
  };
}

export function recommend(a: QuizAnswers, limit = 3): Estimate[] {
  const c = countries[a.country];
  return products
    .filter((p) => p.shipsTo.includes(a.country))
    .filter((p) => p.inverterW <= c.maxInverterW)
    .filter((p) => p.mounting.includes(a.mounting))
    .filter((p) => p.price <= a.budget)
    .filter((p) => (a.wantsBattery ? p.batteryKwh > 0 : true))
    .map((p) => estimate(p, a))
    .sort((x, y) => x.paybackYears - y.paybackYears)
    .slice(0, limit);
}
