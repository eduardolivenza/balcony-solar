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
| Production build | `pnpm build` (runs `astro build --force`: re-validates all YAML data, no cache), output in `dist/` |
| Preview build | `pnpm preview` |

Notes:
- Astro 7's `astro dev` runs the server in the background and the command exits right away. That's expected. Confirm with `curl -s -o /dev/null -w "%{http_code}" http://localhost:4321/` (expect `200`).
- Default URL: http://localhost:4321. Under WSL, other devices need Windows port forwarding.
- If `pnpm check` complains about TypeScript 7: TS must stay on 6.x (see `docs/DECISIONS.md`).

- **Data changes and a running dev server:** the dev server caches content. If pages return 500 or show old data, check `pnpm astro dev logs` (or `.astro/dev.log`), then `pnpm astro dev stop` and start again. A YAML validation error stops the server from starting, and the reason is only in `.astro/dev.log`.

After any code or data change, run `pnpm check` and `pnpm build` (no cache) before saying it works, and confirm `curl` returns 200 for `/de/` if the dev server is running.
