# Portfolio V3 — Change Log

This build combines Claude V2's storybook/doodle visual direction with the current portfolio's professional content.

## Included

- Preserved the V2 storybook layout, SVG doodles, chapter navigation, intro curtain, timeline, project filters, theme toggle and Framer Motion transitions.
- Restored user-approved career metrics: ~20% software cost savings, 100+ licences reclaimed, 2M+ installation rows, 80% fewer incorrect installs, zero audit penalties, 350+ users, 200+ systems and 30% less downtime.
- Wipro role title is `System Administrator - Technical Support` (no L1 suffix).
- Added HackSquad Top 10, Hacktoberfest, Google Generative AI course and Google IT Support achievements.
- Kept Gurgaon as the location.
- Restored professional/internal work at a high level and grouped older learning projects under the `Extras` category.
- Kept Google Analytics `G-X8RZHDZWFL` and SEO/Open Graph metadata.
- Added a lightweight connected-particle canvas background. It is tsParticles-inspired, not the tsParticles library; this avoids adding install weight to the Termux workflow.
- Kept all editable portfolio content in JSON files under `src/data/`.
- Improved JSON parse diagnostics to include line/column information.
- Project cards number the visible filtered list, so hidden/reordered items do not leave gaps.
- Resume is generated on demand in the browser with dynamically imported jsPDF. It is intended to fit one A4 page and does not require a PDF in `public/`.
- Resume generation errors are displayed in the UI rather than opening a stale/missing static PDF.

## Validation performed in this environment

- `npm run check` — PASS.
- `npm run projects -- yoe` — PASS; 47 months = 3 yrs 11 mos as of Nov 2026.
- `node --check scripts/manage.mjs` — PASS.
- TypeScript/TSX syntax transpilation across 20 source files — PASS.

## Not verified here

`npm ci`, `npm run typecheck` and `npm run build` could not be completed because npm dependency installation timed out in this environment. Run these commands in Termux or let GitHub Actions run them before promoting V3 to the production Pages site. Do not treat the deployment as build-verified until the workflow passes.

## Mobile intro viewport patch
- Constrained the opening curtain to the viewport width and dynamic/small viewport height.
- Added responsive clamped intro typography, safe-area-aware skip hint spacing, and clipping for the decorative wave.
- Prevented intro decorative overflow from expanding narrow mobile layouts.

## Resume & Vercel follow-up

- Resume CTA now generates a fresh PDF, automatically downloads it, and opens an in-page PDF preview in a styled modal from the same click.
- Added a second Save PDF action and Open PDF fallback inside the preview.
- Download names now include an India Standard Time timestamp: `Vaibhav Kasaudhan - YYYY-MM-DD HH-mm-ss.pdf`.
- Resume typography scales up to use the A4 page more effectively while retaining the one-page overflow guard.
- Added Microland licence reharvesting, Adobe/AutoCAD renewal, and successful 500+ Adobe user SKU migration achievements to resume-enabled experience bullets.
- Vercel preview project: `mr-vabs-inkfolio`; use the `portfolio-v3` branch so GitHub Pages `main` stays unchanged.
