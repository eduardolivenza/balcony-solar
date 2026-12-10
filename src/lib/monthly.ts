// Monthly distribution of the annual yield, from PVGIS 5.3 (EU Joint Research Centre), queried 2026-12-10:
//   https://re.jrc.ec.europa.eu/api/v5_3/PVcalc?lat=..&lon=..&peakpower=1&loss=14&angle=..&aspect=..
// Same settings and cities as src/lib/pvgis.ts (SARAH3 2005–2023, 14 % loss). Coordinates used (city centres):
//   Hamburg 53.5511, 9.9937; Berlin 52.52, 13.405; Munich 48.1351, 11.582; Vienna 48.2082, 16.3738; Graz 47.0707, 15.4395; Innsbruck 47.2692, 11.4041; Madrid 40.4168, -3.7038; Barcelona 41.3874, 2.1686; Valencia 39.4699, -0.3763; Seville 37.3891, -5.9845; Bilbao 43.263, -2.935
// MONTHLY_SHARE: % of the year's yield per month (Jan..Dec), averaged over the country's cities;
// "vertical" = 90°, "tilted" = 35°, "east-west" = average of east and west (like YIELD_FACTOR).
// CITY_MONTHLY: kWh per kWp and month for south-facing modules, used by the monthly-yield guide.
import type { CountryCode } from "./country";
import type { Orientation } from "./estimate";

type Months = readonly number[];

export const MONTHLY_SHARE: Record<CountryCode, Record<"vertical" | "tilted", Record<Orientation, Months>>> = {
  DE: {
    vertical: { south: [5.2, 7.4, 10, 10.7, 9.4, 8.6, 9, 9.7, 10.2, 9, 5.7, 4.9], "east-west": [2.4, 4.4, 8.2, 11.9, 13.4, 13.8, 13.7, 12.1, 9.4, 5.9, 2.8, 1.9], north: [2, 3.5, 6.7, 10.1, 15.2, 17.7, 16.6, 11.8, 7.7, 4.7, 2.4, 1.6] },
    tilted: { south: [3.4, 5.4, 8.7, 11.4, 12.1, 12.2, 12.2, 11.2, 9.6, 6.9, 3.9, 3], "east-west": [2.2, 4.1, 7.9, 11.9, 13.9, 14.6, 14.3, 12.3, 9.1, 5.5, 2.6, 1.7], north: [1.7, 2.8, 5.3, 10.7, 16.5, 18.9, 17.9, 12.8, 6.5, 3.7, 2, 1.4] },
  },
  AT: {
    vertical: { south: [7.7, 9, 10.6, 9.3, 7.6, 7, 7.6, 8.6, 9.4, 9.6, 6.8, 6.7], "east-west": [3.7, 5.6, 9.2, 11.1, 11.8, 12.3, 12.6, 11.4, 9.2, 6.7, 3.6, 2.9], north: [2.8, 4.2, 7.3, 10.3, 14.6, 16.6, 15.3, 10.8, 7.6, 5.1, 3.1, 2.3] },
    tilted: { south: [5.1, 6.7, 9.4, 10.5, 10.4, 10.6, 11.1, 10.5, 9.1, 7.6, 4.8, 4.3], "east-west": [3.3, 5.1, 8.8, 11.2, 12.3, 13.1, 13.3, 11.7, 9, 6.2, 3.3, 2.6], north: [2.1, 3, 5.5, 11.1, 15.7, 18, 17.5, 12.7, 6.7, 3.6, 2.3, 1.8] },
  },
  ES: {
    vertical: { south: [10.3, 9.4, 9.5, 7.6, 6.4, 5.3, 5.9, 7.4, 8.9, 9.9, 9.3, 10.1], "east-west": [5.1, 6, 8.4, 9.7, 11.2, 11.3, 11.9, 11, 8.9, 7, 5, 4.5], north: [3.3, 4.5, 7.5, 9.9, 14.1, 16.3, 14.4, 10, 7.4, 5.7, 3.9, 3.1] },
    tilted: { south: [6.6, 6.9, 8.6, 9, 9.8, 9.7, 10.2, 10, 8.9, 7.8, 6.3, 6.2], "east-west": [4.5, 5.5, 8.2, 9.8, 11.8, 12.2, 12.6, 11.3, 8.9, 6.7, 4.5, 4], north: [2, 2.6, 6, 10.7, 15.7, 17.3, 17.3, 13.2, 7.4, 3.5, 2.3, 1.9] },
  },
};

export interface CityMonthly {
  country: CountryCode;
  city: string;
  /** 90°, south: kWh per kWp, Jan..Dec. */
  vertical: Months;
  /** 35°, south: kWh per kWp, Jan..Dec. */
  tilted: Months;
}

export const CITY_MONTHLY: CityMonthly[] = [
  { country: "DE", city: "Hamburg", vertical: [30.5, 47.1, 70.3, 82.5, 73, 66.2, 68.8, 70.9, 73.3, 62, 35, 26.8], tilted: [27, 46.6, 83.6, 119.2, 126.5, 126, 124.3, 111.3, 93.7, 64.9, 32, 22.5] },
  { country: "DE", city: "Berlin", vertical: [35.3, 55.1, 75.4, 82.7, 74.7, 68.3, 69.4, 76.6, 80.6, 66.4, 41.4, 32.1], tilted: [31.6, 54.7, 89.9, 121, 131.8, 132.5, 129, 120.8, 102.8, 70, 38, 27.3] },
  { country: "DE", city: "Munich", vertical: [53.6, 68.2, 83, 77.7, 64.7, 61.1, 65.3, 73.6, 78.9, 76.5, 55.2, 53.3], tilted: [49.9, 70.7, 103.3, 120.4, 122, 126.6, 130.6, 123.5, 106, 84.1, 53.4, 47.4] },
  { country: "AT", city: "Vienna", vertical: [51.5, 66.5, 85.2, 83.2, 69.2, 64.2, 69.1, 77.4, 83.9, 75.2, 49.5, 46.9], tilted: [47.9, 69.1, 105.8, 128.9, 131.5, 135, 140, 130.2, 112.6, 82.9, 48.3, 42] },
  { country: "AT", city: "Graz", vertical: [74.8, 77.5, 90.2, 78.3, 65.6, 60.5, 66.2, 75.3, 81.4, 85.1, 61.7, 64], tilted: [67.8, 80.3, 112.6, 122.5, 125.5, 128.6, 136.4, 128.3, 110.3, 93.4, 59.5, 56.5] },
  { country: "AT", city: "Innsbruck", vertical: [82.8, 102.3, 112.8, 90.9, 69.5, 64.1, 68.2, 78.7, 89.3, 100, 74.9, 73], tilted: [75.9, 103.6, 137.7, 141, 131.2, 134.9, 139, 133, 120, 108.3, 71.9, 64.8] },
  { country: "ES", city: "Madrid", vertical: [112.8, 104, 102.5, 80.2, 66.1, 55.3, 61.1, 80.6, 98.2, 107.5, 100.5, 110.3], tilted: [108.1, 113.6, 138.1, 141.9, 153.4, 154.4, 169, 165.5, 146, 126.4, 101.1, 101.8] },
  { country: "ES", city: "Barcelona", vertical: [112.4, 99.9, 103.3, 81.4, 68.8, 58.8, 64, 78.9, 90.1, 97.6, 97.3, 106.3], tilted: [106.1, 108.2, 137.8, 142, 157.3, 157.9, 163.7, 155.4, 132.3, 114.7, 96.6, 97.7] },
  { country: "ES", city: "Valencia", vertical: [120, 103.9, 102.1, 80.4, 65.9, 54.2, 60.2, 76.6, 91.2, 105.6, 106.4, 114.1], tilted: [115.4, 114.9, 139.7, 145.4, 158.7, 156.6, 163.7, 158.5, 138.2, 126.1, 107.3, 106.4] },
  { country: "ES", city: "Seville", vertical: [122.2, 105.5, 100.2, 76.2, 60.4, 48, 53.2, 73, 93.4, 109.3, 109.7, 118.3], tilted: [120.9, 119.7, 141.6, 144.3, 156.4, 154.5, 164.4, 162.6, 146.6, 133.3, 114.1, 113.4] },
  { country: "ES", city: "Bilbao", vertical: [64, 69.5, 76.4, 66.5, 59.5, 51.5, 56.6, 66.6, 78.9, 81.7, 64.5, 67.5], tilted: [62.7, 76.3, 101.8, 110.7, 121.6, 115.3, 123, 121.7, 113.5, 94.9, 65.4, 63.2] },
];

/**
 * Annual yield split into months (Jan..Dec) for a country, tilt and direction. Sums to `annualKwh`.
 * Get the tilt from the mounting with MOUNTING_TILT (src/lib/estimate.ts).
 */
export function monthlyYield(
  annualKwh: number,
  country: CountryCode,
  tilt: "vertical" | "tilted",
  orientation: Orientation,
): number[] {
  const share = MONTHLY_SHARE[country][tilt][orientation];
  const total = share.reduce((s, v) => s + v, 0);
  return share.map((v) => (annualKwh * v) / total);
}
