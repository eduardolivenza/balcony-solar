// Text for the guide "Balcony solar with a battery: is it worth it?"
// (src/pages/[lang]/guides/battery.astro).
// English is the reference; every language must define the same keys and sections.
//
// Facts come only from these sources, read on 2026-12-02:
// - VZ  = Verbraucherzentrale Niedersachsen, "Batteriespeicher für Balkonkraftwerke: Lohnt sich das?", Stand 01.07.2026
//   https://www.verbraucherzentrale-niedersachsen.de/wissen/energie/erneuerbare-energien/batteriespeicher-fuer-balkonkraftwerke-lohnt-sich-das-123659
// - ADAC = "Speicher für Balkonkraftwerk: Was er 2026 kostet und wann er sich lohnt", 17.09.2026
//   https://www.adac.de/rund-ums-haus/energie/versorgung/balkonkraftwerk-speicher/
//   (its examples were calculated with the HTW Berlin Stecker-Solar-Simulator)
// - VZB = Verbraucherzentrale Bundesverband, "Gesetze und Normen für Steckersolar", Stand 21.10.2026
//   (registration of storage with the grid operator, form F.1.2; storage not covered by the product norm)
// Austria and Spain sections, sources read 2026-12-10:
// - ElWG (BGBl. I Nr. 91/2025) § 6 Z 78 (Kleinsterzeugungsanlagen: Maximalkapazität höchstens 0,8 kW) and
//   Z 105 (Maximalkapazität = max. continuous active power a generating plant can produce)
//   https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_I_91/BGBLA_2025_I_91.html
// - oesterreich.gv.at "Photovoltaik-Förderaktionen" (updated 21.01.2026): EAG investment grant covers
//   storage only if built at the same time as a new grid-connected PV plant; 2026 calls 23.4.–11.5.,
//   16.–30.6., 8.–22.10.2026; 0 % VAT on PV modules ended 31.3.2025.
//   https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/1/Seite.2430320
// - E-Control mini-PV FAQ and oesterreich.gv.at self-generation page: no mention of batteries.
// - IDAE "Preguntas frecuentes sobre autoconsumo" v2 (March 2023), Q89–91
//   https://www.idae.es/sites/default/files/documentos/idae/tecnologias/energias_renovables/OFICINA-de-AUTOCONSUMO/2023-03-31-99_preguntas_FAQ_v2.pdf
// - MITECO autoconsumo FAQ (no date): installed PV power = max. inverter power
//   https://www.miteco.gob.es/es/energia/energia-electrica/electricidad/autoconsumo-electrico/preguntas-frecuentes-autoconsumo.html
// - IDAE aid page RD 477/2021: programmes ran "hasta el 31 de diciembre de 2023"
//   https://www.idae.es/ayudas-y-financiacion/para-energias-renovables-en-autoconsumo-almacenamiento-y-termicas-sector
// Interpretation, worded as such: whether a battery with its own extra AC output counts towards
// the 0.8 kW (AT) or 800 VA (ES) threshold. No source addresses plug-in batteries directly.
// Known conflict: VZB says storage must also be registered with the grid operator (F.1.2);
// ADAC says a separate grid-operator registration is no longer needed since May 2024.
// The page states both and tells readers to ask their grid operator.
//
// Placeholders: {year} (title, description, h1; from src/lib/guides.ts) {priceDE} {priceAT} {priceES} {maxPerKwp} {noLow} {noHigh} {battLow} {battHigh}
import type { Locale } from "../locales";

/** HTW Berlin rule of thumb, as quoted by ADAC: at most 1.5 kWh storage per kWp of modules. */
export const MAX_KWH_PER_KWP = 1.5;

/**
 * ADAC example (HTW simulator): 880 Wp kit, 808 kWh/year production, south, 60° tilt,
 * 35 ct/kWh +1 %/year, 15 years. Kit 350 € without storage, 950 € with 2 kWh.
 */
export const adacScenarios = [
  {
    consumptionKwh: 1200,
    without: { useRate: 33, selfSupply: 22, savings: 92, payback: 4 },
    with: { useRate: 73, selfSupply: 49, savings: 206, payback: 5 },
  },
  {
    consumptionKwh: 2400,
    without: { useRate: 51, selfSupply: 17, savings: 145, payback: 3 },
    with: { useRate: 88, selfSupply: 30, savings: 248, payback: 4 },
  },
] as const;

export const sectionIds = ["effect", "when", "size", "cost", "life", "register", "austria", "spain"] as const;
export type SectionId = (typeof sectionIds)[number];

interface GuideText {
  title: string;
  description: string;
  h1: string;
  lead: string;
  disclaimer: string;
  sections: Record<SectionId, { h: string; p: string[]; list?: string[] }>;
  table: {
    caption: string;
    household: string;
    without: string;
    with: string;
    useRate: string;
    selfSupply: string;
    savings: string;
    payback: string;
    years: string;
  };
  kits: {
    h: string;
    intro: string;
    kit: string;
    modules: string;
    battery: string;
    ratio: string;
    price: string;
    overRule: string;
    priceNote: string;
  };
  calculator: {
    h: string;
    intro: string;
    country: string;
    modules: string;
    direction: string;
    mounting: string;
    vertical: string;
    tilted: string;
    consumption: string;
    price: string;
    extra: string;
    caption: string;
    without: string;
    with: string;
    production: string;
    used: string;
    savings: string;
    gain: string;
    payback: string;
    lifetime: string;
    noGain: string;
    quizLink: string;
    howH: string;
    text: string;
  };
  rulesLink: string;
  cta: string;
  sourcesHeading: string;
  sources: { vz: string; adac: string; htw: string; vzb: string; elwg: string; oegv: string; idae: string; miteco: string };
  countryLinks: { austria: string; spain: string };
  updated: string;
}

const en: GuideText = {
  title: "Balcony solar with battery: is it worth it? ({year})",
  description:
    "When a battery pays off for a balcony solar kit, what size makes sense, what it costs, and the rules in Germany, Austria and Spain.",
  h1: "Balcony solar with a battery: is it worth it?",
  lead:
    "A battery stores the solar power you don't use during the day so you can use it in the evening. According to the ADAC you can usually use about a third more of your solar power with one. It only pays off in some cases: mainly with larger kits (three or four modules), when you are away during the day and use power in the evening. For small two-module kits, the Verbraucherzentrale Niedersachsen calls the economics \"not so attractive\".",
  disclaimer:
    "AI-assisted summary of the sources listed at the end, not financial advice. The examples are German calculations; your result depends on your consumption, prices and location.",
  sections: {
    effect: {
      h: "What a battery changes: an example",
      p: [
        "The ADAC calculated a kit with 880 Wp of modules (about 808 kWh per year) with and without a 2 kWh battery, for a one-person and a three-person household. The battery roughly doubles the share of solar power used at home, but because the kit costs more (950 € instead of 350 € in the example), the payback time gets about one year longer.",
      ],
    },
    when: {
      h: "When a battery pays off, and when it doesn't",
      p: ["According to the ADAC and the Verbraucherzentrale Niedersachsen, a battery makes sense if:"],
      list: [
        "your kit regularly produces more power during the day than you use,",
        "you still need power in the evening or at night,",
        "you have several modules (larger kits produce more surplus).",
      ],
    },
    size: {
      h: "What size makes sense",
      p: [
        "Batteries for balcony solar typically store between 1 and 5 kWh; the ADAC calls 1 to 2 kWh usually sensible. Two rules of thumb: at most {maxPerKwp} kWh of storage per kWp of modules (HTW Berlin, quoted by the ADAC), and about 1 kWh of storage per 1,000 kWh of annual consumption (Verbraucherzentrale Niedersachsen).",
        "If in doubt, the ADAC advises buying slightly smaller: a battery that is rarely fully charged and discharged doesn't pay for itself, and its lifetime can suffer.",
      ],
    },
    cost: {
      h: "What it costs",
      p: [
        "The Verbraucherzentrale Niedersachsen gives 200 to 400 € per kWh of storage capacity, with simple models from under 300 €. According to the ADAC, a set of two to four modules with a 1.5 to 2 kWh battery costs between 700 and 1,700 €.",
        "If you use a lot of power during the day, for example when working from home, you often do better without a battery (ADAC). Some cities and states subsidise balcony solar with 50 to 500 €.",
      ],
    },
    life: {
      h: "Lifetime and safety",
      p: [
        "Most batteries use lithium iron phosphate (LFP) cells. The Verbraucherzentrale Niedersachsen mentions more than 6,000 charge cycles and 10-year warranties; the ADAC expects a lifetime of 10 to 15 years, shorter than the kit itself (20 to 30 years).",
        "There is no safety norm yet for plug-in solar devices with storage; the product norm VDE V 0126-95 only covers devices without one. Buy a battery with a declaration of conformity according to VDE-AR-N 4105. Outdoors it must be protected from rain, snow, frost and strong heat.",
      ],
    },
    register: {
      h: "Registration in Germany",
      p: [
        "Register the battery in the Marktstammdatenregister, together with the kit if you buy them as a set, within one month. The Verbraucherzentrale Bundesverband says kits with storage must also be registered with the grid operator (form F.1.2); the ADAC says a separate registration with the grid operator is no longer needed since May 2024. Ask your grid operator which applies.",
      ],
    },
    austria: {
      h: "Austria: no special battery rules, no open grant",
      p: [
        "The official Austrian sources we read don't mention batteries for balcony kits. What counts is the limit for very small generators: a total maximum output of at most 800 W per connection point (§ 6 no. 78 ElWG). If the battery delivers its power through the kit's 800 W inverter, the output stays within that limit. A battery with its own additional inverter could add to it; mention the battery when you notify your grid operator and ask.",
        "The federal investment grant (EAG) covers storage only when it is built together with a new grid-connected PV system, and the 2026 calls ended in October. The 0% VAT on PV modules ended on 31 March 2025.",
        "With an average price of {priceAT} per kWh (Germany: {priceDE}), each stored kilowatt hour saves a little less, so a battery takes a little longer to pay off.",
      ],
    },
    spain: {
      h: "Spain: allowed, but the antivertido rule stays",
      p: [
        "Batteries are allowed with every self-consumption mode, but not required (IDAE FAQ, question 89). They store the power you don't use at the moment; only when they are full is there surplus (question 90). Without surplus export you still need the anti-export device.",
        "According to IDAE, storage shares metering and protection equipment with the generation and is charged directly with the power from the installation (question 91). Installed power counts as the maximum inverter power (MITECO), so check the total output of kit and battery against the 800 VA case in our Spain guide.",
        "The national storage grants (RD 477/2021) ran until 31 December 2023; we found no open national programme. With an average price of {priceES} per kWh (Germany: {priceDE}), each stored kilowatt hour saves less than in Germany, so a battery takes longer to pay off.",
      ],
    },
  },
  table: {
    caption: "ADAC example: 880 Wp kit, 35 ct/kWh, 15 years (calculated with the HTW Berlin simulator)",
    household: "{kwh} kWh/year household",
    without: "without battery",
    with: "with 2 kWh battery",
    useRate: "Solar power used at home",
    selfSupply: "Share of consumption covered",
    savings: "Savings per year",
    payback: "Payback",
    years: "{n} years",
  },
  kits: {
    h: "Kits with a battery in our catalogue",
    intro: "Battery size compared with the rule of thumb of at most {maxPerKwp} kWh per kWp of modules.",
    kit: "Kit",
    modules: "Modules",
    battery: "Battery",
    ratio: "kWh per kWp",
    price: "Approx. price",
    overRule: "Larger than the rule of thumb",
    priceNote: "Prices from the shop on the date shown; they change often.",
  },
  calculator: {
    h: "Calculator: is a battery worth it for you?",
    intro:
      "Compare the same kit with and without a battery for your home. What matters is how much more the battery costs: we start with the ADAC example (350 € without, 950 € with a 2 kWh battery, so 600 € more). Change it to the price difference of the kits you're looking at.",
    country: "Country",
    modules: "Module power (Wp)",
    direction: "Direction",
    mounting: "Mounting",
    vertical: "Vertical (railing, wall)",
    tilted: "Tilted 35° (stand, flat roof)",
    consumption: "Annual electricity use (kWh)",
    price: "Electricity price per kWh",
    extra: "Extra price of the battery",
    caption: "Estimate for one year",
    without: "Without battery",
    with: "With battery",
    production: "Production",
    used: "Used at home",
    savings: "Savings",
    gain: "The battery saves about {amount} more per year.",
    payback: "Its extra price of {extra} pays back in about {years} years.",
    lifetime: "For comparison: the ADAC expects a battery to last 10 to 15 years.",
    noGain: "With these numbers the battery saves almost nothing extra.",
    quizLink: "Show kits with a battery for these answers",
    howH: "How the calculator works",
    text: "Our calculator uses the ADAC example above: depending on how big the kit is compared with your consumption, it assumes that {noLow}% to {noHigh}% of the production is used at home without a battery and {battLow}% to {battHigh}% with one. It doesn't go beyond these values and ignores the battery size, so treat the results as a rough comparison.",
  },
  rulesLink: "All rules for balcony solar in Germany",
  cta: "Find the right kit, with or without a battery",
  sourcesHeading: "Sources",
  sources: {
    vz: "Verbraucherzentrale Niedersachsen: Batteries for balcony solar, is it worth it? (as of 1 Jul 2026, German)",
    adac: "ADAC: Battery for balcony solar, costs and when it pays off (17 Sep 2026, German)",
    htw: "HTW Berlin: Stecker-Solar-Simulator (calculate your own case, German)",
    vzb: "Verbraucherzentrale: Laws and norms for plug-in solar (as of 21 Oct 2026, German)",
    elwg: "Austria: Electricity Act ElWG, Federal Law Gazette I No. 91/2025 (German)",
    oegv: "oesterreich.gv.at: PV and storage grants (updated 21 Jan 2026, German)",
    idae: "IDAE: Self-consumption FAQ, v2, March 2023 (Spanish)",
    miteco: "MITECO: Self-consumption FAQ (Spanish)",
  },
  countryLinks: { austria: "All rules for Austria", spain: "All rules for Spain" },
  updated: "Last updated: {date}",
};

const de: GuideText = {
  title: "Balkonkraftwerk mit Speicher: Lohnt sich das? ({year})",
  description:
    "Wann sich ein Speicher fürs Balkonkraftwerk lohnt, welche Größe passt, was er kostet und welche Regeln in Deutschland, Österreich und Spanien gelten.",
  h1: "Balkonkraftwerk mit Speicher: Lohnt sich das?",
  lead:
    "Ein Speicher hebt den Solarstrom auf, den du tagsüber nicht verbrauchst, damit du ihn abends nutzen kannst. Laut ADAC kannst du damit meistens etwa ein Drittel mehr deines Solarstroms selbst nutzen. Wirtschaftlich lohnt er sich aber nur in bestimmten Fällen: vor allem bei größeren Anlagen (drei oder vier Module), wenn du tagsüber unterwegs bist und abends Strom brauchst. Bei kleinen Anlagen mit zwei Modulen nennt die Verbraucherzentrale Niedersachsen die Wirtschaftlichkeit „nicht so attraktiv“.",
  disclaimer:
    "KI-gestützte Zusammenfassung der unten genannten Quellen, keine Finanzberatung. Dein Ergebnis hängt von deinem Verbrauch, deinem Strompreis und deinem Standort ab.",
  sections: {
    effect: {
      h: "Was ein Speicher ändert: ein Beispiel",
      p: [
        "Der ADAC hat ein Balkonkraftwerk mit 880 Wp Modulleistung (etwa 808 kWh im Jahr) mit und ohne 2-kWh-Speicher für einen Ein- und einen Dreipersonenhaushalt durchgerechnet. Der Speicher verdoppelt ungefähr den Anteil des Solarstroms, den du selbst nutzt. Weil das Set aber mehr kostet (im Beispiel 950 € statt 350 €), dauert die Amortisation etwa ein Jahr länger.",
      ],
    },
    when: {
      h: "Wann sich ein Speicher lohnt und wann nicht",
      p: ["Laut ADAC und Verbraucherzentrale Niedersachsen ist ein Speicher sinnvoll, wenn:"],
      list: [
        "dein Balkonkraftwerk tagsüber regelmäßig mehr Strom erzeugt, als du verbrauchst,",
        "du abends oder nachts noch Strom brauchst,",
        "du mehrere Module hast (größere Anlagen erzeugen mehr Überschuss).",
      ],
    },
    size: {
      h: "Welche Größe sinnvoll ist",
      p: [
        "Speicher für Balkonkraftwerke fassen meist zwischen 1 und 5 kWh; der ADAC hält meist 1 bis 2 kWh für sinnvoll. Zwei Faustregeln: höchstens {maxPerKwp} kWh Speicher pro kWp Modulleistung (HTW Berlin, zitiert vom ADAC) und etwa 1 kWh Speicher pro 1.000 kWh Jahresverbrauch (Verbraucherzentrale Niedersachsen).",
        "Im Zweifel rät der ADAC zu einem etwas kleineren Speicher: Wird er selten voll geladen und entladen, rechnet er sich nicht, und die Lebensdauer kann leiden.",
      ],
    },
    cost: {
      h: "Was ein Speicher kostet",
      p: [
        "Die Verbraucherzentrale Niedersachsen nennt 200 bis 400 € pro kWh Speicherkapazität, einfache Modelle gibt es ab unter 300 €. Ein Set aus zwei bis vier Modulen mit 1,5 bis 2 kWh Speicher kostet laut ADAC zwischen 700 und 1.700 €.",
        "Wer tagsüber viel Strom direkt verbraucht, etwa im Homeoffice, fährt laut ADAC oft ohne Speicher günstiger. Manche Städte und Länder fördern Balkonkraftwerke mit 50 bis 500 €.",
      ],
    },
    life: {
      h: "Lebensdauer und Sicherheit",
      p: [
        "Die meisten Speicher nutzen Lithium-Eisenphosphat-Zellen (LFP). Die Verbraucherzentrale Niedersachsen nennt über 6.000 Ladezyklen und 10 Jahre Garantie; der ADAC rechnet mit 10 bis 15 Jahren Lebensdauer, also kürzer als das Balkonkraftwerk selbst (20 bis 30 Jahre).",
        "Für Steckersolargeräte mit Speicher gibt es noch keine Sicherheitsnorm; die Produktnorm VDE V 0126-95 gilt nur für Geräte ohne Speicher. Kauf einen Speicher mit Konformitätserklärung nach VDE-AR-N 4105. Draußen muss er vor Regen, Schnee, Frost und starker Hitze geschützt sein.",
      ],
    },
    register: {
      h: "Anmeldung in Deutschland",
      p: [
        "Melde den Speicher innerhalb eines Monats im Marktstammdatenregister an, bei einem Set zusammen mit dem Balkonkraftwerk. Laut Verbraucherzentrale Bundesverband müssen Geräte mit Speicher zusätzlich beim Netzbetreiber angemeldet werden (Formular F.1.2); laut ADAC ist eine separate Anmeldung beim Netzbetreiber seit Mai 2024 nicht mehr nötig. Frag deinen Netzbetreiber, was gilt.",
      ],
    },
    austria: {
      h: "Österreich: keine eigenen Speicherregeln, keine offene Förderung",
      p: [
        "Die offiziellen österreichischen Quellen, die wir gelesen haben, erwähnen Speicher für Balkonkraftwerke nicht. Entscheidend ist die Grenze für Kleinsterzeugungsanlagen: Maximalkapazität in Summe höchstens 800 W pro Anlage an der Übergabestelle (§ 6 Z 78 ElWG). Gibt der Speicher seinen Strom über den 800-W-Wechselrichter des Sets ab, bleibt die Leistung innerhalb dieser Grenze. Ein Speicher mit eigenem zusätzlichem Wechselrichter könnte sie erhöhen; nenne den Speicher bei der Meldung an den Netzbetreiber und frag nach.",
        "Die Investitionsförderung des Bundes (EAG) fördert Speicher nur, wenn sie gleichzeitig mit einer neuen netzgekoppelten PV-Anlage errichtet werden, und die Calls für 2026 sind seit Oktober vorbei. Der Nullsteuersatz für PV-Module endete am 31. März 2025.",
        "Bei einem durchschnittlichen Strompreis von {priceAT} pro kWh (Deutschland: {priceDE}) spart jede gespeicherte Kilowattstunde etwas weniger, ein Speicher amortisiert sich also etwas später.",
      ],
    },
    spain: {
      h: "Spanien: erlaubt, aber die Einspeisebegrenzung bleibt",
      p: [
        "Speicher sind in jeder Eigenverbrauchs-Variante erlaubt, aber nicht vorgeschrieben (IDAE-FAQ, Frage 89). Sie speichern den Strom, den du gerade nicht verbrauchst; erst wenn sie voll sind, entsteht ein Überschuss (Frage 90). Ohne Einspeisung brauchst du weiterhin die Einspeisebegrenzung (antivertido).",
        "Laut IDAE teilt sich der Speicher Messung und Schutzeinrichtungen mit der Erzeugungsanlage und wird direkt mit dem Strom der Anlage geladen (Frage 91). Als installierte Leistung gilt die maximale Wechselrichterleistung (MITECO); prüfe deshalb die Gesamtleistung von Set und Speicher gegen den 800-VA-Fall in unserem Spanien-Ratgeber.",
        "Die staatlichen Speicherförderungen (RD 477/2021) liefen bis 31. Dezember 2023; ein offenes staatliches Programm haben wir nicht gefunden. Bei einem durchschnittlichen Strompreis von {priceES} pro kWh (Deutschland: {priceDE}) spart jede gespeicherte Kilowattstunde weniger als in Deutschland, ein Speicher amortisiert sich also später.",
      ],
    },
  },
  table: {
    caption: "ADAC-Beispiel: 880 Wp, 35 ct/kWh, 15 Jahre (berechnet mit dem Stecker-Solar-Simulator der HTW Berlin)",
    household: "Haushalt mit {kwh} kWh/Jahr",
    without: "ohne Speicher",
    with: "mit 2-kWh-Speicher",
    useRate: "Selbst genutzter Solarstrom",
    selfSupply: "Gedeckter Verbrauch",
    savings: "Ersparnis pro Jahr",
    payback: "Amortisation",
    years: "{n} Jahre",
  },
  kits: {
    h: "Sets mit Speicher in unserem Katalog",
    intro: "Speichergröße im Vergleich zur Faustregel von höchstens {maxPerKwp} kWh pro kWp Modulleistung.",
    kit: "Set",
    modules: "Module",
    battery: "Speicher",
    ratio: "kWh pro kWp",
    price: "Preis ca.",
    overRule: "Größer als die Faustregel",
    priceNote: "Preise laut Shop am angegebenen Datum; sie ändern sich oft.",
  },
  calculator: {
    h: "Rechner: Lohnt sich ein Speicher für dich?",
    intro:
      "Vergleiche dasselbe Set mit und ohne Speicher für deinen Haushalt. Entscheidend ist, wie viel mehr der Speicher kostet: Wir starten mit dem ADAC-Beispiel (350 € ohne, 950 € mit 2-kWh-Speicher, also 600 € mehr). Trag stattdessen den Preisunterschied der Sets ein, die dich interessieren.",
    country: "Land",
    modules: "Modulleistung (Wp)",
    direction: "Ausrichtung",
    mounting: "Montage",
    vertical: "Senkrecht (Geländer, Wand)",
    tilted: "35° geneigt (Aufständerung, Flachdach)",
    consumption: "Jährlicher Stromverbrauch (kWh)",
    price: "Strompreis pro kWh",
    extra: "Aufpreis für den Speicher",
    caption: "Schätzung für ein Jahr",
    without: "Ohne Speicher",
    with: "Mit Speicher",
    production: "Erzeugung",
    used: "Selbst genutzt",
    savings: "Ersparnis",
    gain: "Mit Speicher sparst du etwa {amount} mehr pro Jahr.",
    payback: "Der Aufpreis von {extra} hat sich nach etwa {years} Jahren bezahlt gemacht.",
    lifetime: "Zum Vergleich: Der ADAC rechnet bei Speichern mit einer Lebensdauer von 10 bis 15 Jahren.",
    noGain: "Mit diesen Werten bringt der Speicher kaum zusätzliche Ersparnis.",
    quizLink: "Sets mit Speicher für diese Angaben anzeigen",
    howH: "So rechnet der Rechner",
    text: "Unser Rechner nutzt das ADAC-Beispiel oben: Je nachdem, wie groß die Anlage im Verhältnis zu deinem Verbrauch ist, nimmt er an, dass ohne Speicher {noLow} bis {noHigh} % und mit Speicher {battLow} bis {battHigh} % der Produktion selbst genutzt werden. Über diese Werte hinaus rechnet er nicht, und die Speichergröße berücksichtigt er nicht. Sieh die Ergebnisse daher als groben Vergleich.",
  },
  rulesLink: "Alle Regeln für Balkonkraftwerke in Deutschland",
  cta: "Finde das passende Set, mit oder ohne Speicher",
  sourcesHeading: "Quellen",
  sources: {
    vz: "Verbraucherzentrale Niedersachsen: Batteriespeicher für Balkonkraftwerke: Lohnt sich das? (Stand 01.07.2026)",
    adac: "ADAC: Speicher für Balkonkraftwerk: Was er 2026 kostet und wann er sich lohnt (17.09.2026)",
    htw: "HTW Berlin: Stecker-Solar-Simulator (eigenen Fall berechnen)",
    vzb: "Verbraucherzentrale: Gesetze und Normen für Steckersolar (Stand 21.10.2026)",
    elwg: "Österreich: Elektrizitätswirtschaftsgesetz (ElWG), BGBl. I Nr. 91/2025",
    oegv: "oesterreich.gv.at: Photovoltaik-Förderaktionen (aktualisiert 21.01.2026)",
    idae: "IDAE: FAQ zum Eigenverbrauch, v2, März 2023 (Spanisch)",
    miteco: "MITECO: FAQ zum Eigenverbrauch (Spanisch)",
  },
  countryLinks: { austria: "Alle Regeln für Österreich", spain: "Alle Regeln für Spanien" },
  updated: "Zuletzt aktualisiert: {date}",
};

const es: GuideText = {
  title: "Kit solar de balcón con batería: ¿merece la pena? ({year})",
  description:
    "Cuándo compensa una batería en un kit solar de balcón, qué tamaño elegir, cuánto cuesta y qué normas rigen en España, Alemania y Austria.",
  h1: "Kit solar de balcón con batería: ¿merece la pena?",
  lead:
    "Una batería guarda la energía solar que no usas durante el día para que la uses por la noche. Según el ADAC, con ella sueles aprovechar alrededor de un tercio más de tu energía solar. Pero solo compensa en algunos casos: sobre todo con kits más grandes (tres o cuatro módulos), si estás fuera durante el día y consumes por la noche. Para kits pequeños de dos módulos, la Verbraucherzentrale de Baja Sajonia califica la rentabilidad de «no tan atractiva».",
  disclaimer:
    "Resumen asistido por IA de las fuentes citadas al final, no es asesoramiento financiero. Los ejemplos son cálculos alemanes; tu resultado depende de tu consumo, tus precios y tu ubicación.",
  sections: {
    effect: {
      h: "Qué cambia una batería: un ejemplo",
      p: [
        "El ADAC calculó un kit de 880 Wp de módulos (unos 808 kWh al año) con y sin una batería de 2 kWh, para un hogar de una persona y otro de tres. La batería casi duplica la parte de la energía solar que se aprovecha en casa, pero como el kit cuesta más (950 € en lugar de 350 € en el ejemplo), la amortización tarda alrededor de un año más.",
      ],
    },
    when: {
      h: "Cuándo compensa una batería y cuándo no",
      p: ["Según el ADAC y la Verbraucherzentrale de Baja Sajonia, una batería tiene sentido si:"],
      list: [
        "tu kit produce a menudo más energía durante el día de la que consumes,",
        "sigues necesitando energía por la tarde o por la noche,",
        "tienes varios módulos (los kits grandes producen más excedente).",
      ],
    },
    size: {
      h: "Qué tamaño tiene sentido",
      p: [
        "Las baterías para kits de balcón suelen almacenar entre 1 y 5 kWh; el ADAC considera que normalmente bastan de 1 a 2 kWh. Dos reglas orientativas: como máximo {maxPerKwp} kWh de batería por kWp de módulos (HTW Berlin, citado por el ADAC) y alrededor de 1 kWh de batería por cada 1000 kWh de consumo anual (Verbraucherzentrale de Baja Sajonia).",
        "En caso de duda, el ADAC aconseja una batería algo más pequeña: si rara vez se carga y descarga por completo, no se amortiza y su vida útil puede resentirse.",
      ],
    },
    cost: {
      h: "Cuánto cuesta",
      p: [
        "La Verbraucherzentrale de Baja Sajonia indica entre 200 y 400 € por kWh de capacidad, con modelos sencillos desde menos de 300 €. Según el ADAC, un kit de dos a cuatro módulos con una batería de 1,5 a 2 kWh cuesta entre 700 y 1700 €.",
        "Si consumes mucha energía durante el día, por ejemplo teletrabajando, a menudo te sale más barato sin batería (ADAC). Algunas ciudades y estados federados alemanes subvencionan los kits con entre 50 y 500 €.",
      ],
    },
    life: {
      h: "Vida útil y seguridad",
      p: [
        "La mayoría de las baterías usan celdas de litio-ferrofosfato (LFP). La Verbraucherzentrale de Baja Sajonia menciona más de 6000 ciclos de carga y garantías de 10 años; el ADAC calcula una vida útil de 10 a 15 años, menor que la del propio kit (20 a 30 años).",
        "En Alemania aún no existe una norma de seguridad para kits enchufables con batería; la norma de producto VDE V 0126-95 solo cubre aparatos sin batería. Compra una batería con declaración de conformidad según VDE-AR-N 4105. En el exterior debe estar protegida de la lluvia, la nieve, las heladas y el calor intenso.",
      ],
    },
    register: {
      h: "Registro en Alemania",
      p: [
        "Registra la batería en el Marktstammdatenregister en el plazo de un mes, junto con el kit si lo compras como conjunto. Según la Verbraucherzentrale federal, los kits con batería deben registrarse además en la distribuidora (formulario F.1.2); según el ADAC, desde mayo de 2024 ya no hace falta un registro aparte en la distribuidora. Pregunta a tu distribuidora qué se aplica.",
      ],
    },
    austria: {
      h: "Austria: sin normas propias para baterías ni ayudas abiertas",
      p: [
        "Las fuentes oficiales austriacas que hemos leído no mencionan baterías para kits de balcón. Lo que cuenta es el límite de los generadores muy pequeños: una potencia máxima total de como mucho 800 W por punto de conexión (§ 6 n.º 78 ElWG). Si la batería entrega su energía a través del inversor de 800 W del kit, la potencia se queda dentro de ese límite. Una batería con su propio inversor adicional podría aumentarla; menciona la batería al avisar a tu distribuidora y pregunta.",
        "La ayuda federal a la inversión (EAG) solo cubre baterías instaladas a la vez que una nueva instalación fotovoltaica conectada a la red, y las convocatorias de 2026 terminaron en octubre. El IVA del 0 % para módulos fotovoltaicos terminó el 31 de marzo de 2025.",
        "Con un precio medio de {priceAT} por kWh (Alemania: {priceDE}), cada kilovatio hora almacenado ahorra algo menos, así que la batería tarda algo más en amortizarse.",
      ],
    },
    spain: {
      h: "España: permitidas, pero el antivertido sigue",
      p: [
        "Las baterías están permitidas en todas las modalidades de autoconsumo, pero no son obligatorias (preguntas frecuentes del IDAE, pregunta 89). Guardan la energía que no consumes en ese momento; solo cuando están llenas se generan excedentes (pregunta 90). Sin vertido a la red sigues necesitando el sistema antivertido.",
        "Según el IDAE, la batería comparte equipo de medida y protecciones con la generación y se carga directamente con la energía de la instalación (pregunta 91). La potencia instalada es la potencia máxima del inversor (MITECO), así que comprueba la potencia total de kit y batería frente al caso de 800 VA de nuestra guía de España.",
        "Las ayudas estatales al almacenamiento (RD 477/2021) estuvieron vigentes hasta el 31 de diciembre de 2023; no hemos encontrado ningún programa estatal abierto. Con un precio medio de {priceES} por kWh (Alemania: {priceDE}), cada kilovatio hora almacenado ahorra menos que en Alemania, así que la batería tarda más en amortizarse.",
      ],
    },
  },
  table: {
    caption: "Ejemplo del ADAC: kit de 880 Wp, 0,35 €/kWh, 15 años (calculado con el simulador de HTW Berlin)",
    household: "Hogar con {kwh} kWh/año",
    without: "sin batería",
    with: "con batería de 2 kWh",
    useRate: "Energía solar aprovechada en casa",
    selfSupply: "Parte del consumo cubierta",
    savings: "Ahorro anual",
    payback: "Amortización",
    years: "{n} años",
  },
  kits: {
    h: "Kits con batería de nuestro catálogo",
    intro: "Tamaño de la batería comparado con la regla orientativa de como máximo {maxPerKwp} kWh por kWp de módulos.",
    kit: "Kit",
    modules: "Módulos",
    battery: "Batería",
    ratio: "kWh por kWp",
    price: "Precio aprox.",
    overRule: "Mayor que la regla orientativa",
    priceNote: "Precios de la tienda en la fecha indicada; cambian a menudo.",
  },
  calculator: {
    h: "Calculadora: ¿te merece la pena una batería?",
    intro:
      "Compara el mismo kit con y sin batería para tu hogar. Lo que cuenta es cuánto más cuesta la batería: partimos del ejemplo del ADAC (350 € sin batería, 950 € con una de 2 kWh, es decir, 600 € más). Cámbialo por la diferencia de precio de los kits que te interesan.",
    country: "País",
    modules: "Potencia de módulos (Wp)",
    direction: "Orientación",
    mounting: "Montaje",
    vertical: "Vertical (barandilla, pared)",
    tilted: "Inclinado 35° (soporte, azotea)",
    consumption: "Consumo eléctrico anual (kWh)",
    price: "Precio de la electricidad por kWh",
    extra: "Sobrecoste de la batería",
    caption: "Estimación para un año",
    without: "Sin batería",
    with: "Con batería",
    production: "Producción",
    used: "Aprovechado en casa",
    savings: "Ahorro",
    gain: "Con batería ahorras unos {amount} más al año.",
    payback: "Su sobrecoste de {extra} se amortiza en unos {years} años.",
    lifetime: "Para comparar: el ADAC calcula una vida útil de 10 a 15 años para una batería.",
    noGain: "Con estos datos la batería apenas ahorra más.",
    quizLink: "Ver kits con batería para estas respuestas",
    howH: "Cómo calcula la calculadora",
    text: "Nuestra calculadora usa el ejemplo del ADAC de arriba: según el tamaño del kit en relación con tu consumo, supone que sin batería se aprovecha en casa entre el {noLow} % y el {noHigh} % de la producción y, con batería, entre el {battLow} % y el {battHigh} %. No va más allá de estos valores ni tiene en cuenta el tamaño de la batería, así que toma los resultados como una comparación aproximada.",
  },
  rulesLink: "Todas las normas para kits solares de balcón en Alemania",
  cta: "Encuentra el kit adecuado, con o sin batería",
  sourcesHeading: "Fuentes",
  sources: {
    vz: "Verbraucherzentrale de Baja Sajonia: baterías para kits de balcón, ¿merece la pena? (a 01/07/2026, en alemán)",
    adac: "ADAC: batería para kits de balcón, costes y cuándo compensa (17/09/2026, en alemán)",
    htw: "HTW Berlin: Stecker-Solar-Simulator (calcula tu caso, en alemán)",
    vzb: "Verbraucherzentrale: leyes y normas para kits enchufables (a 21/10/2026, en alemán)",
    elwg: "Austria: Ley de Electricidad ElWG, BGBl. I n.º 91/2025 (en alemán)",
    oegv: "oesterreich.gv.at: ayudas a fotovoltaica y almacenamiento (actualizado el 21/1/2026, en alemán)",
    idae: "IDAE: preguntas frecuentes sobre autoconsumo, v2, marzo de 2023",
    miteco: "MITECO: preguntas frecuentes sobre autoconsumo",
  },
  countryLinks: { austria: "Todas las normas de Austria", spain: "Todas las normas de España" },
  updated: "Última actualización: {date}",
};

export const battery: Record<Locale, GuideText> = { en, de, es };
