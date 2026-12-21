# JUNXION Digital Studio (`junxion.dev`)

Custom websites, online stores, web applications, brand systems, ad creatives, and WhatsApp automation engineered with React, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

---

## Hosting & Deployment (Cloudflare)

This site deploys as a static SPA bundle (`./dist`) via `wrangler.jsonc` (`not_found_handling: "single-page-application"`).

```bash
npm install
npm run build
npx wrangler deploy
```

> `npm run build` automatically regenerates `public/sitemap.xml` via `scripts/sync-sitemap.mjs`, runs `tsc -b`, and builds `./dist`.

---

## Environment Variables (`VITE_WEB3FORMS_ACCESS_KEY` & `VITE_CF_ANALYTICS_TOKEN`)

Vite inlines `VITE_*` environment variables at **build time**, so **any change requires a fresh rebuild and redeploy**.

1. **`VITE_WEB3FORMS_ACCESS_KEY`** — Used by both the Homepage Mini Brief card and `/contact` brief form ([web3forms.com](https://web3forms.com/)). When unset or left as the placeholder, both forms automatically fall back to a prefilled WhatsApp brief (`wa.me`).
2. **`VITE_CF_ANALYTICS_TOKEN`** — Optional Cloudflare Web Analytics token. In production builds only, when set, loads `https://static.cloudflareinsights.com/beacon.min.js` deferred after window load. (Cloudflare Web Analytics records cookieless pageviews and Web Vitals only and does not support custom event tracking.)

### Two Ways to Supply Environment Variables

- **Option A — Local build then deploy (`npx wrangler deploy`):**
  1. Create a local `.env` file in the repo root (`.env` is listed in `.gitignore` — never commit it).
  2. Set `VITE_WEB3FORMS_ACCESS_KEY=...` and `VITE_CF_ANALYTICS_TOKEN=...`.
  3. Run `npm run build` and then `npx wrangler deploy`.
- **Option B — Cloudflare Git-connected builds:**
  1. Open your project in the Cloudflare dashboard and go to **Settings → Build → Variables and Secrets (Build variables)**.
  2. Add `VITE_WEB3FORMS_ACCESS_KEY` and `VITE_CF_ANALYTICS_TOKEN`.
  3. Trigger a fresh build and deploy so Vite bundles the updated values.

---

## Content & Asset Maintenance

- **Show / Hide Work in Navigation & Sitemap:** Edit `HIDE_WORK_UNTIL_FIRST_PROJECT` in `src/data/work.ts` (`true` hides Work links, `sitemap.xml` entry, and Homepage Selected Work while `publishedCount === 0`, while keeping `/work` reachable directly with `noindex`; flipping to `false` or adding `status: 'live'` projects exposes Work everywhere on the next build).
- **LLM & Crawler Summary (`public/llms.txt`):** Plain-Markdown studio summary served at `/llms.txt` (allowed by `public/robots.txt`) reflecting verified services, quoting workflow, public URLs, and contact details without prices or unverified claims.
- **Add Real Case Studies:** Edit `WORK_PROJECTS` in `src/data/work.ts` (`title`, `label: 'BUILD' | 'BRAND' | 'GROW'`, `summary`, `image`, `href`, `status: 'live'`). Homepage renders up to 3 live projects; `/work` replaces coming-soon fillers first.
- **Hero 3D Screen Mockups:**
  - Desktop static texture (`16:10`): `public/mockups/screen-laptop.png` (`1920×1200`)
  - Desktop auto-scroll long texture: `public/mockups/screen-laptop-long.png` (`1920×4800`)
  - Mobile screen (`9:19.5`): `public/mockups/screen-phone.png` (`1080×2340`)
  - Transparent fast-LCP posters: `public/mockups/hero-poster-desktop.webp` (`1400×1000`) & `public/mockups/hero-poster-mobile.webp` (`900×800`)
- **Add Testimonials:** Edit `TESTIMONIALS` in `src/data/testimonials.ts` (`TestimonialsSection` renders nothing while empty).
- **Footer Social Links:** Add `{ label, href }` entries in `src/config/site.ts` (`socialLinks`).
