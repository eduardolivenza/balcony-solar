#!/usr/bin/env node
// Site checks without dependencies (Node 24+).
//
//   node scripts/check-site.mjs             Internal: every built page in dist/ has title,
//                                           description and canonical; every internal link,
//                                           #anchor and asset resolves; every sitemap URL exists.
//   node scripts/check-site.mjs --live URL  Live: every sitemap URL returns 200, unknown URL 404.
//   node scripts/check-site.mjs --external  External: links in dist/ and product URLs in
//                                           data/products/*.yaml respond (403/429 and TLS
//                                           certificate errors = warning).
//
// Exits 1 on any error, so CI fails.
import { readdir, readFile, stat } from "node:fs/promises";
import { join, posix } from "node:path";

const DIST = "dist";
const mode = process.argv[2] ?? "--internal";
const errors = [];
const warnings = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const exists = (p) => stat(p).then((s) => s.isFile(), () => false);

/** Map a site path like "/de/how-it-works/" to the file in dist/ that serves it. */
async function resolveFile(path) {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  const candidates = clean.endsWith("/")
    ? [join(DIST, clean, "index.html")]
    : [join(DIST, clean), join(DIST, clean, "index.html"), join(DIST, `${clean}.html`)];
  for (const c of candidates) if (await exists(c)) return c;
  return null;
}

/** Site path of an HTML file in dist/, e.g. dist/de/index.html -> /de/ */
const pagePath = (file) =>
  "/" + file.slice(DIST.length + 1).replace(/\\/g, "/").replace(/index\.html$/, "");

const attr = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const ids = (html) => new Set(attr(html, /\sid="([^"]+)"/g));
// Ignore <script> bodies: the quiz builds links at runtime from strings.
const stripScripts = (html) => html.replace(/<script\b[\s\S]*?<\/script>/g, "");

async function htmlFiles() {
  return (await walk(DIST)).filter((f) => f.endsWith(".html"));
}

async function checkInternal() {
  const files = await htmlFiles();
  if (files.length === 0) errors.push("No HTML files in dist/. Run `pnpm build` first.");
  const cache = new Map();
  const read = async (f) => {
    if (!cache.has(f)) cache.set(f, await readFile(f, "utf8"));
    return cache.get(f);
  };
  let links = 0;

  for (const file of files) {
    const html = stripScripts(await read(file));
    const here = pagePath(file);
    const isRedirect = /http-equiv="refresh"/.test(html);
    const is404 = file === join(DIST, "404.html");

    if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${here}: missing <title>`);
    // The redirect page and the 404 page are not indexed.
    if (!isRedirect && !is404) {
      if (!/<meta name="description" content="[^"]+"/.test(html))
        errors.push(`${here}: missing meta description`);
      if (!/<link rel="canonical"/.test(html)) errors.push(`${here}: missing canonical link`);
    }

    const refs = [
      ...attr(html, /\shref="([^"]*)"/g),
      ...attr(html, /\ssrc="([^"]*)"/g),
    ];
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref) || ref.startsWith("//")) continue;
      links++;
      const [pathPart, anchor] = ref.split("#");
      const target = pathPart === "" ? here : posix.resolve(posix.dirname(here + "x"), pathPart);
      const targetFile = pathPart === "" ? file : await resolveFile(target);
      if (!targetFile) {
        errors.push(`${here}: broken link "${ref}"`);
        continue;
      }
      if (anchor && targetFile.endsWith(".html") && !ids(await read(targetFile)).has(anchor)) {
        errors.push(`${here}: link "${ref}" points to a missing #${anchor}`);
      }
    }
  }

  // Every URL in the sitemap must be a built page.
  const sitemaps = (await walk(DIST)).filter((f) => /sitemap-\d+\.xml$/.test(f));
  if (sitemaps.length === 0) errors.push("No sitemap-*.xml in dist/");
  let sitemapUrls = 0;
  for (const sm of sitemaps) {
    for (const loc of attr(await readFile(sm, "utf8"), /<loc>([^<]+)<\/loc>/g)) {
      sitemapUrls++;
      if (!(await resolveFile(new URL(loc).pathname))) errors.push(`sitemap: ${loc} has no page`);
    }
  }
  console.log(`Checked ${files.length} pages, ${links} internal links, ${sitemapUrls} sitemap URLs.`);
}

async function fetchStatus(url, method = "HEAD") {
  const res = await fetch(url, {
    method,
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
    headers: { "user-agent": "Mozilla/5.0 (compatible; site-link-check)" },
  });
  return res.status;
}

async function checkLive(base) {
  if (!base) throw new Error("Usage: --live https://example.com");
  base = base.replace(/\/$/, "");
  const index = await fetch(`${base}/sitemap-index.xml`, { signal: AbortSignal.timeout(15000) });
  if (!index.ok) {
    errors.push(`${base}/sitemap-index.xml returned ${index.status}`);
    return;
  }
  const urls = [];
  for (const sm of attr(await index.text(), /<loc>([^<]+)<\/loc>/g)) {
    const res = await fetch(sm, { signal: AbortSignal.timeout(15000) });
    urls.push(...attr(await res.text(), /<loc>([^<]+)<\/loc>/g));
  }
  urls.push(`${base}/`);
  for (const url of urls) {
    const status = await fetchStatus(url, "GET").catch((e) => e.message);
    if (status !== 200) errors.push(`${url} returned ${status}`);
  }
  const missing = await fetchStatus(`${base}/this-page-does-not-exist-${Date.now()}`, "GET");
  if (missing !== 404) errors.push(`Unknown URL returned ${missing}, expected 404`);
  console.log(`Checked ${urls.length} live URLs on ${base}.`);
}

async function checkExternal() {
  const urls = new Map(); // url -> where it was found
  for (const file of await htmlFiles()) {
    const html = stripScripts(await readFile(file, "utf8"));
    for (const href of attr(html, /\shref="(https?:\/\/[^"]+)"/g)) {
      if (!href.includes("solarbalcon.com")) urls.set(href.replace(/&amp;/g, "&"), pagePath(file));
    }
  }
  const productDir = join("data", "products");
  for (const f of await readdir(productDir)) {
    const yaml = await readFile(join(productDir, f), "utf8");
    for (const url of attr(yaml, /url:\s*"?(https?:\/\/[^"\s#]+)/g)) urls.set(url, `data/products/${f}`);
  }

  const results = await Promise.all(
    [...urls].map(async ([url, where]) => {
      let status = await fetchStatus(url).catch((e) => e.message);
      // Some servers don't support HEAD.
      if (typeof status !== "number" || status === 405 || status >= 400)
        status = await fetchStatus(url, "GET").catch((e) => e.cause?.code ?? e.message);
      return { url, where, status };
    }),
  );
  for (const { url, where, status } of results) {
    if (status === 200) continue;
    const msg = `${status}  ${url}  (in ${where})`;
    // 403/429: shops often block bots. Certificate errors: browsers fetch missing
    // intermediate certificates, Node does not, so the page usually still works.
    if (status === 403 || status === 429 || /CERT|SIGNATURE|SELF_SIGNED/.test(String(status)))
      warnings.push(msg);
    else errors.push(msg);
  }
  console.log(`Checked ${urls.size} external URLs.`);
}

if (mode === "--live") await checkLive(process.argv[3]);
else if (mode === "--external") await checkExternal();
else await checkInternal();

for (const w of warnings) console.warn(`warning: ${w}`);
for (const e of errors) console.error(`error: ${e}`);
if (errors.length) {
  console.error(`\n${errors.length} error(s).`);
  process.exit(1);
}
console.log("OK");
