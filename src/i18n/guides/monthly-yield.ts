// Text for the guide "How much does a balcony solar kit produce per month?"
// (src/pages/[lang]/guides/monthly-yield.astro).
// English is the reference; every language must define the same keys and sections.
//
// All numbers come from PVGIS monthly data (src/lib/monthly.ts, queried 2026-12-10), filled in
// by the page. No other facts are stated. Left out on purpose (no source read): snow cover,
// consumption profiles over the year, how much a battery stores per month.
//
// Placeholders: {year} (title, description, h1; from src/lib/guides.ts)
// {country} {exCity} {exWp}: example country/city (Spain/Madrid for es, else Germany/Berlin)
// {exDec} {exJun}: kWh in December/June, vertical south; {exDecT} {exJunT}: same at 35°
// {vWinter} {tWinter} {ewWinter} {nWinter}: % of the year's yield in Oct–Mar for vertical south,
//   35° south, vertical east/west, vertical north (averages for {country})
// {madDec} {madJun}: Madrid, vertical south, December/June
import type { Locale } from "../locales";

export const sectionIds = ["vertical", "spain", "eastwest", "use"] as const;
export type SectionId = (typeof sectionIds)[number];

interface GuideText {
  title: string;
  description: string;
  h1: string;
  lead: string;
  disclaimer: string;
  sections: Record<SectionId, { h: string; p: string[] }>;
  charts: { h: string; intro: string; vertical: string; tilted: string };
  table: {
    h: string;
    caption: string;
    city: string;
    verticalDec: string;
    verticalJun: string;
    tiltedDec: string;
    tiltedJun: string;
  };
  chartTable: string;
  chartMonth: string;
  cities: Record<string, string>;
  orientationLink: string;
  cta: string;
  sourcesHeading: string;
  sources: { pvgis: string };
  updated: string;
}

const en: GuideText = {
  title: "Balcony solar yield per month and in winter ({year})",
  description:
    "How much an 800 Wp balcony solar kit produces each month, vertical or tilted, in winter and summer: PVGIS figures for 11 German, Austrian and Spanish cities.",
  h1: "How much does a balcony solar kit produce per month?",
  lead:
    "An {exWp} Wp kit hanging vertically on a south-facing railing in {exCity} produces about {exDec} kWh in December and {exJun} kWh in June. Tilted at 35°, it makes much more in June ({exJunT} kWh) but less in December ({exDecT} kWh). Vertical modules spread their yield more evenly over the year: in {country}, about {vWinter}% of it falls between October and March, against {tWinter}% for modules tilted at 35°.",
  disclaimer:
    "Figures from the EU's PVGIS solar calculator for city centres, averaged over 2005–2023, with 14% system losses and no shade. Single months in a real year can be higher or lower.",
  sections: {
    vertical: {
      h: "Why vertical modules do better in winter",
      p: [
        "In winter the sun stays low, so its light hits a vertical module almost head-on. In summer it is high and hits a vertical module at a steep angle, while a tilted module faces it better. That is why a module on a railing loses a lot in summer compared with a tilted one, but little or nothing in winter.",
        "Over the whole year a tilted module still produces more (see our orientation guide). The difference is when: a vertical south-facing kit gives you a steadier amount every month.",
      ],
    },
    spain: {
      h: "Spain: more in winter than in summer on a south balcony",
      p: [
        "In Spain the effect is strong enough to turn the year around. A vertical {exWp} Wp kit facing south in Madrid produces about {madDec} kWh in December and only {madJun} kWh in June, because the summer sun stands so high.",
      ],
    },
    eastwest: {
      h: "East, west and north: mostly in summer",
      p: [
        "Modules facing east, west or north catch mainly the long summer days. In {country}, a vertical east or west kit produces only about {ewWinter}% of its year between October and March, and a north-facing one about {nWinter}%. In winter they deliver very little.",
      ],
    },
    use: {
      h: "What this means for you",
      p: [
        "In winter a kit covers less of your electricity use, and there is less surplus left to store in a battery. Our quiz shows the monthly split for your own direction and mounting below the first result.",
      ],
    },
  },
  charts: {
    h: "Month by month in three cities",
    intro: "Per {exWp} Wp of modules facing south. Both charts of a city use the same scale.",
    vertical: "{city}: vertical (90°), kWh",
    tilted: "{city}: tilted 35°, kWh",
  },
  table: {
    h: "December and June in 11 cities",
    caption: "kWh per month for {exWp} Wp facing south",
    city: "City",
    verticalDec: "Vertical, Dec",
    verticalJun: "Vertical, Jun",
    tiltedDec: "35°, Dec",
    tiltedJun: "35°, Jun",
  },
  chartTable: "Show as table",
  chartMonth: "Month",
  cities: {
    Hamburg: "Hamburg",
    Berlin: "Berlin",
    Munich: "Munich",
    Vienna: "Vienna",
    Graz: "Graz",
    Innsbruck: "Innsbruck",
    Madrid: "Madrid",
    Barcelona: "Barcelona",
    Valencia: "Valencia",
    Seville: "Seville",
    Bilbao: "Bilbao",
  },
  orientationLink: "Yield by direction and tilt",
  cta: "See the monthly yield for your balcony",
  sourcesHeading: "Sources",
  sources: { pvgis: "PVGIS 5.3, EU Joint Research Centre (monthly data, queried 10 Dec 2026)" },
  updated: "Last updated: {date}",
};

const de: GuideText = {
  title: "Balkonkraftwerk-Ertrag pro Monat und im Winter ({year})",
  description:
    "Wie viel ein Balkonkraftwerk mit 800 Wp pro Monat erzeugt, senkrecht oder geneigt, im Winter und im Sommer: PVGIS-Werte für 11 Städte in Deutschland, Österreich und Spanien.",
  h1: "Wie viel Strom erzeugt ein Balkonkraftwerk pro Monat?",
  lead:
    "Ein Set mit {exWp} Wp, das senkrecht an einem Südbalkon in {exCity} hängt, erzeugt im Dezember etwa {exDec} kWh und im Juni {exJun} kWh. Mit 35° Neigung sind es im Juni deutlich mehr ({exJunT} kWh), im Dezember aber weniger ({exDecT} kWh). Senkrechte Module verteilen ihren Ertrag gleichmäßiger übers Jahr: In {country} fallen etwa {vWinter} % davon von Oktober bis März an, bei 35° Neigung {tWinter} %.",
  disclaimer:
    "Werte aus dem PVGIS-Solarrechner der EU für Stadtzentren, gemittelt über 2005–2023, mit 14 % Systemverlusten und ohne Verschattung. Einzelne Monate eines echten Jahres können höher oder niedriger ausfallen.",
  sections: {
    vertical: {
      h: "Warum senkrechte Module im Winter besser abschneiden",
      p: [
        "Im Winter steht die Sonne tief, ihr Licht trifft ein senkrechtes Modul fast frontal. Im Sommer steht sie hoch und trifft ein senkrechtes Modul sehr schräg, ein geneigtes dagegen besser. Deshalb verliert ein Modul am Geländer im Sommer viel gegenüber einem geneigten, im Winter aber wenig oder nichts.",
        "Übers ganze Jahr erzeugt ein geneigtes Modul trotzdem mehr (siehe unseren Ratgeber zur Ausrichtung). Der Unterschied liegt im Wann: Ein senkrechtes Südset liefert jeden Monat eine gleichmäßigere Menge.",
      ],
    },
    spain: {
      h: "Spanien: am Südbalkon mehr im Winter als im Sommer",
      p: [
        "In Spanien ist der Effekt so stark, dass sich das Jahr umdreht. Ein senkrechtes Set mit {exWp} Wp nach Süden erzeugt in Madrid im Dezember etwa {madDec} kWh und im Juni nur {madJun} kWh, weil die Sommersonne so hoch steht.",
      ],
    },
    eastwest: {
      h: "Ost, West und Nord: vor allem im Sommer",
      p: [
        "Module nach Osten, Westen oder Norden fangen vor allem die langen Sommertage ein. In {country} erzeugt ein senkrechtes Ost- oder West-Set nur etwa {ewWinter} % seines Jahresertrags von Oktober bis März, ein Nord-Set etwa {nWinter} %. Im Winter liefern sie sehr wenig.",
      ],
    },
    use: {
      h: "Was das für dich bedeutet",
      p: [
        "Im Winter deckt ein Set weniger von deinem Stromverbrauch, und es bleibt weniger Überschuss für einen Speicher übrig. Unser Quiz zeigt unter dem ersten Ergebnis die Monatsverteilung für deine Ausrichtung und Montage.",
      ],
    },
  },
  charts: {
    h: "Monat für Monat in drei Städten",
    intro: "Pro {exWp} Wp Module nach Süden. Beide Diagramme einer Stadt haben dieselbe Skala.",
    vertical: "{city}: senkrecht (90°), kWh",
    tilted: "{city}: 35° geneigt, kWh",
  },
  table: {
    h: "Dezember und Juni in 11 Städten",
    caption: "kWh pro Monat für {exWp} Wp nach Süden",
    city: "Stadt",
    verticalDec: "Senkrecht, Dez.",
    verticalJun: "Senkrecht, Juni",
    tiltedDec: "35°, Dez.",
    tiltedJun: "35°, Juni",
  },
  chartTable: "Als Tabelle anzeigen",
  chartMonth: "Monat",
  cities: {
    Hamburg: "Hamburg",
    Berlin: "Berlin",
    Munich: "München",
    Vienna: "Wien",
    Graz: "Graz",
    Innsbruck: "Innsbruck",
    Madrid: "Madrid",
    Barcelona: "Barcelona",
    Valencia: "Valencia",
    Seville: "Sevilla",
    Bilbao: "Bilbao",
  },
  orientationLink: "Ertrag nach Ausrichtung und Neigung",
  cta: "Monatsertrag für deinen Balkon berechnen",
  sourcesHeading: "Quellen",
  sources: { pvgis: "PVGIS 5.3, Gemeinsame Forschungsstelle der EU (Monatswerte, abgefragt am 10.12.2026)" },
  updated: "Zuletzt aktualisiert: {date}",
};

const es: GuideText = {
  title: "Producción de un kit solar de balcón por mes e invierno ({year})",
  description:
    "Cuánto produce cada mes un kit solar de balcón de 800 Wp, vertical o inclinado, en invierno y en verano: datos de PVGIS para 11 ciudades de España, Alemania y Austria.",
  h1: "¿Cuánto produce un kit solar de balcón cada mes?",
  lead:
    "Un kit de {exWp} Wp colgado en vertical en una barandilla orientada al sur en {exCity} produce unos {exDec} kWh en diciembre y {exJun} kWh en junio. Inclinado a 35°, produce mucho más en junio ({exJunT} kWh) y algo menos en diciembre ({exDecT} kWh). Los módulos verticales reparten su producción de forma más uniforme: en {country}, alrededor del {vWinter} % llega entre octubre y marzo, frente al {tWinter} % con módulos inclinados a 35°.",
  disclaimer:
    "Datos de la calculadora solar PVGIS de la UE para el centro de cada ciudad, media de 2005–2023, con un 14 % de pérdidas y sin sombras. Cada mes de un año real puede salir más alto o más bajo.",
  sections: {
    vertical: {
      h: "Por qué los módulos verticales rinden mejor en invierno",
      p: [
        "En invierno el sol está bajo y su luz llega casi de frente a un módulo vertical. En verano está alto y llega muy inclinada a un módulo vertical, mientras que un módulo inclinado la aprovecha mejor. Por eso un módulo en la barandilla pierde mucho en verano frente a uno inclinado, pero poco o nada en invierno.",
        "En el conjunto del año, un módulo inclinado sigue produciendo más (consulta nuestra guía de orientación). La diferencia está en cuándo: un kit vertical al sur da una cantidad más constante cada mes.",
      ],
    },
    spain: {
      h: "España: en un balcón al sur, más en invierno que en verano",
      p: [
        "En España el efecto es tan fuerte que invierte el año. Un kit vertical de {exWp} Wp orientado al sur en Madrid produce unos {madDec} kWh en diciembre y solo {madJun} kWh en junio, porque el sol de verano está muy alto.",
      ],
    },
    eastwest: {
      h: "Este, oeste y norte: sobre todo en verano",
      p: [
        "Los módulos orientados al este, al oeste o al norte aprovechan sobre todo los días largos de verano. En {country}, un kit vertical al este o al oeste produce solo alrededor del {ewWinter} % de su año entre octubre y marzo, y uno al norte alrededor del {nWinter} %. En invierno producen muy poco.",
      ],
    },
    use: {
      h: "Qué significa para ti",
      p: [
        "En invierno el kit cubre menos de tu consumo y queda menos excedente para guardar en una batería. Nuestro test muestra el reparto por meses para tu orientación y montaje debajo del primer resultado.",
      ],
    },
  },
  charts: {
    h: "Mes a mes en tres ciudades",
    intro: "Por cada {exWp} Wp de módulos orientados al sur. Los dos gráficos de cada ciudad usan la misma escala.",
    vertical: "{city}: vertical (90°), kWh",
    tilted: "{city}: inclinado a 35°, kWh",
  },
  table: {
    h: "Diciembre y junio en 11 ciudades",
    caption: "kWh al mes para {exWp} Wp orientados al sur",
    city: "Ciudad",
    verticalDec: "Vertical, dic.",
    verticalJun: "Vertical, jun.",
    tiltedDec: "35°, dic.",
    tiltedJun: "35°, jun.",
  },
  chartTable: "Ver como tabla",
  chartMonth: "Mes",
  cities: {
    Hamburg: "Hamburgo",
    Berlin: "Berlín",
    Munich: "Múnich",
    Vienna: "Viena",
    Graz: "Graz",
    Innsbruck: "Innsbruck",
    Madrid: "Madrid",
    Barcelona: "Barcelona",
    Valencia: "Valencia",
    Seville: "Sevilla",
    Bilbao: "Bilbao",
  },
  orientationLink: "Producción según orientación e inclinación",
  cta: "Calcula la producción mensual de tu balcón",
  sourcesHeading: "Fuentes",
  sources: { pvgis: "PVGIS 5.3, Centro Común de Investigación de la UE (datos mensuales, consultados el 10/12/2026)" },
  updated: "Última actualización: {date}",
};

export const monthlyYieldGuide: Record<Locale, GuideText> = { en, de, es };
