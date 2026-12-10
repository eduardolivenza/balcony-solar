// Text for the per-kit pages (src/pages/[lang]/kit/[id].astro).
// English is the reference; every language must define the same keys.
// Rules: "based on specifications", never "tested"; Amazon offers show no price.
import type { Locale } from "./locales";

const en = {
  title: "{name}: specs, yield and payback",
  description:
    "{name}: {specs}. Estimated yield per month and year, savings and payback for {countries}, based on the specifications.",
  lead:
    "{specs}. Specifications from the manufacturer and shop, with our estimated yield and payback for {countries}. We haven't tested this kit.",
  breadcrumb: "Kits",
  specsHeading: "Specifications",
  rowModules: "Module power",
  rowInverter: "Inverter output",
  rowBattery: "Battery",
  rowMounting: "Mounting",
  rowCountries: "Sold for",
  noBattery: "none",
  noMounting: "not included (buy separately)",
  specsBattery: "{kwh} kWh battery",
  buyHeading: "Where to buy",
  colCountry: "Country",
  colShop: "Shop",
  colPrice: "Price",
  priceChecked: "~{price} (checked {date})",
  priceAtAmazon: "Current price on Amazon",
  estimateHeading: "Estimated yield and payback in {country}",
  scenario:
    "Modules mounted the way the kit is designed ({mounting}), a household using {consumption} kWh a year and electricity at {price} per kWh. Shade and your own use change the result: the quiz calculates it for your balcony.",
  vertical: "vertical",
  tilted: "tilted at 35°",
  colDirection: "Direction",
  colYield: "Yield per year (kWh)",
  colSavings: "Savings per year",
  colPayback: "Payback",
  south: "South",
  eastWest: "East or west",
  north: "North",
  years: "~{n} yrs",
  none: "–",
  paybackNote: "Payback needs a known price, so it is only shown for specialist shops.",
  monthlyHeading: "Production per month",
  monthlyCaption: "{name}, south, {mounting}, {country}: estimated kWh per month",
  compareLink: "Compare all {count} kits for {country}",
  batteryLink: "Is a battery worth it? Guide and calculator",
  cta: "Find the right kit for your balcony",
};

export type KitKey = keyof typeof en;

const de: Record<KitKey, string> = {
  title: "{name}: Daten, Ertrag und Amortisation",
  description:
    "{name}: {specs}. Geschätzter Ertrag pro Monat und Jahr, Ersparnis und Amortisation für {countries}, auf Basis des Datenblatts.",
  lead:
    "{specs}. Daten von Hersteller und Shop, mit unserem geschätzten Ertrag und der Amortisation für {countries}. Getestet haben wir dieses Set nicht.",
  breadcrumb: "Sets",
  specsHeading: "Technische Daten",
  rowModules: "Modulleistung",
  rowInverter: "Wechselrichter",
  rowBattery: "Speicher",
  rowMounting: "Montage",
  rowCountries: "Erhältlich für",
  noBattery: "keiner",
  noMounting: "nicht enthalten (separat kaufen)",
  specsBattery: "{kwh} kWh Speicher",
  buyHeading: "Wo kaufen",
  colCountry: "Land",
  colShop: "Shop",
  colPrice: "Preis",
  priceChecked: "ca. {price} (geprüft am {date})",
  priceAtAmazon: "Aktueller Preis bei Amazon",
  estimateHeading: "Geschätzter Ertrag und Amortisation in {country}",
  scenario:
    "Module montiert wie vom Set vorgesehen ({mounting}), ein Haushalt mit {consumption} kWh Verbrauch im Jahr und ein Strompreis von {price} pro kWh. Verschattung und dein Verbrauch ändern das Ergebnis: Das Quiz rechnet es für deinen Balkon aus.",
  vertical: "senkrecht",
  tilted: "35° geneigt",
  colDirection: "Richtung",
  colYield: "Ertrag pro Jahr (kWh)",
  colSavings: "Ersparnis pro Jahr",
  colPayback: "Amorti\u00adsation",
  south: "Süden",
  eastWest: "Osten oder Westen",
  north: "Norden",
  years: "ca. {n} J.",
  none: "–",
  paybackNote: "Für die Amortisation braucht es einen bekannten Preis, daher steht sie nur bei Fachhändlern.",
  monthlyHeading: "Ertrag pro Monat",
  monthlyCaption: "{name}, Süden, {mounting}, {country}: geschätzte kWh pro Monat",
  compareLink: "Alle {count} Sets für {country} vergleichen",
  batteryLink: "Lohnt sich ein Speicher? Ratgeber und Rechner",
  cta: "Finde das passende Balkonkraftwerk",
};

const es: Record<KitKey, string> = {
  title: "{name}: datos, producción y amortización",
  description:
    "{name}: {specs}. Producción estimada por mes y año, ahorro y amortización para {countries}, según las especificaciones.",
  lead:
    "{specs}. Especificaciones del fabricante y la tienda, con nuestra producción y amortización estimadas para {countries}. No hemos probado este kit.",
  breadcrumb: "Kits",
  specsHeading: "Especificaciones",
  rowModules: "Potencia de módulos",
  rowInverter: "Potencia del inversor",
  rowBattery: "Batería",
  rowMounting: "Montaje",
  rowCountries: "A la venta para",
  noBattery: "no",
  noMounting: "no incluido (se compra aparte)",
  specsBattery: "batería de {kwh} kWh",
  buyHeading: "Dónde comprar",
  colCountry: "País",
  colShop: "Tienda",
  colPrice: "Precio",
  priceChecked: "~{price} (comprobado el {date})",
  priceAtAmazon: "Precio actual en Amazon",
  estimateHeading: "Producción y amortización estimadas en {country}",
  scenario:
    "Módulos montados como prevé el kit ({mounting}), un hogar que consume {consumption} kWh al año y electricidad a {price} por kWh. Las sombras y tu consumo cambian el resultado: el test lo calcula para tu balcón.",
  vertical: "en vertical",
  tilted: "inclinados a 35°",
  colDirection: "Orienta\u00adción",
  colYield: "Producción al año (kWh)",
  colSavings: "Ahorro al año",
  colPayback: "Amorti\u00adzación",
  south: "Sur",
  eastWest: "Este u oeste",
  north: "Norte",
  years: "~{n} años",
  none: "–",
  paybackNote: "La amortización necesita un precio conocido, por eso solo aparece en tiendas especializadas.",
  monthlyHeading: "Producción por mes",
  monthlyCaption: "{name}, sur, {mounting}, {country}: kWh estimados por mes",
  compareLink: "Comparar los {count} kits para {country}",
  batteryLink: "¿Merece la pena una batería? Guía y calculadora",
  cta: "Encuentra el kit adecuado para tu balcón",
};

const dict: Record<Locale, Record<KitKey, string>> = { en, de, es };

export function useKit(locale: Locale) {
  return (key: KitKey, vars: Record<string, string | number> = {}) =>
    dict[locale][key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}
