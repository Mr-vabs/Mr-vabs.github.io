# Vercel preview deployment

The Vercel project is already connected to `Mr-vabs/Mr-vabs.github.io` as:

- Project: `mr-vabs-inkfolio`
- Vercel hostname: `mr-vabs-inkfolio.vercel.app`
- GitHub Pages production (`main`) remains untouched.

## Deploy this V3 without changing the current live portfolio

Use a separate Git branch. Vercel automatically creates a Preview Deployment for non-production branches.

```bash
git checkout -b portfolio-v3
# Copy/extract the V3 ZIP contents into this repository root.
npm ci
npm run check
npm run typecheck
npm run build
git add -A
git commit -m "Build creative portfolio V3"
git push -u origin portfolio-v3
```

The push triggers a Vercel Preview Deployment. It does not change GitHub Pages because the production `main` branch is not modified.

After the preview is verified, the V3 preview deployment can be assigned to:

`https://mr-vabs-inkfolio.vercel.app`

The GitHub Pages site remains on `main` until you explicitly merge/promote V3 later.

## Local development

```bash
npm ci
npm run dev
```

## Resume behavior

Clicking **Preview & Download** generates the current one-page PDF from `src/data/*.json`, automatically downloads it using a timestamped filename, and opens the in-page preview. The preview toolbar also allows saving again or opening the PDF in a new tab.

The generated filename format is:

`Vaibhav Kasaudhan - YYYY-MM-DD HH-mm-ss.pdf`

Time is formatted in India Standard Time.
