import { test } from "node:test";
import assert from "node:assert/strict";
import { trackedUrl, type Merchant, type Network } from "./affiliate.ts";

const url = "https://shop.example/products/kit?variant=1&x=ä";
const net = (joined: boolean): Network => ({ id: "awin", name: "Awin", joined, privacyUrl: "https://n.example/privacy" });
const merchant = (deeplink?: string): Merchant => ({ id: "shop", name: "Shop", network: "awin", deeplink });

test("inserts the URL-encoded product URL into the template", () => {
  const out = trackedUrl(url, merchant("https://track.example/c?m=1&p=2&ued={url}"), net(true));
  assert.equal(out, `https://track.example/c?m=1&p=2&ued=${encodeURIComponent(url)}`);
  assert.equal(new URL(out).searchParams.get("ued"), url);
});

test("keeps the plain URL until the merchant and network are ready", () => {
  assert.equal(trackedUrl(url, undefined, undefined), url);
  assert.equal(trackedUrl(url, merchant(undefined), net(true)), url);
  assert.equal(trackedUrl(url, merchant("https://t.example/?u={url}"), net(false)), url);
});

test("adds query parameters (Amazon tag), replacing an existing one", () => {
  const amazon: Merchant = { id: "amazon-es", name: "Amazon.es", network: "amazon-es", params: { tag: "mytag-21" } };
  const n: Network = { id: "amazon-es", name: "Amazon", joined: true, privacyUrl: "https://n.example/p" };
  assert.equal(trackedUrl("https://www.amazon.es/dp/B000000000", amazon, n), "https://www.amazon.es/dp/B000000000?tag=mytag-21");
  assert.equal(
    trackedUrl("https://www.amazon.es/dp/B000000000?th=1&tag=other-21", amazon, n),
    "https://www.amazon.es/dp/B000000000?th=1&tag=mytag-21",
  );
  assert.equal(trackedUrl("https://www.amazon.es/dp/B000000000", amazon, { ...n, joined: false }), "https://www.amazon.es/dp/B000000000");
});
