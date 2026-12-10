// Text for the guide "Balcony solar on an east, west or north balcony"
// (src/pages/[lang]/guides/orientation.astro).
// English is the reference; every language must define the same keys and sections.
//
// All numbers come from PVGIS (src/lib/pvgis.ts, queried 2026-12-10) and YIELD_FACTOR in
// src/lib/estimate.ts, filled in by the page. No other facts are stated.
// Left out on purpose: whether production matches the household's consumption profile
// (no source read), shade from neighbours or the balcony itself (PVGIS can't know it).
//
// Placeholders: {year} (title, description, h1; from src/lib/guides.ts)
// {vS} {vEW} {vN} {t60S} {t60EW} {t60N} {t35S} {t35EW} {t35N}: % of the ideal yield
// {exCity} {exS} {exE} {exW} {exN} {exWp}: example kit on a vertical railing in one city
import type { Locale } from "../locales";

export const sectionIds = ["vertical", "eastwest", "north", "tilt", "shade"] as const;
export type SectionId = (typeof sectionIds)[number];

interface GuideText {
  title: string;
  description: string;
  h1: string;
  lead: string;
  disclaimer: string;
  sections: Record<SectionId, { h: string; p: string[] }>;
  example: { h: string; text: string };
  table: {
    h: string;
    intro: string;
    verticalCaption: string;
    tiltedCaption: string;
    city: string;
    optimum: string;
    south: string;
    east: string;
    west: string;
    north: string;
  };
  cities: Record<string, string>;
  howItWorksLink: string;
  cta: string;
  sourcesHeading: string;
  sources: { pvgis: string };
  updated: string;
}

const en: GuideText = {
  title: "East, west or north balcony: solar yield ({year})",
  description:
    "How much a balcony solar kit produces facing south, east, west or north, hanging vertically or tilted: PVGIS figures for 11 German, Austrian and Spanish cities.",
  h1: "Balcony solar facing east, west or north: how much does it produce?",
  lead:
    "Direction matters less than most people think, and tilt matters more. Hanging vertically on a railing, modules produce about {vS}% of the ideal yield facing south, {vEW}% facing east or west, and only {vN}% facing north. Tilting them helps a lot: on a stand at 35°, east or west reaches about {t35EW}% and even north about {t35N}%. An east or west balcony can still be worth it; a north balcony with vertical modules rarely is.",
  disclaimer:
    "Figures from the EU's PVGIS solar calculator for city centres, averaged over 2005–2023, with 14% system losses and no shade. Real yields are lower if trees, buildings or the balcony itself shade the modules.",
  sections: {
    vertical: {
      h: "Why vertical modules lose about a third",
      p: [
        "Most balcony kits hang on the railing, so the modules stand almost vertical. The sun is high in summer, when there is the most light, so a vertical module catches it at a steep angle. Averaged over our 11 cities, a vertical south-facing module produces about {vS}% of what the same module would produce at the ideal tilt of roughly 35–40°.",
        "In the south (Madrid, Seville) the loss from hanging vertically is a bit larger than in the north, because the summer sun is even higher there.",
      ],
    },
    eastwest: {
      h: "East or west balcony",
      p: [
        "A vertical module facing east or west produces about {vEW}% of the ideal yield, roughly two thirds of what it would produce facing south. East and west are almost the same over a year; east produces in the morning, west in the afternoon.",
        "Depending on the kit price, your electricity price and how much of the power you use yourself, that can still pay off. Use the quiz to see the estimated savings and payback for your balcony.",
      ],
    },
    north: {
      h: "North balcony",
      p: [
        "Facing north, a vertical module gets almost no direct sun and produces only about {vN}% of the ideal yield. With a typical kit that is too little to recover the cost in a reasonable time.",
        "If you have a north balcony, the options are a spot with a better direction (a garden, a flat roof or a side wall) or modules tilted on a stand: at 35°, a north-facing module still reaches about {t35N}%.",
      ],
    },
    tilt: {
      h: "Tilting the modules helps most",
      p: [
        "Many railing and wall mounts let you tilt the modules away from the wall. At 60° from horizontal, PVGIS gives about {t60S}% of the ideal yield facing south, {t60EW}% facing east or west and {t60N}% facing north. At 35°, as on a ground stand or flat roof, it is about {t35S}%, {t35EW}% and {t35N}%.",
        "Before you tilt modules on a railing, check what the mount allows and make sure it is fixed securely; the rules for your country are in our country guides.",
      ],
    },
    shade: {
      h: "Shade beats direction",
      p: [
        "PVGIS includes mountains and hills on the horizon, but not nearby buildings, trees or the balcony above yours. Even partial shade on a module can reduce its output a lot, so a sunny east balcony can produce more than a shaded south balcony.",
      ],
    },
  },
  example: {
    h: "Example: a {exWp} Wp kit on a vertical railing in {exCity}",
    text: "South: about {exS} kWh a year. East: {exE} kWh. West: {exW} kWh. North: {exN} kWh. Our calculator also limits the yield when the inverter is much smaller than the modules.",
  },
  table: {
    h: "Yield per city",
    intro:
      "Annual yield in kWh per kWp of modules (multiply by 0.8 for an 800 Wp kit). \"Ideal\" is the best possible tilt facing south.",
    verticalCaption: "Vertical, 90° (railing or wall)",
    tiltedCaption: "Tilted, 35° (ground stand or flat roof)",
    city: "City",
    optimum: "Ideal",
    south: "South",
    east: "East",
    west: "West",
    north: "North",
  },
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
  howItWorksLink: "How a balcony solar kit works",
  cta: "Estimate the yield for your balcony",
  sourcesHeading: "Sources",
  sources: { pvgis: "PVGIS 5.3 (EU Joint Research Centre): photovoltaic yield calculator" },
  updated: "Last updated: {date}",
};

const de: GuideText = {
  title: "Balkonkraftwerk Ost, West oder Nord: Ertrag ({year})",
  description:
    "Wie viel ein Balkonkraftwerk nach Süden, Osten, Westen oder Norden bringt, senkrecht oder geneigt: PVGIS-Werte für 11 Städte in Deutschland, Österreich und Spanien.",
  h1: "Balkonkraftwerk nach Osten, Westen oder Norden: Wie viel Ertrag bringt es?",
  lead:
    "Die Himmelsrichtung ist weniger wichtig, als viele denken, die Neigung dagegen wichtiger. Senkrecht am Geländer bringen Module nach Süden etwa {vS} % des idealen Ertrags, nach Osten oder Westen {vEW} % und nach Norden nur {vN} %. Neigen hilft viel: Auf einer Aufständerung mit 35° schaffen Ost oder West etwa {t35EW} %, selbst Nord etwa {t35N} %. Ein Ost- oder Westbalkon kann sich trotzdem lohnen, ein Nordbalkon mit senkrechten Modulen selten.",
  disclaimer:
    "Werte aus dem EU-Solarrechner PVGIS für die Stadtzentren, Mittel 2005–2023, mit 14 % Systemverlusten und ohne Verschattung. Bäume, Gebäude oder der Balkon selbst können den echten Ertrag senken.",
  sections: {
    vertical: {
      h: "Warum senkrechte Module etwa ein Drittel verlieren",
      p: [
        "Die meisten Balkonkraftwerke hängen am Geländer, die Module stehen also fast senkrecht. Im Sommer, wenn es am meisten Licht gibt, steht die Sonne hoch und trifft ein senkrechtes Modul sehr schräg. Im Mittel unserer 11 Städte bringt ein senkrechtes Südmodul etwa {vS} % dessen, was dasselbe Modul in idealer Neigung von etwa 35–40° liefern würde.",
        "Im Süden (Madrid, Sevilla) ist der Verlust durch das senkrechte Hängen etwas größer als im Norden, weil die Sommersonne dort noch höher steht.",
      ],
    },
    eastwest: {
      h: "Ost- oder Westbalkon",
      p: [
        "Ein senkrechtes Modul nach Osten oder Westen bringt etwa {vEW} % des idealen Ertrags, rund zwei Drittel dessen, was es nach Süden liefern würde. Ost und West sind übers Jahr fast gleich; Ost produziert am Vormittag, West am Nachmittag.",
        "Je nach Preis des Sets, deinem Strompreis und deinem Eigenverbrauch kann sich das trotzdem lohnen. Im Quiz siehst du die geschätzte Ersparnis und Amortisation für deinen Balkon.",
      ],
    },
    north: {
      h: "Nordbalkon",
      p: [
        "Nach Norden bekommt ein senkrechtes Modul fast keine direkte Sonne und bringt nur etwa {vN} % des idealen Ertrags. Mit einem üblichen Set ist das zu wenig, um die Kosten in vernünftiger Zeit hereinzuholen.",
        "Mit einem Nordbalkon bleibt ein Platz mit besserer Richtung (Garten, Flachdach oder Seitenwand) oder eine Aufständerung: Mit 35° Neigung schafft ein Nordmodul noch etwa {t35N} %.",
      ],
    },
    tilt: {
      h: "Neigen bringt am meisten",
      p: [
        "Viele Geländer- und Wandhalterungen lassen sich von der Wand weg neigen. Bei 60° zur Waagerechten ergibt PVGIS nach Süden etwa {t60S} % des idealen Ertrags, nach Osten oder Westen {t60EW} % und nach Norden {t60N} %. Bei 35°, wie auf einer Bodenaufständerung oder dem Flachdach, sind es etwa {t35S} %, {t35EW} % und {t35N} %.",
        "Bevor du Module am Geländer neigst, prüfe, was die Halterung erlaubt, und befestige sie sicher; die Regeln für dein Land stehen in unseren Länder-Ratgebern.",
      ],
    },
    shade: {
      h: "Schatten wiegt schwerer als die Richtung",
      p: [
        "PVGIS berücksichtigt Berge und Hügel am Horizont, aber keine Nachbargebäude, Bäume oder den Balkon über dir. Schon teilweiser Schatten auf einem Modul kann den Ertrag stark senken. Ein sonniger Ostbalkon kann deshalb mehr bringen als ein verschatteter Südbalkon.",
      ],
    },
  },
  example: {
    h: "Beispiel: ein Set mit {exWp} Wp senkrecht am Geländer in {exCity}",
    text: "Süd: etwa {exS} kWh im Jahr. Ost: {exE} kWh. West: {exW} kWh. Nord: {exN} kWh. Unser Rechner begrenzt den Ertrag zusätzlich, wenn der Wechselrichter viel kleiner ist als die Module.",
  },
  table: {
    h: "Ertrag je Stadt",
    intro:
      "Jahresertrag in kWh pro kWp Modulleistung (für ein Set mit 800 Wp mal 0,8). „Ideal“ ist die bestmögliche Neigung nach Süden.",
    verticalCaption: "Senkrecht, 90° (Geländer oder Wand)",
    tiltedCaption: "Geneigt, 35° (Bodenaufständerung oder Flachdach)",
    city: "Stadt",
    optimum: "Ideal",
    south: "Süd",
    east: "Ost",
    west: "West",
    north: "Nord",
  },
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
  howItWorksLink: "So funktioniert ein Balkonkraftwerk",
  cta: "Ertrag für deinen Balkon schätzen",
  sourcesHeading: "Quellen",
  sources: { pvgis: "PVGIS 5.3 (Gemeinsame Forschungsstelle der EU): Photovoltaik-Ertragsrechner" },
  updated: "Zuletzt aktualisiert: {date}",
};

const es: GuideText = {
  title: "Kit solar en balcón al este, oeste o norte: producción ({year})",
  description:
    "Cuánto produce un kit solar de balcón orientado al sur, este, oeste o norte, en vertical o inclinado: datos de PVGIS para 11 ciudades de España, Alemania y Austria.",
  h1: "Kit solar en un balcón al este, oeste o norte: ¿cuánto produce?",
  lead:
    "La orientación importa menos de lo que se suele pensar, y la inclinación más. Colgados en vertical en una barandilla, los módulos producen alrededor del {vS} % del rendimiento ideal mirando al sur, el {vEW} % al este u oeste y solo el {vN} % al norte. Inclinarlos ayuda mucho: en un soporte a 35°, este u oeste llegan a cerca del {t35EW} % e incluso el norte al {t35N} %. Un balcón al este o al oeste puede compensar igualmente; uno al norte con módulos verticales, rara vez.",
  disclaimer:
    "Datos de la calculadora solar de la UE PVGIS para el centro de cada ciudad, media de 2005–2023, con un 14 % de pérdidas del sistema y sin sombras. Si árboles, edificios o el propio balcón dan sombra, la producción real será menor.",
  sections: {
    vertical: {
      h: "Por qué los módulos verticales pierden un tercio",
      p: [
        "La mayoría de los kits de balcón se cuelgan de la barandilla, así que los módulos quedan casi verticales. En verano, cuando hay más luz, el sol está alto y llega muy de lado a un módulo vertical. De media en nuestras 11 ciudades, un módulo vertical orientado al sur produce alrededor del {vS} % de lo que daría el mismo módulo con la inclinación ideal de unos 35–40°.",
        "En el sur (Madrid, Sevilla) la pérdida por colgarlos en vertical es algo mayor que en el norte, porque el sol de verano está aún más alto.",
      ],
    },
    eastwest: {
      h: "Balcón al este o al oeste",
      p: [
        "Un módulo vertical orientado al este o al oeste produce alrededor del {vEW} % del rendimiento ideal, unos dos tercios de lo que daría mirando al sur. Este y oeste son casi iguales a lo largo del año; el este produce por la mañana y el oeste por la tarde.",
        "Según el precio del kit, tu precio de la electricidad y cuánta energía consumas tú, puede compensar igualmente. Usa el test para ver el ahorro y la amortización estimados para tu balcón.",
      ],
    },
    north: {
      h: "Balcón al norte",
      p: [
        "Mirando al norte, un módulo vertical casi no recibe sol directo y produce solo alrededor del {vN} % del rendimiento ideal. Con un kit normal es demasiado poco para recuperar el coste en un plazo razonable.",
        "Con un balcón al norte, las opciones son otro sitio con mejor orientación (jardín, azotea o una pared lateral) o un soporte inclinado: a 35°, un módulo al norte aún llega al {t35N} %.",
      ],
    },
    tilt: {
      h: "Inclinar los módulos es lo que más ayuda",
      p: [
        "Muchos soportes de barandilla y pared permiten separar los módulos de la pared. A 60° sobre la horizontal, PVGIS da alrededor del {t60S} % del rendimiento ideal al sur, el {t60EW} % al este u oeste y el {t60N} % al norte. A 35°, como en un soporte de suelo o una azotea, es cerca del {t35S} %, {t35EW} % y {t35N} %.",
        "Antes de inclinar módulos en una barandilla, comprueba qué permite el soporte y fíjalo bien; las normas de tu país están en nuestras guías por país.",
      ],
    },
    shade: {
      h: "La sombra pesa más que la orientación",
      p: [
        "PVGIS tiene en cuenta montañas y colinas en el horizonte, pero no edificios cercanos, árboles ni el balcón de arriba. Incluso una sombra parcial sobre un módulo puede reducir mucho su producción, así que un balcón soleado al este puede producir más que uno al sur con sombra.",
      ],
    },
  },
  example: {
    h: "Ejemplo: un kit de {exWp} Wp en vertical en una barandilla en {exCity}",
    text: "Sur: unos {exS} kWh al año. Este: {exE} kWh. Oeste: {exW} kWh. Norte: {exN} kWh. Nuestra calculadora además limita la producción cuando el inversor es mucho más pequeño que los módulos.",
  },
  table: {
    h: "Producción por ciudad",
    intro:
      "Producción anual en kWh por kWp de módulos (multiplica por 0,8 para un kit de 800 Wp). «Ideal» es la mejor inclinación posible orientada al sur.",
    verticalCaption: "Vertical, 90° (barandilla o pared)",
    tiltedCaption: "Inclinado, 35° (soporte de suelo o azotea)",
    city: "Ciudad",
    optimum: "Ideal",
    south: "Sur",
    east: "Este",
    west: "Oeste",
    north: "Norte",
  },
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
  howItWorksLink: "Cómo funciona un kit solar de balcón",
  cta: "Calcula la producción de tu balcón",
  sourcesHeading: "Fuentes",
  sources: { pvgis: "PVGIS 5.3 (Centro Común de Investigación de la UE): calculadora de producción fotovoltaica" },
  updated: "Última actualización: {date}",
};

export const orientation: Record<Locale, GuideText> = { en, de, es };
