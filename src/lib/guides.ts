// Registry of guide pages (src/pages/[lang]/guides/*.astro), used for the guide lists on the
// home page and under each guide, and for structured data. Add new guides here.
import type { Locale } from "../i18n/locales";
import { fill } from "../i18n/utils";
import { austriaRules } from "../i18n/guides/austria-rules";
import { battery } from "../i18n/guides/battery";
import { germanyRules } from "../i18n/guides/germany-rules";
import { germanyTenants } from "../i18n/guides/germany-tenants";
import { germanyGrants } from "../i18n/guides/germany-grants";
import { spainCommunity } from "../i18n/guides/spain-community";
import { orientation } from "../i18n/guides/orientation";
import { monthlyYieldGuide } from "../i18n/guides/monthly-yield";
import { spainRules } from "../i18n/guides/spain-rules";

export const guides = {
  "germany-rules": { text: germanyRules, updated: "2026-12-02" },
  "germany-tenants": { text: germanyTenants, updated: "2026-12-10" },
  "germany-grants": { text: germanyGrants, updated: "2026-12-10" },
  "austria-rules": { text: austriaRules, updated: "2026-12-10" },
  "spain-rules": { text: spainRules, updated: "2026-12-02" },
  "spain-community": { text: spainCommunity, updated: "2026-12-10" },
  battery: { text: battery, updated: "2026-12-10" },
  orientation: { text: orientation, updated: "2026-12-10" },
  "monthly-yield": { text: monthlyYieldGuide, updated: "2026-12-10" },
} as const;

export type GuideSlug = keyof typeof guides;
export const guideSlugs = Object.keys(guides) as GuideSlug[];

/** Path of a guide without the locale prefix, e.g. "guides/battery". */
export const guidePath = (slug: GuideSlug) => `guides/${slug}`;

/**
 * Title, description and h1 with {year} filled in. The year is the year the guide was last
 * verified (`updated`), so a title only moves to the new year once someone rechecks the
 * sources and bumps `updated`. The build warns when a guide's year is behind the current year.
 */
export function guideHead(locale: Locale, slug: GuideSlug) {
  const g = guides[slug];
  const t = g.text[locale];
  const vars = { year: g.updated.slice(0, 4) };
  return {
    title: fill(t.title, vars),
    description: fill(t.description, vars),
    h1: fill(t.h1, vars),
    updated: g.updated,
  };
}

const buildYear = new Date().getFullYear().toString();
for (const slug of guideSlugs) {
  if (!guides[slug].updated.startsWith(buildYear)) {
    console.warn(
      `[guides] "${slug}" was last verified on ${guides[slug].updated}; its title still shows that year. Recheck the sources and update the date in src/lib/guides.ts.`,
    );
  }
}
