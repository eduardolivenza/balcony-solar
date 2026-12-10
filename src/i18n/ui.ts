import type { Locale } from "./locales";

// English is the reference: every other language must define the same keys.
const en = {
  "site.name": "Balcony Solar Guide",
  "nav.quiz": "Quiz",
  "nav.kits": "Kits",
  "nav.guide": "How it works",
  "nav.disclosure": "Disclosure",
  "nav.language": "Language",
  "guides.heading": "Guides",
  "guides.lead": "Rules per country, yield by direction, batteries and kit comparisons, with sources on every page.",
  "guides.more": "More guides",
  "seo.appDescription": "Free quiz that recommends balcony solar kits and estimates yield, savings and payback for Germany, Austria and Spain.",

  "footer.affiliate": "We earn a commission from some links, at no extra cost to you.",
  "footer.amazon": "As an Amazon Associate I earn from qualifying purchases.",
  "footer.learnMore": "How this site earns money",
  "footer.estimates": "Estimates are approximate and not financial advice.",

  "home.title": "Which balcony solar kit fits you? | Free quiz & payback calculator",
  "home.description":
    "Answer 6 quick questions and get balcony solar kit recommendations with estimated yield and payback time.",
  "home.h1": "Find the right balcony solar kit",
  "home.newHere": "New to balcony solar? See how a kit works.",
  "home.lead":
    "Answer 6 questions. We'll suggest kits that fit your balcony, your country's rules and your budget, with an estimated payback time.",

  "quiz.country": "Country",
  "quiz.orientation": "Which way does your balcony face?",
  "orientation.south": "South (incl. south-east / south-west)",
  "orientation.east-west": "East or west",
  "orientation.north": "North",
  "quiz.mounting": "Where would you mount the panels?",
  "mounting.railing": "Balcony railing",
  "mounting.wall": "House wall",
  "mounting.ground": "Garden / ground stand",
  "mounting.flat-roof": "Flat roof / terrace",
  "quiz.consumption": "Annual electricity use (kWh)",
  "quiz.budget": "Budget",
  "quiz.battery": "I want a battery to use solar power in the evening",
  "quiz.submit": "Show my recommendations",

  "results.none": "No kit matches all your answers. Try a higher budget or a different mounting option.",
  "results.heading": "Your top matches",
  "chart.monthlyCaption": "Estimated yield per month (kWh)",
  "chart.monthlyNote": "Split of the yearly estimate by month for your direction and mounting, from PVGIS data. Winter months produce much less with tilted or east/west modules.",
  "chart.table": "Show as table",
  "chart.month": "Month",
  "share.button": "Share this result",
  "share.copied": "Link copied. It contains only your quiz answers.",
  "share.failed": "Copy this link:",
  "share.title": "My balcony solar estimate",
  "results.amazonHeading": "Also available on Amazon",
  "results.amazonNote":
    "These kits also match your answers. We can't show Amazon prices, so they have no payback estimate and aren't ranked against the kits above.",
  "results.countryRule": "{country}: inverter limit {watts} W.",

  "card.modules": "{wp} Wp modules",
  "card.inverter": "{w} W inverter",
  "card.battery": "{kwh} kWh battery",
  "card.price": "Price",
  "card.priceApprox": "~{amount}",
  "card.priceAtShop": "Current price at {shop}",
  "card.priceNote": "Approximate price, checked {date}. Prices change.",
  "card.yield": "Est. yield",
  "card.yieldValue": "{kwh} kWh/year",
  "card.savings": "Est. savings",
  "card.savingsValue": "{amount}/year",
  "card.payback": "Payback",
  "card.paybackValue": "~{years} years",
  "card.paybackUnknown": "Depends on current price",
  "card.pros": "Pros",
  "card.cons": "Cons",
  "card.cta": "Check price at {shop}",
  "card.mountingNone": "No mounting included",
  "card.mounting": "Mounting options",
  "card.paybackScale": "Payback time on a 10-year scale",
  "badge.best": "Best payback",
  "badge.battery": "With battery",

  "hero.badge": "Free quiz · 6 questions",
  "hero.point1": "Free, no sign-up",
  "hero.point2": "Your country's rules built in",
  "hero.point3": "Ranked by estimated payback",
  "hero.cta": "Start the quiz",
  "hero.imageAlt": "Illustration: solar panels on a sunny balcony railing, connected to a socket",
  "quiz.consumptionHint": "You'll find it on your electricity bill.",

  "disclosure.title": "Affiliate disclosure",
  "disclosure.description": "How this site earns money and how recommendations are made.",
  "disclosure.p1":
    "Some links on this site are affiliate links. If you buy through them, we may earn a commission at no extra cost to you. This does not change which products the quiz recommends.",
  "disclosure.howHeading": "How recommendations work",
  "disclosure.how1":
    "We have not physically tested these products. Recommendations come from a calculation based on published specifications, your answers, and general assumptions about solar yield. Product summaries may be written with AI assistance and are reviewed by a human before publishing.",
  "disclosure.how2":
    "Yield and payback figures are estimates only. Check local rules with your grid operator before installing.",
  "disclosure.amazonHeading": "Amazon",
  "disclosure.amazon":
    "As an Amazon Associate I earn from qualifying purchases. Prices on Amazon change frequently, so we link to the current price instead of showing it here.",
};

export type UiKey = keyof typeof en;

const de: Record<UiKey, string> = {
  "site.name": "Balkonkraftwerk-Ratgeber",
  "nav.quiz": "Quiz",
  "nav.kits": "Sets",
  "nav.guide": "So funktioniert's",
  "nav.disclosure": "Transparenz",
  "nav.language": "Sprache",
  "guides.heading": "Ratgeber",
  "guides.lead": "Regeln je Land, Ertrag nach Himmelsrichtung, Speicher und Set-Vergleiche, mit Quellen auf jeder Seite.",
  "guides.more": "Weitere Ratgeber",
  "seo.appDescription": "Kostenloses Quiz, das Balkonkraftwerke empfiehlt und Ertrag, Ersparnis und Amortisation für Deutschland, Österreich und Spanien schätzt.",

  "footer.affiliate": "Für einige Links erhalten wir eine Provision – für dich ohne Mehrkosten.",
  // amazon.de wording verified 2026-12-02: Teilnahmevereinbarung, "Partner-Status" (updated
  // 15 Oct 2025), https://partnernet.amazon.de/help/operating/agreement
  "footer.amazon": "Als Amazon-Partner verdiene ich an qualifizierten Verkäufen.",
  "footer.learnMore": "So verdient diese Seite Geld",
  "footer.estimates": "Alle Werte sind Schätzungen und keine Finanzberatung.",

  "home.title": "Welches Balkonkraftwerk passt zu dir? | Gratis-Quiz & Amortisationsrechner",
  "home.description":
    "Beantworte 6 kurze Fragen und erhalte passende Balkonkraftwerke mit geschätztem Ertrag und Amortisationszeit.",
  "home.h1": "Finde das passende Balkonkraftwerk",
  "home.newHere": "Neu beim Thema? So funktioniert ein Balkonkraftwerk.",
  "home.lead":
    "Beantworte 6 Fragen. Wir schlagen dir Sets vor, die zu deinem Balkon, den Regeln in deinem Land und deinem Budget passen – mit geschätzter Amortisationszeit.",

  "quiz.country": "Land",
  "quiz.orientation": "In welche Richtung zeigt dein Balkon?",
  "orientation.south": "Süden (inkl. Südost / Südwest)",
  "orientation.east-west": "Osten oder Westen",
  "orientation.north": "Norden",
  "quiz.mounting": "Wo würdest du die Module montieren?",
  "mounting.railing": "Balkongeländer",
  "mounting.wall": "Hauswand",
  "mounting.ground": "Garten / Bodenaufständerung",
  "mounting.flat-roof": "Flachdach / Terrasse",
  "quiz.consumption": "Jährlicher Stromverbrauch (kWh)",
  "quiz.budget": "Budget",
  "quiz.battery": "Ich möchte einen Speicher, um Solarstrom abends zu nutzen",
  "quiz.submit": "Empfehlungen anzeigen",

  "results.none":
    "Kein Set passt zu allen Antworten. Versuche ein höheres Budget oder eine andere Montageart.",
  "results.heading": "Deine besten Treffer",
  "chart.monthlyCaption": "Geschätzter Ertrag pro Monat (kWh)",
  "chart.monthlyNote": "Die Jahresschätzung nach Monaten aufgeteilt, für deine Ausrichtung und Montage, auf Basis von PVGIS-Daten. Im Winter liefern geneigte oder Ost/West-Module deutlich weniger.",
  "chart.table": "Als Tabelle anzeigen",
  "chart.month": "Monat",
  "share.button": "Ergebnis teilen",
  "share.copied": "Link kopiert. Er enthält nur deine Quiz-Antworten.",
  "share.failed": "Kopiere diesen Link:",
  "share.title": "Meine Balkonkraftwerk-Schätzung",
  "results.amazonHeading": "Auch bei Amazon erhältlich",
  "results.amazonNote":
    "Diese Sets passen ebenfalls zu deinen Antworten. Amazon-Preise dürfen wir nicht anzeigen, daher gibt es keine Amortisationsschätzung und keinen Vergleich mit den Sets oben.",
  "results.countryRule": "{country}: Wechselrichter-Grenze {watts} W.",

  "card.modules": "{wp} Wp Module",
  "card.inverter": "{w} W Wechselrichter",
  "card.battery": "{kwh} kWh Speicher",
  "card.price": "Preis",
  "card.priceApprox": "ca. {amount}",
  "card.priceAtShop": "Aktueller Preis bei {shop}",
  "card.priceNote": "Ungefährer Preis, Stand {date}. Preise können sich ändern.",
  "card.yield": "Gesch. Ertrag",
  "card.yieldValue": "{kwh} kWh/Jahr",
  "card.savings": "Gesch. Ersparnis",
  "card.savingsValue": "{amount}/Jahr",
  "card.payback": "Amortisation",
  "card.paybackValue": "ca. {years} Jahre",
  "card.paybackUnknown": "Abhängig vom aktuellen Preis",
  "card.pros": "Vorteile",
  "card.cons": "Nachteile",
  "card.cta": "Preis bei {shop} prüfen",
  "card.mountingNone": "Ohne Halterung",
  "card.mounting": "Montagemöglichkeiten",
  "card.paybackScale": "Amortisationszeit auf einer 10-Jahres-Skala",
  "badge.best": "Schnellste Amortisation",
  "badge.battery": "Mit Speicher",

  "hero.badge": "Gratis-Quiz · 6 Fragen",
  "hero.point1": "Kostenlos, ohne Anmeldung",
  "hero.point2": "Regeln deines Landes eingebaut",
  "hero.point3": "Sortiert nach geschätzter Amortisation",
  "hero.cta": "Quiz starten",
  "hero.imageAlt": "Illustration: Solarmodule an einem sonnigen Balkongeländer, mit der Steckdose verbunden",
  "quiz.consumptionHint": "Steht auf deiner Stromrechnung.",

  "disclosure.title": "Transparenzhinweis",
  "disclosure.description": "Wie diese Seite Geld verdient und wie Empfehlungen entstehen.",
  "disclosure.p1":
    "Einige Links auf dieser Seite sind Affiliate-Links. Wenn du darüber kaufst, erhalten wir eventuell eine Provision – für dich ohne Mehrkosten. Das beeinflusst nicht, welche Produkte das Quiz empfiehlt.",
  "disclosure.howHeading": "Wie die Empfehlungen entstehen",
  "disclosure.how1":
    "Wir haben diese Produkte nicht selbst getestet. Die Empfehlungen beruhen auf einer Berechnung aus veröffentlichten technischen Daten, deinen Antworten und allgemeinen Annahmen zum Solarertrag. Produkttexte können mit KI-Unterstützung erstellt und werden vor der Veröffentlichung von einem Menschen geprüft.",
  "disclosure.how2":
    "Ertrags- und Amortisationswerte sind nur Schätzungen. Kläre die Regeln vor der Installation mit deinem Netzbetreiber.",
  "disclosure.amazonHeading": "Amazon",
  "disclosure.amazon":
    "Als Amazon-Partner verdiene ich an qualifizierten Verkäufen. Amazon-Preise ändern sich häufig, deshalb verlinken wir auf den aktuellen Preis, statt ihn hier anzuzeigen.",
};

const es: Record<UiKey, string> = {
  "site.name": "Guía Solar de Balcón",
  "nav.quiz": "Test",
  "nav.kits": "Kits",
  "nav.guide": "Cómo funciona",
  "nav.disclosure": "Transparencia",
  "nav.language": "Idioma",
  "guides.heading": "Guías",
  "guides.lead": "Normas por país, producción según la orientación, baterías y comparativas de kits, con fuentes en cada página.",
  "guides.more": "Más guías",
  "seo.appDescription": "Test gratuito que recomienda kits solares de balcón y estima producción, ahorro y amortización en Alemania, Austria y España.",

  "footer.affiliate": "Recibimos una comisión por algunos enlaces, sin coste adicional para ti.",
  // Amazon.es wording verified 2026-12-02: Acuerdo Operativo cláusula 5 (updated 15 Oct 2025),
  // https://afiliados.amazon.es/help/operating/agreement
  "footer.amazon":
    "En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.",
  "footer.learnMore": "Cómo gana dinero este sitio",
  "footer.estimates": "Las cifras son estimaciones y no constituyen asesoramiento financiero.",

  "home.title": "¿Qué kit solar de balcón te conviene? | Test gratis y calculadora de amortización",
  "home.description":
    "Responde 6 preguntas rápidas y recibe recomendaciones de kits solares de balcón con producción estimada y tiempo de amortización.",
  "home.h1": "Encuentra el kit solar de balcón adecuado",
  "home.newHere": "¿Nuevo en esto? Descubre cómo funciona un kit solar de balcón.",
  "home.lead":
    "Responde 6 preguntas. Te sugerimos kits que se adaptan a tu balcón, a las normas de tu país y a tu presupuesto, con un tiempo de amortización estimado.",

  "quiz.country": "País",
  "quiz.orientation": "¿Hacia dónde está orientado tu balcón?",
  "orientation.south": "Sur (incl. sureste / suroeste)",
  "orientation.east-west": "Este u oeste",
  "orientation.north": "Norte",
  "quiz.mounting": "¿Dónde montarías los paneles?",
  "mounting.railing": "Barandilla del balcón",
  "mounting.wall": "Fachada",
  "mounting.ground": "Jardín / soporte en el suelo",
  "mounting.flat-roof": "Tejado plano / terraza",
  "quiz.consumption": "Consumo eléctrico anual (kWh)",
  "quiz.budget": "Presupuesto",
  "quiz.battery": "Quiero una batería para usar la energía solar por la noche",
  "quiz.submit": "Ver mis recomendaciones",

  "results.none":
    "Ningún kit cumple todas tus respuestas. Prueba con un presupuesto mayor o con otro tipo de montaje.",
  "results.heading": "Tus mejores opciones",
  "chart.monthlyCaption": "Producción estimada por mes (kWh)",
  "chart.monthlyNote": "La estimación anual repartida por meses para tu orientación y montaje, según datos de PVGIS. En invierno, los módulos inclinados o al este/oeste producen mucho menos.",
  "chart.table": "Ver como tabla",
  "chart.month": "Mes",
  "share.button": "Compartir resultado",
  "share.copied": "Enlace copiado. Solo contiene tus respuestas del test.",
  "share.failed": "Copia este enlace:",
  "share.title": "Mi estimación de kit solar de balcón",
  "results.amazonHeading": "También disponibles en Amazon",
  "results.amazonNote":
    "Estos kits también encajan con tus respuestas. No podemos mostrar los precios de Amazon, así que no tienen estimación de amortización ni se comparan con los kits de arriba.",
  "results.countryRule": "{country}: límite del inversor {watts} W.",

  "card.modules": "Módulos de {wp} Wp",
  "card.inverter": "Inversor de {w} W",
  "card.battery": "Batería de {kwh} kWh",
  "card.price": "Precio",
  "card.priceApprox": "aprox. {amount}",
  "card.priceAtShop": "Precio actual en {shop}",
  "card.priceNote": "Precio aproximado, consultado el {date}. Los precios pueden cambiar.",
  "card.yield": "Producción est.",
  "card.yieldValue": "{kwh} kWh/año",
  "card.savings": "Ahorro est.",
  "card.savingsValue": "{amount}/año",
  "card.payback": "Amortización",
  "card.paybackValue": "aprox. {years} años",
  "card.paybackUnknown": "Depende del precio actual",
  "card.pros": "Ventajas",
  "card.cons": "Inconvenientes",
  "card.cta": "Ver precio en {shop}",
  "card.mountingNone": "Sin soporte",
  "card.mounting": "Opciones de montaje",
  "card.paybackScale": "Tiempo de amortización en una escala de 10 años",
  "badge.best": "Amortización más rápida",
  "badge.battery": "Con batería",

  "hero.badge": "Test gratuito · 6 preguntas",
  "hero.point1": "Gratis, sin registro",
  "hero.point2": "Con las normas de tu país",
  "hero.point3": "Ordenado por amortización estimada",
  "hero.cta": "Empezar el test",
  "hero.imageAlt": "Ilustración: paneles solares en la barandilla de un balcón soleado, conectados a un enchufe",
  "quiz.consumptionHint": "Lo encontrarás en tu factura de la luz.",

  "disclosure.title": "Aviso de afiliación",
  "disclosure.description": "Cómo gana dinero este sitio y cómo se elaboran las recomendaciones.",
  "disclosure.p1":
    "Algunos enlaces de este sitio son enlaces de afiliado. Si compras a través de ellos, podemos recibir una comisión sin coste adicional para ti. Esto no influye en qué productos recomienda el test.",
  "disclosure.howHeading": "Cómo funcionan las recomendaciones",
  "disclosure.how1":
    "No hemos probado estos productos físicamente. Las recomendaciones se basan en un cálculo a partir de las especificaciones publicadas, tus respuestas y supuestos generales sobre la producción solar. Los textos de producto pueden redactarse con ayuda de IA y una persona los revisa antes de publicarlos.",
  "disclosure.how2":
    "Las cifras de producción y amortización son solo estimaciones. Consulta la normativa con tu distribuidora antes de instalar.",
  "disclosure.amazonHeading": "Amazon",
  "disclosure.amazon":
    "En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables. Los precios de Amazon cambian con frecuencia, por eso enlazamos al precio actual en lugar de mostrarlo aquí.",
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, de, es };
