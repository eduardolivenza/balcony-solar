// Unit tests for shareable quiz links. Run with `pnpm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { decodeAnswers, encodeAnswers } from "./share.ts";
import type { QuizAnswers } from "./estimate.ts";

const codes = ["DE", "AT", "ES"] as const;
const a: QuizAnswers = {
  country: "AT", orientation: "east-west", mounting: "wall", annualConsumptionKwh: 3100, budget: 650, wantsBattery: true,
};

test("round-trips answers through the fragment", () => {
  assert.deepEqual(decodeAnswers("#" + encodeAnswers(a), codes), a);
});

test("rejects unknown country, direction or mounting", () => {
  assert.equal(decodeAnswers("#c=CH&o=south&m=railing", codes), null);
  assert.equal(decodeAnswers("#c=DE&o=up&m=railing", codes), null);
  assert.equal(decodeAnswers("#c=DE&o=south&m=roof", codes), null);
  assert.equal(decodeAnswers("#results", codes), null);
});

test("clamps numbers to the slider ranges and fills defaults", () => {
  const d = decodeAnswers("#c=DE&o=south&m=railing&kwh=99999&b=-5", codes)!;
  assert.equal(d.annualConsumptionKwh, 8000);
  assert.equal(d.budget, 100);
  const e = decodeAnswers("c=DE&o=south&m=railing", codes)!;
  assert.equal(e.annualConsumptionKwh, 2500);
  assert.equal(e.budget, 800);
  assert.equal(e.wantsBattery, false);
});
