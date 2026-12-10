// Helpers for kit pages (src/pages/[lang]/kit/[id].astro), the kit comparison and share images.
import type { Locale } from "../i18n/locales";
import { formatNumber, useTranslations } from "../i18n/utils";
import { countryCodes } from "./country";
import type { Mounting } from "./estimate";
import type { Product } from "./product";

/** How the kit is meant to be mounted: railing if offered (or no mount included), else its first mount. */
export const designMount = (m: readonly Mounting[]): Mounting =>
  m.length === 0 || m.includes("railing") ? "railing" : m[0];

/** Countries the kit has an offer for, in quiz order. */
export const kitCountries = (p: Product) => countryCodes.filter((c) => p.offers[c]);

/** Path of a kit page without the locale prefix. */
export const kitPath = (p: Pick<Product, "id">) => `kit/${p.id}`;

/** "880 Wp modules · 800 W inverter · 1.6 kWh battery" */
export function kitSpecs(locale: Locale, p: Product): string {
  const t = useTranslations(locale);
  const n = (v: number, d = 0) => formatNumber(locale, v, d);
  return [
    t("card.modules", { wp: n(p.modulesWp) }),
    t("card.inverter", { w: n(p.inverterW) }),
    ...(p.batteryKwh > 0 ? [t("card.battery", { kwh: n(p.batteryKwh, 2) })] : []),
  ].join(" · ");
}
