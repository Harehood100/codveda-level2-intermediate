# Orbit — GitHub Profile Explorer

A single-page React app for searching GitHub users and exploring their public
profiles, stats, and recent repos. Built for the Codveda Level 2 (Intermediate)
tasks — combines **Task 1 (SPA)** and **Task 2 (REST API Integration)** into
one project.

## Stack

- **Vite** — build tool / dev server
- **React 18**
- **React Router v6** — client-side routing across four routes, no full reloads
- **Axios** — GitHub REST API calls, with request cancellation via `AbortController`
- **React Context** — favorited profiles persist across every page (and across
  reloads, via `localStorage`)

## Pages

| Route | Description |
|---|---|
| `/` | Search bar with debounced (400ms) GitHub user search |
| `/user/:username` | Full profile: avatar, bio, stats, recently updated repos |
| `/about` | What the app does and how it's built |
| `/contact` | Client-side validated demo contact form |

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

This outputs a `dist/` folder ready to deploy.

## Deploying (Netlify / Vercel)

**Netlify**
1. Push this folder to a GitHub repo.
2. New site from Git → select the repo.
3. Build command: `npm run build` — Publish directory: `dist`
4. Because this is a client-side router, add a redirect so deep links like
   `/user/octocat` don't 404 on refresh: create `public/_redirects` with:
   ```
   /*  /index.html  200
   ```

**Vercel**
1. Import the repo — Vercel auto-detects Vite.
2. No extra config needed; Vercel handles SPA fallback routing automatically.

## Notes on the GitHub API

- Unauthenticated requests are rate-limited (10/min for search, 60/hour for
  everything else). The app surfaces a friendly message if you hit the limit
  — for heavier use, add a personal access token to the Axios client headers.
- No API key is required for the demo to work.

## A note on how this was built

This project was scaffolded and written without a live dev server (the build
environment had no network access to run `npm install`), so it hasn't been
run end-to-end yet. Every file was syntax-checked, but please run
`npm install && npm run dev` and click through the app before recording your
walkthrough video, in case anything needs a small fix.
