# Pricing route and sitemap dates

Status: implemented, built, and locally verified. Preview deploy is a separate step. Not production. No push, PR, or production deploy was performed by Astra.

Base: 35790e4916ba30b82b3a0c07d10c00586c673cf7 (live production on keystone-consulting-group-lfri / www.keystoneconsultingg.com, deployment dpl_1bF8EULFaPTVivMsU4RsnUKzDjnS).

## Confirmed causes

At HEAD, `/pricing` was absent from `scripts/seo-routes.ts`, `vercel.json`, the React routing branches, and the metadata registry. The catch-all rewrite served `/index.html`, and React's unknown-path fallback rendered the homepage. Live production `/pricing` was byte-identical to the homepage (title "Stop Losing Money to Hidden Fees | KCG", canonical `https://www.keystoneconsultingg.com/`, homepage H1). `scripts/prerender.tsx` assigned the America/Phoenix build date to every sitemap entry, and `verify-seo.ts` required that behavior. The live sitemap had 80 URLs, all `lastmod` 2026-11-30, and did not list `/pricing`.

## Changes

- Added `PricingPage.tsx`, the `/pricing` React branch, unique title/description, self-canonical and matching Open Graph metadata, and the existing Service/Organization/Breadcrumb JSON-LD pattern.
- Registered `/pricing` in the public/prerender/sitemap inventory and added its exact `/pricing.html` rewrite ahead of the catch-all.
- Reused the shared header, footer, and Book a Call modal. Header and footer HTML match `/services`. Pricing copy uses the published Fluid Pay $30/month price with the all-in processing caveat, and does not invent website or other service list prices. No em dashes.
- Replaced build-date sitemap stamping with `scripts/sitemap-dates.ts`. Guide pages use existing `guideReviewed` dates. Other routes use `git log -1 --format=%cs` when the checkout is not shallow and the source file is clean. Otherwise lastmod is omitted. No build-date or mtime fallback.
- Updated `verify-seo.ts` and `verify-seo-served.ts` accordingly, and added date tests plus a source-rendering check script.
- Refreshed the three affected source-integrity pins in `public-review.json` (`scripts/seo-routes.ts`, `src/App.tsx`, `src/content/site-seo.ts`) and added `/pricing` to the reviewed route inventory without new widget evidence approvals. This matches the existing Payments-review precedent. The packaging guard was not bypassed.

## Lastmod rule

Guide pages: existing editorial `guideReviewed` values, unchanged. Other routes: git last-modified of the mapped source file when a complete, clean history is available. Missing git, shallow history, dirty/untracked files, or invalid dates omit lastmod. Shared source files may naturally share dates. On Vercel shallow clones, guide dates still appear and non-guide dates may be omitted rather than stamped with the deploy date.

## Local verification after pin refresh

- `npm run build`: passed (widget:package validated 20 pins and packaged 254 passages; prerendered 81 public routes plus noindex dashboard).
- `npm run verify:seo`: PASS.
- `npm run lint`: PASS.
- `node --import tsx scripts/sitemap-dates.test.ts`: 4/4 passed.
- dist/pricing.html title: "Pricing for Payments, Websites and Business Services | KCG". Canonical and og:url: `https://www.keystoneconsultingg.com/pricing`. H1: "Pricing built around your business". Contains `$30/month` and "not an all-in processing claim". Not identical to the homepage.
- dist/index.html title, canonical, og:url, and H1 unchanged vs production/baseline. After normalizing hashed JS/CSS filenames, homepage HTML matches the pre-change baseline. Footer HTML is identical on `/` and `/pricing`. The JS/CSS hashes changed because the pricing route was added to the SPA bundle and a few Tailwind utilities were added; vendor-react and vendor-icons hashes are unchanged.
- dist/sitemap.xml: 81 URLs including `/pricing`. Before commit, `/` and `/pricing` omitted lastmod (dirty App.tsx / untracked PricingPage.tsx) and the other 79 URLs had six distinct dates: 2026-10-28 (37), 2026-11-02 (2), 2026-11-09 (8), 2026-11-18 (6), 2026-11-19 (13), 2026-11-30 (13).
- Existing header/footer already contain `tel:` links (same as `/services`). The pricing main content does not put a phone number under the Book a Call buttons. No sticky CTA is registered for `/pricing` (in-page CTAs only).

## Diff scope (source, excluding this report)

Tracked plus new source/test files: prerender, seo-routes, verify-seo, verify-seo-served, sitemap-dates.ts, sitemap-dates.test.ts, check-pricing-source.ts, App.tsx, site-seo.ts, PricingPage.tsx, vercel.json, public-review.json.
