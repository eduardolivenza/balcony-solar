# Decisions

Format: date · decision · why · alternatives considered. Add new entries at the bottom.

## 2026-12-01 · Niche: balcony solar
**Why:** expensive products (€400–3,000), growing demand in Europe, confused buyers (rules, wattage, batteries) where a quiz adds real value, fewer strong comparison sites than mattresses or hosting. Can also earn from installer leads later.
**Alternatives:** freelancer software (recurring commissions), espresso gear, 3D printers, mattresses (rejected: too competitive).

## 2026-12-01 · Honest "AI research tool", not "AI reviews"
**Why:** Google's scaled-content policy penalises mass AI review sites; the US FTC (2024) and EU consumer rules prohibit fake reviews, including AI reviews implying hands-on testing (unverified, from training; check the exact rules before launch). Our recommendations come from a transparent calculation plus specs.

## 2026-12-01 · Astro static site, no runtime AI
**Why:** best SEO (pre-rendered HTML), free hosting, nothing to run or pay for per visitor, which keeps it passive. The Claude API may be used at **build or authoring time** to draft summaries, always reviewed by a human.
**Alternatives:** Next.js (heavier, not needed yet).

## 2026-12-01 · Quiz runs client-side with deterministic maths
**Why:** results are instant and explainable, with no API cost. Logic is in `src/lib/estimate.ts`.
**Assumptions (unverified, from training):** orientation factors south 1.0 / east-west 0.8 / north 0.5; mounting factors railing and wall 0.75, ground and flat roof 0.95; self-consumption 60% without battery, 85% with; modules counted up to 1.25× inverter power.

## 2026-12-01 · TypeScript pinned to 6.x
**Why:** `astro check` (0.9.12) prints "does not currently support TypeScript 7.0" and exits. Revisit when Astro supports TS 7.

## 2026-12-01 · Markets: DE, AT, CH first
**Why:** large German-speaking balcony-solar market. Inverter limits in code (DE 800 W, AT 800 W, CH 600 W) are **unverified, from training**.
