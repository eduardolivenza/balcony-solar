import type { CountryCode } from "../lib/country";

// To add a language: add it here, in astro.config.mjs (i18n.locales), and in ui.ts.
export const locales = ["de", "en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

/** BCP 47 tag used for number, currency and date formatting. */
export const intlTag: Record<Locale, string> = {
  de: "de-DE",
  en: "en-GB",
  es: "es-ES",
};

/** Country preselected in the quiz for each language. */
export const defaultCountry: Record<Locale, CountryCode> = {
  de: "DE",
  en: "DE",
  es: "ES",
};

export type Localized<T> = Record<Locale, T>;

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}
