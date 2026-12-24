import { test } from "node:test";
import assert from "node:assert/strict";
import { indexedLocales } from "./market.ts";
import { firstFit } from "./snippet.ts";

test("firstFit takes the first wording within the limit, else the last", () => {
  assert.equal(firstFit(5, ["too long", "fits", "x"]), "fits");
  assert.equal(firstFit(2, ["too long", "long"]), "long");
});

test("kit and city pages are indexed only in languages of their market", () => {
  assert.deepEqual(indexedLocales(["ES"]), ["en", "es"]);
  assert.deepEqual(indexedLocales(["AT"]), ["de", "en"]);
  assert.deepEqual(indexedLocales(["DE", "ES"]), ["de", "en", "es"]);
});
