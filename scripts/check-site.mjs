#!/usr/bin/env node
// Site checks without dependencies (Node 24+).
//
//   node scripts/check-site.mjs             Internal: every built page in dist/ has title,
//                                           description and canonical; every internal link,
//                                           #anchor and asset resolves; every sitemap URL exists.
//   node scripts/check-site.mjs --live URL  Live: every page in the local build's sitemap (dist/,
//                                           if built) and the live sitemap returns 200 (no cache,
//                                           retried), unknown URL 404.
//   node scripts/check-site.mjs --external  External: links in dist/ and product URLs in
//                                           data/products/*.yaml respond. Max 8 hosts at once,
//                                           one request per host; timeouts and 5xx retried.
//                                           Dead (404/410, other 4xx, unknown host) = error;
//                                           blocked (403/429), still down after retries (5xx,
//                                           timeout) and TLS certificate errors = warning.
//
// Exits 1 on any error, so CI fails.
import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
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
  const noindexPages = new Set();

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
      // Share image (src/lib/og.ts): absolute URL on this site, built into dist/og/.
      const og = /<meta property="og:image" content="([^"]+)"/.exec(html)?.[1];
      const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
      if (noindex) noindexPages.add(here);
      else {
        // Longer ones are cut in search results (src/lib/snippet.ts).
        const text = (re) => re.exec(html)[1].replace(/&(#\d+|\w+);/g, "x");
        const title = /<title>[^<]+/.test(html) ? text(/<title>([^<]+)/) : "";
        const desc = /<meta name="description" content="[^"]+"/.test(html) ? text(/<meta name="description" content="([^"]+)"/) : "";
        if (title.length > 60) errors.push(`${here}: title has ${title.length} characters (max 60)`);
        if (desc.length > 160) errors.push(`${here}: description has ${desc.length} characters (max 160)`);
      }
      if (!og && !noindex) errors.push(`${here}: missing og:image`);
      else if (og && !existsSync(join(DIST, new URL(og).pathname))) errors.push(`${here}: og:image ${og} is not in dist/`);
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
      // "#c=AT" etc. are quiz answers read by the page script (src/lib/share.ts), not element ids.
      const isAnswers = anchor?.includes("=");
      if (anchor && !isAnswers && targetFile.endsWith(".html") && !ids(await read(targetFile)).has(anchor)) {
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
      if (noindexPages.has(new URL(loc).pathname)) errors.push(`sitemap: ${loc} is noindex`);
    }
  }
  console.log(`Checked ${files.length} pages, ${links} internal links, ${sitemapUrls} sitemap URLs.`);
}

async function fetchStatus(url, method = "HEAD", extraHeaders = {}) {
  const res = await fetch(url, {
    method,
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
    headers: { "user-agent": "Mozilla/5.0 (compatible; site-link-check)", ...extraHeaders },
  });
  return res.status;
}

const NO_CACHE = { "cache-control": "no-cache", pragma: "no-cache" };

/** Adds a unique query parameter so CDN and browser caches can't serve a stale copy. */
const fresh = (url) => `${url}${url.includes("?") ? "&" : "?"}nocache=${Date.now()}`;

/** <loc> entries of a sitemap index and its sitemaps, fetched live without caches. */
async function liveSitemapUrls(base) {
  const get = (url) => fetch(fresh(url), { signal: AbortSignal.timeout(15000), headers: NO_CACHE });
  const index = await get(`${base}/sitemap-index.xml`);
  if (!index.ok) {
    errors.push(`${base}/sitemap-index.xml returned ${index.status}`);
    return [];
  }
  const urls = [];
  for (const sm of attr(await index.text(), /<loc>([^<]+)<\/loc>/g)) {
    const res = await get(sm);
    if (!res.ok) errors.push(`${sm} returned ${res.status}`);
    else urls.push(...attr(await res.text(), /<loc>([^<]+)<\/loc>/g));
  }
  return urls;
}

/** Page paths from the local build's sitemap (dist/), if there is one. */
async function localSitemapPaths() {
  const files = await walk(DIST).catch(() => []);
  const paths = [];
  for (const f of files.filter((f) => /sitemap-\d+\.xml$/.test(f))) {
    paths.push(...attr(await readFile(f, "utf8"), /<loc>([^<]+)<\/loc>/g).map((loc) => new URL(loc).pathname));
  }
  return paths;
}

/** GET status, retried a few times so a page that is still propagating isn't a false alarm. */
async function liveStatus(url, expected, tries = 4, delayMs = 5000) {
  let status;
  for (let i = 0; i < tries; i++) {
    status = await fetchStatus(fresh(url), "GET", NO_CACHE).catch((e) => e.message);
    if (status === expected) return status;
    if (i < tries - 1) await new Promise((r) => setTimeout(r, delayMs));
  }
  return status;
}

async function checkLive(base) {
  if (!base) throw new Error("Usage: --live https://example.com");
  base = base.replace(/\/$/, "");
  // The local build (in CI: the build that was just deployed) is the source of truth for
  // which pages must exist; the live sitemap may still be cached right after a deploy.
  const local = (await localSitemapPaths()).map((p) => base + p);
  const live = await liveSitemapUrls(base);
  const urls = [...new Set([...local, ...live, `${base}/`])];
  for (const url of urls) {
    const status = await liveStatus(url, 200);
    if (status !== 200) errors.push(`${url} returned ${status}`);
  }
  const missing = await liveStatus(`${base}/this-page-does-not-exist-${Date.now()}`, 404, 1);
  if (missing !== 404) errors.push(`Unknown URL returned ${missing}, expected 404`);
  console.log(
    `Checked ${urls.length} live URLs on ${base} (${local.length} from the local build, ${live.length} from the live sitemap).`,
  );
}

const EXTERNAL_HOSTS_AT_ONCE = 8;
const EXTERNAL_RETRY_DELAYS_MS = [5000, 15000];

/** HEAD, then GET if HEAD isn't supported or fails. A number, or an error code like ENOTFOUND. */
async function probe(url) {
  const status = await fetchStatus(url).catch((e) => e.cause?.code ?? e.cause?.name ?? e.name);
  if (typeof status === "number" && status < 400 && status !== 405) return status;
  return fetchStatus(url, "GET").catch((e) => e.cause?.code ?? e.cause?.name ?? e.name);
}

/** Worth asking again: server errors and network failures other than an unknown host. */
const isTransient = (status) =>
  typeof status === "number" ? status >= 500 : !/ENOTFOUND|CERT|SIGNATURE|SELF_SIGNED/.test(status);

/** The link is really broken: page gone, other client errors, or the host doesn't exist.
 *  403/429 (bot blocking), 5xx and timeouts that outlast the retries, and TLS certificate
 *  errors (browsers fetch missing intermediates, Node doesn't) are only warnings. */
const isDead = (status) =>
  typeof status === "number" ? status >= 400 && status < 500 && status !== 403 && status !== 429 : status === "ENOTFOUND";

async function externalStatus(url) {
  let status = await probe(url);
  for (const delay of EXTERNAL_RETRY_DELAYS_MS) {
    if (!isTransient(status)) break;
    await new Promise((r) => setTimeout(r, delay));
    status = await probe(url);
  }
  return status;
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

  // One host at a time per worker, so a server never gets a burst of parallel requests
  // (government sites drop or 503 those from CI runners).
  const byHost = new Map();
  for (const [url, where] of urls) {
    const host = new URL(url).host;
    if (!byHost.has(host)) byHost.set(host, []);
    byHost.get(host).push({ url, where });
  }
  const queue = [...byHost.values()];
  const results = [];
  const worker = async () => {
    for (let group; (group = queue.shift()); )
      for (const { url, where } of group) results.push({ url, where, status: await externalStatus(url) });
  };
  await Promise.all(Array.from({ length: EXTERNAL_HOSTS_AT_ONCE }, worker));

  for (const { url, where, status } of results) {
    if (typeof status === "number" && status >= 200 && status < 300) continue;
    const msg = `${status}  ${url}  (in ${where})`;
    if (isDead(status)) errors.push(msg);
    else warnings.push(msg);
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
