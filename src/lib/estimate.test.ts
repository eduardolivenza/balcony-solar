// Unit tests for the estimate maths. Run with `pnpm test` (node --test, Node 24 strips types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { SELF_USE_POINTS, recommend, selfUseShare, yieldFactor, type QuizAnswers } from "./estimate.ts";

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
