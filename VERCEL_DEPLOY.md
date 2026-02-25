# Vercel Production Deploy Guide

This project deploys from the `app/` folder (not repo root).

This repo now includes a root `vercel.json` that already points build/install/output to `app/`.

## What you need first

- A Vercel account
- This repo pushed to GitHub/GitLab/Bitbucket
- `main` branch building cleanly (`npm test` and `npm run build` in `app/`)

## Option A: Deploy with Vercel Dashboard (recommended)

1. Go to Vercel and click **Add New... → Project**.
2. Import your repo.
3. In **Project Settings**, set:
   - **Root Directory**: `app`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Click **Deploy**.

If Vercel detects `vercel.json`, these values should already be preconfigured.

After first deploy, Vercel will auto-deploy on new pushes to `main`.

## Option B: Deploy with Vercel CLI

```bash
npm i -g vercel
cd /Users/toby/Dev/Rusty_Checklist/app
vercel
```

When prompted:
- Link to existing project? choose as needed
- Framework: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

For production deploys:

```bash
vercel --prod
```

## Recommended Production Settings

In your Vercel project settings:

- **Git branch for production**: `main`
- **Auto-assign domains**: on
- **Preview deployments**: on (for PRs)
- **Ignore Build Step**: leave empty unless you really need custom logic

## Optional: Guardrail Build Command

If you want Vercel to fail deploys when tests fail, use this build command:

```bash
npm test && npm run build
```

That gives extra safety but slightly slower deployments.

## Troubleshooting

### Build fails because wrong folder
If you see missing `package.json` or wrong paths, set **Root Directory** to `app`.

### Works locally but fails in Vercel
Run this locally first:

```bash
cd app
npm ci
npm run build
```

If local build fails, fix that first.

### Route refresh issues
This app is currently single-page without custom route paths, so default Vite static output is fine.

## Security + CI reminder

You already have workflows in `.github/workflows/`.
Once remote is connected, keep branch protection on `main` so only green builds can merge.

## Quick checklist before go-live

- [ ] `app/README.md` up to date
- [ ] `npm test` passes
- [ ] `npm run build` passes
- [ ] Vercel root directory = `app`
- [ ] Production branch = `main`
- [ ] Domain configured (optional)
