# Vaibhav Kasaudhan — Portfolio

React + TypeScript + Vite portfolio. Content is data-driven so routine profile and project updates do not require editing components.

## Maintain your content

| What to update | File |
|---|---|
| Name, summary, contact, experience, education, certifications, achievements, resume skills | `src/data/profile.ts` |
| Add/edit/remove/reorder/hide/unhide projects | `src/data/projects.ts` |
| Skill groups and skills | `src/data/skills.ts` |

### Project controls
Each project has a stable `id`, `order` and `visible` flag:
- Add: copy a project object and give it a unique `id`.
- Edit: change its title, summary, stack or links.
- Reorder: change its numeric `order` (lower appears first).
- Hide: set `visible: false`; restore with `visible: true`.
- Remove: delete its object.
- `featured` is available for future featured-project layouts.

Internal projects intentionally have no public repo/demo links. Keep confidential implementation details out of public copy.

## Experience calculation
`src/lib/experience.ts` sums the dated employment intervals in `profile.ts`, merges overlapping periods, and ends current roles at today's date. Update `startDate`, `endDate` and `current` when employment changes. Dates use `YYYY-MM-DD`. Since month-only dates are not exact, the supplied month boundaries are approximations; update exact dates if you want a more precise result.

## Resume
The Resume button builds an ATS-friendly print view from the same profile and experience data. Choose **Print / Save PDF**. On Android, choose **Save as PDF** in the system print flow. There is no manually maintained PDF to become stale.

## Run locally (Termux / Linux / macOS / Windows)

```bash
pkg update -y
pkg install nodejs-lts git -y
git clone https://github.com/Mr-vabs/Mr-vabs.github.io.git
cd Mr-vabs.github.io
npm install
npm run dev -- --host 0.0.0.0
```

Open the local URL Vite prints (usually `http://localhost:5173`).

Build and type-check:

```bash
npm run build
```

Push your changes:

```bash
git status
git add .
git commit -m "Refactor portfolio and profile data"
git push origin main
```

If your default branch is not `main`, check with `git branch --show-current` and push to that branch. Review `git status` before committing.

## GitHub Pages
The existing repository publishes at `https://mr-vabs.github.io/`. Vite uses `base: "/"`, which is correct for a user-site repository (`Mr-vabs.github.io`). The GitHub Actions workflow in `.github/workflows/deploy.yml` should build and publish `dist/`.

## Important content review
The previous portfolio contained an old static PDF and broad claims about cloud infrastructure. The static PDF was removed from the new build because it would not update with the data. Cloud/DevOps is presented as a learning direction, not claimed as paid cloud-infrastructure experience. Review every profile entry, certification issuer, dates and achievement before publishing.

## AI review prompt
See `AI_RECREATE_AND_REVIEW_PROMPT.md` for a standalone prompt to recreate/review the portfolio with another AI tool.
