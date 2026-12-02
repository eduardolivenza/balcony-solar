import { intlTag, type Locale } from "./locales";
import { ui, type UiKey } from "./ui";

/** Fills `{name}` placeholders in `text` from `vars`; unknown names stay as they are. */
export function fill(text: string, vars: Record<string, string | number> = {}) {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`));
}

/** Returns a translator for one locale. `{name}` placeholders are filled from `vars`. */
export function useTranslations(locale: Locale) {
  return (key: UiKey, vars: Record<string, string | number> = {}) => fill(ui[locale][key], vars);
}

export function formatMoney(locale: Locale, amount: number, currency: string, fractionDigits = 0) {
  return new Intl.NumberFormat(intlTag[locale], {
    style: "currency",
    currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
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
