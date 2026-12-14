# Eve’s Sisters — Evolutional Health (evevolutionhealth.com)

Independent women’s health **education and lifestyle** site. Next.js (App Router) on Vercel.
No prescriptions, intake, prices or patient data live here: clinical pages were moved to the telehealth site and 301/308-redirect there.

## Stack
- Next.js 16, React 19, TypeScript, plain CSS (`src/app/globals.css`), `next/font` (Playfair Display + Inter)
- Content: Markdown with front matter in `content/guides` and `content/medications`
- Newsletter: `POST /api/subscribe` → Brevo (needs `BREVO_API_KEY`, `BREVO_LIST_ID`)

## Develop
```bash
npm install
npm run dev
```

## Add or edit a guide
Create `content/guides/<slug>.md`. The slug is the URL: **never rename a slug that already ranks** (e.g. `online-hrt-cost`, `perimenopause-weight-gain`).

Front matter: `title`, `description` (≤160 chars), `topic` (`menopause|metabolism|skin|sleep|aging|intimacy`), `readMinutes`, `updated` (YYYY-MM-DD), `image`, optional `seoTitle`, `takeaways`.

## SEO built in
- Self-referencing absolute canonicals, Open Graph + Twitter cards on every page
- JSON-LD: Organization + WebSite (site-wide), Article/MedicalWebPage + BreadcrumbList (guides/explainers), FAQPage (`/faq` only)
- `/sitemap.xml` and `/robots.txt` generated from content
- 71 legacy redirects in `src/lib/redirects.json` (source of truth: `docs/redirect-map.csv`), single-hop and permanent

## Test
Run the site, then check every URL from the old sitemap (90 URLs + sitemap/robots + API validation):
```bash
npm run build && npm start &
BASE_URL=http://localhost:3000 npm test
```

## Launch checklist
1. Import this repo in Vercel; add `BREVO_API_KEY` and `BREVO_LIST_ID` (Production).
2. Deploy, then run `BASE_URL=https://<preview-url> npm test` against the preview.
3. Pull 16 months of Search Console page data; add a redirect for any other old URL with impressions (the domain previously ran WordPress/WooCommerce).
4. Point `evevolutionhealth.com` (and `www`) at the Vercel project.
5. In Search Console: submit `/sitemap.xml`, inspect the two top guides, watch Coverage for 404s for 4–6 weeks.
6. Keep redirects for at least 12 months.

See `docs/migration-plan.md` for the full plan.

© Eve’s Sisters LLC. All rights reserved.
