---
name: recheck-products
description: Recheck every product in data/products/ against its shop and source pages (stock, specs, specialist prices, dead links), update the YAML files and open a pull request with a report. Use for the weekly scheduled recheck, or when asked to "recheck products", "check prices" or "verify the catalogue".
---

# Weekly product recheck

Goal: the catalogue only shows kits that still exist, are in stock, and match their listing. Changes go to a **pull request, never to `main`**, and you **never merge** it: the user reviews and merges.

Read first: `CLAUDE.md` (hard rules), the `add-product` skill (schema and rules for product files), `docs/AFFILIATE-PROGRAMS.md` (Amazon rules).

## Running commands on this machine

The repo lives in WSL. From the Windows desktop app, run shell commands as
`wsl.exe -d Ubuntu-20.04 bash -ic 'cd ~/repositories/localServer/balcony-solar && <command>'`
(`-i` loads nvm and pnpm; git and `gh` are set up inside WSL). Edit files through the UNC path as usual.

## 1. Start clean

1. `git fetch origin`, then `git switch -c chore/recheck-YYYY-MM-DD origin/main` (today's date). If the working tree has uncommitted changes, stop and report; don't stash or discard someone's work.
2. If an open PR from an earlier recheck still exists (`gh pr list --search "head:chore/recheck-"`), mention it in the report; don't touch it.
3. `pnpm install --frozen-lockfile`, then `pnpm recheck:list` for the checklist: every product, its specs, every offer (country, shop, URL, specialist price and age) and every source URL from the YAML comments.

## 2. Check every offer

Read pages in the **built-in browser** (`mcp__Claude_Browser__*`), not curl: Amazon and several shops block plain downloads. Prefer `get_page_text` or a small `javascript_tool` extraction (title, `#availability`, bullets, "Lieferumfang" / "Componentes incluidos", tech table) over screenshots.

- **Amazon country:** stock depends on the delivery address. Set it with "Liefern nach" / "Enviar a" before checking: amazon.de with postcode `10115` for DE offers, then the country list "Österreich" for AT offers; amazon.es with postcode `28001` for ES. Not signed in; never sign in or touch an account.
- **Amazon geo-redirect:** this PC is in Spain, and amazon.de sends visitors from Spain to an amazon.es search (URL `amazon.es/s?k=…&ar_su=…&linkCode=gt3`). Setting the delivery country first avoids it. If a listing still lands on such a search page, open the plain listing URL with `?creatorsDisableRedirect=true` added (only for reading; never put that parameter in the YAML). If that also fails, mark the offer **"not checked: redirected"**, never "unavailable".
- **Per offer, record:**
  - Available? (in stock / "Derzeit nicht verfügbar" / "No disponible" / page gone / redirected to another product)
  - Specs still match the YAML: modules Wp, inverter W, battery kWh, included mounting. Same seller as noted in the comment (Amazon).
  - **Specialist offers only:** current price in the country's currency. **Never record an Amazon price** anywhere (YAML, report, PR, commit): Amazon forbids showing prices without its API and needs consent for price tracking.
- **Source URLs** (manufacturer pages, datasheets): still reachable? Only note changes; don't re-research.
- If a page can't be read (blocked, CAPTCHA, timeout), mark it **"not checked"** with the reason. Never guess, never fill in from memory, never solve a CAPTCHA. Don't retry more than twice.

## 3. Apply changes (only with evidence read this run)

| Finding | Action |
|---|---|
| Specialist price changed | Update `price` and `priceCheckedAt` (today). |
| Specialist price unchanged | Update `priceCheckedAt` only. |
| Amazon offer still in stock, specs match | Update the "checked YYYY-MM-DD" date in the YAML comment. |
| Out of stock / gone in one country | Remove that country's offer. If no offers remain, delete the product file and add a row to "Not included" in `docs/RESEARCH.md` (listing, date, reason). |
| Specs differ from the YAML | Don't edit the specs silently: if the listing is now clearly a different kit, remove the offer (as above) and list it in "Not included" with both values. Report it. |
| Source URL dead | Note it in the YAML comment ("unreachable on YYYY-MM-DD") and in the report. |
| Cannot read the page | Change nothing for that offer; report "not checked". |

Keep comments, quoting and block-list style as they are (see `add-product`). Don't add new products in this run; list promising finds in the report instead.

## 4. Verify

`pnpm check` (0 errors), `pnpm build`, `pnpm test`, `pnpm test:e2e`. If anything fails, fix only what your edits broke; otherwise stop and report.

## 5. Report and pull request

1. Add a short entry to `docs/PROGRESS.md` (`### YYYY-MM-DD: weekly product recheck`) and update the "Real product data" row if counts changed.
2. If any file changed: commit on the branch (message `Weekly product recheck YYYY-MM-DD`, ending with the Co-Authored-By line from the session's attribution reminder, if any), push, and open a PR to `main`. Write the body to a file and pass it with `--body-file` (backticks in an inline body get executed by bash). Body: a table of every offer (product, country, result: ok / price changed old → new / removed / specs differ / not checked + reason), then removed products, dead sources and suggestions.
3. If nothing changed: don't commit or open a PR; report "all N offers OK" plus anything not checked.
4. Never merge, never push to `main`, never enable auto-merge.

## 6. Clean up

Switch back to `main` (`git switch main`) only if the tree is clean. The Amazon delivery address in the browser doesn't need resetting (no account is used), but say in the report which country each Amazon store was set to last.
