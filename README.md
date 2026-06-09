# iShoot Consulting — website

A fast, custom-coded rebuild of [ishootconsulting.com](https://www.ishootconsulting.com),
replacing the Wix site. Built with **Astro** (static output), a hand-built design system,
and zero runtime dependency on Wix. All imagery was migrated from the original site.

Olympic-style rifle coaching — the personal brand of two-time Olympian **Jayme Shipley**.

> **🔴 Live feedback draft:** https://kunsharora912.github.io/ishoot-consulting/
> Hosted on GitHub Pages. Every push to `main` auto-rebuilds and redeploys
> (`.github/workflows/deploy.yml`). The deploy serves under the `/ishoot-consulting/`
> subpath via the `PAGES_BASE` env var — when moving to the real domain at root,
> remove `PAGES_BASE` from the workflow (the base then defaults to `/`).

---

## Quick start

```bash
npm install
npm run dev        # local dev server at http://localhost:4321
npm run build      # production build -> ./dist
npm run preview    # preview the production build locally
```

Requires Node 18+ (developed on Node 22).

---

## Project structure

```
public/images/         All migrated site imagery (optimized, < 400 KB each)
public/_redirects      Legacy Wix URL -> new URL 301 map (Netlify/Cloudflare)
public/robots.txt
src/data/site.js       SINGLE SOURCE OF TRUTH for all content (copy, stats,
                       coaches, products, services, pricing, FAQ, contact)
src/layouts/Layout.astro   HTML shell: SEO meta, OpenGraph, JSON-LD, fonts
src/components/         Header (sticky nav + mobile menu), Footer, CtaBand
src/styles/global.css   Design tokens + base styles
src/pages/             One file per route (see below)
scripts/               download_images.py, optimize_images.py, verify.py, screenshot.mjs
```

### Routes
`/` · `/coaching` · `/coaching/online` · `/coaching/programs` · `/store` ·
`/shotanalyzer` · `/about` · `/team` · `/book` · `/new-athlete` · `/contact` ·
`/faq` · `/disclaimer` · custom `/404`

Editing content rarely means touching a page file — most copy lives in
`src/data/site.js`.

---

## Deploy (recommended: free tier)

The build output in `dist/` is plain static files — it can be hosted anywhere.
Cheapest good options, all with a free tier + free SSL:

### Option A — Cloudflare Pages (recommended)
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Build command: `npm run build` · Output directory: `dist`.
4. Add the custom domain `ishootconsulting.com` (Cloudflare walks you through DNS).
   `public/_redirects` is honored automatically.

### Option B — Netlify
1. Push to GitHub. 2. Netlify → Add new site → import repo.
3. Build: `npm run build` · Publish dir: `dist`. 4. Add the domain. `_redirects` works as-is.

### Option C — any static host
`npm run build`, then upload the contents of `dist/` to any web host / S3 / etc.
(`_redirects` only applies on Netlify/Cloudflare; other hosts need their own redirect config.)

Before going live, the domain in `astro.config.mjs` and the schema/sitemap URLs are
already set to `https://www.ishootconsulting.com` — change only if the final domain differs.

---

## ⚠️ Content & accounts to confirm before launch

These are wired and ready — they just need real credentials/content from Jayme:

1. **Booking (Calendly).** `src/data/site.js` → set `calendlyUrl` to Jayme's real
   scheduling link and flip `calendlyReady: true`. Until then `/book` shows a clean
   "email/call to book" panel instead of a broken embed.
2. **Forms (Formspree).** Create free forms at [formspree.io](https://formspree.io) and
   paste the endpoint IDs into `formspreeContact` and `formspreeSurvey` in `site.js`.
   Submissions e-mail to `info@ishootconsulting.com`. (Until set, the forms POST to a
   placeholder and won't deliver.)
3. **FAQ answers.** The 5 questions are from the old site, which had only placeholder
   answers. The answers in `site.js` are sensible drafts — Jayme should review/confirm.
4. **Downloadable forms.** New Athlete Information Form, NIL/Photo Release, and Medical
   Consent are referenced on `/new-athlete` as "Request" links. Upload the real PDFs to
   `public/` and turn the buttons into direct links when ready.
5. **Second coach bio (the gunsmith).** The old site had an ambiguous second "Shipley"
   bio (a male Army-veteran / factory-trained gunsmith). It wasn't in the official 6-coach
   roster, so it was left out to avoid publishing the wrong thing. Confirm whether to add it.
6. **Store v1 is showcase + inquiry** (per the agreed scope). "Buy" links open an email
   inquiry. Real cart/checkout (Snipcart/Stripe) can be added as phase 2.
7. **Testimonials** — none existed on the old site. Add a couple of real athlete quotes and
   we can surface a social-proof section on the homepage.

---

## Verification

```bash
npm run build && npm run preview      # in one terminal
python scripts/verify.py              # in another: checks 14 pages, all links + assets, SEO
node scripts/screenshot.mjs           # captures desktop + mobile screenshots to ./screenshots
```

`verify.py` currently passes with 0 errors / 0 warnings (every page returns 200, all
internal links and image/asset references resolve, every page has exactly one `<h1>` plus
title, description, and canonical).

## Notes
- **Performance:** images optimized (longest edge capped, recompressed), CSS inlined,
  near-zero JS (only the mobile-menu toggle + sticky-header script). Fonts self-hosted.
- **SEO:** per-page titles/descriptions, canonical URLs, OpenGraph/Twitter cards,
  `LocalBusiness`/`Person` + `FAQPage` JSON-LD, generated `sitemap.xml`, `robots.txt`.
- **Accessibility:** semantic landmarks, skip link, visible focus states, `prefers-reduced-motion`
  honored, descriptive alt text, AA-contrast dark palette.
