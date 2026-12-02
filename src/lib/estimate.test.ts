// Unit tests for the estimate maths. Run with `pnpm test` (node --test, Node 24 strips types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { SELF_USE_POINTS, selfUseShare } from "./estimate.ts";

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
