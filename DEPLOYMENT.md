# Deploying DSA UNIVERSE to Vercel

> Deployment status: **not deployed from this workspace**. Follow the steps below after the
> production build passes. Never report a live URL until a deployment actually succeeds.

## Project facts

| Item | Value |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Package manager | pnpm (lockfile committed) |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Output | Next.js default (`.next`) — no `dist` folder to configure |
| Routing | Real App Router routes: `/`, `/labs/array`, `/labs/linked-list`, `/learn/data-and-information` |
| Environment variables | **None required** for Phase 1 |
| Static assets | Self-hosted font in `public/fonts/JetBrainsMono-Bold.ttf`; no external asset hosts |

`vercel.json` is **not** required: Vercel detects Next.js automatically. The "SPA rewrite" rule
from the Vite-style checklist does not apply here — refreshing `/labs/array` on Vercel hits the
Next.js server route directly and returns 200. Locally the same is true for `next dev`/`next start`.

## 1. Local production check (before pushing)

```bash
pnpm install --frozen-lockfile
pnpm build        # must finish without blocking errors
pnpm start        # optional: verify http://localhost:3000
```

Manual smoke test on the production build:

1. `/` — dashboard loads, 5 module cards, sidebar progress.
2. `/labs/array` — run insert (pos 2), delete, update, search; step controls and pseudocode
   highlight move; try an invalid position (e.g. 99) to see the error narration.
3. `/labs/linked-list` — insert at pos 0, insert at pos 2, insert at tail, delete, search.
4. `/learn/data-and-information` — processing demo, quiz (4 MCQs), "Mark as complete".
5. Refresh a nested route directly (e.g. `/labs/linked-list`) — it must load, not 404.
6. Open on a phone-width viewport — drawer navigation, fitted 3D scenes.

## 2. Push to GitHub

```bash
git add .
git commit -m "DSA UNIVERSE phase 1: 3D array + linked list labs, dashboard, lesson 01"
git remote add origin https://github.com/<your-user>/<your-repo>.git   # if not added yet
git push -u origin main
```

## 3. Deploy on Vercel (dashboard)

1. Open <https://vercel.com> and sign in with GitHub.
2. **Add New → Project** and import the repository.
3. Framework preset should show **Next.js**. Leave Build Command (`next build`) and Output
   Directory (default) unchanged; install command is auto-detected as pnpm from the lockfile.
4. Do not add environment variables.
5. Click **Deploy** and wait for the build to finish.
6. Open the generated production URL and repeat the smoke test from step 1.

### CLI alternative

```bash
pnpm dlx vercel login
pnpm dlx vercel            # preview deployment
pnpm dlx vercel --prod     # production deployment
```

## 4. After deployment

- Add the deployment URL here and in the chat only after the build succeeds.
- Optional: connect the GitHub repository in Vercel Project Settings so every push gets a preview.
- Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`,
  `Permissions-Policy`) are configured in `next.config.mjs` and apply on Vercel deployments.
  `X-Frame-Options` is intentionally omitted so the showcase can be embedded/previewed.
- No secrets exist in frontend code; there are no `.env` variables in Phase 1.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Build fails on types | Run `pnpm exec tsc --noEmit` locally and fix reported errors |
| pnpm lockfile mismatch | Run `pnpm install` locally and commit the updated `pnpm-lock.yaml` |
| 3D canvas blank on a device | The lab should show "3D unavailable · 2D fallback" — WebGL is disabled there; narration and pseudocode still work |
| Nested route 404 | Confirm the framework preset is Next.js (not "Other"/static export) |
