// Text for the guide "Balcony solar rules in Austria"
// (src/pages/[lang]/guides/austria-rules.astro).
// English is the reference; every language must define the same keys and sections.
//
// Facts come only from these sources, read on 2026-12-10:
// - E-Control, "Anschluss von Kleinsterzeugungsanlagen" (FAQ PDF, file dated 2024-09-12)
//   https://www.e-control.at/documents/1785851/1811582/faq-mini-pv-anlagen.pdf
//   "weniger als 800 W (0,8 kW) pro Anlage eines Netzbenutzers" (§ 7 Abs. 1 Z 32a ElWOG 2010);
//   no permit, notify >= 2 weeks before commissioning (TOR Stromerzeugungsanlagen Typ A),
//   usually via an online portal; >= 800 W needs a Netzzugangsvertrag (simplified up to
//   20 kW, § 17a ElWOG); automatic disconnection device and conformity certificate from a
//   certified test body; no own metering point and no purchase contract (§ 66a ElWOG);
//   electrician check recommended, cable reserve; no extension cords or power strips;
//   fixed socket only if manufacturer / "Inverkehrbringer" approve it via risk analysis;
//   CE marking and manual; check with the owner.
// - oesterreich.gv.at, "Selbsterzeugung von Strom", Letzte Aktualisierung 01.10.2026
//   https://www.oesterreich.gv.at/de/themen/umwelt_und_klima/energie_und_ressourcen_sparen/selbsterzeugung-von-strom-mit-erneuerbaren-energietraegern
//   "Die Maximalleistung beträgt 800 Watt"; no permit, notify two weeks before;
//   condominium since 1.9.2024: consent deemed given if owners are informed and don't
//   object within two months; an objection needs no reason.
// - WKO Bundesinnung Elektrotechnik, "Zulässigkeit von Plug-in-Photovoltaik-Anlagen", 13.09.2024
//   https://www.wko.at/gewerbe-handwerk/elektro-gebaeude-alarm-kommunikation/zulaessigkeit-von-plug-in-photovoltaik-anlagen
//   plug-and-play via socket not permitted under OVE E 8101:2019; fixed connection by an
//   electrician; responsibility with the operator; no supply during a blackout.
// Limit, electricity price and yield are filled in from data/countries.yaml (AT).
// Not covered by the sources, so left out on purpose: a module (Wp) limit, whether the
// 800 W refers to the inverter or the modules, payment for surplus power, batteries,
// building permits, insurance, subsidies, tenants in rented flats beyond "ask the owner".
//
// Placeholders: {year} (title, description, h1; from src/lib/guides.ts) {limit} {price} {yield}
import type { Locale } from "../locales";

export const sectionIds = ["limit", "notify", "meter", "device", "connection", "owners", "notCovered"] as const;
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
  cta: string;
  sourcesHeading: string;
  sources: { econtrol: string; oegv: string; wko: string; eurostat: string; pvgis: string };
  updated: string;
}

const en: GuideText = {
  title: "Balcony solar rules in Austria {year}: what applies",
  description:
    "800 W limit, notifying the grid operator, socket, meter and owners' consent: the Austrian rules for balcony solar kits in {year}, with official sources.",
  h1: "Balcony solar rules in Austria ({year})",
  lead:
    "Yes, you can run a balcony solar kit in Austria without a permit. You must notify your grid operator at least two weeks before you switch it on, usually through its online portal. The simple rules apply to small generators below {limit} W; you don't need an extra meter or a contract. Flat owners have it easier since September 2024, but how the kit may be connected to your wiring is disputed, so read the connection section before you buy.",
  disclaimer:
    "AI-assisted summary of the official sources listed at the end, not legal advice. Rules change, so check the sources or ask your grid operator before you buy.",
  sections: {
    limit: {
      h: "Power limit: below {limit} W",
      p: [
        "Austrian law calls these kits \"Kleinsterzeugungsanlagen\" (very small generators): systems whose total maximum output is less than {limit} W per grid user (§ 7(1) no. 32a ElWOG 2010). The regulator E-Control states it this way; the government portal oesterreich.gv.at says \"the maximum output is 800 watts\".",
        "From {limit} W upwards, E-Control says you need a grid access contract with your grid operator (a simplified procedure exists for renewable systems up to 20 kW). Many kits on sale have an inverter rated at exactly {limit} W, so ask your grid operator before buying whether the simple notification is enough for your kit.",
        "The sources we used don't set a separate limit for module power (Wp).",
      ],
    },
    notify: {
      h: "No permit, but notify your grid operator two weeks ahead",
      p: [
        "You don't need a permit from the grid operator. You do have to notify it at least two weeks before you put the kit into operation. According to E-Control this is usually done through the grid operator's online portal.",
        "Your grid operator is the company that runs the local power grid, which is not necessarily the company you buy electricity from. Its name is on your electricity bill.",
      ],
    },
    meter: {
      h: "No extra meter and no contract",
      p: [
        "A very small generator does not need its own metering point, and you don't have to sign a contract for the electricity it delivers to the grid (§ 66a ElWOG 2010).",
        "You save mainly with the electricity you use yourself while the modules produce. Our calculator only counts that part.",
      ],
    },
    device: {
      h: "What the device must meet",
      p: [
        "Very small generators are exempt from many grid connection requirements, but not all of them. Above all, the kit needs an automatic disconnection device that cuts it off from the grid by itself (the technical rules \"TOR Stromerzeugungsanlagen Typ A\").",
        "E-Control advises asking the seller for a conformity certificate from a certified test body, and checking that the kit has CE marking and comes with a manual with safety instructions. Many manufacturers name TOR Typ A in their data sheets. It also recommends buying from the manufacturer, an electrical contractor or a specialist shop.",
      ],
    },
    connection: {
      h: "Plugging in: socket or fixed connection?",
      p: [
        "Never use extension cords or power strips. According to E-Control, the kit may feed in directly through a permanently installed socket only if the manufacturer and the seller approve this in their risk analysis. E-Control recommends having a qualified electrician check your wiring before installing the kit, especially in old buildings, because the cables need spare capacity for the kit's output.",
        "The electrical trade association (WKO Bundesinnung) goes further: in its statement of September 2024 it says that under the installation standard OVE E 8101 generators must not be connected through a plug and socket at all, and recommends a fixed connection by an electrician. Responsibility lies with the operator.",
        "Because the two positions differ, the safest option is to have an electrician check your wiring and do the connection. Note too that these kits switch off during a power cut, so they can't supply your home in a blackout.",
      ],
    },
    owners: {
      h: "Flat owners and tenants",
      p: [
        "Since 1 September 2024 it is easier in owner-occupied buildings (Wohnungseigentum): the other owners' consent counts as given if you inform them before the change and nobody objects within two months. An objection doesn't need a reason.",
        "If you rent, make sure with the owner that the installation is allowed, as E-Control advises.",
      ],
    },
    notCovered: {
      h: "Batteries, subsidies and building rules",
      p: [
        "The official sources above don't cover batteries, subsidies or building rules for balcony kits. Ask your grid operator about a battery and your municipality about mounting on the façade.",
      ],
    },
  },
  checklistHeading: "Checklist",
  checklist: [
    "Choose a kit below {limit} W, or ask your grid operator first if the inverter is rated at exactly {limit} W.",
    "Check for CE marking, TOR Typ A in the data sheet and a conformity certificate.",
    "Have an electrician check your wiring and, ideally, connect the kit. Never use extension cords or power strips.",
    "Inform the other owners (2-month objection period) or ask your landlord.",
    "Notify your grid operator at least two weeks before you switch the kit on.",
  ],
  yieldHeading: "What can a kit save in Austria?",
  yieldText:
    "Our calculator uses an average electricity price of {price} per kWh and a yield of about {yield} kWh per kWp of modules per year for Austria (ideal south orientation; Alpine locations can be higher). How much you actually save depends on direction, shade and how much of the power you use yourself.",
  howItWorksLink: "How a balcony solar kit works",
  cta: "Find the right kit for your balcony",
  sourcesHeading: "Sources",
  sources: {
    econtrol: "E-Control: Connecting very small generators (FAQ, German)",
    oegv: "oesterreich.gv.at: Generating your own electricity (updated 1 Oct 2026, German)",
    wko: "WKO electrical trade association: Is plug-in PV permitted? (13 Sep 2024, German)",
    eurostat: "Eurostat: household electricity prices (dataset nrg_pc_204)",
    pvgis: "PVGIS (EU Joint Research Centre): solar yield calculator",
  },
  updated: "Last updated: {date}",
};

const de: GuideText = {
  title: "Balkonkraftwerk Österreich {year}: Diese Regeln gelten",
  description:
    "800-W-Grenze, Meldung beim Netzbetreiber, Steckdose, Zähler und Eigentümer: die Regeln für Balkonkraftwerke in Österreich {year}, mit offiziellen Quellen.",
  h1: "Balkonkraftwerk in Österreich: Diese Regeln gelten ({year})",
  lead:
    "Ja, du darfst in Österreich ein Balkonkraftwerk ohne Genehmigung betreiben. Du musst es aber mindestens zwei Wochen vor der Inbetriebnahme beim Netzbetreiber melden, meist über dessen Online-Portal. Die einfachen Regeln gelten für Kleinsterzeugungsanlagen unter {limit} W; du brauchst keinen eigenen Zähler und keinen Vertrag. Wohnungseigentümer haben es seit September 2024 leichter. Umstritten ist, wie das Gerät an die Hausinstallation angeschlossen werden darf: Lies den Abschnitt zum Anschluss, bevor du kaufst.",
  disclaimer:
    "KI-gestützte Zusammenfassung der unten genannten offiziellen Quellen, keine Rechtsberatung. Regeln ändern sich: Prüfe die Quellen oder frag deinen Netzbetreiber, bevor du kaufst.",
  sections: {
    limit: {
      h: "Leistungsgrenze: unter {limit} W",
      p: [
        "Das Gesetz nennt diese Geräte „Kleinsterzeugungsanlagen“: Anlagen, deren Engpassleistung in Summe weniger als {limit} W pro Anlage eines Netzbenutzers beträgt (§ 7 Abs. 1 Z 32a ElWOG 2010). So formuliert es die E-Control; das Portal oesterreich.gv.at schreibt „Die Maximalleistung beträgt 800 Watt“.",
        "Ab {limit} W ist laut E-Control ein Netzzugangsvertrag mit dem Netzbetreiber nötig (für erneuerbare Anlagen bis 20 kW gibt es ein vereinfachtes Verfahren). Viele Sets haben einen Wechselrichter mit genau {limit} W. Frag deshalb vor dem Kauf deinen Netzbetreiber, ob für dein Gerät die einfache Meldung reicht.",
        "Eine eigene Grenze für die Modulleistung (Wp) nennen die verwendeten Quellen nicht.",
      ],
    },
    notify: {
      h: "Keine Genehmigung, aber Meldung zwei Wochen vorher",
      p: [
        "Eine Genehmigung des Netzbetreibers brauchst du nicht. Du musst ihn aber mindestens zwei Wochen vor der Inbetriebnahme verständigen. Laut E-Control geht das meist über ein Online-Portal des Netzbetreibers.",
        "Der Netzbetreiber betreibt das örtliche Stromnetz; das ist nicht unbedingt dein Stromlieferant. Sein Name steht auf deiner Stromrechnung.",
      ],
    },
    meter: {
      h: "Kein eigener Zähler, kein Vertrag",
      p: [
        "Eine Kleinsterzeugungsanlage braucht keinen eigenen Zählpunkt, und du musst keinen Vertrag über die Stromabnahme abschließen (§ 66a ElWOG 2010).",
        "Sparen kannst du vor allem mit dem Strom, den du selbst verbrauchst, während die Module produzieren. Unser Rechner zählt nur diesen Teil.",
      ],
    },
    device: {
      h: "Was das Gerät erfüllen muss",
      p: [
        "Kleinsterzeugungsanlagen sind von vielen Anforderungen für den Netzanschluss ausgenommen, aber nicht von allen. Vor allem braucht das Gerät eine selbsttätig wirkende Freischaltstelle als Entkupplungseinrichtung (TOR Stromerzeugungsanlagen Typ A).",
        "Die E-Control rät, sich vom Verkäufer einen Konformitätsnachweis einer zertifizierten Prüfstelle zeigen zu lassen und auf CE-Kennzeichnung und eine Betriebsanleitung mit Sicherheitshinweisen zu achten. Viele Hersteller nennen TOR Typ A im Datenblatt. Empfohlen wird der Kauf beim Hersteller, bei einem Elektrofachunternehmen oder im Fachhandel.",
      ],
    },
    connection: {
      h: "Anschluss: Steckdose oder fester Anschluss?",
      p: [
        "Verlängerungskabel und Steckdosenleisten sind tabu. Laut E-Control darf direkt über eine fest installierte Steckdose eingespeist werden, wenn Hersteller und Inverkehrbringer das in ihrer Risikoanalyse freigeben. Die E-Control empfiehlt, die Elektroinstallation vorher von einer Elektrofachkraft prüfen zu lassen, vor allem in Altbauten, weil die Leitungen eine Reserve für die Leistung des Geräts brauchen.",
        "Die WKO-Bundesinnung der Elektrotechniker geht weiter: Laut ihrer Stellungnahme vom September 2024 dürfen Stromerzeugungseinrichtungen nach OVE E 8101 gar nicht über Stecker und Steckdose angeschlossen werden; sie empfiehlt einen festen Anschluss durch einen Elektrotechniker. Die Verantwortung liegt beim Betreiber.",
        "Weil die Positionen auseinandergehen, ist es am sichersten, die Installation von einem Elektriker prüfen und anschließen zu lassen. Außerdem schalten sich diese Geräte bei Stromausfall ab und versorgen dich im Blackout nicht.",
      ],
    },
    owners: {
      h: "Wohnungseigentümer und Mieter",
      p: [
        "Seit 1. September 2024 ist es im Wohnungseigentum leichter: Die Zustimmung der anderen Eigentümer gilt als erteilt, wenn du sie vorher informierst und niemand innerhalb von zwei Monaten widerspricht. Ein Widerspruch braucht keine Begründung.",
        "Als Mieter stimmst du dich mit dem Eigentümer ab, ob die Installation erlaubt ist, wie die E-Control rät.",
      ],
    },
    notCovered: {
      h: "Speicher, Förderung und Baurecht",
      p: [
        "Zu Speichern, Förderungen und Bauvorschriften für Balkonkraftwerke sagen die offiziellen Quellen oben nichts. Frag beim Speicher deinen Netzbetreiber und bei der Montage an der Fassade deine Gemeinde.",
      ],
    },
  },
  checklistHeading: "Checkliste",
  checklist: [
    "Ein Set unter {limit} W wählen oder beim Netzbetreiber nachfragen, wenn der Wechselrichter genau {limit} W hat.",
    "Auf CE-Kennzeichnung, TOR Typ A im Datenblatt und einen Konformitätsnachweis achten.",
    "Elektroinstallation von einem Elektriker prüfen und am besten anschließen lassen. Nie Verlängerungskabel oder Steckdosenleisten verwenden.",
    "Miteigentümer informieren (zwei Monate Widerspruchsfrist) oder Vermieter fragen.",
    "Mindestens zwei Wochen vor der Inbetriebnahme beim Netzbetreiber melden.",
  ],
  yieldHeading: "Was spart ein Balkonkraftwerk in Österreich?",
  yieldText:
    "Unser Rechner nutzt für Österreich einen durchschnittlichen Strompreis von {price} pro kWh und einen Ertrag von etwa {yield} kWh pro kWp Modulleistung im Jahr (ideale Südausrichtung; in den Alpen kann er höher sein). Wie viel du wirklich sparst, hängt von Ausrichtung, Verschattung und deinem Eigenverbrauch ab.",
  howItWorksLink: "So funktioniert ein Balkonkraftwerk",
  cta: "Finde das passende Balkonkraftwerk",
  sourcesHeading: "Quellen",
  sources: {
    econtrol: "E-Control: Anschluss von Kleinsterzeugungsanlagen (FAQ)",
    oegv: "oesterreich.gv.at: Selbsterzeugung von Strom (aktualisiert 01.10.2026)",
    wko: "WKO Bundesinnung Elektrotechnik: Zulässigkeit von Plug-in-PV-Anlagen (13.09.2024)",
    eurostat: "Eurostat: Strompreise für Haushalte (Datensatz nrg_pc_204)",
    pvgis: "PVGIS (Gemeinsame Forschungsstelle der EU): Solarertragsrechner",
  },
  updated: "Zuletzt aktualisiert: {date}",
};

const es: GuideText = {
  title: "Kit solar de balcón en Austria ({year}): normas",
  description:
    "Límite de 800 W, aviso a la distribuidora, enchufe, contador y comunidad de propietarios: normas de Austria para kits solares de balcón en {year}, con fuentes oficiales.",
  h1: "Normas para kits solares de balcón en Austria ({year})",
  lead:
    "Sí, en Austria puedes usar un kit solar de balcón sin permiso. Debes avisar a tu distribuidora al menos dos semanas antes de ponerlo en marcha, normalmente en su portal online. Las reglas sencillas se aplican a generadores pequeños de menos de {limit} W; no necesitas un contador propio ni un contrato. Los propietarios de pisos lo tienen más fácil desde septiembre de 2024, pero la forma de conectarlo a la instalación eléctrica es discutida: lee el apartado de conexión antes de comprar.",
  disclaimer:
    "Resumen elaborado con ayuda de IA a partir de las fuentes oficiales citadas al final; no es asesoramiento legal. Las normas cambian: consulta las fuentes o pregunta a tu distribuidora antes de comprar.",
  sections: {
    limit: {
      h: "Límite de potencia: menos de {limit} W",
      p: [
        "La ley austriaca llama a estos kits «Kleinsterzeugungsanlagen» (generadores muy pequeños): instalaciones cuya potencia máxima total es inferior a {limit} W por usuario de la red (§ 7.1 n.º 32a ElWOG 2010). Así lo dice el regulador E-Control; el portal del Gobierno oesterreich.gv.at indica que «la potencia máxima es de 800 vatios».",
        "Según E-Control, a partir de {limit} W hace falta un contrato de acceso a la red con la distribuidora (hay un procedimiento simplificado para renovables de hasta 20 kW). Muchos kits tienen un inversor de exactamente {limit} W, así que pregunta a tu distribuidora antes de comprar si te basta con el aviso.",
        "Las fuentes consultadas no fijan un límite aparte para la potencia de los módulos (Wp).",
      ],
    },
    notify: {
      h: "Sin permiso, pero con aviso a la distribuidora dos semanas antes",
      p: [
        "No necesitas permiso de la distribuidora, pero sí avisarla al menos dos semanas antes de la puesta en marcha. Según E-Control, normalmente se hace en el portal online de la distribuidora.",
        "La distribuidora es la empresa que gestiona la red eléctrica local, no necesariamente la que te vende la electricidad. Su nombre aparece en tu factura.",
      ],
    },
    meter: {
      h: "Sin contador propio ni contrato",
      p: [
        "Un generador muy pequeño no necesita un punto de medida propio, y no tienes que firmar un contrato por la electricidad que entrega a la red (§ 66a ElWOG 2010).",
        "El ahorro viene sobre todo de la electricidad que consumes mientras los módulos producen. Nuestra calculadora solo cuenta esa parte.",
      ],
    },
    device: {
      h: "Qué debe cumplir el equipo",
      p: [
        "Los generadores muy pequeños están exentos de muchos requisitos de conexión a la red, pero no de todos. Sobre todo, el kit necesita un dispositivo de desconexión automática que lo separe de la red por sí solo (normas técnicas «TOR Stromerzeugungsanlagen Typ A»).",
        "E-Control aconseja pedir al vendedor un certificado de conformidad de un organismo de ensayo acreditado, y comprobar que el kit lleva el marcado CE y un manual con instrucciones de seguridad. Muchos fabricantes citan TOR Typ A en la ficha técnica. También recomienda comprar al fabricante, a un instalador eléctrico o en una tienda especializada.",
      ],
    },
    connection: {
      h: "Conexión: ¿enchufe o conexión fija?",
      p: [
        "Nunca uses alargadores ni regletas. Según E-Control, el kit solo puede inyectar directamente a través de un enchufe de instalación fija si el fabricante y el vendedor lo autorizan en su análisis de riesgos. E-Control recomienda que un electricista revise tu instalación antes de montar el kit, sobre todo en edificios antiguos, porque los cables necesitan margen para la potencia del kit.",
        "La asociación de electricistas de la Cámara de Comercio (WKO Bundesinnung) va más allá: en su declaración de septiembre de 2024 dice que, según la norma de instalación OVE E 8101, los generadores no pueden conectarse mediante clavija y enchufe, y recomienda una conexión fija hecha por un electricista. La responsabilidad es del usuario.",
        "Como las dos posturas no coinciden, lo más seguro es que un electricista revise la instalación y haga la conexión. Además, estos kits se apagan cuando se corta la luz, así que no dan electricidad durante un apagón.",
      ],
    },
    owners: {
      h: "Propietarios e inquilinos",
      p: [
        "Desde el 1 de septiembre de 2024 es más fácil en edificios de propiedad horizontal: el consentimiento de los demás propietarios se da por otorgado si les informas antes y nadie se opone en dos meses. La oposición no necesita motivo.",
        "Si vives de alquiler, confirma con el propietario que la instalación está permitida, como aconseja E-Control.",
      ],
    },
    notCovered: {
      h: "Baterías, ayudas y normas urbanísticas",
      p: [
        "Las fuentes oficiales anteriores no tratan las baterías, las ayudas ni las normas urbanísticas para kits de balcón. Pregunta a tu distribuidora por la batería y a tu ayuntamiento por el montaje en fachada.",
      ],
    },
  },
  checklistHeading: "Lista de comprobación",
  checklist: [
    "Elige un kit de menos de {limit} W o pregunta antes a tu distribuidora si el inversor es de exactamente {limit} W.",
    "Comprueba el marcado CE, TOR Typ A en la ficha técnica y un certificado de conformidad.",
    "Pide a un electricista que revise la instalación y, mejor aún, que conecte el kit. Nunca uses alargadores ni regletas.",
    "Informa a los demás propietarios (dos meses para oponerse) o pregunta al casero.",
    "Avisa a tu distribuidora al menos dos semanas antes de encender el kit.",
  ],
  yieldHeading: "¿Cuánto ahorra un kit en Austria?",
  yieldText:
    "Nuestra calculadora usa para Austria un precio medio de la electricidad de {price} por kWh y una producción de unos {yield} kWh por kWp de módulos al año (orientación sur ideal; en los Alpes puede ser mayor). Lo que ahorres de verdad depende de la orientación, las sombras y cuánta energía consumas tú.",
  howItWorksLink: "Cómo funciona un kit solar de balcón",
  cta: "Encuentra el kit adecuado para tu balcón",
  sourcesHeading: "Fuentes",
  sources: {
    econtrol: "E-Control: conexión de generadores muy pequeños (FAQ, en alemán)",
    oegv: "oesterreich.gv.at: autoproducción de electricidad (actualizado el 1/10/2026, en alemán)",
    wko: "WKO, asociación de electricistas: ¿está permitida la FV enchufable? (13/9/2024, en alemán)",
    eurostat: "Eurostat: precios de la electricidad para hogares (conjunto nrg_pc_204)",
    pvgis: "PVGIS (Centro Común de Investigación de la UE): calculadora de producción solar",
  },
  updated: "Última actualización: {date}",
};

export const austriaRules: Record<Locale, GuideText> = { en, de, es };
