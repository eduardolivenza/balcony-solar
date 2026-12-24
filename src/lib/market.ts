// Which countries each language is written for. Kit and city pages about other countries exist in
// every language (visitors can still open them), but only the matching ones are offered to search
// engines: a German page about a kit sold only in Spain has no audience and dilutes the site.
import type { CountryCode } from "./country";
import { locales, type Locale } from "../i18n/locales.ts";

/** English readers can live in any of the countries. */
export const localeMarkets: Record<Locale, readonly CountryCode[]> = {
  de: ["DE", "AT"],
  en: ["DE", "AT", "ES"],
  es: ["ES"],
};

/** Languages in which a page about these countries should be indexed. */
export const indexedLocales = (countries: readonly CountryCode[]): Locale[] =>
  locales.filter((l) => localeMarkets[l].some((c) => countries.includes(c)));
