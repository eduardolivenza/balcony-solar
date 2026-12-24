import { expect, expectNoSideScroll, sitemapPaths, test } from "./fixtures";
import { countryCodes } from "../src/lib/country";
import { defaultCountry, locales } from "../src/i18n/locales";

/** Tracking tag per Amazon shop (data/affiliate-merchants.yaml). */
const tags: Record<string, string> = { "www.amazon.es": "solarbalcon-21", "www.amazon.de": "solarbalcon01-21" };

for (const locale of locales) {
  test(`quiz (${locale}): results with correct shop links and a shareable URL`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    await page.locator("#quiz button[type=submit]").click();
    const cards = page.locator("#results article.card");
    await expect(cards.first()).toBeVisible();
    expect(new URLSearchParams(new URL(page.url()).hash.slice(1)).get("c")).toBe(defaultCountry[locale]);

    let amazon = 0;
    for (const card of await cards.all()) {
      const cta = card.locator("a.cta");
      await expect(cta).toHaveAttribute("rel", "sponsored nofollow noopener");
      const url = new URL((await cta.getAttribute("href"))!);
      if (!url.host.includes("amazon.")) continue;
      amazon++;
      expect(url.searchParams.get("tag")).toBe(tags[url.host]);
      // Amazon policy: no price without its API.
      await expect(card.locator(".stat").first().locator("dd")).not.toContainText(/\d|€/);
    }
    expect(amazon, "Amazon kits in the default results").toBeGreaterThan(0);
    await expectNoSideScroll(page);
  });
}

for (const code of countryCodes) {
  test(`quiz: ${code} has results with and without a battery`, async ({ page }) => {
    for (const bat of [0, 1]) {
      await page.goto("about:blank"); // a hash change alone would not reload the page
      await page.goto(`/en/#c=${code}&o=south&m=railing&kwh=2500&b=5000&bat=${bat}`);
      await expect(page.locator("#results article.card").first()).toBeVisible();
    }
  });
}

test("shared link fills in the form", async ({ page }) => {
  await page.goto("/de/#c=AT&o=east-west&m=wall&kwh=3100&b=650&bat=1");
  await expect(page.locator('input[name="country"][value="AT"]')).toBeChecked();
  await expect(page.locator('input[name="orientation"][value="east-west"]')).toBeChecked();
  await expect(page.locator('input[name="mounting"][value="wall"]')).toBeChecked();
  await expect(page.locator('input[name="battery"]')).toBeChecked();
  await expect(page.locator("#consumption-out")).toHaveText("3.100 kWh");
  await expect(page.locator("#budget-out")).toContainText("650");
  await expect(page.locator("#results")).not.toBeEmpty();
});

test("link with only a country preselects it without showing results", async ({ page }) => {
  await page.goto("/de/#c=AT");
  await expect(page.locator('input[name="country"][value="AT"]')).toBeChecked();
  await expect(page.locator("#results")).toBeEmpty();
});

test("battery calculator reacts to its inputs", async ({ page }) => {
  await page.goto("/de/guides/battery/");
  const out = (k: string) => page.locator(`.bcalc [data-out="${k}"]`);
  const before = await out("prod0").textContent();
  expect(before).toMatch(/^\d+ kWh$/);
  await expect(out("verdict")).toContainText("€");

  const price = page.locator('.bcalc [name="price"]');
  const germanPrice = await price.inputValue();
  await page.locator('.bcalc [name="country"]').selectOption("ES");
  expect(await price.inputValue()).not.toBe(germanPrice);
  await expect(out("prod0")).not.toHaveText(before!);
  await expect(out("quiz")).toHaveAttribute("href", /^\/de\/#c=ES&/);
});

test("embeddable calculator updates and hands its answers to the quiz", async ({ page }) => {
  await page.goto("/en/embed/");
  const south = await page.locator("#yield").textContent();
  expect(south).toMatch(/^\d+ kWh$/);
  await page.locator('[name="orientation"]').selectOption("north");
  await expect(page.locator("#yield")).not.toHaveText(south!);
  await expect(page.locator("#cta")).toHaveAttribute("href", /#c=DE&o=north&m=railing&kwh=2500/);
});

for (const [browser, target] of [["es-ES", "/es/"], ["en-GB", "/en/"], ["fr-FR", "/de/"]] as const) {
  test.describe(`browser language ${browser}`, () => {
    test.use({ locale: browser });
    test(`"/" opens ${target}`, async ({ page }) => {
      await page.goto("/");
      await page.waitForURL(`**${target}`);
    });
  });
}

for (const locale of locales) {
  test(`pages fit a phone screen (${locale})`, async ({ page }) => {
    // Kit and city pages are generated from one template each: a few of them are enough.
    const seen = new Map<string, number>();
    const paths = sitemapPaths().filter((path) => {
      if (!path.startsWith(`/${locale}/`)) return false;
      const template = /\/(kit|yield)\/./.exec(path)?.[1];
      if (!template) return true;
      seen.set(template, (seen.get(template) ?? 0) + 1);
      return seen.get(template)! <= 3;
    });
    expect(paths.length).toBeGreaterThan(10);
    for (const path of paths) {
      await test.step(path, async () => {
        await page.goto(path);
        await expectNoSideScroll(page);
      });
    }
  });
}

test("kit comparison shows price, payback and shop link on a phone", async ({ page }) => {
  await page.goto("/es/kits/spain/");
  const rows = page.locator(".table-wrap tbody tr");
  expect(await rows.count()).toBeGreaterThan(5);
  for (const cell of await rows.first().locator("td").all()) {
    const box = (await cell.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  await expect(rows.first().locator("a.shop-btn")).toHaveAttribute("rel", "sponsored nofollow noopener");
});

test("every guide ends with kits for its country", async ({ page }) => {
  for (const path of sitemapPaths().filter((p) => p.includes("/guides/"))) {
    await test.step(path, async () => {
      await page.goto(path);
      const links = page.locator(".guide-kits a.shop-btn");
      expect(await links.count()).toBeGreaterThan(0);
      for (const link of await links.all()) await expect(link).toHaveAttribute("rel", "sponsored nofollow noopener");
    });
  }
});

test("pages for another market are noindex and not in the sitemap", async ({ page }) => {
  await page.goto("/de/yield/sevilla/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await page.goto("/es/yield/sevilla/");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('link[hreflang="de"]')).toHaveCount(0);
  await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute("href", /\/en\/yield\/sevilla\/$/);
  expect(sitemapPaths()).not.toContain("/de/yield/sevilla/");
  expect(sitemapPaths()).toContain("/es/yield/sevilla/");
});
