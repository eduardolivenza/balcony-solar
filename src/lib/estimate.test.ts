// Unit tests for the estimate maths. Run with `pnpm test` (node --test, Node 24 strips types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { SELF_USE_POINTS, estimate, recommend, selfUseShare, yieldFactor, type QuizAnswers } from "./estimate.ts";

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≉ ${b}`);

test("reproduces the ADAC/HTW example points", () => {
  close(selfUseShare(808, 2400, false), 0.51);
  close(selfUseShare(808, 1200, false), 0.33);
  close(selfUseShare(808, 2400, true), 0.88);
  close(selfUseShare(808, 1200, true), 0.73);
});

test("interpolates between the points", () => {
  const mid = selfUseShare(808, 1600, false); // ratio 0.505, between 0.337 and 0.673
  assert.ok(mid < 0.51 && mid > 0.33, `got ${mid}`);
});

test("holds the nearest point outside the source range", () => {
  close(selfUseShare(300, 10000, false), SELF_USE_POINTS.noBattery[0].share);
  close(selfUseShare(2000, 1000, false), SELF_USE_POINTS.noBattery[1].share);
  close(selfUseShare(2000, 0, true), SELF_USE_POINTS.battery[1].share);
});

test("more consumption never lowers the share; a battery always raises it", () => {
  for (let kwh = 500; kwh <= 6000; kwh += 100) {
    assert.ok(selfUseShare(800, kwh + 100, false) >= selfUseShare(800, kwh, false));
    assert.ok(selfUseShare(800, kwh, true) > selfUseShare(800, kwh, false));
  }
});

// Minimal fixtures for recommend(); only the fields it reads matter.
const country = { code: "ES", currency: "EUR", maxInverterW: 800, defaultPricePerKwh: 0.25, yieldPerKwp: 1500 } as any;
const answers: QuizAnswers = {
  country: "ES", orientation: "south", mounting: "railing", annualConsumptionKwh: 2500, budget: 1000, wantsBattery: false,
};
const kit = (id: string, modulesWp: number, offer: object) =>
  ({ id, name: id, modulesWp, inverterW: 800, batteryKwh: 0, mounting: [], offers: { ES: offer }, pros: {}, cons: {} }) as any;
const priced = (id: string, price: number) => kit(id, 800, { shop: "specialist", shopName: "S", url: "https://s", price, priceCheckedAt: "2026-12-02" });
const amazon = (id: string, wp: number) => kit(id, wp, { shop: "amazon", url: "https://www.amazon.es/dp/X" });

test("Amazon kits pushed out of the top 3 appear in the separate block, by savings", () => {
  const products = [priced("p1", 300), priced("p2", 400), priced("p3", 500), amazon("a-small", 600), amazon("a-big", 900), amazon("a-mid", 800)];
  const { top, amazon: extra } = recommend(products, country, answers);
  assert.deepEqual(top.map((e) => e.product.id), ["p1", "p2", "p3"]);
  assert.deepEqual(extra.map((e) => e.product.id), ["a-big", "a-mid"]);
});

test("Amazon kits already in the top 3 are not repeated", () => {
  const { top, amazon: extra } = recommend([priced("p1", 300), amazon("a1", 800)], country, answers);
  assert.deepEqual(top.map((e) => e.product.id), ["p1", "a1"]);
  assert.equal(extra.length, 0);
});

test("in the Amazon block, kits with the chosen mounting come before kits without hardware", () => {
  const railing = { ...amazon("a-railing", 600), mounting: ["railing"] };
  const products = [priced("p1", 300), priced("p2", 400), priced("p3", 500), amazon("a-none", 900), railing];
  assert.deepEqual(recommend(products, country, answers).amazon.map((e) => e.product.id), ["a-railing", "a-none"]);
});

test("yield factors: vertical below tilted, south > east/west > north (PVGIS ordering)", () => {
  for (const o of ["south", "east-west", "north"] as const) {
    assert.ok(yieldFactor("railing", o) < yieldFactor("ground", o), o);
    assert.equal(yieldFactor("railing", o), yieldFactor("wall", o));
    assert.equal(yieldFactor("ground", o), yieldFactor("flat-roof", o));
  }
  for (const m of ["railing", "ground"] as const) {
    assert.ok(yieldFactor(m, "south") > yieldFactor(m, "east-west"));
    assert.ok(yieldFactor(m, "east-west") > yieldFactor(m, "north"));
  }
});

test("monthly shares sum to the annual yield", async () => {
  const { monthlyYield, MONTHLY_SHARE } = await import("./monthly.ts");
  for (const c of Object.values(MONTHLY_SHARE))
    for (const tilt of Object.values(c))
      for (const months of Object.values(tilt)) assert.equal(months.length, 12);
  const m = monthlyYield(600, "DE", "vertical", "south");
  assert.ok(Math.abs(m.reduce((s, v) => s + v, 0) - 600) < 1e-9);
});

const ids = (products: any[], over: Partial<QuizAnswers> = {}, c = country) =>
  recommend(products, c, { ...answers, ...over }).top.map((e) => e.product.id);

test("estimate: yield, savings and payback of a worked example", () => {
  // 0.8 kWp × 1500 kWh × 0.69 (railing, south) = 828 kWh; 828 / 2500 is below the first ADAC point, so 51 % is used.
  const p = priced("p", 400);
  const e = estimate(p, p.offers.ES, country, answers);
  assert.equal(e.annualYieldKwh, 828);
  assert.equal(e.annualSavings, Math.round(828 * 0.51 * 0.25));
  assert.equal(e.paybackYears, 3.8); // 400 / 105.57
});

test("estimate: modules above 1.25 × the inverter add nothing", () => {
  const at = (wp: number) => {
    const p = amazon("a", wp);
    return estimate(p, p.offers.ES, country, answers).annualYieldKwh;
  };
  assert.ok(at(1000) > at(900));
  assert.equal(at(2000), at(1000));
});

test("estimate: Amazon offers never get a payback time", () => {
  const p = amazon("a", 800);
  assert.equal(estimate(p, p.offers.ES, country, answers).paybackYears, null);
});

test("recommend: never suggests kits above the country's legal limits", () => {
  const strong = { ...priced("strong", 300), inverterW: 801 };
  const large = { ...priced("large", 300), modulesWp: 2001 };
  assert.deepEqual(ids([strong, priced("ok", 300)]), ["ok"]);
  assert.deepEqual(ids([large, priced("ok", 300)], {}, { ...country, maxModulesWp: 2000 }), ["ok"]);
});

test("recommend: respects budget, battery, mounting and country", () => {
  assert.deepEqual(ids([priced("exact", 500), priced("over", 501)], { budget: 500 }), ["exact"]);
  const battery = { ...priced("battery", 500), batteryKwh: 1.6 };
  assert.deepEqual(ids([priced("plain", 300), battery], { wantsBattery: true }), ["battery"]);
  const ground = { ...priced("ground", 300), mounting: ["ground"] };
  assert.deepEqual(ids([ground, priced("no-mount", 400)]), ["no-mount"]);
  assert.deepEqual(ids([{ ...priced("elsewhere", 300), offers: {} }]), []);
});

test("recommend: shortest payback first", () => {
  assert.deepEqual(ids([priced("c", 700), priced("a", 300), priced("b", 500)]), ["a", "b", "c"]);
});
