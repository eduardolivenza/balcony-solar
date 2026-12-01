import { intlTag, type Locale } from "./locales";
import { ui, type UiKey } from "./ui";

/** Returns a translator for one locale. `{name}` placeholders are filled from `vars`. */
export function useTranslations(locale: Locale) {
  return (key: UiKey, vars: Record<string, string | number> = {}) =>
    ui[locale][key].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`));
}

export function formatMoney(locale: Locale, amount: number, currency: string) {
  return new Intl.NumberFormat(intlTag[locale], {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(locale: Locale, value: number, maxFractionDigits = 0) {
  return new Intl.NumberFormat(intlTag[locale], { maximumFractionDigits: maxFractionDigits }).format(
    value,
  );
}

export function formatDate(locale: Locale, isoDate: string) {
  return new Intl.DateTimeFormat(intlTag[locale], { dateStyle: "medium" }).format(new Date(isoDate));
}

export function countryName(locale: Locale, code: string) {
  return new Intl.DisplayNames([intlTag[locale]], { type: "region" }).of(code) ?? code;
}
