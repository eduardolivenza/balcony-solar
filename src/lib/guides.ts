// Registry of guide pages (src/pages/[lang]/guides/*.astro), used for the guide lists on the
// home page and under each guide, and for structured data. Add new guides here.
import type { Locale } from "../i18n/locales";
import { austriaRules } from "../i18n/guides/austria-rules";
import { battery } from "../i18n/guides/battery";
import { germanyRules } from "../i18n/guides/germany-rules";
import { spainRules } from "../i18n/guides/spain-rules";

export const guides = {
  "germany-rules": { text: germanyRules, updated: "2026-12-02" },
  "austria-rules": { text: austriaRules, updated: "2026-12-10" },
  "spain-rules": { text: spainRules, updated: "2026-12-02" },
  battery: { text: battery, updated: "2026-12-02" },
} as const;

export type GuideSlug = keyof typeof guides;
export const guideSlugs = Object.keys(guides) as GuideSlug[];

/** Path of a guide without the locale prefix, e.g. "guides/battery". */
export const guidePath = (slug: GuideSlug) => `guides/${slug}`;

export function guideInfo(locale: Locale, slug: GuideSlug) {
  const g = guides[slug];
  return { h1: g.text[locale].h1, description: g.text[locale].description, updated: g.updated };
}
