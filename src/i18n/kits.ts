// Text for the kit comparison pages (src/pages/[lang]/kits/[country].astro).
// English is the reference; every language must define the same keys.
// Rules: "based on specifications", never "tested"; Amazon offers show no price.
import type { Locale } from "./locales";
import type { CountryCode } from "../lib/country";

const en = {
  title: "{count} balcony solar kits for {country} compared ({year})",
  description:
    "{count} balcony solar kits for {country} side by side: price, payback, estimated yield and savings, battery and mounting. Compared on specifications.",
  h1: "Balcony solar kits for {country} compared",
  lead:
    "{count} kits that are sold to {country}, side by side. We compare them on the manufacturers' and shops' specifications; we haven't tested any of them.",
  scenario:
    "Estimates assume south-facing modules mounted the way the kit is designed (vertical on a railing or wall, tilted on a ground stand or flat roof), a household using {consumption} kWh a year and an electricity price of {price} per kWh. Your own result depends on direction, shade and use: the quiz calculates it for you.",
  priceNote:
    "Specialist-shop prices are approximate, with the date we checked them. Amazon prices change often and are only shown on Amazon.",
  colKit: "Kit",
  colPower: "Modules / inverter",
  colBattery: "Battery",
  colMounting: "Mounting",
  colYield: "Est. yield",
  colSavings: "Est. savings",
  colPrice: "Price",
  colPayback: "Payback",
  none: "–",
  noMounting: "not included",
  priceAtAmazon: "see Amazon",
  perYear: "{value}/yr",
  years: "~{n} yrs",
  detailsHeading: "The kits in detail",
  countryNav: "Choose a country",
  linkLabel: "Kits for {country} compared",
  cta: "Find the right kit for your balcony",
  colShop: "Shop",
  guideHeading: "Kits for {country}",
  guideHeadingBattery: "Kits with a battery for {country}",
  guideNote:
    "Two kits with the shortest estimated payback and one from Amazon, for a south-facing railing and {consumption} kWh a year. Picked on specifications; we haven't tested them.",
  orientationLink: "How much less an east, west or north balcony produces",
};

export type KitsKey = keyof typeof en;

const de: Record<KitsKey, string> = {
  title: "{count} Balkonkraftwerke für {country} im Vergleich ({year})",
  description:
    "{count} Balkonkraftwerke für {country} im Vergleich: Preis, Amortisation, geschätzter Ertrag und Ersparnis, Speicher und Montage. Nach Datenblatt.",
  h1: "Balkonkraftwerke für {country} im Vergleich",
  lead:
    "{count} Sets, die nach {country} geliefert werden, nebeneinander. Wir vergleichen sie anhand der Angaben von Herstellern und Shops; getestet haben wir keines davon.",
  scenario:
    "Die Schätzungen gehen von Südausrichtung aus, montiert wie vom Set vorgesehen (senkrecht an Geländer oder Wand, geneigt auf Bodenaufständerung oder Flachdach), einem Verbrauch von {consumption} kWh im Jahr und einem Strompreis von {price} pro kWh. Dein Ergebnis hängt von Richtung, Verschattung und Verbrauch ab: Das Quiz rechnet es für dich aus.",
  priceNote:
    "Preise von Fachhändlern sind ungefähr, mit dem Datum unserer Prüfung. Amazon-Preise ändern sich oft und stehen nur bei Amazon.",
  colKit: "Set",
  colPower: "Module / Wechselrichter",
  colBattery: "Speicher",
  colMounting: "Montage",
  colYield: "Gesch. Ertrag",
  colSavings: "Gesch. Ersparnis",
  colPrice: "Preis",
  colPayback: "Amortisation",
  none: "–",
  noMounting: "nicht enthalten",
  priceAtAmazon: "siehe Amazon",
  perYear: "{value}/Jahr",
  years: "ca. {n} J.",
  detailsHeading: "Die Sets im Detail",
  countryNav: "Land wählen",
  linkLabel: "Balkonkraftwerke für {country} im Vergleich",
  cta: "Finde das passende Balkonkraftwerk",
  colShop: "Shop",
  guideHeading: "Balkonkraftwerke für {country}",
  guideHeadingBattery: "Balkonkraftwerke mit Speicher für {country}",
  guideNote:
    "Zwei Sets mit der kürzesten geschätzten Amortisation und eins von Amazon, für ein Südgeländer und {consumption} kWh im Jahr. Nach Datenblatt ausgewählt, nicht getestet.",
  orientationLink: "Wie viel weniger ein Ost-, West- oder Nordbalkon bringt",
};

const es: Record<KitsKey, string> = {
  title: "{count} kits solares de balcón para {country} comparados ({year})",
  description:
    "{count} kits solares de balcón para {country}: precio, amortización, producción y ahorro estimados, batería y montaje. Comparados por especificaciones.",
  h1: "Kits solares de balcón para {country}: comparativa",
  lead:
    "{count} kits que se venden en {country}, uno al lado de otro. Los comparamos según las especificaciones de fabricantes y tiendas; no hemos probado ninguno.",
  scenario:
    "Las estimaciones suponen módulos orientados al sur y montados como prevé el kit (en vertical en barandilla o pared, inclinados en soporte de suelo o azotea), un consumo de {consumption} kWh al año y un precio de la electricidad de {price} por kWh. Tu resultado depende de la orientación, las sombras y el consumo: el test lo calcula para ti.",
  priceNote:
    "Los precios de tiendas especializadas son aproximados, con la fecha en que los comprobamos. Los precios de Amazon cambian a menudo y solo se muestran en Amazon.",
  colKit: "Kit",
  colPower: "Módulos / inversor",
  colBattery: "Batería",
  colMounting: "Montaje",
  colYield: "Producción est.",
  colSavings: "Ahorro est.",
  colPrice: "Precio",
  colPayback: "Amortización",
  none: "–",
  noMounting: "no incluido",
  priceAtAmazon: "ver en Amazon",
  perYear: "{value}/año",
  years: "~{n} años",
  detailsHeading: "Los kits en detalle",
  countryNav: "Elige un país",
  linkLabel: "Kits solares de balcón para {country}: comparativa",
  cta: "Encuentra el kit adecuado para tu balcón",
  colShop: "Tienda",
  guideHeading: "Kits para {country}",
  guideHeadingBattery: "Kits con batería para {country}",
  guideNote:
    "Dos kits con la amortización estimada más corta y uno de Amazon, para una barandilla al sur y {consumption} kWh al año. Elegidos por especificaciones; no los hemos probado.",
  orientationLink: "Cuánto menos produce un balcón al este, oeste o norte",
};

const dict: Record<Locale, Record<KitsKey, string>> = { en, de, es };

export function useKits(locale: Locale) {
  return (key: KitsKey, vars: Record<string, string | number> = {}) =>
    dict[locale][key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

/** URL slug per country code, in English for every language. */
export const kitsSlug = { DE: "germany", AT: "austria", ES: "spain" } as const satisfies Record<CountryCode, string>;
