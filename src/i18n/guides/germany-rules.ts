// Text for the guide "Balcony solar rules in Germany"
// (src/pages/[lang]/guides/germany-rules.astro).
// English is the reference; every language must define the same keys and sections.
//
// Facts come only from these sources, read on 2026-12-02:
// - Verbraucherzentrale, "Gesetze und Normen für Steckersolar", Stand 21.10.2026
//   https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740
// - Marktstammdatenregister help, "Registrierungsfristen" (no date shown)
//   https://www.marktstammdatenregister.de/MaStRHilfe/subpages/registrierungVerpflichtendFristen.html
// Limits, electricity price and yield are filled in from data/countries.yaml (DE).
// Not covered by the sources, so left out on purpose: consequences of exceeding the
// limits, whether an electrician is required, who pays for the meter swap, taxes.
//
// Placeholders: {year} (title, description, h1; from src/lib/guides.ts) {inverter} {modules} {schuko} {price} {yield}
import type { Locale } from "../locales";

/** Module power up to which a Schuko plug is allowed (Verbraucherzentrale, Stand 21.10.2026). */
export const SCHUKO_MAX_WP = 960;

export const sectionIds = [
  "limits",
  "register",
  "battery",
  "plug",
  "meter",
  "norm",
  "landlord",
  "feedin",
  "mounting",
] as const;
export type SectionId = (typeof sectionIds)[number];

interface GuideText {
  title: string;
  description: string;
  h1: string;
  lead: string;
  disclaimer: string;
  sections: Record<SectionId, { h: string; p: string[] }>;
  checklistHeading: string;
  checklist: string[];
  yieldHeading: string;
  yieldText: string;
  howItWorksLink: string;
  batteryLink: string;
  cta: string;
  sourcesHeading: string;
  sources: { vz: string; mastr: string; bdew: string; pvgis: string };
  updated: string;
}

const en: GuideText = {
  title: "Balcony solar rules in Germany {year}: what applies",
  description:
    "800 W inverter, 2,000 Wp modules, registration, plug, meter, landlord: the German rules for balcony solar kits in {year}, with official sources.",
  h1: "Balcony solar rules in Germany ({year})",
  lead:
    "Yes, you can run a balcony solar kit in Germany without a permit. The inverter may deliver up to {inverter} W and the modules may have up to {modules} Wp in total. You register the kit online in the Marktstammdatenregister within one month of switching it on; you no longer need to notify your grid operator unless you add a battery. Landlords and owners' associations can only refuse if the installation would be unreasonable for them.",
  disclaimer:
    "AI-assisted summary of the official sources listed at the end, not legal advice. Rules change, so check the sources or ask your grid operator before you buy.",
  sections: {
    limits: {
      h: "Power limits: {inverter} W and {modules} Wp",
      p: [
        "Two limits apply to plug-in solar devices: at most {inverter} W (AC) at the inverter, and at most {modules} Wp for all connected modules together. The 800 W inverter limit applies since 1 December 2025 through the new product norm for plug-in solar.",
        "Because the inverter caps the output, more module power mainly helps in the morning, the evening and on cloudy days. Kits above these limits are not covered by the simplified rules described on this page.",
      ],
    },
    register: {
      h: "Registration: Marktstammdatenregister within one month",
      p: [
        "Every kit must be registered with the Federal Network Agency (Bundesnetzagentur) in the Marktstammdatenregister. The deadline is one month and starts when you put the kit into operation.",
        "Since 1 April 2024 there is a simplified form called \"Steckerfertige Solaranlage\". It asks for only five details: module power, inverter power, location, commissioning date and your meter number.",
        "Since the Solarpaket I (May 2024) you no longer need to register the kit with your local grid operator. The grid operator is informed automatically by the Federal Network Agency.",
      ],
    },
    battery: {
      h: "With a battery: also notify the grid operator",
      p: [
        "Kits with battery storage must also be registered with the grid operator. For feed-in up to {inverter} W a simplified procedure applies: you can fill in form F.1.2 yourself and send it to the grid operator.",
        "Not every grid operator accepts this simplified procedure yet; until 1 March 2027 they may still use the older rules. The product norm for plug-in solar only covers devices without storage; a separate norm for storage devices is in preparation.",
      ],
    },
    plug: {
      h: "Plug: Schuko up to {schuko} Wp of modules",
      p: [
        "A normal Schuko plug is allowed for kits with up to {schuko} Wp of module power, provided the device meets the safety requirements (the DGS safety standard or VDE V 0126-95, with an inverter that switches off quickly when the plug is pulled).",
        "Above {schuko} Wp of module power the product norm requires a special feed-in plug. Some subsidy programmes require a Wieland plug, so check the conditions if you apply for one.",
      ],
    },
    meter: {
      h: "Old meters may run backwards for now",
      p: [
        "If you still have an old meter without a backstop, it may run backwards temporarily. This has been tolerated since the Solarpaket I (May 2024) until the grid operator replaces the meter. You can use the kit right after buying it and don't have to wait for the new meter.",
      ],
    },
    norm: {
      h: "Product norm VDE V 0126-95",
      p: [
        "Since 1 December 2025 the product norm DIN VDE V 0126-95 applies to plug-in solar devices without storage. Devices built \"according to VDE 0126-95\" are designed and tested to this norm, mainly for safety. Look for it in the specifications when you compare kits.",
      ],
    },
    landlord: {
      h: "Tenants and flat owners",
      p: [
        "You still need consent from your landlord or owners' association (WEG). Since October 2024, however, plug-in solar devices are \"privileged\" by law, like wall boxes or barrier-free conversions: consent may only be refused if the installation would be unreasonable for the landlord or the association.",
      ],
    },
    feedin: {
      h: "No payment for surplus power",
      p: [
        "In theory you could receive a feed-in tariff for power you send to the grid, but in practice almost no plug-in device does. A kit registered only through the simplified Marktstammdatenregister form is filed as \"unpaid acceptance\" (unentgeltliche Abnahme).",
        "That's why your savings come from the electricity you use yourself while the kit is producing.",
      ],
    },
    mounting: {
      h: "Mounting height and insurance",
      p: [
        "Since a notice from the German Institute for Building Technology (DIBt) in October 2023, plug-in solar modules are not treated as construction products, so the special requirements for modules mounted higher than 4 m no longer apply to them.",
        "According to the German insurance association (GDV), plug-in solar devices can be included in home contents and liability insurance. Tell your insurer about the kit and keep the confirmation.",
      ],
    },
  },
  checklistHeading: "Checklist",
  checklist: [
    "Choose a kit with an inverter of at most {inverter} W and at most {modules} Wp of modules.",
    "Check that the device meets VDE V 0126-95; with more than {schuko} Wp of modules you need a feed-in plug.",
    "Ask your landlord or owners' association for consent.",
    "Register the kit in the Marktstammdatenregister within one month of commissioning.",
    "With a battery: also send form F.1.2 to your grid operator.",
    "Tell your home contents and liability insurer.",
  ],
  yieldHeading: "What can a kit save in Germany?",
  yieldText:
    "Our calculator uses an average electricity price of {price} per kWh and a yield of about {yield} kWh per kWp of modules per year for Germany (ideal south orientation). How much you actually save depends on direction, shade and how much of the power you use yourself.",
  howItWorksLink: "How a balcony solar kit works",
  batteryLink: "Is a battery worth it?",
  cta: "Find the right kit for your balcony",
  sourcesHeading: "Sources",
  sources: {
    vz: "Verbraucherzentrale: Laws and norms for plug-in solar (as of 21 Oct 2026, German)",
    mastr: "Marktstammdatenregister: registration deadlines (German)",
    bdew: "BDEW electricity price analysis (average household price, German)",
    pvgis: "PVGIS (EU Joint Research Centre): solar yield calculator",
  },
  updated: "Last updated: {date}",
};

const de: GuideText = {
  title: "Balkonkraftwerk Regeln {year}: Was in Deutschland gilt",
  description:
    "800 W Wechselrichter, 2.000 Wp Module, Anmeldung, Stecker, Zähler, Vermieter: die Regeln für Balkonkraftwerke in Deutschland {year}, mit offiziellen Quellen.",
  h1: "Balkonkraftwerk: Diese Regeln gelten in Deutschland ({year})",
  lead:
    "Ja, du darfst in Deutschland ein Balkonkraftwerk ohne Genehmigung betreiben. Der Wechselrichter darf bis zu {inverter} W liefern, die Module dürfen zusammen bis zu {modules} Wp haben. Du meldest das Gerät innerhalb eines Monats nach der Inbetriebnahme online im Marktstammdatenregister an; den Netzbetreiber musst du nur noch informieren, wenn ein Speicher dazukommt. Vermieter und Eigentümergemeinschaften dürfen nur ablehnen, wenn es für sie unzumutbar wäre.",
  disclaimer:
    "KI-gestützte Zusammenfassung der unten genannten offiziellen Quellen, keine Rechtsberatung. Regeln ändern sich: Prüfe die Quellen oder frag deinen Netzbetreiber, bevor du kaufst.",
  sections: {
    limits: {
      h: "Leistungsgrenzen: {inverter} W und {modules} Wp",
      p: [
        "Für Steckersolargeräte gelten zwei Grenzen: höchstens {inverter} W (AC) am Wechselrichter und höchstens {modules} Wp für alle angeschlossenen Module zusammen. Die 800-W-Grenze am Wechselrichter gilt seit dem 1. Dezember 2025 durch die neue Produktnorm für Steckersolar.",
        "Weil der Wechselrichter die Leistung begrenzt, bringt mehr Modulleistung vor allem morgens, abends und bei Bewölkung etwas. Geräte über diesen Grenzen fallen nicht unter die vereinfachten Regeln auf dieser Seite.",
      ],
    },
    register: {
      h: "Anmeldung: Marktstammdatenregister innerhalb eines Monats",
      p: [
        "Jedes Balkonkraftwerk muss bei der Bundesnetzagentur im Marktstammdatenregister angemeldet werden. Die Frist beträgt einen Monat und beginnt mit der Inbetriebnahme.",
        "Seit dem 1. April 2024 gibt es dafür den vereinfachten Menüpunkt „Steckerfertige Solaranlage“. Er fragt nur fünf Angaben ab: Modulleistung, Wechselrichterleistung, Standort, Datum der Inbetriebnahme und deine Zählernummer.",
        "Seit dem Solarpaket I (Mai 2024) musst du das Gerät nicht mehr bei deinem örtlichen Netzbetreiber anmelden. Der Netzbetreiber erfährt es automatisch über die Bundesnetzagentur.",
      ],
    },
    battery: {
      h: "Mit Speicher: zusätzlich beim Netzbetreiber anmelden",
      p: [
        "Balkonkraftwerke mit Speicher müssen zusätzlich beim Netzbetreiber angemeldet werden. Bei einer Einspeisung bis {inverter} W gilt ein vereinfachtes Verfahren: Du kannst das Formular F.1.2 selbst ausfüllen und beim Netzbetreiber einreichen.",
        "Noch akzeptieren nicht alle Netzbetreiber dieses vereinfachte Verfahren; bis zum 1. März 2027 dürfen sie die ältere Regelung anwenden. Die Produktnorm für Steckersolar gilt nur für Geräte ohne Speicher, eine eigene Norm für Speicher ist in Arbeit.",
      ],
    },
    plug: {
      h: "Stecker: Schuko bis {schuko} Wp Modulleistung",
      p: [
        "Ein normaler Schuko-Stecker ist bei bis zu {schuko} Wp Modulleistung zulässig, wenn das Gerät die Sicherheitsanforderungen erfüllt (DGS-Sicherheitsstandard oder VDE V 0126-95, mit einem Wechselrichter, der beim Ziehen des Steckers schnell abschaltet).",
        "Über {schuko} Wp Modulleistung verlangt die Produktnorm einen speziellen Einspeise-Stecker. Manche Förderprogramme setzen einen Wieland-Stecker voraus; prüfe die Bedingungen, wenn du eine Förderung beantragst.",
      ],
    },
    meter: {
      h: "Alte Zähler dürfen vorerst rückwärts laufen",
      p: [
        "Hast du noch einen alten Zähler ohne Rücklaufsperre, darf er vorübergehend rückwärts laufen. Das wird seit dem Solarpaket I (Mai 2024) geduldet, bis der Netzbetreiber den Zähler tauscht. Du kannst das Balkonkraftwerk direkt nach dem Kauf nutzen und musst nicht auf den neuen Zähler warten.",
      ],
    },
    norm: {
      h: "Produktnorm VDE V 0126-95",
      p: [
        "Seit dem 1. Dezember 2025 gilt die Produktnorm DIN VDE V 0126-95 für Steckersolargeräte ohne Speicher. Geräte „gemäß VDE 0126-95“ sind nach dieser Norm gebaut und geprüft, vor allem im Hinblick auf Sicherheit. Achte beim Vergleich auf diese Angabe im Datenblatt.",
      ],
    },
    landlord: {
      h: "Mieter und Wohnungseigentümer",
      p: [
        "Du brauchst weiterhin die Zustimmung deines Vermieters oder deiner Eigentümergemeinschaft (WEG). Seit Oktober 2024 sind Steckersolargeräte aber gesetzlich „privilegiert“, wie Wallboxen oder barrierefreie Umbauten: Die Zustimmung darf nur verweigert werden, wenn die Installation für Vermieter oder WEG unzumutbar wäre.",
      ],
    },
    feedin: {
      h: "Keine Vergütung für eingespeisten Strom",
      p: [
        "Eine Einspeisevergütung ist theoretisch möglich, in der Praxis bekommt sie aber fast kein Steckersolargerät. Wer nur über den vereinfachten Menüpunkt im Marktstammdatenregister anmeldet, landet in der Kategorie „unentgeltliche Abnahme“.",
        "Deshalb sparst du vor allem mit dem Strom, den du selbst verbrauchst, während die Module produzieren.",
      ],
    },
    mounting: {
      h: "Montagehöhe und Versicherung",
      p: [
        "Seit einer Mitteilung des Deutschen Instituts für Bautechnik (DIBt) vom Oktober 2023 gelten Steckersolarmodule nicht als Bauprodukte. Die besonderen Anforderungen für Module in mehr als 4 m Höhe entfallen für sie damit.",
        "Laut dem Gesamtverband der Versicherer (GDV) lassen sich Steckersolargeräte in die Hausrat- und Haftpflichtversicherung einschließen. Melde das Gerät deinem Versicherer und bewahre die Bestätigung auf.",
      ],
    },
  },
  checklistHeading: "Checkliste",
  checklist: [
    "Ein Set mit höchstens {inverter} W Wechselrichter und höchstens {modules} Wp Modulleistung wählen.",
    "Prüfen, ob das Gerät VDE V 0126-95 erfüllt; bei mehr als {schuko} Wp Modulleistung brauchst du einen Einspeise-Stecker.",
    "Vermieter oder Eigentümergemeinschaft um Zustimmung bitten.",
    "Innerhalb eines Monats nach Inbetriebnahme im Marktstammdatenregister anmelden.",
    "Mit Speicher: zusätzlich das Formular F.1.2 beim Netzbetreiber einreichen.",
    "Hausrat- und Haftpflichtversicherung informieren.",
  ],
  yieldHeading: "Was spart ein Balkonkraftwerk in Deutschland?",
  yieldText:
    "Unser Rechner nutzt für Deutschland einen durchschnittlichen Strompreis von {price} pro kWh und einen Ertrag von etwa {yield} kWh pro kWp Modulleistung im Jahr (ideale Südausrichtung). Wie viel du wirklich sparst, hängt von Ausrichtung, Verschattung und deinem Eigenverbrauch ab.",
  howItWorksLink: "So funktioniert ein Balkonkraftwerk",
  batteryLink: "Lohnt sich ein Speicher?",
  cta: "Finde das passende Balkonkraftwerk",
  sourcesHeading: "Quellen",
  sources: {
    vz: "Verbraucherzentrale: Gesetze und Normen für Steckersolar (Stand 21.10.2026)",
    mastr: "Marktstammdatenregister: Registrierungsfristen",
    bdew: "BDEW-Strompreisanalyse (durchschnittlicher Haushaltsstrompreis)",
    pvgis: "PVGIS (Gemeinsame Forschungsstelle der EU): Solarertragsrechner",
  },
  updated: "Zuletzt aktualisiert: {date}",
};

const es: GuideText = {
  title: "Normas de kits solares de balcón en Alemania ({year})",
  description:
    "Inversor de 800 W, 2000 Wp de módulos, registro, enchufe, contador y casero: normas de Alemania para kits solares de balcón en {year}, con fuentes oficiales.",
  h1: "Normas para kits solares de balcón en Alemania ({year})",
  lead:
    "Sí, en Alemania puedes usar un kit solar de balcón sin licencia. El inversor puede entregar hasta {inverter} W y los módulos pueden sumar hasta {modules} Wp. Registras el kit en línea en el Marktstammdatenregister en el plazo de un mes desde su puesta en marcha; ya no tienes que avisar a la distribuidora, salvo que añadas una batería. El casero o la comunidad de propietarios solo pueden negarse si la instalación les resulta irrazonable.",
  disclaimer:
    "Resumen asistido por IA de las fuentes oficiales citadas al final, no es asesoramiento legal. Las normas cambian: revisa las fuentes o consulta a tu distribuidora antes de comprar.",
  sections: {
    limits: {
      h: "Límites de potencia: {inverter} W y {modules} Wp",
      p: [
        "Para los kits enchufables hay dos límites: como máximo {inverter} W (CA) en el inversor y como máximo {modules} Wp para todos los módulos conectados. El límite de 800 W en el inversor rige desde el 1 de diciembre de 2025 con la nueva norma de producto para kits enchufables.",
        "Como el inversor limita la potencia, más potencia de módulos ayuda sobre todo por la mañana, por la tarde y con nubes. Los kits que superan estos límites no entran en las normas simplificadas de esta página.",
      ],
    },
    register: {
      h: "Registro: Marktstammdatenregister en un mes",
      p: [
        "Todo kit debe registrarse ante la Agencia Federal de Redes (Bundesnetzagentur) en el Marktstammdatenregister. El plazo es de un mes y empieza con la puesta en marcha.",
        "Desde el 1 de abril de 2024 existe un formulario simplificado llamado «Steckerfertige Solaranlage». Solo pide cinco datos: potencia de los módulos, potencia del inversor, ubicación, fecha de puesta en marcha y número de contador.",
        "Desde el Solarpaket I (mayo de 2024) ya no hace falta registrar el kit en la distribuidora local. La Agencia Federal de Redes le informa automáticamente.",
      ],
    },
    battery: {
      h: "Con batería: avisar también a la distribuidora",
      p: [
        "Los kits con batería deben registrarse además en la distribuidora. Para una inyección de hasta {inverter} W hay un procedimiento simplificado: puedes rellenar tú mismo el formulario F.1.2 y enviarlo a la distribuidora.",
        "No todas las distribuidoras aceptan aún este procedimiento simplificado; hasta el 1 de marzo de 2027 pueden aplicar la normativa anterior. La norma de producto para kits enchufables solo cubre aparatos sin batería; se está preparando una norma propia para baterías.",
      ],
    },
    plug: {
      h: "Enchufe: Schuko hasta {schuko} Wp de módulos",
      p: [
        "Se permite un enchufe Schuko normal en kits de hasta {schuko} Wp de potencia de módulos, siempre que el aparato cumpla los requisitos de seguridad (el estándar de seguridad de la DGS o VDE V 0126-95, con un inversor que se apaga rápido al desenchufarlo).",
        "Por encima de {schuko} Wp de módulos, la norma de producto exige un enchufe de inyección especial. Algunos programas de ayudas exigen un enchufe Wieland; revisa las condiciones si solicitas una.",
      ],
    },
    meter: {
      h: "Los contadores antiguos pueden girar hacia atrás por ahora",
      p: [
        "Si aún tienes un contador antiguo sin bloqueo de retorno, puede girar hacia atrás de forma temporal. Se tolera desde el Solarpaket I (mayo de 2024) hasta que la distribuidora cambie el contador. Puedes usar el kit nada más comprarlo, sin esperar al contador nuevo.",
      ],
    },
    norm: {
      h: "Norma de producto VDE V 0126-95",
      p: [
        "Desde el 1 de diciembre de 2025 rige la norma de producto DIN VDE V 0126-95 para kits enchufables sin batería. Los aparatos «conformes a VDE 0126-95» se fabrican y prueban según esta norma, sobre todo en materia de seguridad. Búscala en la ficha técnica al comparar kits.",
      ],
    },
    landlord: {
      h: "Inquilinos y propietarios de pisos",
      p: [
        "Sigues necesitando el permiso del casero o de la comunidad de propietarios (WEG). Pero desde octubre de 2024 los kits enchufables están «privilegiados» por ley, como los puntos de recarga o las obras de accesibilidad: solo pueden negarse si la instalación les resulta irrazonable.",
      ],
    },
    feedin: {
      h: "Sin pago por la energía excedente",
      p: [
        "En teoría podrías cobrar por la energía que inyectas en la red, pero en la práctica casi ningún kit enchufable lo hace. Un kit registrado solo con el formulario simplificado del Marktstammdatenregister queda como «cesión sin remuneración» (unentgeltliche Abnahme).",
        "Por eso ahorras sobre todo con la electricidad que consumes tú mismo mientras el kit produce.",
      ],
    },
    mounting: {
      h: "Altura de montaje y seguro",
      p: [
        "Desde un aviso del Instituto Alemán de Técnica de la Construcción (DIBt) de octubre de 2023, los módulos de kits enchufables no se consideran productos de construcción, así que ya no se les aplican los requisitos especiales para módulos a más de 4 m de altura.",
        "Según la asociación alemana de aseguradoras (GDV), los kits enchufables pueden incluirse en el seguro de hogar y de responsabilidad civil. Comunica el kit a tu aseguradora y guarda la confirmación.",
      ],
    },
  },
  checklistHeading: "Lista de comprobación",
  checklist: [
    "Elige un kit con un inversor de como máximo {inverter} W y como máximo {modules} Wp de módulos.",
    "Comprueba que el aparato cumple VDE V 0126-95; con más de {schuko} Wp de módulos necesitas un enchufe de inyección.",
    "Pide permiso al casero o a la comunidad de propietarios.",
    "Registra el kit en el Marktstammdatenregister en el plazo de un mes desde la puesta en marcha.",
    "Con batería: envía además el formulario F.1.2 a la distribuidora.",
    "Avisa a tu seguro de hogar y de responsabilidad civil.",
  ],
  yieldHeading: "¿Cuánto ahorra un kit en Alemania?",
  yieldText:
    "Para Alemania, nuestra calculadora usa un precio medio de la electricidad de {price} por kWh y una producción de unos {yield} kWh por kWp de módulos al año (orientación sur ideal). Lo que ahorres de verdad depende de la orientación, las sombras y cuánta energía consumas tú mismo.",
  howItWorksLink: "Cómo funciona un kit solar de balcón",
  batteryLink: "¿Merece la pena una batería?",
  cta: "Encuentra el kit adecuado para tu balcón",
  sourcesHeading: "Fuentes",
  sources: {
    vz: "Verbraucherzentrale: leyes y normas para kits enchufables (a 21/10/2026, en alemán)",
    mastr: "Marktstammdatenregister: plazos de registro (en alemán)",
    bdew: "Análisis de precios de la electricidad de BDEW (en alemán)",
    pvgis: "PVGIS (Centro Común de Investigación de la UE): calculadora de producción solar",
  },
  updated: "Última actualización: {date}",
};

export const germanyRules: Record<Locale, GuideText> = { en, de, es };
