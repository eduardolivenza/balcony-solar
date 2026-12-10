// Share images: /og/<lang>/<page path>.png (home = /og/<lang>/home.png). See src/lib/og.ts.
import type { APIRoute, GetStaticPaths } from "astro";
import { locales, type Locale } from "../../../i18n/locales";
import { useTranslations } from "../../../i18n/utils";
import { ogCards, renderOgPng, type OgCard } from "../../../lib/og";

export const getStaticPaths: GetStaticPaths = async () =>
  (
    await Promise.all(
      locales.map(async (lang) =>
        (await ogCards(lang)).map((card) => ({ params: { lang, slug: card.path || "home" }, props: { card } })),
      ),
    )
  ).flat();

export const GET: APIRoute = async ({ params, props }) => {
  const { card } = props as { card: OgCard };
  const png = await renderOgPng(card, useTranslations(params.lang as Locale)("site.name"));
  return new Response(Uint8Array.from(png), { headers: { "Content-Type": "image/png" } });
};
