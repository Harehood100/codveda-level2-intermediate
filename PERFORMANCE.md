# Performance Optimization — Orbit (Level 3, Task 2)

This documents the optimization pass applied to the Orbit GitHub Profile
Explorer (the Level 2 SPA), per the Codveda Level 3 Task 2 objectives.

## Changes made

| Objective | What was done |
|---|---|
| Reduce render-blocking resources | Google Fonts loaded with `&display=swap` (text renders in a fallback font immediately, swaps once the webfont loads, instead of blocking); added `<link rel="preconnect">` for both font hosts and the GitHub API host so those connections are warm before they're needed |
| Minify and bundle JS/CSS | Vite's `build.minify: 'esbuild'` strips whitespace/comments and minifies output; `manualChunks` in `vite.config.js` splits vendor code (React, Router) and Axios into separate cacheable chunks from app code |
| Optimize images / lazy loading | All avatar `<img>` tags already used `loading="lazy"` with explicit `width`/`height` (prevents layout shift); GitHub serves avatars pre-optimized, so no local image pipeline was needed |
| Caching strategy | Vendor/app code splitting (above) means a deploy that only changes app code doesn't invalidate the vendor chunk in the browser cache — repeat visitors re-download less |
| Additional: code splitting | Converted all page routes (`Home`, `About`, `Contact`, `UserProfile`, `NotFound`) to `React.lazy()` + `Suspense` in `App.jsx` — each page ships as its own chunk, fetched only on navigation, shrinking the initial bundle |
| Additional: reduce re-renders | `UserCard` wrapped in `React.memo` to avoid re-rendering every result card when unrelated state changes |

## How to measure it yourself

1. Build and preview the production bundle (Lighthouse should always run
   against a production build, not `npm run dev`, since dev mode is
   intentionally unoptimized):
   ```bash
   npm install
   npm run build
   npm run preview
   ```
2. Open the preview URL in **Chrome**, open DevTools → **Lighthouse** tab.
3. Run an audit (Mobile, Performance category) **before** pulling these
   changes, note the scores, then run it again **after** — or check out the
   git history to diff `App.jsx` / `vite.config.js` / `index.html` if you
   want a true before/after on the same machine.
4. Also worth checking the **Network** tab after `npm run build && npm run
   preview`: you should see separate chunk files (`vendor-*.js`,
   `http-*.js`, and one per page) instead of a single large bundle.

## Why the numbers aren't included here

This project was built without a live dev server (no network access in the
build environment to run `npm install`), so I couldn't run an actual
Lighthouse audit to capture real before/after scores. Please run the steps
above once you have it running locally — take a screenshot of both
Lighthouse reports for your submission/video, since "before and after
scores" is the most convincing evidence of this task for anyone reviewing
your work.
