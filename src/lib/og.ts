// Share images (Open Graph, 1200×630 PNG) for the home page, guides, kit comparisons and kit
// pages. Generated at build time by src/pages/og/[lang]/[...slug].png.ts with satori + resvg and
// the DejaVu Sans font in src/assets/fonts (bundled so local and CI builds look the same).
// Base.astro points og:image at the page's card, or at the home card for other pages.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import type { Locale } from "../i18n/locales";
import { countryName, formatNumber, useTranslations } from "../i18n/utils";
import { useCity } from "../i18n/city";
import { CITY_YIELDS } from "./city-yields";
import { cityFigures, cityPath } from "./city";
import { useGuide } from "../i18n/guide";
import { kitsSlug, useKits } from "../i18n/kits";
import { countryCodes } from "./country";
import { getCountries, getProducts } from "./data";
import { guideHead, guidePath, guideSlugs } from "./guides";
import { kitCountries, kitPath, kitSpecs } from "./kit";

export interface OgCard {
  /** Page path without the locale prefix ("" = home). */
  path: string;
  tag: string;
  title: string;
  sub: string;
}

const cache = new Map<Locale, Promise<OgCard[]>>();

/** Every page that has its own share image, for one language. */
export function ogCards(locale: Locale): Promise<OgCard[]> {
  if (!cache.has(locale)) cache.set(locale, build(locale));
  return cache.get(locale)!;
}

async function build(locale: Locale): Promise<OgCard[]> {
  const t = useTranslations(locale);
  const k = useKits(locale);
  const g = useGuide(locale);
  const products = await getProducts();
  const countries = await getCountries();
  const c = useCity(locale);
  const year = new Date().getFullYear();
  return [
    { path: "", tag: t("hero.badge"), title: t("home.h1"), sub: t("home.description") },
    { path: "how-it-works", tag: t("og.guide"), title: g("h1"), sub: g("description") },
    ...guideSlugs.map((s) => {
      const h = guideHead(locale, s);
      return { path: guidePath(s), tag: t("og.guide"), title: h.h1, sub: h.description };
    }),
    ...countryCodes.map((c) => {
      const vars = { count: products.filter((p) => p.offers[c]).length, country: countryName(locale, c), year };
      return { path: `kits/${kitsSlug[c]}`, tag: t("og.compare"), title: k("h1", vars), sub: k("description", vars) };
    }),
    {
      path: "yield",
      tag: t("og.guide"),
      title: c("indexH1"),
      sub: c("indexDescription", { count: CITY_YIELDS.length }),
    },
    ...CITY_YIELDS.map((city) => {
      const f = cityFigures(city, countries[city.country]);
      const vars = { city: city.names[locale], v: formatNumber(locale, f.v), t: formatNumber(locale, f.t) };
      return { path: cityPath(city), tag: `${t("og.guide")} · ${countryName(locale, city.country)}`, title: c("h1", vars), sub: c("description", vars) };
    }),
    ...products.map((p) => ({
      path: kitPath(p),
      tag: `${t("og.kit")} · ${kitCountries(p).map((c) => countryName(locale, c)).join(", ")}`,
      title: p.name,
      sub: kitSpecs(locale, p),
    })),
  ];
}

/** URL path of the share image for a page; pages without their own card use the home card. */
export async function ogImagePath(locale: Locale, path: string): Promise<string> {
  const has = (await ogCards(locale)).some((c) => c.path === path);
  return `/og/${locale}/${has && path ? path : "home"}.png`;
}

const font = (file: string) => readFileSync(resolve(process.cwd(), "src/assets/fonts", file));
let fonts: { name: string; data: Buffer; weight: 400 | 700; style: "normal" }[] | undefined;

// Minimal element helper for satori (it takes React-like objects).
type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

const C = { bg: "#fff8ec", fg: "#2b2116", muted: "#76675a", accent: "#f5a400", soft: "#ffe7b3", link: "#b1480a" };

export async function renderOgPng(card: OgCard, siteName: string): Promise<Uint8Array> {
  fonts ??= [
    { name: "DejaVu Sans", data: font("DejaVuSans.ttf"), weight: 400, style: "normal" },
    { name: "DejaVu Sans", data: font("DejaVuSans-Bold.ttf"), weight: 700, style: "normal" },
  ];
  const len = card.title.length;
  const titleSize = len <= 32 ? 66 : len <= 50 ? 56 : 48;
  const tree = h(
    "div",
    {
      width: 1200,
      height: 630,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      background: C.bg,
      padding: "56px 72px 40px",
      borderBottom: `14px solid ${C.accent}`,
      fontFamily: "DejaVu Sans",
      color: C.fg,
      position: "relative",
    },
    [
      // Sun in the corner.
      h("div", { position: "absolute", top: 24, right: 40, width: 190, height: 190, borderRadius: 999, background: C.soft, display: "flex" }),
      h("div", { position: "absolute", top: 64, right: 80, width: 110, height: 110, borderRadius: 999, background: C.accent, display: "flex" }),
      h("div", { display: "flex", alignItems: "center", fontSize: 30, fontWeight: 700 }, [
        h("div", { width: 34, height: 34, borderRadius: 999, background: C.accent, marginRight: 16, display: "flex" }),
        siteName,
      ]),
      h(
        "div",
        { display: "flex", marginTop: 44, fontSize: 24, fontWeight: 700, color: C.link },
        h("div", { background: C.soft, borderRadius: 999, padding: "8px 20px", display: "flex" }, card.tag),
      ),
      h(
        "div",
        { display: "block", marginTop: 24, fontSize: titleSize, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000, lineClamp: 3, flexShrink: 0 },
        card.title,
      ),
      h(
        "div",
        { display: "block", marginTop: 20, fontSize: 27, lineHeight: 1.4, color: C.muted, maxWidth: 1040, lineClamp: 3, flexShrink: 0 },
        card.sub,
      ),
      h("div", { display: "flex", flexGrow: 1 }),
      h("div", { display: "flex", fontSize: 26, fontWeight: 700, color: C.link }, "solarbalcon.com"),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
