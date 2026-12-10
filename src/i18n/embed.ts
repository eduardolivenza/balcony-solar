// Text for the embeddable calculator (src/pages/[lang]/embed.astro) and the page that
// explains how to embed it (src/pages/[lang]/calculator-widget.astro).
// English is the reference; every language must define the same keys.
import type { Locale } from "./locales";

const en = {
  // Widget
  "w.title": "Balcony solar calculator",
  "w.country": "Country",
  "w.orientation": "Balcony faces",
  "w.mounting": "Mounting",
  "w.consumption": "Electricity use (kWh/year)",
  "w.yield": "Est. yield",
  "w.savings": "Est. savings",
  "w.perYear": "{value}/year",
  "w.note": "Typical {wp} Wp kit without battery. Approximate, not financial advice.",
  "w.cta": "See matching kits and payback",
  "w.credit": "Calculator by {site}",
  // Page for site owners
  "p.title": "Free balcony solar calculator for your website",
  "p.description":
    "Embed our free balcony solar calculator on your blog or website: yield and savings for Germany, Austria and Spain, no cookies, no ads.",
  "p.h1": "Add the balcony solar calculator to your website",
  "p.lead":
    "Run a blog, a forum or a local energy initiative? You can embed our calculator for free. It estimates the yield and savings of a typical balcony kit for Germany, Austria and Spain, using the same data as our quiz.",
  "p.points":
    "No cookies and no ads in the widget|||No affiliate links inside the widget; the button opens our quiz in a new tab|||Available in German, English and Spanish|||Estimates use PVGIS yield data and each country's average electricity price",
  "p.previewHeading": "Preview",
  "p.codeHeading": "Code to copy",
  "p.codeIntro": "Paste this HTML where the calculator should appear. Change /{lang}/ in the address to /de/, /en/ or /es/ for another language.",
  "p.copy": "Copy code",
  "p.copied": "Copied",
  "p.howHeading": "How the numbers are calculated",
  "p.howLink": "How a balcony solar kit works",
};

export type EmbedKey = keyof typeof en;

const de: Record<EmbedKey, string> = {
  "w.title": "Balkonkraftwerk-Rechner",
  "w.country": "Land",
  "w.orientation": "Balkon zeigt nach",
  "w.mounting": "Montage",
  "w.consumption": "Stromverbrauch (kWh/Jahr)",
  "w.yield": "Gesch. Ertrag",
  "w.savings": "Gesch. Ersparnis",
  "w.perYear": "{value}/Jahr",
  "w.note": "Übliches Set mit {wp} Wp ohne Speicher. Ungefähre Werte, keine Finanzberatung.",
  "w.cta": "Passende Sets und Amortisation ansehen",
  "w.credit": "Rechner von {site}",
  "p.title": "Kostenloser Balkonkraftwerk-Rechner für deine Website",
  "p.description":
    "Bau unseren kostenlosen Balkonkraftwerk-Rechner in deinen Blog oder deine Website ein: Ertrag und Ersparnis für Deutschland, Österreich und Spanien, ohne Cookies, ohne Werbung.",
  "p.h1": "Balkonkraftwerk-Rechner auf deiner Website einbinden",
  "p.lead":
    "Du betreibst einen Blog, ein Forum oder eine lokale Energie-Initiative? Du kannst unseren Rechner kostenlos einbinden. Er schätzt Ertrag und Ersparnis eines üblichen Balkonkraftwerks für Deutschland, Österreich und Spanien, mit denselben Daten wie unser Quiz.",
  "p.points":
    "Keine Cookies und keine Werbung im Rechner|||Keine Affiliate-Links im Rechner; der Button öffnet unser Quiz in einem neuen Tab|||Auf Deutsch, Englisch und Spanisch|||Schätzungen mit PVGIS-Ertragsdaten und dem durchschnittlichen Strompreis des Landes",
  "p.previewHeading": "Vorschau",
  "p.codeHeading": "Code zum Kopieren",
  "p.codeIntro": "Füge dieses HTML dort ein, wo der Rechner erscheinen soll. Für eine andere Sprache ändere /{lang}/ in der Adresse auf /de/, /en/ oder /es/.",
  "p.copy": "Code kopieren",
  "p.copied": "Kopiert",
  "p.howHeading": "So werden die Werte berechnet",
  "p.howLink": "So funktioniert ein Balkonkraftwerk",
};

const es: Record<EmbedKey, string> = {
  "w.title": "Calculadora de kit solar de balcón",
  "w.country": "País",
  "w.orientation": "El balcón mira al",
  "w.mounting": "Montaje",
  "w.consumption": "Consumo (kWh/año)",
  "w.yield": "Producción est.",
  "w.savings": "Ahorro est.",
  "w.perYear": "{value}/año",
  "w.note": "Kit típico de {wp} Wp sin batería. Valores aproximados, no es asesoramiento financiero.",
  "w.cta": "Ver kits adecuados y amortización",
  "w.credit": "Calculadora de {site}",
  "p.title": "Calculadora gratuita de kit solar de balcón para tu web",
  "p.description":
    "Inserta nuestra calculadora gratuita de kits solares de balcón en tu blog o web: producción y ahorro para España, Alemania y Austria, sin cookies ni publicidad.",
  "p.h1": "Añade la calculadora de kit solar de balcón a tu web",
  "p.lead":
    "¿Tienes un blog, un foro o una iniciativa energética local? Puedes insertar nuestra calculadora gratis. Estima la producción y el ahorro de un kit de balcón típico para España, Alemania y Austria, con los mismos datos que nuestro test.",
  "p.points":
    "Sin cookies ni publicidad en la calculadora|||Sin enlaces de afiliado en la calculadora; el botón abre nuestro test en una pestaña nueva|||Disponible en español, alemán e inglés|||Estimaciones con datos de producción de PVGIS y el precio medio de la electricidad de cada país",
  "p.previewHeading": "Vista previa",
  "p.codeHeading": "Código para copiar",
  "p.codeIntro": "Pega este HTML donde quieras que aparezca la calculadora. Para otro idioma, cambia /{lang}/ en la dirección por /es/, /de/ o /en/.",
  "p.copy": "Copiar código",
  "p.copied": "Copiado",
  "p.howHeading": "Cómo se calculan los valores",
  "p.howLink": "Cómo funciona un kit solar de balcón",
};

export const embedText: Record<Locale, Record<EmbedKey, string>> = { en, de, es };

export function useEmbed(locale: Locale) {
  return (key: EmbedKey, vars: Record<string, string | number> = {}) =>
    embedText[locale][key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}
