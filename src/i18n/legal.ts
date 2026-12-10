// Text for the legal notice (src/pages/[lang]/legal-notice.astro) and privacy policy
// (src/pages/[lang]/privacy.astro). English is the reference; every language must define
// the same keys. Operator details come from data/operator.yaml.
//
// Legal notice items: Spain LSSI art. 10.1 a), b), e) (operator established in Spain)
// and Germany § 5 Abs. 1 Nr. 1, 2, 4, 6 DDG (site aimed at DE/AT), both read 2026-12-02.
// Privacy facts checked in the code on 2026-12-10: no cookies, no browser storage, no
// third-party fonts; the quiz runs in the browser and sends nothing; shared result links
// keep the answers in the URL fragment (#), which browsers don't send to the server.
// Analytics: Cloudflare Web Analytics beacon only when src/lib/analytics.ts has a token; then
// the privacy page shows the *Analytics keys. Facts from Cloudflare, read 2026-12-10:
// https://www.cloudflare.com/web-analytics/ (no cookies/localStorage, no fingerprinting),
// https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/
// (beacon from static.cloudflareinsights.com, data to <domain>/cdn-cgi/rum, timing metrics),
// https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/ (country, path,
// referrer, device type, browser, OS). Hosting: Cloudflare Workers. Keep this in sync.
// Draft written with AI assistance; have it reviewed before relying on it.
import type { Locale } from "./locales";

const en = {
  "notice.title": "Legal notice",
  "notice.description": "Who runs this website and how to contact us.",
  "notice.operator": "Operator",
  "notice.contact": "Contact",
  "notice.email": "Email",
  "notice.nif": "Tax ID (NIF)",
  "notice.vat": "VAT ID",
  "notice.register": "Register",
  "notice.responsible": "Responsible for the content",
  "notice.affiliate":
    "This website contains affiliate links. If you buy through them, we may receive a commission. Details are in our",
  "notice.affiliateLink": "affiliate disclosure",
  "notice.legalBasis":
    "Information under Article 10 of the Spanish Law 34/2002 (LSSI) and § 5 of the German Digital Services Act (DDG).",

  "privacy.title": "Privacy policy",
  "privacy.description": "What data this website processes: no cookies, no tracking, hosting by Cloudflare.",
  "privacy.summaryHeading": "In short",
  "privacy.summary":
    "This website sets no cookies, uses no analytics or tracking and stores nothing in your browser. The quiz runs entirely in your browser; your answers are not sent anywhere. Only the technical data needed to deliver the pages is processed by our hosting provider.",
  "privacy.controllerHeading": "Controller",
  "privacy.controller": "Responsible for data processing under the GDPR:",
  "privacy.hostingHeading": "Hosting",
  "privacy.hosting":
    "This website is delivered by Cloudflare, Inc. When you open a page, Cloudflare processes technical data such as your IP address, the page requested, the time and your browser's user agent, to deliver the page and protect the site against attacks. The legal basis is our legitimate interest in a secure and working website (Art. 6(1)(f) GDPR). Cloudflare may process data outside the EU. Details:",
  "privacy.hostingLink": "Cloudflare privacy policy",
  "privacy.descriptionAnalytics": "What data this website processes: no cookies, cookieless visitor statistics and hosting by Cloudflare.",
  "privacy.summaryAnalytics":
    "This website sets no cookies and stores nothing in your browser. We count page views with Cloudflare Web Analytics, which according to Cloudflare works without cookies and without identifying you. The quiz runs entirely in your browser; your answers are not sent anywhere. Our hosting provider processes the technical data needed to deliver the pages.",
  "privacy.analyticsHeading": "Visitor statistics (Cloudflare Web Analytics)",
  "privacy.analytics":
    "To see which pages are read, we use Cloudflare Web Analytics. A script from static.cloudflareinsights.com sends Cloudflare the page address, the referring page, loading-time measurements, and your browser, operating system, device type and country. According to Cloudflare, it uses no cookies or local storage and does not fingerprint visitors via IP address or user agent. We only see totals, not individual visitors. The legal basis is our legitimate interest in knowing which content is useful (Art. 6(1)(f) GDPR). Details:",
  "privacy.analyticsLink": "Cloudflare Web Analytics",
  "privacy.shareHeading": "Shared results",
  "privacy.share":
    "If you use \"Share this result\", the link contains your quiz answers after the # sign (country, direction, mounting, electricity use, budget, battery yes/no). Browsers don't send that part of a link to our server; whoever opens the link sees the same answers.",
  "privacy.linksHeading": "Links to shops (affiliate links)",
  "privacy.links":
    "Our product recommendations link to online shops. Some of these are affiliate links: if you buy something, the shop pays us a commission. When you click such a link you leave our website. The shop, and the affiliate network that records the referral, may then use cookies or similar technologies on their own websites. Their privacy policies apply.",
  "privacy.networks": "We work with these affiliate networks:",
  "privacy.contactHeading": "Email",
  "privacy.contact":
    "If you email us, we use your message and address only to answer you (Art. 6(1)(f) GDPR) and delete them when they are no longer needed.",
  "privacy.rightsHeading": "Your rights",
  "privacy.rights":
    "You have the right to access, rectify and erase your data, to restrict or object to its processing and to data portability (Art. 15–21 GDPR). To exercise them, write to the email address above. You can also complain to a data protection supervisory authority, for example the Spanish Agencia Española de Protección de Datos (AEPD):",
  "privacy.updated": "Last updated: {date}",
};

export type LegalKey = keyof typeof en;

const de: Record<LegalKey, string> = {
  "notice.title": "Impressum",
  "notice.description": "Wer diese Website betreibt und wie du uns erreichst.",
  "notice.operator": "Betreiber",
  "notice.contact": "Kontakt",
  "notice.email": "E-Mail",
  "notice.nif": "Steuernummer (NIF, Spanien)",
  "notice.vat": "USt-IdNr.",
  "notice.register": "Register",
  "notice.responsible": "Verantwortlich für den Inhalt",
  "notice.affiliate":
    "Diese Website enthält Affiliate-Links. Kaufst du über einen solchen Link, erhalten wir unter Umständen eine Provision. Details stehen in unserem",
  "notice.affiliateLink": "Transparenzhinweis",
  "notice.legalBasis":
    "Angaben nach Art. 10 des spanischen Gesetzes 34/2002 (LSSI) und § 5 Digitale-Dienste-Gesetz (DDG).",

  "privacy.title": "Datenschutzerklärung",
  "privacy.description": "Welche Daten diese Website verarbeitet: keine Cookies, kein Tracking, Hosting bei Cloudflare.",
  "privacy.summaryHeading": "Kurz gesagt",
  "privacy.summary":
    "Diese Website setzt keine Cookies, nutzt keine Analyse- oder Tracking-Dienste und speichert nichts in deinem Browser. Der Rechner läuft vollständig in deinem Browser; deine Antworten werden nirgendwohin gesendet. Verarbeitet werden nur die technischen Daten, die unser Hosting-Anbieter braucht, um die Seiten auszuliefern.",
  "privacy.controllerHeading": "Verantwortlicher",
  "privacy.controller": "Verantwortlich für die Datenverarbeitung im Sinne der DSGVO:",
  "privacy.hostingHeading": "Hosting",
  "privacy.hosting":
    "Diese Website wird von Cloudflare, Inc. ausgeliefert. Wenn du eine Seite aufrufst, verarbeitet Cloudflare technische Daten wie deine IP-Adresse, die aufgerufene Seite, den Zeitpunkt und den User-Agent deines Browsers, um die Seite auszuliefern und die Website vor Angriffen zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare kann Daten auch außerhalb der EU verarbeiten. Details:",
  "privacy.hostingLink": "Datenschutzerklärung von Cloudflare",
  "privacy.descriptionAnalytics": "Welche Daten diese Website verarbeitet: keine Cookies, cookielose Besucherstatistik und Hosting bei Cloudflare.",
  "privacy.summaryAnalytics":
    "Diese Website setzt keine Cookies und speichert nichts in deinem Browser. Seitenaufrufe zählen wir mit Cloudflare Web Analytics, das laut Cloudflare ohne Cookies und ohne dich zu identifizieren arbeitet. Das Quiz läuft komplett in deinem Browser; deine Antworten werden nirgendwohin gesendet. Unser Hosting-Anbieter verarbeitet die technischen Daten, die zum Ausliefern der Seiten nötig sind.",
  "privacy.analyticsHeading": "Besucherstatistik (Cloudflare Web Analytics)",
  "privacy.analytics":
    "Um zu sehen, welche Seiten gelesen werden, nutzen wir Cloudflare Web Analytics. Ein Skript von static.cloudflareinsights.com übermittelt an Cloudflare die Seitenadresse, die verweisende Seite, Ladezeit-Messwerte sowie Browser, Betriebssystem, Gerätetyp und Land. Laut Cloudflare nutzt es keine Cookies oder lokalen Speicher und erstellt keine Fingerabdrücke über IP-Adresse oder User-Agent. Wir sehen nur Summen, keine einzelnen Besucher. Rechtsgrundlage ist unser berechtigtes Interesse zu wissen, welche Inhalte nützlich sind (Art. 6 Abs. 1 lit. f DSGVO). Details:",
  "privacy.analyticsLink": "Cloudflare Web Analytics",
  "privacy.shareHeading": "Geteilte Ergebnisse",
  "privacy.share":
    "Wenn du „Ergebnis teilen“ nutzt, enthält der Link deine Quiz-Antworten hinter dem #-Zeichen (Land, Richtung, Montage, Stromverbrauch, Budget, Speicher ja/nein). Browser senden diesen Teil eines Links nicht an unseren Server; wer den Link öffnet, sieht dieselben Antworten.",
  "privacy.linksHeading": "Links zu Shops (Affiliate-Links)",
  "privacy.links":
    "Unsere Produktempfehlungen verlinken auf Online-Shops. Einige davon sind Affiliate-Links: Kaufst du etwas, zahlt uns der Shop eine Provision. Wenn du auf einen solchen Link klickst, verlässt du unsere Website. Der Shop und das Affiliate-Netzwerk, das die Vermittlung erfasst, können dann auf ihren eigenen Websites Cookies oder ähnliche Technologien einsetzen. Es gelten deren Datenschutzerklärungen.",
  "privacy.networks": "Wir arbeiten mit diesen Affiliate-Netzwerken zusammen:",
  "privacy.contactHeading": "E-Mail",
  "privacy.contact":
    "Wenn du uns eine E-Mail schreibst, nutzen wir deine Nachricht und Adresse nur, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO), und löschen sie, wenn sie nicht mehr benötigt werden.",
  "privacy.rightsHeading": "Deine Rechte",
  "privacy.rights":
    "Du hast das Recht auf Auskunft, Berichtigung und Löschung deiner Daten, auf Einschränkung der Verarbeitung, auf Widerspruch und auf Datenübertragbarkeit (Art. 15–21 DSGVO). Schreib dazu an die oben genannte E-Mail-Adresse. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel bei der spanischen Agencia Española de Protección de Datos (AEPD):",
  "privacy.updated": "Zuletzt aktualisiert: {date}",
};

const es: Record<LegalKey, string> = {
  "notice.title": "Aviso legal",
  "notice.description": "Quién gestiona este sitio web y cómo contactar con nosotros.",
  "notice.operator": "Titular",
  "notice.contact": "Contacto",
  "notice.email": "Correo electrónico",
  "notice.nif": "NIF",
  "notice.vat": "NIF-IVA",
  "notice.register": "Registro",
  "notice.responsible": "Responsable del contenido",
  "notice.affiliate":
    "Este sitio web contiene enlaces de afiliado. Si compras a través de ellos, podemos recibir una comisión. Encontrarás los detalles en nuestro",
  "notice.affiliateLink": "aviso de afiliación",
  "notice.legalBasis":
    "Información conforme al artículo 10 de la Ley 34/2002 (LSSI) y al § 5 de la ley alemana de servicios digitales (DDG).",

  "privacy.title": "Política de privacidad",
  "privacy.description": "Qué datos trata este sitio web: sin cookies, sin seguimiento, alojamiento en Cloudflare.",
  "privacy.summaryHeading": "En resumen",
  "privacy.summary":
    "Este sitio web no usa cookies, ni herramientas de analítica o seguimiento, y no guarda nada en tu navegador. El test funciona por completo en tu navegador; tus respuestas no se envían a ningún sitio. Solo se tratan los datos técnicos que nuestro proveedor de alojamiento necesita para servir las páginas.",
  "privacy.controllerHeading": "Responsable del tratamiento",
  "privacy.controller": "Responsable del tratamiento de datos conforme al RGPD:",
  "privacy.hostingHeading": "Alojamiento",
  "privacy.hosting":
    "Este sitio web lo sirve Cloudflare, Inc. Cuando abres una página, Cloudflare trata datos técnicos como tu dirección IP, la página solicitada, la hora y el agente de usuario de tu navegador, para servir la página y proteger el sitio frente a ataques. La base jurídica es nuestro interés legítimo en un sitio web seguro y operativo (art. 6.1.f RGPD). Cloudflare puede tratar datos fuera de la UE. Más información:",
  "privacy.hostingLink": "política de privacidad de Cloudflare",
  "privacy.descriptionAnalytics": "Qué datos trata este sitio web: sin cookies, estadísticas de visitas sin cookies y alojamiento en Cloudflare.",
  "privacy.summaryAnalytics":
    "Este sitio web no usa cookies ni guarda nada en tu navegador. Contamos las visitas con Cloudflare Web Analytics, que según Cloudflare funciona sin cookies y sin identificarte. El test funciona por completo en tu navegador; tus respuestas no se envían a ningún sitio. Nuestro proveedor de alojamiento trata los datos técnicos necesarios para servir las páginas.",
  "privacy.analyticsHeading": "Estadísticas de visitas (Cloudflare Web Analytics)",
  "privacy.analytics":
    "Para saber qué páginas se leen, usamos Cloudflare Web Analytics. Un script de static.cloudflareinsights.com envía a Cloudflare la dirección de la página, la página de procedencia, mediciones del tiempo de carga y tu navegador, sistema operativo, tipo de dispositivo y país. Según Cloudflare, no usa cookies ni almacenamiento local y no crea huellas digitales a partir de la dirección IP o el agente de usuario. Solo vemos totales, no visitantes individuales. La base jurídica es nuestro interés legítimo en saber qué contenidos son útiles (art. 6.1.f RGPD). Más información:",
  "privacy.analyticsLink": "Cloudflare Web Analytics",
  "privacy.shareHeading": "Resultados compartidos",
  "privacy.share":
    "Si usas «Compartir resultado», el enlace contiene tus respuestas del test después del signo # (país, orientación, montaje, consumo, presupuesto, batería sí/no). Los navegadores no envían esa parte del enlace a nuestro servidor; quien abra el enlace verá las mismas respuestas.",
  "privacy.linksHeading": "Enlaces a tiendas (enlaces de afiliado)",
  "privacy.links":
    "Nuestras recomendaciones enlazan a tiendas en línea. Algunos de estos enlaces son de afiliado: si compras algo, la tienda nos paga una comisión. Al hacer clic en uno de ellos sales de nuestro sitio web. La tienda y la red de afiliación que registra la recomendación pueden usar cookies o tecnologías similares en sus propios sitios web. Se aplican sus políticas de privacidad.",
  "privacy.networks": "Trabajamos con estas redes de afiliación:",
  "privacy.contactHeading": "Correo electrónico",
  "privacy.contact":
    "Si nos escribes, usamos tu mensaje y tu dirección solo para responderte (art. 6.1.f RGPD) y los borramos cuando ya no son necesarios.",
  "privacy.rightsHeading": "Tus derechos",
  "privacy.rights":
    "Tienes derecho de acceso, rectificación y supresión de tus datos, a la limitación del tratamiento, a oponerte y a la portabilidad (arts. 15–21 RGPD). Para ejercerlos, escribe a la dirección de correo indicada arriba. También puedes reclamar ante una autoridad de protección de datos, por ejemplo la Agencia Española de Protección de Datos (AEPD):",
  "privacy.updated": "Última actualización: {date}",
};

export const legal: Record<Locale, Record<LegalKey, string>> = { en, de, es };
