# Vaibhav Kasaudhan — Portfolio V3

A story-style, doodle-filled portfolio (React + Vite + Tailwind + Framer Motion) where **all content lives in JSON files**.
You edit text, not code.

![How updates flow](assets/data-flow.svg)

## V3 highlights

This combines the V2 storybook design with the current professional profile and restored achievements/metrics. The Wipro title does not include an L1 suffix. Google Analytics is retained. Older learning projects live under the `Extras` category. A lightweight connected-particle canvas is used instead of importing the full tsParticles library, keeping the Android/Termux install small.

See `V3-CHANGELOG.md` for the exact changes and validation status.

## Where to edit what

| I want to change…                                   | Edit this file                  |
| --------------------------------------------------- | ------------------------------- |
| Name, bio, tagline, typing roles, links, chapter titles, open-to-work badge, resume summary | `src/data/profile.json`    |
| Jobs, bullets, numbers (metrics), tech used         | `src/data/experience.json`      |
| Degrees / schools                                   | `src/data/education.json`       |
| Skills and skill groups                             | `src/data/skills.json`          |
| Projects (add / remove / reorder / hide)            | `src/data/projects.json`        |
| Certificates, badges, milestones                    | `src/data/achievements.json`    |

You never touch anything in `src/components/`.

## Things that update themselves

* **Years of experience** — worked out from the dates in `experience.json` (overlaps and gaps are handled). Use `{{yoe}}` (→ `3+`), `{{yoeYears}}` (→ `3`) or `{{yoeExact}}` (→ `3 yrs 11 mos`) in any text. Preview with `npm run projects -- yoe`.
  Prefer a fixed start date instead? In `profile.json` set `"yoe": { "mode": "since", "since": "2022-11" }`. Freelance months: `"bonusMonths": 6`.
* **Job durations** ("2 yrs 8 mos") and the pulsing **NOW** badge — from `start` / `end: null`.
* **Hero numbers** (years, projects, teams) — counted from your data.
* **Resume PDF** — generated in the visitor's browser *at the moment they click Download*, from the same JSON files. It is a single-page A4 PDF with selectable ATS-friendly text and clickable contact links. No PDF needs to be stored in `public/`; `jspdf` loads only after the visitor clicks.
* **"Last updated" date** in the footer — stamped on every deploy.

## Projects: add / remove / update / reorder / hide / unhide

Each project is one block in `projects.json`:

```json
{
  "id": "my-app",              // unique, no spaces
  "order": 30,                 // lower = earlier. No order? it stays in file position, after numbered ones
  "title": "My App",
  "category": "Frontend",      // creates the filter chips automatically
  "summary": "One or two sentences.",
  "why": "Optional: why you built it",
  "repo": "https://github.com/Mr-vabs/my-app",   // optional
  "live": "https://example.com",                  // optional
  "tags": ["React", "Tailwind"],
  "featured": true,            // optional ★ badge
  "hidden": true,              // optional: remove this line to un-hide
  "resume": true,              // optional: also list on the PDF resume
  "badge": "Hands-on lab"      // optional note shown when there are no links
}
```

Or skip the typing — use the helper (great on a phone):

```bash
npm run projects -- list
npm run projects -- add                 # asks questions, inserts the block for you
npm run projects -- hide fitness-website
npm run projects -- show fitness-website
npm run projects -- move random-anime 2
npm run projects -- remove old-demo
npm run projects -- check               # pings every live/repo link, finds dead ones
```

Older learning projects are grouped under the **Experiments** category so the main portfolio stays focused. They remain available through the category filter and “Show all” control; remove or hide them whenever you like.

## Experience, skills, achievements

* **Experience bullets**: a plain string, or `{ "text": "…", "resume": false }` to show on the website but keep off the PDF. Start a bullet with `Label: ` and the label turns bold.
* **metrics**: `{ "value": "~20%", "label": "software cost saved" }` — the number counts up when scrolled into view.
* **Current job**: `"end": null`. Dates are `"YYYY-MM"`.
* **Skills**: a string, or `{ "name": "Python", "top": true }` for the yellow highlight; add `"hidden": true` to hide. Hide a whole group the same way.
* **Achievements**: add `"date": "2021-10"` + `"onTimeline": true` to also place one on The Journey timeline.
* Hide any job / school / achievement with `"hidden": true` (a hidden job still counts toward your years of experience).

## Editing from Termux (phone)

```bash
pkg update && pkg install git nodejs-lts gh nano
gh auth login                                  # once
git clone https://github.com/Mr-vabs/Mr-vabs.github.io.git && cd Mr-vabs.github.io

nano src/data/experience.json                  # or: npm run projects -- add
npm run check                                  # needs: npm install (once). catches JSON typos
git add -A && git commit -m "update content" && git push
```

* GitHub Actions builds and publishes in about 2 minutes — **you don't need to build on the phone**. The workflow also runs the same validation, so a typo stops the deploy instead of breaking the site.
* `npm install` is only needed for `npm run check` / `npm run projects` / local preview (`npm run dev`). If it complains about esbuild on Android, skip it and rely on GitHub Actions, or edit JSON on github.com in your mobile browser.
* In nano: `Ctrl`+`O` Enter saves, `Ctrl`+`X` exits. Use the extra-keys row for `"` `{` `}` `[` `]`.

## Look & feel

* Colours: the `:root` / `.dark` blocks at the top of `src/index.css`.
* Story chapters, titles & subtitles: `chapters` in `profile.json`. Opening curtain text: `intro`; turn it off with `"showIntro": false`.
* Newest-first vs oldest-first timeline: `"journeyOrder"`. How many projects show before "Show all": `"projectsInitial"`.
* Animations respect the visitor's "reduce motion" setting.
* A small dependency-free canvas particle field adds subtle connected dots in the background. It is tsParticles-inspired rather than the full tsParticles package, keeping install size and Android/Termux friction low.
* Google Analytics (`G-X8RZHDZWFL`) and SEO/Open Graph metadata are retained in `index.html`.
* A small dependency-free canvas particle field adds subtle connected dots in the background. It is intentionally tsParticles-inspired rather than the full tsParticles package, keeping install size and Android/Termux friction low.
* Google Analytics (`G-X8RZHDZWFL`) and SEO/Open Graph metadata are retained in `index.html`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | local preview with hot reload |
| `npm run check` | validate all JSON files |
| `npm run typecheck` | TypeScript check |
| `npm run build` | production build into `dist/` |
| `npm run projects -- …` | project helper (see above) |

Deployment: pushing to `main` runs `.github/workflows/deploy.yml` (validate → type-check → build → publish to the `gh-pages` branch).
