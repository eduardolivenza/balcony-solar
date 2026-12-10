// Text for the guide "Balcony solar grants in Germany" (src/pages/[lang]/guides/germany-grants.astro).
// German is the main audience.
//
// Facts come only from these official pages, read on 2026-12-10 (details in docs/RESEARCH.md,
// "Grants in Germany"):
// - UStG § 12 Abs. 3 and BMF FAQ Photovoltaik (Stand 23.06.2023): 0 % VAT since 1 Jan 2023, covers
//   "Balkonkraftwerke mit einer Leistung von 300 Watt und mehr", "nicht zeitlich befristet"
// - Hannover info sheet 2026: "Für die Mini-Solaranlagen gibt es keine Bundesförderung."
// - LFI M-V Mini-Solaranlagen: tenants' quota open, owners' exhausted; max. 500 € per kit and flat;
//   apply only after purchase and installation; bought after 07.11.2022; Erstwohnsitz in M-V
// - Hamburg BUKEA + Caritas "Strom vom Balkon" (since Oct 2025): up to 90 % of the purchase price
//   for low-income households (Bürgergeld, Sozialhilfe, Grundsicherung, Wohngeld, AsylbLG,
//   Kinderzuschlag, BAföG, or income below the Pfändungsfreibetrag); Caritas phone pre-check;
//   proof: invoice, payment, Marktstammdatenregister extract. No end date or budget stated.
// - München FKG: 0.40 €/Wp up to 800 Wp per flat, max. 50 % of costs; München-Pass 95 %;
//   "Antrag vor Bestellung oder Kauf!"; banner refers to applications made by 10 Nov 2026,
//   no statement whether new applications are accepted (so the text says: unclear, ask)
// - Leipzig: Leipzig-Pass holders only, max. 500 €, apply before buying; "Bitte reichen Sie
//   vorerst keine neuen Anträge für 2027 ein"
// - Ended or paused (official pages): Berlin (press release 16.12.2025), Sachsen SAB (deadline
//   30.06.2026), Köln (press release 28.09.2026, budget used, no continuation planned), Stuttgart
//   (24.04.2026), Düsseldorf (no new applications, being revised), Bochum (ended 18.06.2026),
//   Bonn (no applications possible), Freiburg (closed for 2026, 14.07.2026), Kiel (suspended in
//   2026), Essen (no applications since 03.07.2025), Dortmund (stop since January 2024).
// Left out because not read on an official page: Frankfurt, Mannheim, Augsburg, Schleswig-Holstein,
// Thüringen, Köln amounts, the M-V end date.
import type { Locale } from "../locales";
import type { SimpleGuideText } from "./simple";

const src = {
  ustg: "https://www.gesetze-im-internet.de/ustg_1980/__12.html",
  bmf: "https://www.bundesfinanzministerium.de/Content/DE/FAQ/foerderung-photovoltaikanlagen.html",
  mv: "https://www.lfi-mv.de/foerderfinder/mini-solaranlagen/",
  hamburg:
    "https://www.hamburg.de/politik-und-verwaltung/behoerden/bukea/themen/energie/erneuerbare-energien/photovoltaik/solarstrom-fuer-mieter-innen/strom-vom-balkon-foerderung-1054204",
  muenchen: "https://stadt.muenchen.de/service/info/foerderung-von-stecker-solar-geraeten-fkg/10414143/",
  leipzig: "https://www.leipzig.de/umwelt-und-verkehr/energie-und-klima/foerderung-privater-stecker-solar-geraete",
  sachsen: "https://www.sab.sachsen.de/balkonkraftwerke",
  berlin: "https://www.berlin.de/rbmskzl/aktuelles/pressemitteilungen/2025/pressemitteilung.1626655.php",
  koeln: "https://www.stadt-koeln.de/politik-und-verwaltung/presseservice/foerdermittel-der-stadt-koeln-sind-ausgeschoepft",
  stuttgart:
    "https://www.stuttgart.de/service/aktuelle-meldungen/2026/april/neue-foerderregeln-fuer-sanierung-heizung-und-solar-in-stuttgart",
  duesseldorf: "https://www.duesseldorf.de/klimafreundlich-wohnen",
  bochum: "https://www.bochum.de/Stabsstelle-Klima-und-Nachhaltigkeit/PV-Foerderung",
  bonn: "https://www.bonn.de/themen-entdecken/klima/klima-foerderprogramme/foerderprogramm-solares-bonn.php",
  freiburg: "https://www.freiburg.de/pb/2626054.html",
  kiel: "https://www.kiel.de/solarfoerderung",
  essen: "https://www.essen.de/leben/umwelt/klima/klimaschutz/solarfoerderung_stopp_faq.de.html",
  dortmund:
    "https://www.dortmund.de/newsroom/presse-mitteilungen/antragsrekord-beim-dortmunder-foerderprogramm-fuer-steckersolar-geraete.html",
};

const sourceLabels: Record<keyof typeof src, Record<Locale, string>> = {
  ustg: { de: "Umsatzsteuergesetz, § 12 Abs. 3", en: "German VAT Act, § 12(3) (German)", es: "Ley alemana del IVA, § 12.3 (en alemán)" },
  bmf: {
    de: "Bundesfinanzministerium: FAQ Photovoltaikanlagen (Stand 23.06.2023)",
    en: "Federal Ministry of Finance: FAQ on PV systems (as of 23 Jun 2023, German)",
    es: "Ministerio Federal de Finanzas: preguntas frecuentes sobre FV (23/06/2023, en alemán)",
  },
  mv: {
    de: "Landesförderinstitut Mecklenburg-Vorpommern: Mini-Solaranlagen",
    en: "Mecklenburg-Vorpommern state funding institute: mini solar systems (German)",
    es: "Instituto de fomento de Mecklemburgo-Pomerania Occidental: minisistemas solares (en alemán)",
  },
  hamburg: {
    de: "Hamburg (BUKEA): Strom vom Balkon, Förderung für Haushalte mit geringem Einkommen",
    en: "Hamburg (BUKEA): power from the balcony, grant for low-income households (German)",
    es: "Hamburgo (BUKEA): ayuda para hogares con ingresos bajos (en alemán)",
  },
  muenchen: {
    de: "Landeshauptstadt München: Förderung von Stecker-Solar-Geräten (FKG)",
    en: "City of Munich: grant for plug-in solar devices (German)",
    es: "Ciudad de Múnich: ayuda para dispositivos solares enchufables (en alemán)",
  },
  leipzig: {
    de: "Stadt Leipzig: Förderung privater Stecker-Solar-Geräte",
    en: "City of Leipzig: grant for private plug-in solar devices (German)",
    es: "Ciudad de Leipzig: ayuda para dispositivos solares enchufables (en alemán)",
  },
  sachsen: { de: "Sächsische Aufbaubank: Balkonkraftwerke", en: "Saxony development bank (SAB): balcony kits (German)", es: "Banco de desarrollo de Sajonia (SAB): kits de balcón (en alemán)" },
  berlin: { de: "Berlin: Pressemitteilung vom 16.12.2025 (SolarPLUS)", en: "Berlin: press release of 16 Dec 2025 (German)", es: "Berlín: nota de prensa del 16/12/2025 (en alemán)" },
  koeln: { de: "Stadt Köln: Fördermittel ausgeschöpft (28.09.2026)", en: "City of Cologne: funds used up (28 Sep 2026, German)", es: "Colonia: fondos agotados (28/09/2026, en alemán)" },
  stuttgart: { de: "Stadt Stuttgart: Neue Förderregeln (24.04.2026)", en: "City of Stuttgart: new funding rules (24 Apr 2026, German)", es: "Stuttgart: nuevas reglas de ayudas (24/04/2026, en alemán)" },
  duesseldorf: { de: "Stadt Düsseldorf: Klimafreundliches Wohnen", en: "City of Düsseldorf: climate-friendly living (German)", es: "Düsseldorf: vivienda respetuosa con el clima (en alemán)" },
  bochum: { de: "Stadt Bochum: PV-Förderung", en: "City of Bochum: PV grant (German)", es: "Bochum: ayuda FV (en alemán)" },
  bonn: { de: "Bundesstadt Bonn: Förderprogramm Solares Bonn", en: "City of Bonn: Solares Bonn programme (German)", es: "Bonn: programa Solares Bonn (en alemán)" },
  freiburg: { de: "Stadt Freiburg: Klimafreundlich Wohnen", en: "City of Freiburg: climate-friendly living (German)", es: "Friburgo: vivienda respetuosa con el clima (en alemán)" },
  kiel: { de: "Landeshauptstadt Kiel: Solarförderung", en: "City of Kiel: solar grant (German)", es: "Kiel: ayuda solar (en alemán)" },
  essen: { de: "Stadt Essen: Solarförderung gestoppt (FAQ)", en: "City of Essen: solar grant stopped (German)", es: "Essen: ayuda solar suspendida (en alemán)" },
  dortmund: { de: "Stadt Dortmund: Pressemitteilung vom 17.07.2024", en: "City of Dortmund: press release of 17 Jul 2024 (German)", es: "Dortmund: nota de prensa del 17/07/2024 (en alemán)" },
};
const sources = (l: Locale) => (Object.keys(src) as (keyof typeof src)[]).map((k) => ({ href: src[k], label: sourceLabels[k][l] }));

const de: SimpleGuideText = {
  title: "Balkonkraftwerk Förderung {year}: Was es in Deutschland noch gibt",
  description:
    "Welche Zuschüsse für Balkonkraftwerke es noch gibt: 0 % Mehrwertsteuer, Mecklenburg-Vorpommern, Hamburg, München, Leipzig, und welche Programme beendet sind.",
  h1: "Balkonkraftwerk-Förderung in Deutschland",
  lead:
    "Eine Bundesförderung für Balkonkraftwerke gibt es nicht, aber seit 2023 zahlst du keine Mehrwertsteuer darauf. Die meisten Zuschüsse von Städten und Ländern sind inzwischen beendet oder ausgeschöpft. Stand 10. Dezember 2026 laufen noch: Mecklenburg-Vorpommern für Mieter (bis 500 €) und Hamburg für Haushalte mit geringem Einkommen (bis 90 % des Kaufpreises). In München ist unklar, ob noch neue Anträge angenommen werden; Leipzig nimmt vorerst keine Anträge für 2027 an.",
  disclaimer:
    "KI-gestützte Zusammenfassung der offiziellen Seiten, die unten verlinkt sind, keine Rechtsberatung. Förderprogramme öffnen und schließen oft kurzfristig: Prüfe die Seite des Programms, bevor du kaufst.",
  sections: [
    {
      id: "vat",
      h: "Bund: keine Förderung, aber 0 % Mehrwertsteuer",
      p: [
        "Für Balkonkraftwerke gibt es keine Bundesförderung; das schreibt zum Beispiel die Stadt Hannover in ihrem Infoblatt 2026.",
        "Seit dem 1. Januar 2023 gilt für Solarmodule, die auf oder in der Nähe von Wohnungen betrieben werden, ein Umsatzsteuersatz von 0 % (§ 12 Abs. 3 Umsatzsteuergesetz). Laut Bundesfinanzministerium sind auch Balkonkraftwerke mit einer Leistung von 300 Watt und mehr erfasst, und die Regel ist nicht zeitlich befristet. Der Händler berechnet also keine Mehrwertsteuer; du musst dafür nichts beantragen.",
      ],
    },
    {
      id: "open",
      h: "Programme, die noch laufen",
      p: [
        "Mecklenburg-Vorpommern: Das Landesförderinstitut zahlt bis zu 500 € pro Balkonkraftwerk und Wohnung, höchstens die tatsächlichen Kosten. Du brauchst deinen Erstwohnsitz in Mecklenburg-Vorpommern, und das Gerät muss nach dem 7. November 2022 gekauft sein. Den Antrag stellst du erst nach Kauf und Installation. Für Mieter ist laut LFI noch länger genug Geld da; der Topf für Eigentümer ist ausgeschöpft.",
        "Hamburg: Seit Oktober 2025 fördern die Umweltbehörde und die Caritas Balkonkraftwerke mit bis zu 90 % der Anschaffungskosten für Haushalte mit geringem Einkommen: wenn du Bürgergeld, Sozialhilfe, Grundsicherung, Wohngeld, Leistungen nach dem Asylbewerberleistungsgesetz, Kinderzuschlag oder BAföG bekommst, oder dein Einkommen unter dem Pfändungsfreibetrag liegt. Die Caritas prüft vorab am Telefon, ob dein Balkon geeignet ist, und hilft beim Antrag und bei der Anmeldung im Marktstammdatenregister. Die Module müssen TÜV-geprüft sein, höchstens zwei Module mit zusammen 800 W.",
        "München: Die Stadt fördert 0,40 € pro Wp bis 800 Wp je Wohnung, höchstens 50 % der Kosten; mit München-Pass 95 % der Kosten. Der Antrag muss vor Bestellung oder Kauf gestellt werden, auch Mieter können ihn stellen. Auf der Seite steht derzeit ein Hinweis für Anträge, die bis zum 10. November 2026 gestellt wurden; ob neue Anträge noch möglich sind, sagt sie nicht. Frag vor dem Kauf bei der Stadt nach.",
        "Leipzig: Inhaber des Leipzig-Passes können bis zu 500 € bekommen, Antrag vor dem Kauf. Für 2027 bittet die Stadt, vorerst keine neuen Anträge einzureichen, weil das Budget noch nicht beschlossen ist.",
      ],
    },
    {
      id: "ended",
      h: "Beendet oder pausiert",
      p: [
        "Diese Programme nehmen laut den offiziellen Seiten keine Anträge mehr an: Berlin (Balkonkraftwerke seit 2026 nicht mehr in SolarPLUS), Sachsen (Frist 30. Juni 2026), Köln (Mittel 2026 ausgeschöpft, Fortsetzung derzeit nicht geplant), Stuttgart (Förderung entfällt seit April 2026), Düsseldorf (Programm wird überarbeitet), Bochum (am 18. Juni 2026 beendet), Bonn (Solares Bonn geschlossen), Freiburg (für 2026 geschlossen), Kiel (2026 ausgesetzt), Essen (seit 3. Juli 2025 keine Anträge) und Dortmund (Antragsstopp seit Januar 2024).",
        "In Hannover gibt es laut Stadt weder städtische noch regionale oder Landesförderung. Für Bremen, Dresden, Nürnberg und Heidelberg haben wir kein Programm für Balkonkraftwerke gefunden. Andere Städte konnten wir nicht auf einer offiziellen Seite prüfen.",
      ],
    },
    {
      id: "timing",
      h: "Vor oder nach dem Kauf beantragen?",
      p: [
        "Das ist von Programm zu Programm verschieden, und ein Fehler kostet die ganze Förderung. In München und Leipzig musst du den Antrag vor dem Kauf stellen; in München wird ein Antrag abgelehnt, wenn die Rechnung älter ist. In Mecklenburg-Vorpommern stellst du ihn dagegen erst nach Kauf und Installation. Lies die Bedingungen deines Programms, bevor du bestellst.",
      ],
    },
    {
      id: "find",
      h: "Förderung in deiner Stadt finden",
      p: [
        "Suche auf der offiziellen Website deiner Stadt oder deines Landkreises nach „Steckersolar“, „Stecker-Solar-Gerät“ oder „Balkonkraftwerk Förderung“, oder frag beim Klimaschutz- oder Umweltamt nach. Achte darauf, ob das Budget für das laufende Jahr noch reicht: Viele Programme waren nach wenigen Wochen ausgeschöpft.",
        "Auch ohne Zuschuss kann sich ein Balkonkraftwerk lohnen. Wie viel es in deiner Stadt erzeugt, zeigen unsere Ertragsseiten; was es dir spart, rechnet das Quiz aus.",
      ],
      link: { path: "yield", label: "Balkonkraftwerk-Ertrag in deiner Stadt" },
    },
  ],
  checklistHeading: "Bevor du kaufst",
  checklist: [
    "Prüfe auf der offiziellen Seite deiner Stadt und deines Landes, ob es ein Programm gibt und ob es noch Geld hat.",
    "Lies, ob du vor oder nach dem Kauf beantragen musst.",
    "Prüfe die technischen Bedingungen (meist höchstens 800 W Wechselrichter, oft neue Geräte vom Händler).",
    "Hebe Rechnung und Zahlungsbeleg auf und melde das Gerät im Marktstammdatenregister an; viele Programme verlangen den Nachweis.",
  ],
  cta: "Finde das passende Balkonkraftwerk",
  sourcesHeading: "Quellen",
  sources: sources("de"),
  updated: "Zuletzt geprüft: {date}.",
};

const en: SimpleGuideText = {
  title: "Balcony solar grants in Germany ({year}): what's still available",
  description:
    "Which grants for balcony solar kits are still available in Germany: 0% VAT, Mecklenburg-Vorpommern, Hamburg, Munich, Leipzig, and which programmes have ended.",
  h1: "Balcony solar grants in Germany",
  lead:
    "There is no federal grant for balcony solar kits in Germany, but since 2023 you pay no VAT on them. Most city and state grants have ended or run out of money. As of 10 December 2026, two are still running: Mecklenburg-Vorpommern for tenants (up to €500) and Hamburg for low-income households (up to 90% of the price). In Munich it is unclear whether new applications are still accepted; Leipzig is not taking applications for 2027 for now.",
  disclaimer:
    "AI-assisted summary of the official pages linked below, not legal advice. Grant programmes open and close at short notice: check the programme's page before you buy.",
  sections: [
    {
      id: "vat",
      h: "Federal level: no grant, but 0% VAT",
      p: [
        "There is no federal grant for balcony solar kits; the city of Hannover says so in its 2026 information sheet, for example.",
        "Since 1 January 2023, solar modules operated on or near homes have a VAT rate of 0% (§ 12(3) of the German VAT Act). According to the Federal Ministry of Finance this includes balcony kits of 300 watts and more, and the rule has no end date. The shop simply charges no VAT; you don't need to apply for anything.",
      ],
    },
    {
      id: "open",
      h: "Programmes still running",
      p: [
        "Mecklenburg-Vorpommern: the state funding institute pays up to €500 per kit and flat, at most the actual cost. Your main residence must be in Mecklenburg-Vorpommern and the kit must have been bought after 7 November 2022. You apply only after buying and installing it. According to the institute, there is money for tenants for some time yet; the budget for owners is used up.",
        "Hamburg: since October 2025, the city's environment authority and Caritas pay up to 90% of the purchase price for low-income households: if you receive Bürgergeld, social assistance, basic income support, housing benefit, asylum seekers' benefits, child supplement or BAföG, or your income is below the garnishment exemption limit. Caritas checks by phone whether your balcony is suitable and helps with the application and the Marktstammdatenregister registration. Modules must be TÜV-tested, at most two modules with 800 W in total.",
        "Munich: the city pays €0.40 per Wp up to 800 Wp per flat, at most 50% of the cost; with a München-Pass 95% of the cost. You must apply before ordering or buying, and tenants can apply too. The page currently shows a notice for applications made by 10 November 2026 and doesn't say whether new applications are still possible. Ask the city before you buy.",
        "Leipzig: holders of the Leipzig-Pass can get up to €500, applying before buying. For 2027 the city asks people not to submit new applications for now, because the budget hasn't been approved yet.",
      ],
    },
    {
      id: "ended",
      h: "Ended or paused",
      p: [
        "According to their official pages, these programmes no longer accept applications: Berlin (balcony kits no longer part of SolarPLUS since 2026), Saxony (deadline 30 June 2026), Cologne (2026 budget used up, no continuation planned), Stuttgart (dropped in April 2026), Düsseldorf (being revised), Bochum (ended 18 June 2026), Bonn (Solares Bonn closed), Freiburg (closed for 2026), Kiel (suspended in 2026), Essen (no applications since 3 July 2025) and Dortmund (stopped since January 2024).",
        "Hannover says there is no city, regional or state grant. For Bremen, Dresden, Nuremberg and Heidelberg we found no programme for balcony kits. We couldn't check other cities on an official page.",
      ],
    },
    {
      id: "timing",
      h: "Apply before or after buying?",
      p: [
        "It differs between programmes, and getting it wrong costs you the whole grant. In Munich and Leipzig you must apply before buying; Munich rejects an application if the invoice is older. In Mecklenburg-Vorpommern, by contrast, you apply only after buying and installing. Read your programme's conditions before you order.",
      ],
    },
    {
      id: "find",
      h: "Finding a grant in your town",
      p: [
        "Search your city's or district's official website for \"Steckersolar\", \"Stecker-Solar-Gerät\" or \"Balkonkraftwerk Förderung\", or ask its climate or environment office. Check whether the current year's budget is still available: many programmes ran out within weeks.",
        "A kit can pay off without a grant too. Our yield pages show how much it produces in your city, and the quiz works out what it saves you.",
      ],
      link: { path: "yield", label: "Balcony solar yield in your city" },
    },
  ],
  checklistHeading: "Before you buy",
  checklist: [
    "Check your city's and state's official pages for a programme and whether it still has money.",
    "Read whether you must apply before or after buying.",
    "Check the technical conditions (usually an inverter of at most 800 W, often new devices from a dealer).",
    "Keep the invoice and proof of payment, and register the kit in the Marktstammdatenregister; many programmes ask for proof.",
  ],
  cta: "Find the right kit for your balcony",
  sourcesHeading: "Sources",
  sources: sources("en"),
  updated: "Last checked: {date}.",
};

const es: SimpleGuideText = {
  title: "Ayudas para kits solares de balcón en Alemania ({year})",
  description:
    "Qué ayudas para kits solares de balcón quedan en Alemania: IVA del 0 %, Mecklemburgo-Pomerania Occidental, Hamburgo, Múnich, Leipzig, y qué programas han terminado.",
  h1: "Ayudas para kits solares de balcón en Alemania",
  lead:
    "En Alemania no hay una ayuda federal para kits solares de balcón, pero desde 2023 no pagas IVA por ellos. La mayoría de las ayudas de ciudades y estados federados han terminado o se han agotado. A 10 de diciembre de 2026 siguen abiertas dos: Mecklemburgo-Pomerania Occidental para inquilinos (hasta 500 €) y Hamburgo para hogares con ingresos bajos (hasta el 90 % del precio). En Múnich no está claro si se aceptan solicitudes nuevas; Leipzig no acepta por ahora solicitudes para 2027.",
  disclaimer:
    "Resumen elaborado con ayuda de IA a partir de las páginas oficiales enlazadas abajo; no es asesoramiento legal. Los programas de ayudas abren y cierran con poco aviso: consulta la página del programa antes de comprar.",
  sections: [
    {
      id: "vat",
      h: "Nivel federal: sin ayuda, pero con IVA del 0 %",
      p: [
        "No hay ayuda federal para kits solares de balcón; lo dice, por ejemplo, la ciudad de Hannover en su hoja informativa de 2026.",
        "Desde el 1 de enero de 2023, los módulos solares instalados en viviendas o cerca de ellas tienen un IVA del 0 % (§ 12.3 de la ley alemana del IVA). Según el Ministerio Federal de Finanzas, esto incluye los kits de balcón de 300 vatios o más, y la norma no tiene fecha de fin. La tienda no cobra IVA; no tienes que solicitar nada.",
      ],
    },
    {
      id: "open",
      h: "Programas que siguen abiertos",
      p: [
        "Mecklemburgo-Pomerania Occidental: el instituto de fomento del estado paga hasta 500 € por kit y vivienda, como máximo el coste real. Tu residencia principal debe estar allí y el kit debe haberse comprado después del 7 de noviembre de 2022. La solicitud se presenta después de comprarlo e instalarlo. Según el instituto, aún hay dinero para inquilinos durante un tiempo; el presupuesto para propietarios está agotado.",
        "Hamburgo: desde octubre de 2025, la autoridad de medio ambiente y Cáritas pagan hasta el 90 % del precio de compra a hogares con ingresos bajos: si recibes Bürgergeld, ayuda social, prestación básica, ayuda a la vivienda, prestaciones para solicitantes de asilo, complemento por hijos o BAföG, o tus ingresos están por debajo del mínimo inembargable. Cáritas comprueba por teléfono si tu balcón sirve y ayuda con la solicitud y el registro en el Marktstammdatenregister. Los módulos deben estar certificados por TÜV, como máximo dos módulos con 800 W en total.",
        "Múnich: la ciudad paga 0,40 € por Wp hasta 800 Wp por vivienda, como máximo el 50 % del coste; con el München-Pass, el 95 % del coste. Hay que solicitarla antes de pedir o comprar el kit, y los inquilinos también pueden. La página muestra ahora un aviso para las solicitudes presentadas hasta el 10 de noviembre de 2026 y no dice si aún se pueden presentar nuevas. Pregunta a la ciudad antes de comprar.",
        "Leipzig: quienes tienen el Leipzig-Pass pueden recibir hasta 500 €, con solicitud antes de comprar. Para 2027, la ciudad pide no presentar solicitudes nuevas por ahora porque el presupuesto aún no está aprobado.",
      ],
    },
    {
      id: "ended",
      h: "Terminados o en pausa",
      p: [
        "Según sus páginas oficiales, estos programas ya no aceptan solicitudes: Berlín (los kits de balcón ya no forman parte de SolarPLUS desde 2026), Sajonia (plazo hasta el 30 de junio de 2026), Colonia (presupuesto de 2026 agotado y sin continuación prevista), Stuttgart (suprimida en abril de 2026), Düsseldorf (en revisión), Bochum (terminado el 18 de junio de 2026), Bonn (Solares Bonn cerrado), Friburgo (cerrado para 2026), Kiel (suspendido en 2026), Essen (sin solicitudes desde el 3 de julio de 2025) y Dortmund (parado desde enero de 2024).",
        "Hannover indica que no hay ayudas de la ciudad, la región ni el estado. Para Bremen, Dresde, Núremberg y Heidelberg no encontramos ningún programa para kits de balcón. Otras ciudades no las pudimos comprobar en una página oficial.",
      ],
    },
    {
      id: "timing",
      h: "¿Solicitar antes o después de comprar?",
      p: [
        "Depende del programa, y equivocarse cuesta toda la ayuda. En Múnich y Leipzig hay que solicitarla antes de comprar; Múnich rechaza la solicitud si la factura es anterior. En Mecklemburgo-Pomerania Occidental, en cambio, se solicita después de comprar e instalar. Lee las condiciones de tu programa antes de hacer el pedido.",
      ],
    },
    {
      id: "find",
      h: "Encontrar ayudas en tu ciudad",
      p: [
        "Busca en la web oficial de tu ciudad o distrito «Steckersolar», «Stecker-Solar-Gerät» o «Balkonkraftwerk Förderung», o pregunta en su oficina de clima o medio ambiente. Comprueba si aún queda presupuesto para el año en curso: muchos programas se agotaron en pocas semanas.",
        "Un kit también puede salir rentable sin ayuda. Nuestras páginas de producción muestran cuánto produce en tu ciudad, y el test calcula cuánto te ahorra.",
      ],
      link: { path: "yield", label: "Producción de un kit solar de balcón en tu ciudad" },
    },
  ],
  checklistHeading: "Antes de comprar",
  checklist: [
    "Consulta en las páginas oficiales de tu ciudad y tu estado federado si hay un programa y si aún tiene fondos.",
    "Lee si hay que solicitarla antes o después de comprar.",
    "Comprueba las condiciones técnicas (normalmente un inversor de 800 W como máximo, a menudo equipos nuevos de un comercio).",
    "Guarda la factura y el justificante de pago, y registra el kit en el Marktstammdatenregister; muchos programas piden el justificante.",
  ],
  cta: "Encuentra el kit adecuado para tu balcón",
  sourcesHeading: "Fuentes",
  sources: sources("es"),
  updated: "Última comprobación: {date}.",
};

export const germanyGrants: Record<Locale, SimpleGuideText> = { de, en, es };
