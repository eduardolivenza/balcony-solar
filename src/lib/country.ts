// Schema for data/countries.yaml. The data lives in the YAML file; only the
// list of codes is here, so TypeScript can check product offers and the quiz.
import { z } from "astro/zod";
import { locales } from "../i18n/locales";

/**
 * Must match the top-level keys in data/countries.yaml (checked in src/lib/data.ts).
 * This order is the order of the quiz's country list.
 */
export const countryCodes = ["DE", "AT", "CH", "ES"] as const;
export type CountryCode = (typeof countryCodes)[number];

export const countrySchema = z.strictObject({
  currency: z.enum(["EUR", "CHF"]),
  /** Max inverter output for the simplified plug-in regime, in watts. */
  maxInverterW: z.number().positive(),
  /** Max total module power for the simplified regime, in watt-peak, if the country sets one. */
  maxModulesWp: z.number().positive().optional(),
  /** Typical household electricity price per kWh in the local currency. */
  defaultPricePerKwh: z.number().positive(),
  /** Annual yield per kWp for an optimally tilted, south-facing module, in kWh. */
  yieldPerKwp: z.number().positive(),
  /** Every language is required. */
  notes: z.record(z.enum(locales), z.string().min(1)),
});

export type CountryData = z.infer<typeof countrySchema>;
export type Country = CountryData & { code: CountryCode };
