# evevolutionhealth.com rebuild: migration plan

**Goal:** turn evevolutionhealth.com into an independent education and lifestyle site for women. It earns from digital products, commerce and partnerships. All clinical selling moves to evevolutionwellness.com. The search equity the site already has stays where it is.

Inventory taken 2026-12-14 from the live sitemap (90 URLs). The full per-URL decisions are in `redirect-map.csv`.

| Action | URLs | What happens |
|---|---|---|
| KEEP | 12 | Same URL on the new site, with the content rebuilt or expanded |
| 301 → .wellness | 71 | Clinical sales pages, each sent to its exact or nearest equivalent |
| 301 internal | 1 | `/early-access` → `/newsletter` |
| DECIDE | 6 | `/gender-affirming-care` and 5 brand-name GLP-1 pages (see below) |

## 1. Protect what already ranks

Search Console, last 28 days: .health had 288 impressions and 4 clicks; .wellness had 280 impressions and 3 clicks. The pages with the most visibility are:

- `/guides/online-hrt-cost` (297 words)
- `/guides/perimenopause-weight-gain` (431 words)

Rules for these and every other KEEP page:
1. **Keep the slug exactly as it is.** No `/blog/` prefix and no renaming.
2. Keep the primary topic in the `<title>` and H1. Today's titles are already strong.
3. **Expand rather than replace.** Both top guides are thin. Grow them to 1,200–2,000 words with a named medical reviewer, a review date, cited sources (PubMed is connected) and an FAQ block with `FAQPage` schema.
4. Keep the self-referencing canonical and `Article` plus `MedicalWebPage` JSON-LD.
5. Point internal links to these guides from the homepage and from the related hubs.
6. Before launch, pull Search Console's **page and query** report for the last 16 months. Any URL with impressions that isn't in this sitemap also needs a redirect. That includes old WordPress/WooCommerce URLs: robots.txt still lists `wp-content` and `add-to-cart` rules, so the domain ran WordPress before.

## 2. Clinical pages move to .wellness (301, not deletion)

- `/medications/{slug}` → `evevolutionwellness.com/treatments/{slug}`: 60 exact matches
- `/plans/{slug}` → `evevolutionwellness.com/packages/{slug}`: 13 exact matches
- `/services` and `/medications` → `/care`; `/plans` → `/packages`
- `/telehealth-consent`, `/hipaa-policy` and `/subscription-cancellation` → the same paths on .wellness
- `/medications/sildenafil`, `/medications/tadalafil` and `/medications/arousal-cream` aren't on .wellness, so they go to `/care/eves-secrets`

Use single-hop permanent (308/301) redirects with no chains. Leave them in place for at least 12 months.

## 3. Independence rules for the new .health

- No drug prices, no "Start consultation" CTAs, and no "Continues on evevolutionwellness.com" lines on the site.
- No intake, consent or HIPAA flows, and no clinical subscription billing.
- A link to .wellness is allowed only as a clearly labelled, editorial "If you're considering treatment" box. Use a plain link with `rel="sponsored"` if .wellness is counted as a partner.
- Separate analytics property, separate privacy policy and separate cookie consent. No patient data ever touches .health.
- Use LegitScript-safe wording throughout. The compliance word list in the .wellness repo README applies, for example "weight management", not "weight loss".

## 4. Proposed site map (new)

```
/                       Home: stages of life, featured guides, newsletter, shop
/guides                 Hub (kept), grouped by topic
/guides/{slug}          Kept and new long-form articles
/topics/{perimenopause|menopause|metabolism|skin|sleep|intimacy|longevity}
/resources              Kept: tools, checklists, symptom trackers
/shop                   Digital products (planners, e-books, courses) and curated products
/partners               Vetted brands and affiliate roundups, with disclosure
/newsletter             Brevo signup with a lead-magnet guide
/about  /contact  /faq  /privacy-policy  /terms-of-service  /disclaimer   (kept)
/affiliate-disclosure   New, required once partnerships launch
```

## 5. Decisions needed

1. **Platform** for the new build (the current site is Next.js, and its repo isn't in this session).
2. **Brand-name GLP-1 pages** (`wegovy`, `wegovy-oral`, `zepbound`, `mounjaro`, `orforglipron`): (a) 301 them to `.wellness/care/weight-management`, or (b) keep them on .health as neutral education guides with no pricing. Option (b) keeps their search traffic on .health but needs careful compliance review.
3. **`/gender-affirming-care`** (899 words): keep it as an education article, or redirect it when the service launches on .wellness.
4. **Brand name on the site:** Eve's Sisters or Eve's Evolution Health.
5. **First revenue streams for launch:** digital products, physical shop, affiliates or the email list.
