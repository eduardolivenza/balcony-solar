// Text for the "How it works" page (src/pages/[lang]/how-it-works.astro).
// English is the reference; every language must define the same keys.
// Rules: no claims of testing; country-specific facts come from
// data/countries.yaml, percentages from src/lib/estimate.ts.
import type { Locale } from "./locales";

const en = {
  title: "How does a balcony solar kit work? | Diagram and explanation",
  description:
    "What a balcony solar kit consists of, how the power gets into your home, why self-consumption matters and which rules apply in Germany, Austria and Spain.",
  h1: "How a balcony solar kit works",
  intro:
    "A balcony solar kit (also called plug-in solar) is a small solar system you can set up yourself: one to four solar modules, a microinverter and a cable to your home's electrical circuit. It doesn't power your home on its own. It lowers how much electricity you buy from the grid.",
  diagramCaption: "From sunlight to your appliances: the main parts of a balcony solar kit.",
  "d.sun": "Sun",
  "d.modules": "Solar modules",
  "d.inverter": "Microinverter",
  "d.plug": "Plug and socket",
  "d.home": "Your appliances",
  "d.grid": "Meter and grid",
  "d.battery": "Battery",
  "d.optional": "optional",
  "d.dc": "DC",
  "d.ac": "AC",
  "d.surplus": "surplus",
  partsHeading: "The parts, step by step",
  s1Title: "Solar modules",
  s1Text:
    "Turn sunlight into direct current (DC). Their power is given in watt-peak (Wp): the output under standard test conditions, which real sunlight rarely reaches.",
  s2Title: "Microinverter",
  s2Text:
    "Converts direct current into the alternating current (AC) your home uses. Its maximum output is what national rules limit, for example 800 W in Germany.",
  s3Title: "Plug and socket",
  s3Text:
    "The inverter feeds the power into your home's circuit. Which plug is allowed, and whether an electrician is needed, depends on the country (see the table below).",
  s4Title: "Your appliances",
  s4Text:
    "Devices running at that moment, such as the fridge, router, devices on standby or the oven, use the solar power first. Every kilowatt-hour used this way is one you don't buy.",
  s5Title: "Meter and grid",
  s5Text:
    "When the kit produces more than your home uses at that moment, the surplus flows into the grid. In Spain, a kit installed without an electrician needs an anti-export device that prevents this.",
  s6Title: "Battery (optional)",
  s6Text:
    "Stores the surplus during the day and releases it in the evening, so more of your solar power is used at home. It adds cost, so the payback time is usually longer.",
  selfHeading: "Why self-consumption matters",
  selfText:
    "Your savings come from the electricity you use yourself. How much of the production that is depends mostly on how big the kit is compared with your consumption. Our calculator uses an ADAC example calculated with the HTW Berlin simulator: without a battery, {noLow}% to {noHigh}% of the production is used at home; with a battery, {battLow}% to {battHigh}%. The bigger the kit compared with your consumption, the lower the share. These are simplified planning values, not measurements.",
  orientHeading: "Direction and mounting",
  orientText:
    "Production depends on the direction and angle of the modules. Compared with an ideally tilted, south-facing module, modules hanging vertically on a railing or wall produce about {vSouth}% facing south, {vEastWest}% facing east or west and only {vNorth}% facing north (PVGIS averages for 11 cities). Tilted on a stand or flat roof, east or west gives about {tEastWest}% and north {tNorth}%. Real values vary with location and shade.",
  orientGuideLink: "Yield by balcony direction: tables for German, Austrian and Spanish cities",
  rulesHeading: "Rules by country",
  rulesIntro:
    "Summary checked on {date}. Rules change, so always confirm with your grid operator before installing.",
  "rules.country": "Country",
  "rules.inverter": "Inverter limit",
  "rules.modules": "Module limit",
  "rules.notes": "What to know",
  "rules.notSpecified": "not specified",
  rulesGermanyLink: "All rules for Germany in detail",
  rulesSpainLink: "All rules for Spain in detail",
  rulesAustriaLink: "All rules for Austria in detail",
  batteryGuideLink: "Is a battery worth it? Costs, size and examples",
  cta: "Find the right kit for your balcony",
};

export type GuideKey = keyof typeof en;

const de: Record<GuideKey, string> = {
  title: "Wie funktioniert ein Balkonkraftwerk? | Grafik und Erklärung",
  description:
    "Woraus ein Balkonkraftwerk besteht, wie der Strom ins Haus kommt, warum Eigenverbrauch zählt und welche Regeln in Deutschland, Österreich und Spanien gelten.",
  h1: "So funktioniert ein Balkonkraftwerk",
  intro:
    "Ein Balkonkraftwerk (auch Steckersolargerät) ist eine kleine Solaranlage, die du selbst aufstellen kannst: ein bis vier Solarmodule, ein Mikrowechselrichter und ein Kabel zum Stromkreis deiner Wohnung. Es versorgt deine Wohnung nicht allein, sondern senkt den Strom, den du aus dem Netz kaufst.",
  diagramCaption: "Vom Sonnenlicht zu deinen Geräten: die wichtigsten Teile eines Balkonkraftwerks.",
  "d.sun": "Sonne",
  "d.modules": "Solarmodule",
  "d.inverter": "Mikrowechselrichter",
  "d.plug": "Stecker und Steckdose",
  "d.home": "Deine Geräte",
  "d.grid": "Zähler und Netz",
  "d.battery": "Speicher",
  "d.optional": "optional",
  "d.dc": "Gleichstrom",
  "d.ac": "Wechselstrom",
  "d.surplus": "Überschuss",
  partsHeading: "Die Teile Schritt für Schritt",
  s1Title: "Solarmodule",
  s1Text:
    "Wandeln Sonnenlicht in Gleichstrom um. Ihre Leistung wird in Watt-Peak (Wp) angegeben: die Leistung unter Standard-Testbedingungen, die echtes Sonnenlicht selten erreicht.",
  s2Title: "Mikrowechselrichter",
  s2Text:
    "Wandelt Gleichstrom in den Wechselstrom deiner Wohnung um. Seine maximale Leistung ist das, was die nationalen Regeln begrenzen, in Deutschland zum Beispiel 800 W.",
  s3Title: "Stecker und Steckdose",
  s3Text:
    "Der Wechselrichter speist den Strom in den Stromkreis deiner Wohnung ein. Welcher Stecker erlaubt ist und ob eine Elektrofachkraft nötig ist, hängt vom Land ab (siehe Tabelle unten).",
  s4Title: "Deine Geräte",
  s4Text:
    "Geräte, die gerade laufen, etwa Kühlschrank, Router, Geräte im Standby oder der Herd, nutzen den Solarstrom zuerst. Jede so genutzte Kilowattstunde musst du nicht kaufen.",
  s5Title: "Zähler und Netz",
  s5Text:
    "Erzeugt das Set mehr, als deine Wohnung gerade braucht, fließt der Überschuss ins Netz. In Spanien braucht ein Set ohne Elektroinstallateur einen Einspeiseschutz, der das verhindert.",
  s6Title: "Speicher (optional)",
  s6Text:
    "Speichert den Überschuss tagsüber und gibt ihn abends ab, damit mehr Solarstrom in der Wohnung genutzt wird. Er kostet extra, deshalb dauert die Amortisation meist länger.",
  selfHeading: "Warum Eigenverbrauch zählt",
  selfText:
    "Du sparst durch den Strom, den du selbst verbrauchst. Wie viel der Erzeugung das ist, hängt vor allem davon ab, wie groß die Anlage im Verhältnis zu deinem Verbrauch ist. Unser Rechner nutzt ein ADAC-Beispiel, berechnet mit dem Simulator der HTW Berlin: Ohne Speicher werden {noLow} bis {noHigh} % der Erzeugung in der Wohnung genutzt, mit Speicher {battLow} bis {battHigh} %. Je größer die Anlage im Verhältnis zum Verbrauch, desto kleiner der Anteil. Das sind vereinfachte Planungswerte, keine Messwerte.",
  orientHeading: "Ausrichtung und Montage",
  orientText:
    "Der Ertrag hängt von Richtung und Neigung der Module ab. Verglichen mit einem ideal geneigten Südmodul bringen senkrecht am Geländer oder an der Wand hängende Module nach Süden etwa {vSouth} %, nach Osten oder Westen {vEastWest} % und nach Norden nur {vNorth} % (PVGIS-Mittelwerte für 11 Städte). Schräg auf einer Aufständerung oder dem Flachdach sind es nach Osten oder Westen etwa {tEastWest} % und nach Norden {tNorth} %. Echte Werte hängen von Standort und Verschattung ab.",
  orientGuideLink: "Ertrag nach Balkonrichtung: Tabellen für deutsche, österreichische und spanische Städte",
  rulesHeading: "Regeln nach Land",
  rulesIntro:
    "Zusammenfassung, Stand {date}. Regeln ändern sich, kläre die Installation deshalb immer vorher mit deinem Netzbetreiber.",
  "rules.country": "Land",
  "rules.inverter": "Wechselrichter-Grenze",
  "rules.modules": "Modul-Grenze",
  "rules.notes": "Gut zu wissen",
  "rules.notSpecified": "nicht festgelegt",
  rulesGermanyLink: "Alle Regeln für Deutschland im Detail",
  rulesSpainLink: "Alle Regeln für Spanien im Detail",
  rulesAustriaLink: "Alle Regeln für Österreich im Detail",
  batteryGuideLink: "Lohnt sich ein Speicher? Kosten, Größe und Beispiele",
  cta: "Finde das passende Set für deinen Balkon",
};

const es: Record<GuideKey, string> = {
  title: "¿Cómo funciona un kit solar de balcón? | Esquema y explicación",
  description:
    "De qué se compone un kit solar de balcón, cómo llega la energía a tu casa, por qué importa el autoconsumo y qué normas se aplican en Alemania, Austria y España.",
  h1: "Cómo funciona un kit solar de balcón",
  intro:
    "Un kit solar de balcón (también llamado kit solar enchufable) es una pequeña instalación solar que puedes montar tú mismo: de uno a cuatro módulos solares, un microinversor y un cable al circuito eléctrico de tu vivienda. No abastece tu casa por sí solo: reduce la electricidad que compras a la red.",
  diagramCaption: "De la luz del sol a tus electrodomésticos: las partes principales de un kit solar de balcón.",
  "d.sun": "Sol",
  "d.modules": "Módulos solares",
  "d.inverter": "Microinversor",
  "d.plug": "Enchufe y toma",
  "d.home": "Tus aparatos",
  "d.grid": "Contador y red",
  "d.battery": "Batería",
  "d.optional": "opcional",
  "d.dc": "CC",
  "d.ac": "CA",
  "d.surplus": "excedente",
  partsHeading: "Las partes, paso a paso",
  s1Title: "Módulos solares",
  s1Text:
    "Convierten la luz del sol en corriente continua (CC). Su potencia se indica en vatios pico (Wp): la potencia en condiciones de prueba estándar, que la luz real rara vez alcanza.",
  s2Title: "Microinversor",
  s2Text:
    "Convierte la corriente continua en la corriente alterna (CA) de tu casa. Su potencia máxima es lo que limitan las normas de cada país, por ejemplo 800 W en Alemania.",
  s3Title: "Enchufe y toma",
  s3Text:
    "El inversor inyecta la energía en el circuito de tu vivienda. Qué enchufe se permite y si hace falta un instalador depende del país (ver la tabla más abajo).",
  s4Title: "Tus aparatos",
  s4Text:
    "Los aparatos que están funcionando en ese momento, como la nevera, el router, los aparatos en espera o el horno, usan primero la energía solar. Cada kilovatio hora que usas así es uno que no compras.",
  s5Title: "Contador y red",
  s5Text:
    "Cuando el kit produce más de lo que tu casa consume en ese momento, el excedente va a la red. En España, un kit instalado sin instalador necesita un sistema antivertido que lo impide.",
  s6Title: "Batería (opcional)",
  s6Text:
    "Almacena el excedente durante el día y lo entrega por la noche, para aprovechar más energía solar en casa. Cuesta más, así que la amortización suele ser más larga.",
  selfHeading: "Por qué importa el autoconsumo",
  selfText:
    "Ahorras con la electricidad que consumes tú mismo. Qué parte de la producción es depende sobre todo del tamaño del kit en relación con tu consumo. Nuestra calculadora usa un ejemplo del ADAC calculado con el simulador de HTW Berlin: sin batería se aprovecha en casa entre el {noLow} % y el {noHigh} % de la producción; con batería, entre el {battLow} % y el {battHigh} %. Cuanto mayor es el kit en relación con tu consumo, menor es la parte. Son valores simplificados de planificación, no mediciones.",
  orientHeading: "Orientación y montaje",
  orientText:
    "La producción depende de la orientación y la inclinación de los módulos. En comparación con un módulo orientado al sur con la inclinación ideal, los módulos verticales en una barandilla o pared producen alrededor del {vSouth} % mirando al sur, el {vEastWest} % al este u oeste y solo el {vNorth} % al norte (medias de PVGIS para 11 ciudades). Inclinados sobre un soporte o una azotea, al este u oeste dan cerca del {tEastWest} % y al norte el {tNorth} %. Los valores reales dependen de la ubicación y las sombras.",
  orientGuideLink: "Producción según la orientación del balcón: tablas para ciudades de Alemania, Austria y España",
  rulesHeading: "Normas por país",
  rulesIntro:
    "Resumen revisado el {date}. Las normas cambian: confirma siempre con tu distribuidora antes de instalar.",
  "rules.country": "País",
  "rules.inverter": "Límite del inversor",
  "rules.modules": "Límite de módulos",
  "rules.notes": "A tener en cuenta",
  "rules.notSpecified": "no especificado",
  rulesGermanyLink: "Todas las normas de Alemania en detalle",
  rulesSpainLink: "Todas las normas de España en detalle",
  rulesAustriaLink: "Todas las normas de Austria en detalle",
  batteryGuideLink: "¿Merece la pena una batería? Costes, tamaño y ejemplos",
  cta: "Encuentra el kit adecuado para tu balcón",
};

export const guide: Record<Locale, Record<GuideKey, string>> = { en, de, es };

export function useGuide(locale: Locale) {
  return (key: GuideKey, vars: Record<string, string | number> = {}) =>
    guide[locale][key].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`));
}
