// Country-specific rules and defaults used by the quiz and estimates.
// All values below are unverified, from training — verify against official
// sources (grid operator / regulator) before publishing.

export type CountryCode = "DE" | "AT" | "CH";

export interface Country {
  code: CountryCode;
  name: string;
  currency: "EUR" | "CHF";
  /** Max inverter output allowed for simplified balcony-solar registration, in watts. */
  maxInverterW: number;
  /** Typical household electricity price per kWh, used as default in the estimate. */
  defaultPricePerKwh: number;
  /** Annual yield per kWp for an optimal south-facing, tilted module, in kWh. */
  yieldPerKwp: number;
  notes: string;
}

export const countries: Record<CountryCode, Country> = {
  DE: {
    code: "DE",
    name: "Germany",
    currency: "EUR",
    maxInverterW: 800, // unverified, from training
    defaultPricePerKwh: 0.35, // unverified, from training
    yieldPerKwp: 950, // unverified, from training
    notes: "Registration in the Marktstammdatenregister required — unverified, from training.",
  },
  AT: {
    code: "AT",
    name: "Austria",
    currency: "EUR",
    maxInverterW: 800, // unverified, from training
    defaultPricePerKwh: 0.3, // unverified, from training
    yieldPerKwp: 1000, // unverified, from training
    notes: "Notify your grid operator — unverified, from training.",
  },
  CH: {
    code: "CH",
    name: "Switzerland",
    currency: "CHF",
    maxInverterW: 600, // unverified, from training
    defaultPricePerKwh: 0.3, // unverified, from training
    yieldPerKwp: 1000, // unverified, from training
    notes: "Notify your grid operator — unverified, from training.",
  },
};
