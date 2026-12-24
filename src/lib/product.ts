// Schema for product files in data/products/*.yaml.
// The build fails with a clear message if a file doesn't match.
import { z } from "astro/zod";
import { countryCodes, type CountryCode } from "./country.ts";
import { locales } from "../i18n/locales.ts";

const localeKey = z.enum(locales);
const countryKey = z.enum(countryCodes);

/** YAML turns 2026-12-01 into a Date; normalise to "YYYY-MM-DD". */
const isoDate = z
  .union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/), z.date()])
  .transform((d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d));

// strictObject: an Amazon offer with a `price` is rejected. Amazon policy only
// allows showing prices via its API (docs/AFFILIATE-PROGRAMS.md).
const amazonOffer = z.strictObject({
  shop: z.literal("amazon"),
  url: z.string(),
  /** Key in data/affiliate-merchants.yaml; the link becomes a tracked link once set up. */
  merchant: z.string().optional(),
});

const specialistOffer = z.strictObject({
  shop: z.literal("specialist"),
  shopName: z.string().min(1),
  url: z.string(),
  /** Key in data/affiliate-merchants.yaml; the link becomes a tracked link once set up. */
  merchant: z.string().optional(),
  /** Approximate price in the country's currency. */
  price: z.number().positive(),
  /** Date the price was last checked. */
  priceCheckedAt: isoDate,
});

export const productSchema = z.strictObject({
  name: z.string().min(1),
  /** For page titles in search results; required when `name` is over 40 characters. */
  shortName: z.string().min(1).max(40).optional(),
  /** Total module power in watt-peak. */
  modulesWp: z.number().positive(),
  /** Inverter output in watts. */
  inverterW: z.number().positive(),
  /** Battery capacity in kWh, 0 if none included. */
  batteryKwh: z.number().min(0),
  /**
   * Mounting types the kit supports with included hardware or a listed official
   * accessory. Empty = no mounting hardware included (buy separately); such kits
   * are shown for every mounting choice and must say so in `cons`.
   */
  mounting: z.array(z.enum(["railing", "wall", "ground", "flat-roof"])),
  /** One offer per country where the product is sold. No entry = not shown there. */
  offers: z.partialRecord(countryKey, z.discriminatedUnion("shop", [amazonOffer, specialistOffer])),
  /** Every language is required. */
  pros: z.record(localeKey, z.array(z.string()).min(1)),
  cons: z.record(localeKey, z.array(z.string()).min(1)),
}).superRefine((p, ctx) => {
  if (!p.shortName && p.name.length > 40) {
    ctx.addIssue({ code: "custom", path: ["shortName"], message: "name is over 40 characters: add a unique shortName (max 40)" });
  }
  // Same number of items in every language: catches translations that are
  // missing an item, and YAML flow lists split by a decimal comma ("2,24 kWh").
  for (const field of ["pros", "cons"] as const) {
    const counts = new Set(locales.map((l) => p[field][l].length));
    if (counts.size > 1) {
      ctx.addIssue({
        code: "custom",
        path: [field],
        message: `${field} must have the same number of items in every language (got ${locales.map((l) => `${l}: ${p[field][l].length}`).join(", ")}). Quote items that contain commas.`,
      });
    }
  }
});

export type ProductData = z.infer<typeof productSchema>;
export type Offer = NonNullable<ProductData["offers"][CountryCode]>;
/** A product as used by the app: file name (without .yaml) becomes the id. */
export type Product = ProductData & { id: string };
