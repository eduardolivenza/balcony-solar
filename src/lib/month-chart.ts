// Monthly bar chart as an HTML string, used by the quiz results (client) and the
// monthly-yield guide (build time). One series, so one colour and no legend; the highest and
// lowest month carry a value label, every bar shows its value on hover or focus, and a table
// view sits below. Styles: `.mchart` in src/layouts/Base.astro.
import type { Locale } from "../i18n/locales";
import { formatNumber } from "../i18n/utils";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const monthNames = (locale: Locale, month: "long" | "short" | "narrow") =>
  Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(locale, { month, timeZone: "UTC" }).format(Date.UTC(2026, i, 15)));

export interface MonthChartOptions {
  locale: Locale;
  values: readonly number[];
  caption: string;
  /** Text after each value, e.g. "kWh". */
  unit: string;
  /** Bar height scale; pass the same value to charts shown side by side. Default: this chart's maximum. */
  scaleMax?: number;
  /** Labels for the table view. */
  tableLabel: string;
  monthLabel: string;
}

export function monthChart(o: MonthChartOptions): string {
  const long = monthNames(o.locale, "long");
  const short = monthNames(o.locale, "short");
  const narrow = monthNames(o.locale, "narrow");
  const rounded = o.values.map((v) => Math.round(v));
  const max = o.scaleMax ?? Math.max(...rounded);
  const hi = rounded.indexOf(Math.max(...rounded));
  const lo = rounded.indexOf(Math.min(...rounded));
  const fmt = (v: number) => `${formatNumber(o.locale, v)} ${o.unit}`;

  const cols = rounded
    .map((v, i) => {
      const label = `${long[i]}: ${fmt(v)}`;
      const pinned = i === hi || i === lo ? " pinned" : "";
      return `<div class="mcol${pinned}" role="img" tabindex="0" title="${esc(label)}" aria-label="${esc(label)}">
        <span class="mval">${esc(formatNumber(o.locale, v))}</span>
        <span class="mbar" style="height:${max ? ((v / max) * 100).toFixed(1) : 0}%"></span>
        <span class="mlab" aria-hidden="true" data-narrow="${esc(narrow[i])}">${esc(short[i])}</span>
      </div>`;
    })
    .join("");
  const rows = rounded.map((v, i) => `<tr><td>${esc(long[i])}</td><td class="num">${esc(fmt(v))}</td></tr>`).join("");

  return `<figure class="mchart">
    <figcaption>${esc(o.caption)}</figcaption>
    <div class="mbars" role="group" aria-label="${esc(o.caption)}">${cols}</div>
    <details class="mtable">
      <summary>${esc(o.tableLabel)}</summary>
      <table><thead><tr><th>${esc(o.monthLabel)}</th><th class="num">${esc(o.unit)}</th></tr></thead><tbody>${rows}</tbody></table>
    </details>
  </figure>`;
}
