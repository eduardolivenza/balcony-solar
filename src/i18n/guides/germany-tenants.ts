// Text for the guide "Balcony solar in a rented or owner-occupied flat in Germany"
// (src/pages/[lang]/guides/germany-tenants.astro). German is the main audience.
//
// Facts come only from these sources, read on 2026-12-10:
// - BGB § 554 (tenant's claim, "nicht zugemutet", "besondere Sicherheit", Abs. 2 void clauses)
//   and § 551 Abs. 3 (deposit kept separate, interest to the tenant)
//   https://www.gesetze-im-internet.de/bgb/__554.html , https://www.gesetze-im-internet.de/bgb/__551.html
// - WEG § 20 Abs. 2 Nr. 5 and Abs. 4, § 21 Abs. 1
//   https://www.gesetze-im-internet.de/woeigg/__20.html , https://www.gesetze-im-internet.de/woeigg/__21.html
// - BGBl. 2024 I Nr. 306 of 16.10.2024 (in force the day after publication, Art. 4 of the
//   bill, Bundesrat Drucksache 419/24) https://www.recht.bund.de/bgbl/1/2024/306/VO.html
// - Verbraucherzentrale, Gesetze und Normen für Steckersolar (Stand 21.10.2026): consent
//   needed; insurer must be told, Meldebestätigung; liability insurance
// - Verbraucherzentrale FAQ Steckersolar (Stand 30.11.2026): "Eine Ablehnung ohne Begründung
//   oder nur aus optischen Gründen ist daher nicht mehr zulässig."
// Not covered by the sources, so not stated as fact: removal at move-out, how long the
// landlord may take, written form, mounting requirements, what counts as "unzumutbar" in
// court, heritage protection. "Ask in writing" is given as a practical suggestion only.
import type { Locale } from "../locales";
import type { SimpleGuideText } from "./simple";

const sources = {
  bgb554: "https://www.gesetze-im-internet.de/bgb/__554.html",
  bgb551: "https://www.gesetze-im-internet.de/bgb/__551.html",
  weg20: "https://www.gesetze-im-internet.de/woeigg/__20.html",
  weg21: "https://www.gesetze-im-internet.de/woeigg/__21.html",
  bgbl: "https://www.recht.bund.de/bgbl/1/2024/306/VO.html",
  vz: "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/gesetze-und-normen-fuer-steckersolar-was-gilt-was-gilt-noch-nicht-90740",
  vzFaq: "https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/faq-zu-steckersolargeraeten-das-sind-die-haeufigsten-fragen-86652",
};

const en: SimpleGuideText = {
  title: "Balcony solar as a tenant in Germany ({year}): your rights",
  description:
    "Can your landlord or owners' association say no to a balcony solar kit? What § 554 BGB and § 20 WEG say since October 2024, who pays, and what to do first.",
  h1: "Balcony solar in a rented or owner-occupied flat in Germany",
  lead:
    "Since 17 October 2024, tenants in Germany have a legal right to their landlord's permission for a balcony solar kit. The landlord may refuse only if, weighing both sides' interests, it can't reasonably be expected of them. Flat owners can demand a reasonable installation from their owners' association, which decides how it is done. You still have to ask before you install.",
  disclaimer:
    "AI-assisted summary of the laws and consumer-advice pages listed at the end, not legal advice. For a dispute, ask a tenants' association or a lawyer.",
  sections: [
    {
      id: "tenants",
      h: "Tenants: a right to permission (§ 554 BGB)",
      p: [
        "The law says a tenant can demand that the landlord allows structural changes that serve \"electricity generation by plug-in solar devices\". The claim does not exist if the change \"cannot reasonably be expected\" of the landlord, even taking the tenant's interests into account.",
        "According to the Verbraucherzentrale, a refusal without reasons or only because of how it looks is therefore no longer allowed. A clause in your tenancy agreement that bans balcony solar is void, because the law doesn't allow deviations to the tenant's disadvantage.",
        "You can offer the landlord an extra security deposit for the change. The law allows this but doesn't require it. Like the normal deposit, it has to be kept separate from the landlord's own money, and the interest belongs to you.",
      ],
    },
    {
      id: "ask",
      h: "How to ask your landlord",
      p: [
        "The law doesn't prescribe a form or a deadline. In practice it helps to ask in writing, so you have a record, and to describe the kit: model, module and inverter power, where and how it will be mounted.",
        "The sources we used don't say what happens to the kit when you move out, or whether a landlord may insist on a particular mounting. If your landlord says no and you think the refusal is unjustified, a tenants' association (Mieterverein) can advise you.",
      ],
    },
    {
      id: "owners",
      h: "Flat owners: § 20 WEG",
      p: [
        "Every flat owner can demand \"reasonable\" structural changes that serve electricity generation by plug-in solar devices. The owners' association can't simply refuse the kit; it decides by resolution how it is carried out, for example where and how it is mounted.",
        "Changes that fundamentally redesign the building, or that unfairly disadvantage another owner without their consent, may not be approved. The owner who asked pays for the change and keeps the benefit (§ 21 WEG).",
        "If you rent a flat in a building with an owners' association, your landlord may also need the association's resolution. The sources don't say this directly, so ask your landlord.",
      ],
    },
    {
      id: "insurance",
      h: "Tell your insurer",
      p: [
        "The Verbraucherzentrale advises reporting the kit to your home contents insurer and asking for a written confirmation. It should also be included in your personal liability insurance.",
      ],
    },
    {
      id: "register",
      h: "Registration still applies",
      p: [
        "Permission from your landlord or owners' association doesn't replace registration: every kit must be registered in the Marktstammdatenregister within one month of switching it on.",
      ],
      link: { path: "guides/germany-rules", label: "All rules for Germany in detail" },
    },
  ],
  checklistHeading: "Checklist",
  checklist: [
    "Choose a kit and note its model, module and inverter power and the mounting.",
    "Tenants: ask your landlord for permission, ideally in writing. Owners: ask the owners' association for a resolution.",
    "Optionally offer an extra security deposit.",
    "Tell your home contents and liability insurer.",
    "Register the kit in the Marktstammdatenregister within one month of switching it on.",
  ],
  cta: "Find the right kit for your balcony",
  sourcesHeading: "Sources",
  sources: [
    { href: sources.bgb554, label: "§ 554 BGB: structural changes for plug-in solar devices (German)" },
    { href: sources.bgb551, label: "§ 551 BGB: limits on and investment of the security deposit (German)" },
    { href: sources.weg20, label: "§ 20 WEG: structural changes in owner-occupied buildings (German)" },
    { href: sources.weg21, label: "§ 21 WEG: costs of structural changes (German)" },
    { href: sources.bgbl, label: "Federal Law Gazette 2024 I No. 306 of 16 Oct 2024 (German)" },
    { href: sources.vz, label: "Verbraucherzentrale: Laws and norms for plug-in solar (as of 21 Oct 2026, German)" },
    { href: sources.vzFaq, label: "Verbraucherzentrale: FAQ on plug-in solar (as of 30 Nov 2026, German)" },
  ],
  updated: "Last updated: {date}",
};

const de: SimpleGuideText = {
  title: "Balkonkraftwerk als Mieter ({year}): Das sind deine Rechte",
  description:
    "Darf der Vermieter oder die WEG ein Balkonkraftwerk ablehnen? Was § 554 BGB und § 20 WEG seit Oktober 2024 sagen, wer zahlt und was du zuerst tun musst.",
  h1: "Balkonkraftwerk in der Mietwohnung und Eigentumswohnung",
  lead:
    "Seit dem 17. Oktober 2024 haben Mieter in Deutschland einen gesetzlichen Anspruch auf die Erlaubnis ihres Vermieters für ein Balkonkraftwerk. Der Vermieter darf nur ablehnen, wenn es ihm auch unter Würdigung deiner Interessen nicht zugemutet werden kann. Wohnungseigentümer können von der Eigentümergemeinschaft eine angemessene Installation verlangen; die WEG beschließt, wie sie durchgeführt wird. Fragen musst du trotzdem vorher.",
  disclaimer:
    "KI-gestützte Zusammenfassung der unten genannten Gesetze und Verbraucherseiten, keine Rechtsberatung. Bei Streit helfen ein Mieterverein oder eine Anwältin bzw. ein Anwalt.",
  sections: [
    {
      id: "tenants",
      h: "Mieter: Anspruch auf Erlaubnis (§ 554 BGB)",
      p: [
        "Das Gesetz sagt: Der Mieter kann verlangen, dass ihm der Vermieter bauliche Veränderungen erlaubt, die „der Stromerzeugung durch Steckersolargeräte dienen“. Der Anspruch besteht nicht, wenn die Veränderung dem Vermieter „auch unter Würdigung der Interessen des Mieters nicht zugemutet werden kann“.",
        "Laut Verbraucherzentrale ist eine Ablehnung ohne Begründung oder nur aus optischen Gründen deshalb nicht mehr zulässig. Eine Klausel im Mietvertrag, die Balkonkraftwerke verbietet, ist unwirksam, weil das Gesetz keine Abweichung zum Nachteil des Mieters erlaubt.",
        "Du kannst dem Vermieter für die Veränderung eine zusätzliche Sicherheit (Kaution) anbieten. Das Gesetz erlaubt das, verlangt es aber nicht. Wie die normale Kaution muss sie getrennt vom Vermögen des Vermieters angelegt werden, die Zinsen stehen dir zu.",
      ],
    },
    {
      id: "ask",
      h: "So fragst du deinen Vermieter",
      p: [
        "Eine Form oder Frist schreibt das Gesetz nicht vor. Praktisch ist es sinnvoll, schriftlich zu fragen, damit du einen Nachweis hast, und das Gerät zu beschreiben: Modell, Modul- und Wechselrichterleistung, wo und wie es befestigt wird.",
        "Was beim Auszug mit dem Balkonkraftwerk passiert und ob der Vermieter eine bestimmte Befestigung verlangen darf, sagen die verwendeten Quellen nicht. Lehnt dein Vermieter ab und hältst du das für unberechtigt, berät dich ein Mieterverein.",
      ],
    },
    {
      id: "owners",
      h: "Wohnungseigentümer: § 20 WEG",
      p: [
        "Jeder Wohnungseigentümer kann „angemessene bauliche Veränderungen“ verlangen, die der Stromerzeugung durch Steckersolargeräte dienen. Die Eigentümergemeinschaft kann das Balkonkraftwerk nicht einfach ablehnen; sie beschließt über die Durchführung, zum Beispiel wo und wie es befestigt wird.",
        "Veränderungen, die die Wohnanlage grundlegend umgestalten oder einen Eigentümer ohne sein Einverständnis unbillig benachteiligen, dürfen nicht beschlossen werden. Die Kosten trägt der Eigentümer, der die Veränderung verlangt hat; ihm stehen auch die Nutzungen zu (§ 21 WEG).",
        "Wohnst du zur Miete in einer Eigentumswohnung, braucht dein Vermieter womöglich zusätzlich einen Beschluss der WEG. Das steht so nicht in den Quellen, frag deshalb deinen Vermieter.",
      ],
    },
    {
      id: "insurance",
      h: "Versicherung informieren",
      p: [
        "Die Verbraucherzentrale rät, das Balkonkraftwerk der Hausratversicherung zu melden und sich eine Meldebestätigung geben zu lassen. Es sollte auch in die Haftpflichtversicherung einbezogen werden.",
      ],
    },
    {
      id: "register",
      h: "Die Anmeldung bleibt Pflicht",
      p: [
        "Die Erlaubnis von Vermieter oder WEG ersetzt nicht die Anmeldung: Jedes Balkonkraftwerk muss innerhalb eines Monats nach der Inbetriebnahme im Marktstammdatenregister angemeldet werden.",
      ],
      link: { path: "guides/germany-rules", label: "Alle Regeln für Deutschland im Detail" },
    },
  ],
  checklistHeading: "Checkliste",
  checklist: [
    "Gerät auswählen und Modell, Modul- und Wechselrichterleistung sowie Befestigung notieren.",
    "Mieter: Vermieter um Erlaubnis bitten, am besten schriftlich. Eigentümer: Beschluss der WEG beantragen.",
    "Optional eine zusätzliche Sicherheit anbieten.",
    "Hausrat- und Haftpflichtversicherung informieren.",
    "Innerhalb eines Monats nach Inbetriebnahme im Marktstammdatenregister anmelden.",
  ],
  cta: "Finde das passende Balkonkraftwerk",
  sourcesHeading: "Quellen",
  sources: [
    { href: sources.bgb554, label: "§ 554 BGB: Barrierereduzierung, E-Mobilität, Einbruchsschutz und Steckersolargeräte" },
    { href: sources.bgb551, label: "§ 551 BGB: Begrenzung und Anlage von Mietsicherheiten" },
    { href: sources.weg20, label: "§ 20 WEG: Bauliche Veränderungen" },
    { href: sources.weg21, label: "§ 21 WEG: Nutzungen und Kosten bei baulichen Veränderungen" },
    { href: sources.bgbl, label: "BGBl. 2024 I Nr. 306 vom 16.10.2024" },
    { href: sources.vz, label: "Verbraucherzentrale: Gesetze und Normen für Steckersolar (Stand 21.10.2026)" },
    { href: sources.vzFaq, label: "Verbraucherzentrale: FAQ zu Steckersolargeräten (Stand 30.11.2026)" },
  ],
  updated: "Zuletzt aktualisiert: {date}",
};

const es: SimpleGuideText = {
  title: "Kit solar de balcón de alquiler en Alemania ({year})",
  description:
    "¿Puede el casero o la comunidad de propietarios negarse a un kit solar de balcón en Alemania? Qué dicen el § 554 BGB y el § 20 WEG desde octubre de 2024.",
  h1: "Kit solar de balcón en un piso de alquiler o en propiedad en Alemania",
  lead:
    "Desde el 17 de octubre de 2024, los inquilinos en Alemania tienen derecho por ley a que el casero les permita instalar un kit solar de balcón. El casero solo puede negarse si, teniendo en cuenta también los intereses del inquilino, no se le puede exigir razonablemente. Los propietarios pueden exigir a su comunidad una instalación adecuada, y la comunidad decide cómo se hace. Aun así, hay que pedir permiso antes de instalar.",
  disclaimer:
    "Resumen elaborado con ayuda de IA a partir de las leyes y páginas de consumo citadas al final; no es asesoramiento legal. Si hay conflicto, consulta a una asociación de inquilinos o a un abogado.",
  sections: [
    {
      id: "tenants",
      h: "Inquilinos: derecho al permiso (§ 554 BGB)",
      p: [
        "La ley dice que el inquilino puede exigir que el casero le permita cambios constructivos que sirvan «para generar electricidad con dispositivos solares enchufables». El derecho no existe si no se le puede exigir razonablemente al casero, teniendo en cuenta también los intereses del inquilino.",
        "Según la Verbraucherzentrale (asociación de consumidores), negarse sin motivo o solo por estética ya no está permitido. Una cláusula del contrato que prohíba los kits de balcón es nula, porque la ley no admite pactos en perjuicio del inquilino.",
        "Puedes ofrecer al casero una fianza adicional por el cambio. La ley lo permite, pero no lo exige. Igual que la fianza normal, debe guardarse separada del dinero del casero y los intereses son tuyos.",
      ],
    },
    {
      id: "ask",
      h: "Cómo pedir permiso al casero",
      p: [
        "La ley no fija ni forma ni plazo. En la práctica conviene pedirlo por escrito, para tener constancia, y describir el kit: modelo, potencia de módulos e inversor, dónde y cómo se fijará.",
        "Las fuentes consultadas no dicen qué pasa con el kit al dejar el piso ni si el casero puede exigir un tipo de fijación concreto. Si el casero se niega y crees que no tiene razón, una asociación de inquilinos (Mieterverein) puede asesorarte.",
      ],
    },
    {
      id: "owners",
      h: "Propietarios: § 20 WEG",
      p: [
        "Cada propietario puede exigir «cambios constructivos adecuados» que sirvan para generar electricidad con dispositivos solares enchufables. La comunidad no puede rechazar el kit sin más; decide por acuerdo cómo se ejecuta, por ejemplo dónde y cómo se fija.",
        "No pueden aprobarse cambios que transformen el edificio de forma fundamental o que perjudiquen injustamente a otro propietario sin su consentimiento. El propietario que lo pidió paga el cambio y se queda con el beneficio (§ 21 WEG).",
        "Si vives de alquiler en un piso de una comunidad de propietarios, puede que tu casero necesite además un acuerdo de la comunidad. Las fuentes no lo dicen expresamente, así que pregunta a tu casero.",
      ],
    },
    {
      id: "insurance",
      h: "Avisa a tu seguro",
      p: [
        "La Verbraucherzentrale aconseja comunicar el kit al seguro del hogar y pedir una confirmación por escrito. También debería incluirse en el seguro de responsabilidad civil.",
      ],
    },
    {
      id: "register",
      h: "El registro sigue siendo obligatorio",
      p: [
        "El permiso del casero o de la comunidad no sustituye el registro: cada kit debe registrarse en el Marktstammdatenregister en el plazo de un mes desde su puesta en marcha.",
      ],
      link: { path: "guides/germany-rules", label: "Todas las normas de Alemania en detalle" },
    },
  ],
  checklistHeading: "Lista de comprobación",
  checklist: [
    "Elige un kit y apunta el modelo, la potencia de módulos e inversor y la fijación.",
    "Inquilinos: pide permiso al casero, mejor por escrito. Propietarios: pide un acuerdo de la comunidad.",
    "Si quieres, ofrece una fianza adicional.",
    "Avisa a tu seguro del hogar y de responsabilidad civil.",
    "Registra el kit en el Marktstammdatenregister en el plazo de un mes desde la puesta en marcha.",
  ],
  cta: "Encuentra el kit adecuado para tu balcón",
  sourcesHeading: "Fuentes",
  sources: [
    { href: sources.bgb554, label: "§ 554 BGB: cambios para dispositivos solares enchufables (en alemán)" },
    { href: sources.bgb551, label: "§ 551 BGB: límite y depósito de la fianza (en alemán)" },
    { href: sources.weg20, label: "§ 20 WEG: cambios constructivos en comunidades de propietarios (en alemán)" },
    { href: sources.weg21, label: "§ 21 WEG: costes de los cambios constructivos (en alemán)" },
    { href: sources.bgbl, label: "Boletín Oficial Federal 2024 I n.º 306, de 16/10/2024 (en alemán)" },
    { href: sources.vz, label: "Verbraucherzentrale: leyes y normas para kits enchufables (a 21/10/2026, en alemán)" },
    { href: sources.vzFaq, label: "Verbraucherzentrale: preguntas frecuentes sobre kits enchufables (a 30/11/2026, en alemán)" },
  ],
  updated: "Última actualización: {date}",
};

export const germanyTenants: Record<Locale, SimpleGuideText> = { en, de, es };
