// Product catalogue. These are PLACEHOLDER entries — replace with real kits,
// real specs and your own affiliate links before going live. Never publish
// invented specs or prices as if they were real.

import type { CountryCode } from "./countries";

export interface Product {
  id: string;
  name: string;
  /** Total module power in watt-peak. */
  modulesWp: number;
  /** Inverter output in watts. */
  inverterW: number;
  /** Battery capacity in kWh, 0 if none included. */
  batteryKwh: number;
  /** Approximate price in the local currency. */
  price: number;
  mounting: Array<"railing" | "wall" | "ground" | "flat-roof">;
  shipsTo: CountryCode[];
  affiliateUrl: string;
  pros: string[];
  cons: string[];
}

export const products: Product[] = [
  {
    id: "example-starter-600",
    name: "Example Starter Kit 600",
    modulesWp: 800,
    inverterW: 600,
    batteryKwh: 0,
    price: 350,
    mounting: ["railing", "wall"],
    shipsTo: ["DE", "AT", "CH"],
    affiliateUrl: "#", // TODO: affiliate link
    pros: ["Low price", "Fits small balconies"],
    cons: ["No battery"],
  },
  {
    id: "example-plus-800",
    name: "Example Plus Kit 800",
    modulesWp: 1000,
    inverterW: 800,
    batteryKwh: 0,
    price: 500,
    mounting: ["railing", "wall", "ground", "flat-roof"],
    shipsTo: ["DE", "AT"],
    affiliateUrl: "#", // TODO: affiliate link
    pros: ["Uses the full 800 W limit", "Flexible mounting"],
    cons: ["Needs more space"],
  },
  {
    id: "example-storage-800",
    name: "Example Storage Kit 800 + 2 kWh",
    modulesWp: 1000,
    inverterW: 800,
    batteryKwh: 2,
    price: 1400,
    mounting: ["railing", "wall", "ground", "flat-roof"],
    shipsTo: ["DE", "AT", "CH"],
    affiliateUrl: "#", // TODO: affiliate link
    pros: ["Uses solar power in the evening", "Higher self-consumption"],
    cons: ["Longer payback period"],
  },
];
