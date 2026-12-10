// Fetches yield per city from PVGIS 5.3 (EU Joint Research Centre) and writes src/lib/city-yields.ts.
// Run: node scripts/fetch-city-yields.mjs   (about 300 requests, ~1 minute)
// Settings: PVcalc, peakpower=1 kWp, loss=14 %, radiation database PVGIS-SARAH3 (2005–2023),
// terrain horizon on (default), free-standing (default). aspect 0 = south, -90 = east, 90 = west,
// 180 = north. Coordinates: city centres (city hall area). Add a city: add a line below and re-run.
import { writeFile } from "node:fs/promises";

// slug, country, lat, lon, names { de, en, es }
const CITIES = [
  ["berlin", "DE", 52.52, 13.405, "Berlin", "Berlin", "Berlín"],
  ["hamburg", "DE", 53.5511, 9.9937, "Hamburg", "Hamburg", "Hamburgo"],
  ["muenchen", "DE", 48.1351, 11.582, "München", "Munich", "Múnich"],
  ["koeln", "DE", 50.9375, 6.9603, "Köln", "Cologne", "Colonia"],
  ["frankfurt", "DE", 50.1109, 8.6821, "Frankfurt am Main", "Frankfurt", "Fráncfort"],
  ["stuttgart", "DE", 48.7758, 9.1829, "Stuttgart", "Stuttgart", "Stuttgart"],
  ["duesseldorf", "DE", 51.2277, 6.7735, "Düsseldorf", "Düsseldorf", "Düsseldorf"],
  ["leipzig", "DE", 51.3397, 12.3731, "Leipzig", "Leipzig", "Leipzig"],
  ["dortmund", "DE", 51.5136, 7.4653, "Dortmund", "Dortmund", "Dortmund"],
  ["essen", "DE", 51.4556, 7.0116, "Essen", "Essen", "Essen"],
  ["bremen", "DE", 53.0793, 8.8017, "Bremen", "Bremen", "Bremen"],
  ["dresden", "DE", 51.0504, 13.7373, "Dresden", "Dresden", "Dresde"],
  ["hannover", "DE", 52.3759, 9.732, "Hannover", "Hanover", "Hannover"],
  ["nuernberg", "DE", 49.4521, 11.0767, "Nürnberg", "Nuremberg", "Núremberg"],
  ["freiburg", "DE", 47.999, 7.8421, "Freiburg im Breisgau", "Freiburg", "Friburgo"],
  ["kiel", "DE", 54.3233, 10.1228, "Kiel", "Kiel", "Kiel"],
  ["wien", "AT", 48.2082, 16.3738, "Wien", "Vienna", "Viena"],
  ["graz", "AT", 47.0707, 15.4395, "Graz", "Graz", "Graz"],
  ["linz", "AT", 48.3069, 14.2858, "Linz", "Linz", "Linz"],
  ["salzburg", "AT", 47.8095, 13.055, "Salzburg", "Salzburg", "Salzburgo"],
  ["innsbruck", "AT", 47.2692, 11.4041, "Innsbruck", "Innsbruck", "Innsbruck"],
  ["klagenfurt", "AT", 46.6249, 14.305, "Klagenfurt", "Klagenfurt", "Klagenfurt"],
  ["madrid", "ES", 40.4168, -3.7038, "Madrid", "Madrid", "Madrid"],
  ["barcelona", "ES", 41.3874, 2.1686, "Barcelona", "Barcelona", "Barcelona"],
  ["valencia", "ES", 39.4699, -0.3763, "Valencia", "Valencia", "Valencia"],
  ["sevilla", "ES", 37.3891, -5.9845, "Sevilla", "Seville", "Sevilla"],
  ["zaragoza", "ES", 41.6488, -0.8891, "Saragossa", "Zaragoza", "Zaragoza"],
  ["malaga", "ES", 36.7213, -4.4214, "Málaga", "Málaga", "Málaga"],
  ["murcia", "ES", 37.9922, -1.1307, "Murcia", "Murcia", "Murcia"],
  ["palma", "ES", 39.5696, 2.6502, "Palma", "Palma", "Palma"],
  ["bilbao", "ES", 43.263, -2.935, "Bilbao", "Bilbao", "Bilbao"],
  ["alicante", "ES", 38.3452, -0.481, "Alicante", "Alicante", "Alicante"],
  ["valladolid", "ES", 41.6523, -4.7245, "Valladolid", "Valladolid", "Valladolid"],
  ["a-coruna", "ES", 43.3623, -8.4115, "A Coruña", "A Coruña", "A Coruña"],
  ["las-palmas", "ES", 28.1235, -15.4363, "Las Palmas de Gran Canaria", "Las Palmas de Gran Canaria", "Las Palmas de Gran Canaria"],
];

const ASPECTS = { south: 0, east: -90, west: 90, north: 180 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function pvcalc(lat, lon, extra) {
  const url = `https://re.jrc.ec.europa.eu/api/v5_3/PVcalc?lat=${lat}&lon=${lon}&peakpower=1&loss=14&outputformat=json&${extra}`;
  for (let attempt = 1; attempt <= 6; attempt++) {
    const res = await fetch(url).catch(() => null); // network hiccup: retry
    if (res?.ok) {
      const d = await res.json();
      const db = d.inputs.meteo_data.radiation_db;
      if (db !== "PVGIS-SARAH3") throw new Error(`${lat},${lon}: radiation database ${db}, expected PVGIS-SARAH3`);
      return { year: d.outputs.totals.fixed.E_y, months: d.outputs.monthly.fixed.map((m) => m.E_m) };
    }
    await sleep(1000 * attempt);
  }
  throw new Error(`PVGIS failed for ${url}`);
}

const r = (v) => Math.round(v);
const out = [];
for (const [slug, country, lat, lon, de, en, es] of CITIES) {
  const optimum = (await pvcalc(lat, lon, "optimalangles=1")).year;
  const vertical = {};
  const tilted = {};
  let monthsVertical, monthsTilted;
  for (const [dir, aspect] of Object.entries(ASPECTS)) {
    const v = await pvcalc(lat, lon, `angle=90&aspect=${aspect}`);
    const t = await pvcalc(lat, lon, `angle=35&aspect=${aspect}`);
    vertical[dir] = r(v.year);
    tilted[dir] = r(t.year);
    if (dir === "south") {
      monthsVertical = v.months.map((m) => Math.round(m * 10) / 10);
      monthsTilted = t.months.map((m) => Math.round(m * 10) / 10);
    }
    await sleep(300);
  }
  out.push({ slug, country, names: { de, en, es }, lat, lon, optimum: r(optimum), vertical, tilted, monthsVertical, monthsTilted });
  console.log(slug, r(optimum), vertical.south, tilted.south);
}

const today = new Date().toISOString().slice(0, 10);
const body = `// GENERATED by scripts/fetch-city-yields.mjs on ${today}; edit the script, not this file.
// Source: PVGIS 5.3 API (EU Joint Research Centre), PVcalc, 1 kWp, 14 % system loss, PVGIS-SARAH3
// (2005–2023), terrain horizon on. kWh per kWp. vertical = 90° (railing, wall), tilted = 35° (stand,
// flat roof); months = south-facing, January to December.
import type { CountryCode } from "./country";
import type { Locale } from "../i18n/locales";

type Dirs = { south: number; east: number; west: number; north: number };
export interface CityYieldData {
  slug: string;
  country: CountryCode;
  names: Record<Locale, string>;
  lat: number;
  lon: number;
  optimum: number;
  vertical: Dirs;
  tilted: Dirs;
  monthsVertical: number[];
  monthsTilted: number[];
}

export const CITY_YIELDS_FETCHED = "${today}";

export const CITY_YIELDS: CityYieldData[] = ${JSON.stringify(out, null, 2)};
`;
await writeFile(new URL("../src/lib/city-yields.ts", import.meta.url), body);
console.log(`wrote ${out.length} cities`);
