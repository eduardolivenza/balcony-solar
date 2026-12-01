---
name: write-guide-page
description: Create an SEO guide, comparison or rules page for the Balcony Solar Guide (e.g. "balcony solar rules in Germany", "best kit with battery", "east-facing balcony"). Use whenever writing new content pages.
---

# Write a guide page

## Before writing

1. Check `docs/PROGRESS.md` for pages already planned or done, to avoid duplicates.
2. Pick **one search question** the page answers (e.g. "Do I need a battery for balcony solar?"). Aim for a narrow, specific question rather than a broad topic.
3. Collect facts from **sources you actually read this session** (regulator, grid operator, manufacturer pages). Anything you can't verify gets "— unverified" in a code comment and is softened in the text ("typically", "check with your grid operator"), or is left out.

## Page format

- File: `src/pages/<slug>.astro` (or `src/pages/guides/<slug>.astro` once there are several), wrapped in `Base` from `src/layouts/Base.astro` with a specific `title` (≤ 60 chars) and `description` (≤ 155 chars).
- Structure: the direct answer in the first paragraph, then details with `h2` sections, then a link to the quiz (`/`) as the call to action.
- Product mentions must use data from `src/data/products.ts`, not new numbers in the text.
- Affiliate links: `rel="sponsored nofollow noopener"`.
- End with a "Sources" list linking what you used, plus a "last updated" date.

## Honesty rules (non-negotiable)

- Never claim hands-on testing or personal experience.
- If AI helped draft the text, the page is covered by `/disclosure`. Don't present it as an expert's personal review.
- Payback and yield numbers come from `src/lib/estimate.ts` assumptions and are labelled as estimates.

## After writing

1. Link the page from the header or a guides index if relevant.
2. `pnpm check` and `pnpm build`.
3. Add the page to `docs/PROGRESS.md`.
