// Text for the city yield pages (src/pages/[lang]/yield/index.astro and [city].astro).
// English is the reference; every language must define the same keys.
// Figures come from src/lib/city-yields.ts (PVGIS); never add numbers by hand.
import type { Locale } from "./locales";

const en = {
  indexTitle: "Balcony solar yield in {count} cities ({year})",
  indexDescription:
    "How many kWh an 800 Wp balcony solar kit produces per year in {count} cities in Germany, Austria and Spain, vertical or tilted. Data from the EU's PVGIS.",
  indexH1: "Balcony solar yield by city",
  indexLead:
    "How much an 800 Wp kit produces in a year in each city, hanging vertically on a south-facing railing or tilted at 35° on a stand. Figures from the EU's PVGIS solar calculator for each city centre. Pick your city for other directions and the months.",
  colCity: "City",
  colVerticalSouth: "Vertical, south (kWh/yr)",
  colTiltedSouth: "Tilted 35°, south (kWh/yr)",
  title: "Balcony solar yield in {city}: kWh per month and year",
  titleShort: "Balcony solar yield in {city}",
  description:
    "About {v} kWh a year vertical, {t} kWh tilted at 35°: what an 800 Wp balcony solar kit yields in {city}, by direction and month.",
  h1: "Balcony solar yield in {city}",
  lead:
    "An 800 Wp balcony solar kit hanging vertically on a south-facing railing in {city} produces about {v} kWh a year. Tilted at 35° on a stand it makes about {t} kWh, and hanging vertically facing east or west about {ew} kWh. At {price} per kWh, the vertical south-facing kit saves about {save} a year in a household using {consumption} kWh.",
  disclaimer:
    "Figures from the EU's PVGIS solar calculator (SARAH3 satellite data 2005–2023, 14% system losses) for the centre of {city} ({lat}, {lon}), without shade from trees or buildings. Shade lowers the real yield.",
  dirHeading: "Yield by direction and mounting",
  dirCaption: "{city}: kWh per year for an 800 Wp kit",
  colDirection: "Direction",
  colVertical: "Vertical (railing, wall)",
  colTilted: "Tilted 35° (stand, flat roof)",
  south: "South",
  east: "East",
  west: "West",
  north: "North",
  monthHeading: "Yield per month",
  monthText:
    "Vertical modules make less than tilted ones in summer but keep up better in winter. Facing south, the vertical kit makes about {decV} kWh in December and {junV} kWh in June; the tilted one about {decT} kWh and {junT} kWh.",
  chartVertical: "{city}: 800 Wp, vertical, south, kWh per month",
  chartTilted: "{city}: 800 Wp, tilted 35°, south, kWh per month",
  compareHeading: "Compared with the rest of {country}",
  compareMore:
    "With the ideal tilt, {city} gets about {cityKwp} kWh per kWp a year, about {pct}% more than the {avg} kWh our quiz uses for {country}. The quiz's results are therefore slightly cautious for {city}.",
  compareLess:
    "With the ideal tilt, {city} gets about {cityKwp} kWh per kWp a year, about {pct}% less than the {avg} kWh our quiz uses for {country}. The quiz's results are therefore slightly optimistic for {city}.",
  compareSame:
    "With the ideal tilt, {city} gets about {cityKwp} kWh per kWp a year, close to the {avg} kWh our quiz uses for {country}.",
  otherCities: "Other cities in {country}",
  allCities: "All cities",
  kitsLink: "Compare the kits for {country}",
  rulesLink: "Balcony solar rules in {country}",
  cta: "Calculate your kit and payback",
  sourcesHeading: "Source",
  source: "PVGIS 5.3, EU Joint Research Centre (online calculator and data)",
  updated: "Data retrieved on {date}.",
  linkLabel: "Balcony solar yield by city",
};

export type CityKey = keyof typeof en;

const de: Record<CityKey, string> = {
  indexTitle: "Balkonkraftwerk-Ertrag in {count} Städten ({year})",
  indexDescription:
    "Wie viele kWh ein Balkonkraftwerk mit 800 Wp im Jahr in {count} Städten in Deutschland, Österreich und Spanien erzeugt, senkrecht oder geneigt (PVGIS).",
  indexH1: "Balkonkraftwerk-Ertrag nach Stadt",
  indexLead:
    "Wie viel ein Set mit 800 Wp im Jahr in jeder Stadt erzeugt, senkrecht am Südbalkon oder 35° geneigt auf einer Aufständerung. Zahlen aus dem Solarrechner PVGIS der EU für die jeweilige Innenstadt. Wähle deine Stadt für andere Richtungen und die Monate.",
  colCity: "Stadt",
  colVerticalSouth: "Senkrecht, Süd (kWh/Jahr)",
  colTiltedSouth: "35° geneigt, Süd (kWh/Jahr)",
  title: "Balkonkraftwerk Ertrag in {city}: kWh pro Monat und Jahr",
  titleShort: "Balkonkraftwerk Ertrag in {city}",
  description:
    "Etwa {v} kWh im Jahr senkrecht, {t} kWh bei 35° Neigung: So viel bringt ein 800-Wp-Balkonkraftwerk in {city}, nach Richtung und Monat (PVGIS).",
  h1: "Balkonkraftwerk-Ertrag in {city}",
  lead:
    "Ein Balkonkraftwerk mit 800 Wp, das senkrecht an einem Südbalkon hängt, erzeugt in {city} etwa {v} kWh im Jahr. Mit 35° Neigung auf einer Aufständerung sind es etwa {t} kWh, senkrecht nach Osten oder Westen etwa {ew} kWh. Bei {price} pro kWh spart das senkrechte Südset in einem Haushalt mit {consumption} kWh Verbrauch etwa {save} im Jahr.",
  disclaimer:
    "Zahlen aus dem Solarrechner PVGIS der EU (Satellitendaten SARAH3 2005–2023, 14 % Systemverluste) für die Innenstadt von {city} ({lat}, {lon}), ohne Verschattung durch Bäume oder Gebäude. Schatten senkt den echten Ertrag.",
  dirHeading: "Ertrag nach Richtung und Montage",
  dirCaption: "{city}: kWh pro Jahr für ein Set mit 800 Wp",
  colDirection: "Richtung",
  colVertical: "Senkrecht (Geländer, Wand)",
  colTilted: "35° geneigt (Aufständerung, Flachdach)",
  south: "Süden",
  east: "Osten",
  west: "Westen",
  north: "Norden",
  monthHeading: "Ertrag pro Monat",
  monthText:
    "Senkrechte Module erzeugen im Sommer weniger als geneigte, halten im Winter aber besser mit. Nach Süden bringt das senkrechte Set im Dezember etwa {decV} kWh und im Juni {junV} kWh, das geneigte etwa {decT} kWh und {junT} kWh.",
  chartVertical: "{city}: 800 Wp, senkrecht, Süden, kWh pro Monat",
  chartTilted: "{city}: 800 Wp, 35° geneigt, Süden, kWh pro Monat",
  compareHeading: "Im Vergleich zum Rest von {country}",
  compareMore:
    "Mit idealer Neigung kommt {city} auf etwa {cityKwp} kWh pro kWp im Jahr, etwa {pct} % mehr als die {avg} kWh, mit denen unser Quiz für {country} rechnet. Die Ergebnisse des Quiz sind für {city} also eher vorsichtig.",
  compareLess:
    "Mit idealer Neigung kommt {city} auf etwa {cityKwp} kWh pro kWp im Jahr, etwa {pct} % weniger als die {avg} kWh, mit denen unser Quiz für {country} rechnet. Die Ergebnisse des Quiz sind für {city} also etwas zu optimistisch.",
  compareSame:
    "Mit idealer Neigung kommt {city} auf etwa {cityKwp} kWh pro kWp im Jahr, nahe an den {avg} kWh, mit denen unser Quiz für {country} rechnet.",
  otherCities: "Weitere Städte in {country}",
  allCities: "Alle Städte",
  kitsLink: "Balkonkraftwerke für {country} vergleichen",
  rulesLink: "Regeln für Balkonkraftwerke in {country}",
  cta: "Set und Amortisation berechnen",
  sourcesHeading: "Quelle",
  source: "PVGIS 5.3, Gemeinsame Forschungsstelle der EU (Online-Rechner und Daten)",
  updated: "Daten abgerufen am {date}.",
  linkLabel: "Balkonkraftwerk-Ertrag nach Stadt",
};

const es: Record<CityKey, string> = {
  indexTitle: "Producción de un kit solar de balcón en {count} ciudades ({year})",
  indexDescription:
    "Cuántos kWh produce al año un kit solar de balcón de 800 Wp en {count} ciudades de España, Alemania y Austria, en vertical o inclinado. Datos de PVGIS de la UE.",
  indexH1: "Producción de un kit solar de balcón por ciudad",
  indexLead:
    "Cuánto produce al año un kit de 800 Wp en cada ciudad, colgado en vertical en una barandilla orientada al sur o inclinado a 35° en un soporte. Cifras de la calculadora solar PVGIS de la UE para el centro de cada ciudad. Elige tu ciudad para ver otras orientaciones y los meses.",
  colCity: "Ciudad",
  colVerticalSouth: "Vertical, sur (kWh/año)",
  colTiltedSouth: "Inclinado 35°, sur (kWh/año)",
  title: "Kit solar de balcón en {city}: producción por mes y año",
  titleShort: "Kit solar de balcón en {city}",
  description:
    "Unos {v} kWh al año en vertical y {t} kWh a 35°: lo que produce un kit solar de balcón de 800 Wp en {city}, por orientación y mes (PVGIS).",
  h1: "Producción de un kit solar de balcón en {city}",
  lead:
    "Un kit solar de balcón de 800 Wp colgado en vertical en una barandilla orientada al sur produce en {city} unos {v} kWh al año. Inclinado a 35° en un soporte produce unos {t} kWh, y en vertical mirando al este o al oeste unos {ew} kWh. A {price} por kWh, el kit vertical orientado al sur ahorra unos {save} al año en un hogar que consume {consumption} kWh.",
  disclaimer:
    "Cifras de la calculadora solar PVGIS de la UE (datos de satélite SARAH3 2005–2023, 14 % de pérdidas del sistema) para el centro de {city} ({lat}, {lon}), sin sombras de árboles ni edificios. Las sombras reducen la producción real.",
  dirHeading: "Producción por orientación y montaje",
  dirCaption: "{city}: kWh al año para un kit de 800 Wp",
  colDirection: "Orientación",
  colVertical: "Vertical (barandilla, pared)",
  colTilted: "Inclinado 35° (soporte, azotea)",
  south: "Sur",
  east: "Este",
  west: "Oeste",
  north: "Norte",
  monthHeading: "Producción por mes",
  monthText:
    "Los módulos verticales producen menos que los inclinados en verano, pero aguantan mejor en invierno. Orientado al sur, el kit vertical produce unos {decV} kWh en diciembre y {junV} kWh en junio; el inclinado, unos {decT} kWh y {junT} kWh.",
  chartVertical: "{city}: 800 Wp, vertical, sur, kWh por mes",
  chartTilted: "{city}: 800 Wp, inclinado 35°, sur, kWh por mes",
  compareHeading: "Comparado con el resto de {country}",
  compareMore:
    "Con la inclinación ideal, {city} recibe unos {cityKwp} kWh por kWp al año, alrededor de un {pct} % más que los {avg} kWh que usa nuestro test para {country}. Por eso, los resultados del test son algo prudentes para {city}.",
  compareLess:
    "Con la inclinación ideal, {city} recibe unos {cityKwp} kWh por kWp al año, alrededor de un {pct} % menos que los {avg} kWh que usa nuestro test para {country}. Por eso, los resultados del test son algo optimistas para {city}.",
  compareSame:
    "Con la inclinación ideal, {city} recibe unos {cityKwp} kWh por kWp al año, cerca de los {avg} kWh que usa nuestro test para {country}.",
  otherCities: "Otras ciudades de {country}",
  allCities: "Todas las ciudades",
  kitsLink: "Comparar los kits para {country}",
  rulesLink: "Normas para kits solares de balcón en {country}",
  cta: "Calcula tu kit y su amortización",
  sourcesHeading: "Fuente",
  source: "PVGIS 5.3, Centro Común de Investigación de la UE (calculadora en línea y datos)",
  updated: "Datos obtenidos el {date}.",
  linkLabel: "Producción de un kit solar de balcón por ciudad",
};

const dict: Record<Locale, Record<CityKey, string>> = { en, de, es };

export function useCity(locale: Locale) {
  return (key: CityKey, vars: Record<string, string | number> = {}) =>
    dict[locale][key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}
