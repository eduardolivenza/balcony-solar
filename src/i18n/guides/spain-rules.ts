// Text for the guide "Balcony solar rules in Spain"
// (src/pages/[lang]/guides/spain-rules.astro).
// English is the reference for keys; Spanish is the main audience. Every language must
// define the same keys and sections.
//
// Facts come only from this source, read on 2026-12-02 (PDF text, questions 3, 17, 22–24,
// 31, 32, 39, 40, 92, 93):
// - IDAE, Oficina de Autoconsumo, "Preguntas frecuentes sobre autoconsumo", v2, March 2023
//   https://www.idae.es/sites/default/files/documentos/idae/tecnologias/energias_renovables/OFICINA-de-AUTOCONSUMO/2023-03-31-99_preguntas_FAQ_v2.pdf
// A reform of RD 244/2019 has been discussed; a search on 2026-12-02 found no approved
// change (only commercial sites, which contradict each other). Left out on purpose because
// no official source was read: owners' association (comunidad de propietarios) rules,
// income-tax deductions, Schuko plug rules.
// Open: how exactly 800 VA is treated (FAQ says "superior a 800 VA" / "menores de 800 VA");
// whether a kit without a dedicated circuit must be registered.
// Price and yield are filled in from data/countries.yaml (ES).
//
// Placeholders: {year} (title, description, h1; from src/lib/guides.ts) {va} {price} {yield}
import type { Locale } from "../locales";

/** Threshold from IDAE FAQ question 39. Not a power limit for kits in general. */
export const THRESHOLD_VA = 800;

export const sectionIds = ["cases", "antivertido", "exact", "register", "permits", "taxes"] as const;
export type SectionId = (typeof sectionIds)[number];

/** Rows of the cases table: installer needed, CIE needed, anti-export needed. */
export const caseRows = [
  { id: "small", installer: false, cie: false, antiExport: true },
  { id: "dedicated", installer: true, cie: true, antiExport: true },
  { id: "export", installer: true, cie: true, antiExport: false },
  { id: "large", installer: true, cie: true, antiExport: null },
] as const;
type CaseId = (typeof caseRows)[number]["id"];

interface GuideText {
  title: string;
  description: string;
  h1: string;
  lead: string;
  disclaimer: string;
  sections: Record<SectionId, { h: string; p: string[] }>;
  table: {
    caption: string;
    case: string;
    installer: string;
    cie: string;
    antiExport: string;
    yes: string;
    no: string;
    depends: string;
    rows: Record<CaseId, string>;
  };
  checklistHeading: string;
  checklist: string[];
  yieldHeading: string;
  yieldText: string;
  germanyLink: string;
  cta: string;
  sourcesHeading: string;
  sources: { idae: string; eurostat: string; pvgis: string };
  updated: string;
}

const en: GuideText = {
  title: "Balcony solar rules in Spain {year}: what applies",
  description:
    "Is a balcony solar kit legal in Spain? The 800 VA threshold, anti-export device, installer, CIE, registration and taxes, based on the official IDAE FAQ.",
  h1: "Balcony solar rules in Spain ({year})",
  lead:
    "Yes, balcony solar kits are legal in Spain, but unlike Germany there is no special law for them: the general self-consumption rules apply (RD 244/2019 and ITC-BT-40). A kit below {va} VA that doesn't feed surplus into the grid can be plugged into an existing circuit without a licensed installer or installation certificate (CIE), but it needs an anti-export device. If you want to feed in surplus, or the kit is above {va} VA, you need a dedicated circuit, a licensed installer and a CIE.",
  disclaimer:
    "AI-assisted summary of the official IDAE FAQ (March 2023), not legal advice. A reform of the self-consumption rules has been discussed; we found no approved change as of December 2026. Check with your autonomous community before you buy.",
  sections: {
    cases: {
      h: "Installer, CIE and anti-export device: which case are you?",
      p: [
        "The IDAE distinguishes the cases below. What matters is the kit's power, whether it feeds surplus into the grid and whether it is connected to a dedicated circuit.",
      ],
    },
    antivertido: {
      h: "The anti-export device (antivertido)",
      p: [
        "An anti-export device prevents power from flowing into the grid at any time. It must meet the applicable safety rules, in low voltage those of ITC-BT-40. Without surplus export, the IDAE requires one in every case.",
        "It may come with the kit. If it doesn't, you have to add it to your installation. Product pages don't always say clearly whether one is included, so ask the shop before you buy. Like all equipment, the inverter must carry the CE marking and meet EU safety requirements.",
      ],
    },
    exact: {
      h: "What about kits with exactly {va} W?",
      p: [
        "Many kits have an inverter of exactly {va} W. The IDAE FAQ speaks of kits \"above {va} VA\" and \"below {va} VA\" and doesn't say explicitly how exactly {va} VA is treated. If you want to be on the safe side, ask your autonomous community or a licensed installer.",
      ],
    },
    register: {
      h: "Registration",
      p: [
        "In Spain, registering a self-consumption installation is linked to the installation certificate (CIE) and is handled by the energy department of your autonomous community, which forwards it to the national register (RADNE). If your kit is connected to a dedicated circuit, registration is mandatory.",
        "For a kit without a dedicated circuit, which doesn't need a CIE, the FAQ doesn't say clearly whether it must be registered. Ask your autonomous community.",
      ],
    },
    permits: {
      h: "Permits",
      p: [
        "Installations without surplus export, of any power, don't need grid access and connection permits. Self-consumption installations up to 100 kW on the low-voltage grid don't need prior administrative authorisation either.",
        "Building permits are a matter for the town hall. According to the IDAE, almost all autonomous communities have simplified them to a prior notice (comunicación previa), but town halls can set their own requirements and fees. Ask your town hall whether this applies to a balcony kit.",
      ],
    },
    taxes: {
      h: "Taxes and surplus",
      p: [
        "Normal VAT applies when you buy a kit. Without surplus export you don't sell any electricity, so you have no tax obligations as an electricity producer. Town halls may grant discounts of up to 95% on certain municipal taxes for self-consumption installations; whether they do is up to each town hall.",
        "Because the anti-export device stops any power from going into the grid, a kit without a dedicated circuit earns nothing for surplus. Your savings come only from the electricity you use yourself.",
      ],
    },
  },
  table: {
    caption: "Source: IDAE FAQ, question 39 (March 2023).",
    case: "Case",
    installer: "Licensed installer",
    cie: "CIE",
    antiExport: "Anti-export device",
    yes: "yes",
    no: "no",
    depends: "only without export",
    rows: {
      small: "Below {va} VA, no export, plugged into an existing circuit",
      dedicated: "Below {va} VA, no export, voluntary dedicated circuit",
      export: "With surplus export (any power)",
      large: "Above {va} VA",
    },
  },
  checklistHeading: "Checklist",
  checklist: [
    "Choose a kit below {va} VA if you want to plug it in yourself (ask about kits with exactly {va} W).",
    "Make sure it includes an anti-export device, or plan to add one.",
    "Check the CE marking of the inverter.",
    "Ask your town hall whether a prior notice or fee applies.",
    "Ask your autonomous community whether you need to register the kit.",
    "Want to feed surplus into the grid? Hire a licensed installer for a dedicated circuit and the CIE.",
  ],
  yieldHeading: "What can a kit save in Spain?",
  yieldText:
    "Our calculator uses an average electricity price of {price} per kWh and a yield of about {yield} kWh per kWp of modules per year for Spain (ideal south orientation; less in the north, more in the south). How much you actually save depends on direction, shade and how much of the power you use yourself.",
  germanyLink: "Compare: the rules in Germany",
  cta: "Find the right kit for your balcony",
  sourcesHeading: "Sources",
  sources: {
    idae: "IDAE, Oficina de Autoconsumo: Frequently asked questions on self-consumption, v2 (March 2023, PDF, Spanish)",
    eurostat: "Eurostat: household electricity prices (dataset nrg_pc_204)",
    pvgis: "PVGIS (EU Joint Research Centre): solar yield calculator",
  },
  updated: "Last updated: {date}",
};

const es: GuideText = {
  title: "Kit solar de balcón en España {year}: normativa y trámites",
  description:
    "¿Es legal un kit solar de balcón en España? Umbral de 800 VA, antivertido, instalador, CIE, registro e impuestos, según las preguntas frecuentes del IDAE.",
  h1: "Normativa del kit solar de balcón en España ({year})",
  lead:
    "Sí, los kits solares de balcón son legales en España, pero a diferencia de Alemania no hay una ley específica para ellos: se aplican las normas generales de autoconsumo (RD 244/2019 e ITC-BT-40). Un kit de menos de {va} VA que no vierte excedentes a la red puede conectarse a un circuito existente sin empresa instaladora ni certificado de instalación (CIE), pero necesita un sistema antivertido. Si quieres verter excedentes, o el kit supera los {va} VA, necesitas un circuito dedicado, una empresa instaladora habilitada y un CIE.",
  disclaimer:
    "Resumen asistido por IA de las preguntas frecuentes oficiales del IDAE (marzo de 2023), no es asesoramiento legal. Se ha debatido una reforma de la normativa de autoconsumo; a diciembre de 2026 no hemos encontrado ningún cambio aprobado. Consulta a tu comunidad autónoma antes de comprar.",
  sections: {
    cases: {
      h: "Instalador, CIE y antivertido: ¿en qué caso estás?",
      p: [
        "El IDAE distingue los casos de la tabla. Lo que cuenta es la potencia del kit, si vierte excedentes a la red y si se conecta a un circuito dedicado.",
      ],
    },
    antivertido: {
      h: "El sistema antivertido",
      p: [
        "Un sistema antivertido impide en todo momento que la energía fluya a la red. Debe cumplir la normativa de seguridad aplicable, en baja tensión la ITC-BT-40. Sin excedentes, el IDAE lo exige en todos los casos.",
        "Puede venir incluido en el kit. Si no lo incluye, tendrás que añadirlo a tu instalación. Las fichas de producto no siempre indican claramente si lo incluyen, así que pregunta a la tienda antes de comprar. Como todos los equipos, el inversor debe llevar el marcado CE y cumplir los requisitos de seguridad de la UE.",
      ],
    },
    exact: {
      h: "¿Y los kits de exactamente {va} W?",
      p: [
        "Muchos kits tienen un inversor de exactamente {va} W. Las preguntas frecuentes del IDAE hablan de kits «de potencia superior a {va} VA» y de instalaciones «menores de {va} VA», y no aclaran expresamente cómo se trata exactamente {va} VA. Si quieres ir sobre seguro, consulta a tu comunidad autónoma o a una empresa instaladora habilitada.",
      ],
    },
    register: {
      h: "Registro",
      p: [
        "En España, el registro de una instalación de autoconsumo va ligado al certificado de instalación (CIE) y lo gestiona el órgano competente en energía de tu comunidad autónoma, que lo traslada al registro nacional (RADNE). Si tu kit se conecta a un circuito dedicado, el registro es obligatorio.",
        "Para un kit sin circuito dedicado, que no necesita CIE, las preguntas frecuentes no aclaran si debe registrarse. Consulta a tu comunidad autónoma.",
      ],
    },
    permits: {
      h: "Permisos",
      p: [
        "Las instalaciones sin excedentes, de cualquier potencia, no necesitan permisos de acceso y conexión. Las instalaciones de autoconsumo de hasta 100 kW conectadas a baja tensión tampoco necesitan autorización administrativa previa.",
        "La licencia de obras es competencia del ayuntamiento. Según el IDAE, casi todas las comunidades autónomas la han simplificado a una comunicación previa, pero cada ayuntamiento puede fijar sus propios requisitos y tasas. Pregunta en tu ayuntamiento si se aplica a un kit de balcón.",
      ],
    },
    taxes: {
      h: "Impuestos y excedentes",
      p: [
        "Al comprar un kit se aplica el IVA vigente. Sin excedentes no vendes electricidad, así que no tienes obligaciones fiscales como productor. Los ayuntamientos pueden aplicar bonificaciones de hasta el 95 % en algunos impuestos municipales a las instalaciones de autoconsumo; depende de cada ayuntamiento.",
        "Como el antivertido impide que la energía llegue a la red, un kit sin circuito dedicado no cobra nada por los excedentes. Ahorras solo con la electricidad que consumes tú mismo.",
      ],
    },
  },
  table: {
    caption: "Fuente: preguntas frecuentes del IDAE, pregunta 39 (marzo de 2023).",
    case: "Caso",
    installer: "Empresa instaladora",
    cie: "CIE",
    antiExport: "Antivertido",
    yes: "sí",
    no: "no",
    depends: "solo sin excedentes",
    rows: {
      small: "Menos de {va} VA, sin excedentes, enchufado a un circuito existente",
      dedicated: "Menos de {va} VA, sin excedentes, con circuito dedicado voluntario",
      export: "Con excedentes (cualquier potencia)",
      large: "Más de {va} VA",
    },
  },
  checklistHeading: "Lista de comprobación",
  checklist: [
    "Elige un kit de menos de {va} VA si quieres conectarlo tú mismo (consulta en el caso de kits de exactamente {va} W).",
    "Asegúrate de que incluye un sistema antivertido o prevé añadirlo.",
    "Comprueba el marcado CE del inversor.",
    "Pregunta en tu ayuntamiento si hace falta una comunicación previa o hay tasas.",
    "Pregunta a tu comunidad autónoma si tienes que registrar el kit.",
    "¿Quieres verter excedentes? Contrata una empresa instaladora habilitada para el circuito dedicado y el CIE.",
  ],
  yieldHeading: "¿Cuánto ahorra un kit en España?",
  yieldText:
    "Para España, nuestra calculadora usa un precio medio de la electricidad de {price} por kWh y una producción de unos {yield} kWh por kWp de módulos al año (orientación sur ideal; menos en el norte, más en el sur). Lo que ahorres de verdad depende de la orientación, las sombras y cuánta energía consumas tú mismo.",
  germanyLink: "Compara: la normativa en Alemania",
  cta: "Encuentra el kit adecuado para tu balcón",
  sourcesHeading: "Fuentes",
  sources: {
    idae: "IDAE, Oficina de Autoconsumo: Preguntas frecuentes sobre autoconsumo, v2 (marzo de 2023, PDF)",
    eurostat: "Eurostat: precios de la electricidad para hogares (conjunto de datos nrg_pc_204)",
    pvgis: "PVGIS (Centro Común de Investigación de la UE): calculadora de producción solar",
  },
  updated: "Última actualización: {date}",
};

const de: GuideText = {
  title: "Balkonkraftwerk in Spanien {year}: Diese Regeln gelten",
  description:
    "Ist ein Balkonkraftwerk in Spanien erlaubt? 800-VA-Schwelle, Einspeiseschutz, Elektriker, CIE, Registrierung und Steuern, laut den offiziellen IDAE-FAQ.",
  h1: "Balkonkraftwerk in Spanien: Diese Regeln gelten ({year})",
  lead:
    "Ja, Balkonkraftwerke sind in Spanien erlaubt, aber anders als in Deutschland gibt es kein eigenes Gesetz dafür: Es gelten die allgemeinen Regeln für Eigenverbrauch (RD 244/2019 und ITC-BT-40). Ein Set unter {va} VA, das keinen Überschuss ins Netz einspeist, darf ohne Elektrofachbetrieb und ohne Installationszertifikat (CIE) an einen bestehenden Stromkreis angeschlossen werden, braucht aber einen Einspeiseschutz (antivertido). Wer Überschuss einspeisen will oder über {va} VA liegt, braucht einen eigenen Stromkreis, einen zugelassenen Elektrofachbetrieb und ein CIE.",
  disclaimer:
    "KI-gestützte Zusammenfassung der offiziellen FAQ des IDAE (März 2023), keine Rechtsberatung. Eine Reform der Eigenverbrauchsregeln wird diskutiert; bis Dezember 2026 haben wir keine beschlossene Änderung gefunden. Frag vor dem Kauf bei deiner autonomen Gemeinschaft nach.",
  sections: {
    cases: {
      h: "Elektriker, CIE und Einspeiseschutz: Welcher Fall trifft zu?",
      p: [
        "Das IDAE unterscheidet die Fälle in der Tabelle. Entscheidend sind die Leistung des Sets, ob es Überschuss ins Netz einspeist und ob es an einem eigenen Stromkreis hängt.",
      ],
    },
    antivertido: {
      h: "Der Einspeiseschutz (antivertido)",
      p: [
        "Ein Einspeiseschutz verhindert jederzeit, dass Strom ins Netz fließt. Er muss die geltenden Sicherheitsvorschriften erfüllen, im Niederspannungsbereich die ITC-BT-40. Ohne Einspeisung verlangt das IDAE ihn in jedem Fall.",
        "Er kann im Set enthalten sein. Wenn nicht, musst du ihn nachrüsten. Produktseiten sagen nicht immer klar, ob er dabei ist, also frag vor dem Kauf beim Shop nach. Wie alle Geräte muss der Wechselrichter eine CE-Kennzeichnung haben und die Sicherheitsanforderungen der EU erfüllen.",
      ],
    },
    exact: {
      h: "Und Sets mit genau {va} W?",
      p: [
        "Viele Sets haben einen Wechselrichter mit genau {va} W. Die IDAE-FAQ sprechen von Sets „über {va} VA“ und „unter {va} VA“ und sagen nicht ausdrücklich, wie genau {va} VA behandelt werden. Wer auf Nummer sicher gehen will, fragt bei der autonomen Gemeinschaft oder einem zugelassenen Elektrofachbetrieb nach.",
      ],
    },
    register: {
      h: "Registrierung",
      p: [
        "In Spanien hängt die Registrierung einer Eigenverbrauchsanlage am Installationszertifikat (CIE). Zuständig ist die Energiebehörde deiner autonomen Gemeinschaft, die die Daten an das nationale Register (RADNE) weitergibt. Hängt dein Set an einem eigenen Stromkreis, ist die Registrierung Pflicht.",
        "Ob ein Set ohne eigenen Stromkreis, das kein CIE braucht, registriert werden muss, sagen die FAQ nicht eindeutig. Frag bei deiner autonomen Gemeinschaft nach.",
      ],
    },
    permits: {
      h: "Genehmigungen",
      p: [
        "Anlagen ohne Einspeisung brauchen unabhängig von der Leistung keine Netzanschlussgenehmigung. Eigenverbrauchsanlagen bis 100 kW am Niederspannungsnetz brauchen auch keine vorherige behördliche Genehmigung.",
        "Baugenehmigungen sind Sache der Gemeinde. Laut IDAE haben fast alle autonomen Gemeinschaften sie zu einer einfachen Anzeige (comunicación previa) vereinfacht, aber Gemeinden können eigene Anforderungen und Gebühren festlegen. Frag bei deiner Gemeinde nach, ob das für ein Balkonkraftwerk gilt.",
      ],
    },
    taxes: {
      h: "Steuern und Überschuss",
      p: [
        "Beim Kauf gilt die normale Mehrwertsteuer. Ohne Einspeisung verkaufst du keinen Strom und hast daher keine steuerlichen Pflichten als Stromerzeuger. Gemeinden können für Eigenverbrauchsanlagen bestimmte kommunale Steuern um bis zu 95 % ermäßigen; das entscheidet jede Gemeinde selbst.",
        "Weil der Einspeiseschutz keinen Strom ins Netz lässt, bekommst du bei einem Set ohne eigenen Stromkreis nichts für Überschuss. Du sparst nur mit dem Strom, den du selbst verbrauchst.",
      ],
    },
  },
  table: {
    caption: "Quelle: IDAE-FAQ, Frage 39 (März 2023).",
    case: "Fall",
    installer: "Elektrofachbetrieb",
    cie: "CIE",
    antiExport: "Einspeiseschutz",
    yes: "ja",
    no: "nein",
    depends: "nur ohne Einspeisung",
    rows: {
      small: "Unter {va} VA, ohne Einspeisung, an einem bestehenden Stromkreis",
      dedicated: "Unter {va} VA, ohne Einspeisung, freiwillig eigener Stromkreis",
      export: "Mit Einspeisung (jede Leistung)",
      large: "Über {va} VA",
    },
  },
  checklistHeading: "Checkliste",
  checklist: [
    "Ein Set unter {va} VA wählen, wenn du es selbst anschließen willst (bei genau {va} W nachfragen).",
    "Sicherstellen, dass ein Einspeiseschutz dabei ist, oder ihn nachrüsten.",
    "CE-Kennzeichnung des Wechselrichters prüfen.",
    "Bei der Gemeinde fragen, ob eine Anzeige oder Gebühr nötig ist.",
    "Bei der autonomen Gemeinschaft fragen, ob du das Set registrieren musst.",
    "Überschuss einspeisen? Einen zugelassenen Elektrofachbetrieb für eigenen Stromkreis und CIE beauftragen.",
  ],
  yieldHeading: "Was spart ein Balkonkraftwerk in Spanien?",
  yieldText:
    "Unser Rechner nutzt für Spanien einen durchschnittlichen Strompreis von {price} pro kWh und einen Ertrag von etwa {yield} kWh pro kWp Modulleistung im Jahr (ideale Südausrichtung; im Norden weniger, im Süden mehr). Wie viel du wirklich sparst, hängt von Ausrichtung, Verschattung und deinem Eigenverbrauch ab.",
  germanyLink: "Zum Vergleich: die Regeln in Deutschland",
  cta: "Finde das passende Balkonkraftwerk",
  sourcesHeading: "Quellen",
  sources: {
    idae: "IDAE, Oficina de Autoconsumo: Häufige Fragen zum Eigenverbrauch, v2 (März 2023, PDF, Spanisch)",
    eurostat: "Eurostat: Strompreise für Haushalte (Datensatz nrg_pc_204)",
    pvgis: "PVGIS (Gemeinsame Forschungsstelle der EU): Solarertragsrechner",
  },
  updated: "Zuletzt aktualisiert: {date}",
};

export const spainRules: Record<Locale, GuideText> = { en, de, es };
