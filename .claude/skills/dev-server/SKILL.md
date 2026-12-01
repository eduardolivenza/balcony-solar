---
name: dev-server
description: Start, stop, check and build the Balcony Solar Guide Astro site. Use when asked to run, preview, build or type-check the site, or to confirm a change works.
---

# Dev server and build

Run all commands from the project root (`balcony-solar/`).

| Task | Command |
|---|---|
| Start dev server | `pnpm dev` (add `--host` to expose on the network) |
| Status / logs / stop | `pnpm astro dev status` · `pnpm astro dev logs` · `pnpm astro dev stop` |
| Type-check | `pnpm check` (must show 0 errors) |
| Production build | `pnpm build`, output in `dist/` |
| Preview build | `pnpm preview` |

Notes:
- Astro 7's `astro dev` runs the server in the background and the command exits right away. That's expected. Confirm with `curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/` (expect `200`).
- Default URL: http://localhost:4321. Under WSL, other devices need Windows port forwarding.
- If `pnpm check` complains about TypeScript 7: TS must stay on 6.x (see `docs/DECISIONS.md`).

After any code change, run `pnpm check` and `pnpm build` before saying it works.
