// Annual yield in kWh per kWp by city, module tilt and direction.
// Source: PVGIS 5.3 API (EU Joint Research Centre), queried 2026-12-10:
//   https://re.jrc.ec.europa.eu/api/v5_3/PVcalc?lat=..&lon=..&peakpower=1&loss=14&angle=..&aspect=..
// Radiation database PVGIS-SARAH3 (2005–2023), 14 % system loss, terrain horizon included,
// aspect 0 = south, -90 = east, 90 = west, 180 = north. `optimum` uses optimalangles=1.
// Coordinates: city centres. Re-run the query to refresh; YIELD_FACTOR in estimate.ts
// is the average of these values divided by `optimum`.
import type { CountryCode } from "./country";

type Dirs = { south: number; east: number; west: number; north: number };
export interface CityYield {
  country: CountryCode;
  /** English name; translated in the page. */
  city: string;
  optimum: number;
  /** 90°: modules hanging on a railing or wall. */
  vertical: Dirs;
  /** 60°: railing or wall mount with tilt brackets. */
  tilted60: Dirs;
  /** 35°: ground stand or flat roof. */
  tilted35: Dirs;
}

export const cityYields: CityYield[] = [
  { country: "DE", city: "Hamburg", optimum: 990, vertical: { south: 713, east: 506, west: 491, north: 188 }, tilted60: { south: 943, east: 698, west: 681, north: 325 }, tilted35: { south: 987, east: 787, west: 773, north: 511 } },
  { country: "DE", city: "Berlin", optimum: 1061, vertical: { south: 766, east: 533, west: 520, north: 193 }, tilted60: { south: 1013, east: 742, west: 718, north: 335 }, tilted35: { south: 1058, east: 838, west: 816, north: 536 } },
  { country: "DE", city: "Munich", optimum: 1141, vertical: { south: 812, east: 557, west: 556, north: 198 }, tilted60: { south: 1085, east: 780, west: 779, north: 358 }, tilted35: { south: 1139, east: 893, west: 890, north: 583 } },
  { country: "AT", city: "Vienna", optimum: 1177, vertical: { south: 822, east: 562, west: 568, north: 194 }, tilted60: { south: 1114, east: 800, west: 795, north: 354 }, tilted35: { south: 1175, east: 920, west: 915, north: 596 } },
  { country: "AT", city: "Graz", optimum: 1226, vertical: { south: 880, east: 586, west: 569, north: 195 }, tilted60: { south: 1171, east: 830, west: 799, north: 360 }, tilted35: { south: 1222, east: 950, west: 924, north: 600 } },
  { country: "AT", city: "Innsbruck", optimum: 1363, vertical: { south: 1000, east: 626, west: 603, north: 197 }, tilted60: { south: 1311, east: 884, west: 860, north: 364 }, tilted35: { south: 1355, east: 1018, west: 999, north: 618 } },
  { country: "ES", city: "Madrid", optimum: 1620, vertical: { south: 1078, east: 795, west: 741, north: 200 }, tilted60: { south: 1517, east: 1116, west: 1062, north: 436 }, tilted35: { south: 1619, east: 1283, west: 1239, north: 792 } },
  { country: "ES", city: "Barcelona", optimum: 1571, vertical: { south: 1058, east: 698, west: 742, north: 201 }, tilted60: { south: 1476, east: 1011, west: 1058, north: 422 }, tilted35: { south: 1569, east: 1187, west: 1225, north: 758 } },
  { country: "ES", city: "Valencia", optimum: 1632, vertical: { south: 1081, east: 727, west: 772, north: 201 }, tilted60: { south: 1527, east: 1058, west: 1103, north: 440 }, tilted35: { south: 1631, east: 1243, west: 1281, north: 794 } },
  { country: "ES", city: "Seville", optimum: 1672, vertical: { south: 1069, east: 795, west: 793, north: 206 }, tilted60: { south: 1545, east: 1134, west: 1139, north: 476 }, tilted35: { south: 1672, east: 1321, west: 1326, north: 849 } },
  { country: "ES", city: "Bilbao", optimum: 1171, vertical: { south: 804, east: 560, west: 559, north: 206 }, tilted60: { south: 1099, east: 800, west: 802, north: 394 }, tilted35: { south: 1170, east: 929, west: 930, north: 631 } },
];
