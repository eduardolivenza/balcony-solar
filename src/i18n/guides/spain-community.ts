// Text for the guide "Balcony solar kit in a Spanish owners' association or rented flat"
// (src/pages/[lang]/guides/spain-community.astro). Spanish is the main audience.
//
// Facts come only from these sources, read on 2026-12-10:
// - Ley 49/1960 de Propiedad Horizontal, consolidated text (version of 03/10/2026)
//   https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906
//   art. 7.1 (own flat; "configuración o estado exteriores"; "dar cuenta ... previamente";
//   "En el resto del inmueble no podrá realizar alteración alguna"); art. 17.1 first
//   paragraph as amended by RDL 7/2026 (20 March 2026, disposición final primera):
//   private renewable systems approved at any owner's request by 1/3 of owners holding 1/3
//   of the cuotas; costs not passed on to owners who didn't vote in favour.
// - Real Decreto-ley 7/2026 https://www.boe.es/buscar/act.php?id=BOE-A-2026-6544
// - Ley 29/1994 de Arrendamientos Urbanos, consolidated text, art. 23
//   https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003
// - Recomendación (UE) 2026/1007 de 30 de abril de 2026 (non-binding), point 9:
//   remove administrative requirements and regulatory obstacles for balcony PV up to 800 W
//   https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-80665
// No official source addresses plug-in balcony kits in a comunidad specifically. Whether a
// removable kit on a railing "alters the exterior" or uses a common element is not settled
// in the law; case law was not checked. Building statutes may be stricter.
import type { Locale } from "../locales";
import type { SimpleGuideText } from "./simple";

const src = {
  lph: "https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906",
  rdl: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-6544",
  lau: "https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003",
  eu: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-80665",
};

const es: SimpleGuideText = {
  title: "Kit solar de balcón y comunidad de vecinos ({year})",
  description:
    "¿Necesitas permiso de la comunidad o del casero para un kit solar de balcón? Qué dicen la Ley de Propiedad Horizontal (art. 7 y 17) y la LAU, con fuentes del BOE.",
  h1: "Kit solar de balcón en una comunidad de vecinos o en un piso de alquiler",
  lead:
    "Ninguna ley española regula expresamente los kits solares de balcón en una comunidad de propietarios. Lo que sí dice la Ley de Propiedad Horizontal: puedes hacer cambios en tu piso si no alteras el estado exterior del edificio y avisas antes a la comunidad. Si el kit afecta a elementos comunes como la fachada, desde marzo de 2026 basta con que lo apruebe un tercio de los propietarios que representen un tercio de las cuotas. Si vives de alquiler, necesitas el permiso por escrito del casero para cualquier obra.",
  disclaimer:
    "Resumen elaborado con ayuda de IA a partir de los textos del BOE citados al final; no es asesoramiento legal. Revisa también los estatutos de tu comunidad y, si hay conflicto, consulta a tu administrador de fincas o a un abogado.",
  sections: [
    {
      id: "own",
      h: "Tu piso: avisar antes a la comunidad (art. 7.1 LPH)",
      p: [
        "El propietario puede modificar los elementos de su piso cuando no menoscabe o altere «la seguridad del edificio, su estructura general, su configuración o estado exteriores», ni perjudique los derechos de otro propietario, y debe «dar cuenta de tales obras previamente» a quien represente a la comunidad. En el resto del edificio «no podrá realizar alteración alguna».",
        "La ley no aclara si un kit que se cuelga de la barandilla sin taladrar altera el «estado exterior». Las barandillas y la fachada suelen ser elementos comunes, así que lo prudente es tratarlo como un cambio que afecta al exterior.",
      ],
    },
    {
      id: "vote",
      h: "La comunidad: un tercio basta (art. 17.1 LPH)",
      p: [
        "Desde el Real Decreto-ley 7/2026 (marzo de 2026), la instalación de «sistemas comunes o privativos, de aprovechamiento de energías renovables» puede acordarse, a petición de cualquier propietario, por un tercio de los integrantes de la comunidad que representen a su vez un tercio de las cuotas de participación.",
        "Los propietarios que no hayan votado a favor no pagan la instalación. En la práctica: pide al presidente o al administrador que incluya tu kit en el orden del día de la próxima junta, con una descripción del equipo y de cómo se fijará.",
        "Cuidado con información antigua: esta redacción del artículo 17.1 es de 2026, y muchas webs citan versiones anteriores.",
      ],
    },
    {
      id: "rent",
      h: "Si vives de alquiler (art. 23 LAU)",
      p: [
        "El inquilino no puede hacer, sin el consentimiento del arrendador «expresado por escrito», obras que modifiquen la configuración de la vivienda. Si las hace sin permiso, al terminar el contrato el casero puede exigir que deje todo como estaba.",
        "Un kit que solo se sujeta a la barandilla y se enchufa quizá no cuente como obra; taladrar la fachada o instalar un circuito propio, probablemente sí. Como el inquilino no vota en la junta, lo más sencillo es pedir permiso por escrito al casero y que sea él quien lo plantee a la comunidad si hace falta.",
      ],
    },
    {
      id: "eu",
      h: "Lo que pide la UE",
      p: [
        "La Recomendación (UE) 2026/1007, de 30 de abril de 2026, pide a los Estados miembros eliminar los requisitos administrativos y los obstáculos reglamentarios para las instalaciones fotovoltaicas de balcón de hasta 800 W. No es vinculante y, por ahora, no cambia la ley española.",
      ],
    },
    {
      id: "rules",
      h: "Además: antivertido y registro",
      p: [
        "El permiso de la comunidad o del casero no sustituye las normas técnicas: según tu caso puede hacer falta un sistema antivertido o registrar la instalación en tu comunidad autónoma.",
      ],
      link: { path: "guides/spain-rules", label: "Normativa del kit solar de balcón en España" },
    },
  ],
  checklistHeading: "Lista de comprobación",
  checklist: [
    "Lee los estatutos de tu comunidad por si tienen normas sobre la fachada.",
    "Propietarios: avisa por escrito al presidente o administrador y pide que se vote en la junta (basta un tercio de propietarios y de cuotas).",
    "Inquilinos: pide permiso por escrito al casero antes de instalar nada.",
    "Fija el kit de forma segura, sin taladrar elementos comunes sin permiso.",
    "Comprueba si necesitas antivertido o registro en tu comunidad autónoma.",
  ],
  cta: "Encuentra el kit adecuado para tu balcón",
  sourcesHeading: "Fuentes",
  sources: [
    { href: src.lph, label: "Ley 49/1960, de Propiedad Horizontal (texto consolidado, BOE)" },
    { href: src.rdl, label: "Real Decreto-ley 7/2026, de 20 de marzo (BOE), disposición final primera" },
    { href: src.lau, label: "Ley 29/1994, de Arrendamientos Urbanos (texto consolidado, BOE)" },
    { href: src.eu, label: "Recomendación (UE) 2026/1007 de la Comisión, de 30 de abril de 2026" },
  ],
  updated: "Última actualización: {date}",
};

const en: SimpleGuideText = {
  title: "Balcony solar in a Spanish owners' association ({year})",
  description:
    "Do you need the owners' association's or landlord's permission for a balcony solar kit in Spain? What the Horizontal Property Act and the tenancy law say, with BOE sources.",
  h1: "Balcony solar in a Spanish owners' association or rented flat",
  lead:
    "No Spanish law deals specifically with balcony solar kits in an owners' association (comunidad de propietarios). The Horizontal Property Act says you may change your own flat if you don't alter the building's exterior and tell the association beforehand. If the kit affects common elements such as the façade, since March 2026 it can be approved by one third of the owners holding one third of the shares. If you rent, you need your landlord's written consent for any works.",
  disclaimer:
    "AI-assisted summary of the official BOE texts listed at the end, not legal advice. Also check your building's statutes, and ask your property manager or a lawyer if there is a dispute.",
  sections: [
    {
      id: "own",
      h: "Your flat: tell the association first (art. 7.1 LPH)",
      p: [
        "An owner may change their flat as long as this doesn't impair or alter \"the safety of the building, its general structure, its exterior configuration or appearance\" or harm other owners' rights, and must inform whoever represents the association beforehand. In the rest of the building they \"may not make any alteration\".",
        "The law doesn't say whether a kit hung on the railing without drilling alters the exterior. Railings and façades are often common elements, so it's safest to treat the kit as a change to the exterior.",
      ],
    },
    {
      id: "vote",
      h: "The association: one third is enough (art. 17.1 LPH)",
      p: [
        "Since Royal Decree-Law 7/2026 (March 2026), installing \"common or private systems using renewable energy\" can be approved, at any owner's request, by one third of the owners who together hold one third of the ownership shares.",
        "Owners who didn't vote in favour don't pay for it. In practice: ask the president or property manager to put your kit on the agenda of the next owners' meeting, with a description of the device and how it will be fixed.",
        "Watch out for old information: this wording of article 17.1 dates from 2026, and many websites quote earlier versions.",
      ],
    },
    {
      id: "rent",
      h: "If you rent (art. 23 LAU)",
      p: [
        "A tenant may not, without the landlord's consent \"expressed in writing\", carry out works that change the configuration of the dwelling. If they do so without permission, the landlord can require them to restore the original state when the tenancy ends.",
        "A kit that is only clamped to the railing and plugged in may not count as works; drilling into the façade or adding a dedicated circuit probably does. Tenants don't vote at owners' meetings, so the simplest route is written permission from your landlord, who can raise it with the association if needed.",
      ],
    },
    {
      id: "eu",
      h: "What the EU asks for",
      p: [
        "Commission Recommendation (EU) 2026/1007 of 30 April 2026 asks member states to remove administrative requirements and regulatory obstacles for balcony solar systems up to 800 W. It isn't binding and, for now, doesn't change Spanish law.",
      ],
    },
    {
      id: "rules",
      h: "Also: anti-export device and registration",
      p: [
        "Permission from the association or landlord doesn't replace the technical rules: depending on your case you may need an anti-export device or have to register the installation with your autonomous community.",
      ],
      link: { path: "guides/spain-rules", label: "Balcony solar rules in Spain" },
    },
  ],
  checklistHeading: "Checklist",
  checklist: [
    "Read your building's statutes in case they have rules on the façade.",
    "Owners: inform the president or property manager in writing and ask for a vote at the owners' meeting (one third of owners and shares is enough).",
    "Tenants: ask your landlord for written permission before installing anything.",
    "Fix the kit securely, without drilling into common elements without permission.",
    "Check whether you need an anti-export device or registration with your autonomous community.",
  ],
  cta: "Find the right kit for your balcony",
  sourcesHeading: "Sources",
  sources: [
    { href: src.lph, label: "Law 49/1960 on Horizontal Property (consolidated text, BOE, Spanish)" },
    { href: src.rdl, label: "Royal Decree-Law 7/2026 of 20 March (BOE, Spanish), first final provision" },
    { href: src.lau, label: "Law 29/1994 on Urban Leases (consolidated text, BOE, Spanish)" },
    { href: src.eu, label: "Commission Recommendation (EU) 2026/1007 of 30 April 2026" },
  ],
  updated: "Last updated: {date}",
};

const de: SimpleGuideText = {
  title: "Balkonkraftwerk in Spanien: Eigentümergemeinschaft ({year})",
  description:
    "Braucht ein Balkonkraftwerk in Spanien die Zustimmung der Eigentümergemeinschaft oder des Vermieters? Was das spanische Wohnungseigentums- und Mietrecht sagen, mit BOE-Quellen.",
  h1: "Balkonkraftwerk in Spanien: Eigentümergemeinschaft und Mietwohnung",
  lead:
    "Kein spanisches Gesetz regelt Balkonkraftwerke in einer Eigentümergemeinschaft (comunidad de propietarios) ausdrücklich. Das Wohnungseigentumsgesetz (LPH) sagt: Du darfst deine Wohnung verändern, wenn du das äußere Erscheinungsbild des Gebäudes nicht veränderst und die Gemeinschaft vorher informierst. Betrifft das Gerät Gemeinschaftseigentum wie die Fassade, reicht seit März 2026 die Zustimmung von einem Drittel der Eigentümer, die ein Drittel der Anteile halten. Als Mieter brauchst du für jede bauliche Veränderung die schriftliche Zustimmung des Vermieters.",
  disclaimer:
    "KI-gestützte Zusammenfassung der unten genannten Texte aus dem spanischen Gesetzblatt (BOE), keine Rechtsberatung. Prüfe auch die Statuten deiner Gemeinschaft und frag bei Streit die Hausverwaltung oder eine Anwältin bzw. einen Anwalt.",
  sections: [
    {
      id: "own",
      h: "Deine Wohnung: Gemeinschaft vorher informieren (Art. 7.1 LPH)",
      p: [
        "Ein Eigentümer darf seine Wohnung verändern, solange er die Sicherheit des Gebäudes, seine Struktur, seine „äußere Gestaltung oder Erscheinung“ nicht beeinträchtigt und die Rechte anderer Eigentümer nicht verletzt. Er muss die Vertretung der Gemeinschaft vorher informieren. Im übrigen Gebäude darf er „keinerlei Veränderung“ vornehmen.",
        "Ob ein Gerät, das ohne Bohren am Geländer hängt, das äußere Erscheinungsbild verändert, sagt das Gesetz nicht. Geländer und Fassade gehören oft zum Gemeinschaftseigentum; am sichersten ist es, das Gerät als Veränderung am Äußeren zu behandeln.",
      ],
    },
    {
      id: "vote",
      h: "Die Gemeinschaft: ein Drittel reicht (Art. 17.1 LPH)",
      p: [
        "Seit dem Königlichen Gesetzesdekret 7/2026 (März 2026) kann die Installation „gemeinschaftlicher oder privater Anlagen zur Nutzung erneuerbarer Energien“ auf Antrag eines beliebigen Eigentümers von einem Drittel der Eigentümer beschlossen werden, die zusammen ein Drittel der Anteile halten.",
        "Eigentümer, die nicht zugestimmt haben, zahlen nichts. Praktisch heißt das: Bitte den Präsidenten oder die Hausverwaltung, dein Balkonkraftwerk auf die Tagesordnung der nächsten Versammlung zu setzen, mit einer Beschreibung des Geräts und der Befestigung.",
        "Vorsicht bei älteren Informationen: Diese Fassung von Artikel 17.1 stammt aus 2026, viele Webseiten zitieren frühere Versionen.",
      ],
    },
    {
      id: "rent",
      h: "Als Mieter (Art. 23 LAU)",
      p: [
        "Mieter dürfen ohne die „schriftliche“ Zustimmung des Vermieters keine baulichen Veränderungen vornehmen, die die Gestaltung der Wohnung verändern. Ohne Erlaubnis kann der Vermieter am Ende des Mietverhältnisses den Rückbau verlangen.",
        "Ein Gerät, das nur am Geländer festgeklemmt und eingesteckt wird, ist vielleicht keine bauliche Veränderung; Bohren in die Fassade oder ein eigener Stromkreis wahrscheinlich schon. Mieter stimmen in der Eigentümerversammlung nicht mit; am einfachsten ist die schriftliche Erlaubnis des Vermieters, der das Thema bei Bedarf in die Gemeinschaft bringt.",
      ],
    },
    {
      id: "eu",
      h: "Was die EU verlangt",
      p: [
        "Die Empfehlung (EU) 2026/1007 vom 30. April 2026 fordert die Mitgliedstaaten auf, Verwaltungsanforderungen und regulatorische Hürden für Balkon-Solaranlagen bis 800 W abzubauen. Sie ist nicht verbindlich und ändert das spanische Recht vorerst nicht.",
      ],
    },
    {
      id: "rules",
      h: "Außerdem: Einspeisebegrenzung und Registrierung",
      p: [
        "Die Zustimmung von Gemeinschaft oder Vermieter ersetzt nicht die technischen Regeln: Je nach Fall brauchst du eine Einspeisebegrenzung (antivertido) oder musst die Anlage bei deiner autonomen Gemeinschaft registrieren.",
      ],
      link: { path: "guides/spain-rules", label: "Balkonkraftwerk in Spanien: Diese Regeln gelten" },
    },
  ],
  checklistHeading: "Checkliste",
  checklist: [
    "Statuten der Gemeinschaft lesen, falls sie Regeln zur Fassade enthalten.",
    "Eigentümer: Präsident oder Hausverwaltung schriftlich informieren und Abstimmung in der Versammlung beantragen (ein Drittel der Eigentümer und Anteile reicht).",
    "Mieter: vor der Installation die schriftliche Erlaubnis des Vermieters einholen.",
    "Gerät sicher befestigen und ohne Erlaubnis nicht in Gemeinschaftseigentum bohren.",
    "Prüfen, ob du eine Einspeisebegrenzung oder eine Registrierung bei der autonomen Gemeinschaft brauchst.",
  ],
  cta: "Finde das passende Balkonkraftwerk",
  sourcesHeading: "Quellen",
  sources: [
    { href: src.lph, label: "Gesetz 49/1960 über das Wohnungseigentum (konsolidierte Fassung, BOE, Spanisch)" },
    { href: src.rdl, label: "Königliches Gesetzesdekret 7/2026 vom 20. März (BOE, Spanisch), erste Schlussbestimmung" },
    { href: src.lau, label: "Gesetz 29/1994 über städtische Mietverhältnisse (konsolidierte Fassung, BOE, Spanisch)" },
    { href: src.eu, label: "Empfehlung (EU) 2026/1007 der Kommission vom 30. April 2026" },
  ],
  updated: "Zuletzt aktualisiert: {date}",
};

export const spainCommunity: Record<Locale, SimpleGuideText> = { en, de, es };
