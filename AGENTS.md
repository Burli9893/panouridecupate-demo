# AGENTS.md — Panouri Decupate Demo (`panouridecupate-demo`)

- Stack: React 18 + Vite 5 + TypeScript + Tailwind CSS + `@fontsource-variable/*` fonts.
- Data: All **282 CNC models** harvested from `panouridecupate.ro/modele.html` stored as optimized WebP thumbnails (`public/images/models/model-001.webp` .. `model-282.webp`) + indexed in `src/data/modelsCatalog.json`.
- Documentation: always read `SITE_BLUEPRINT.md` before updating or promoting to production.
- Quality gate:
  - `npm run typecheck && npm run build`
  - `impeccable detect --json src/` must print `[]`.
