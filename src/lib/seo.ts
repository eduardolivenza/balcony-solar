// Structured data (schema.org JSON-LD) for search engines. Pass the result to Base as `jsonLd`.
// Keep it truthful: only describe what is on the page, no ratings or reviews.
import { getAbsoluteLocaleUrl } from "astro:i18n";
import type { Locale } from "../i18n/locales";
import { useTranslations } from "../i18n/utils";

type JsonLd = Record<string, unknown>;

const publisher = (locale: Locale) => ({
  "@type": "Organization",
  name: useTranslations(locale)("site.name"),
  url: getAbsoluteLocaleUrl(locale),
});

/** Home page: the quiz as a free web application, plus the site itself. */
export function homeLd(locale: Locale): JsonLd[] {
  const t = useTranslations(locale);
  const url = getAbsoluteLocaleUrl(locale);
  return [
    { "@context": "https://schema.org", "@type": "WebSite", name: t("site.name"), url, inLanguage: locale },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: t("site.name"),
      url,
      description: t("seo.appDescription"),
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      inLanguage: locale,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    },
  ];
}

/** Guide or explainer page: an article plus a breadcrumb (home → page). */
export function articleLd(
  locale: Locale,
  path: string,
  page: { headline: string; description: string; updated: string },
): JsonLd[] {
  const t = useTranslations(locale);
  const url = getAbsoluteLocaleUrl(locale, path);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.headline,
      description: page.description,
      inLanguage: locale,
      dateModified: page.updated,
      mainEntityOfPage: url,
      author: publisher(locale),
      publisher: publisher(locale),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("site.name"), item: getAbsoluteLocaleUrl(locale) },
        { "@type": "ListItem", position: 2, name: page.headline, item: url },
      ],
    },
  ];
}
