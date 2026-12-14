# Binary Fusion — SEO + Performance Review

_Audit date: 15 Dec 2026 · Scope: 17 indexable pages + 404 · Status: **review done and the code-level fixes are implemented** (branch `seo-perf-fixes`)._

**How this was measured.** Lighthouse 12.8.2 (CLI, headless Chrome on macOS), every page × mobile (default Moto G Power emulation, simulated slow 4G, 4× CPU) × desktop preset, **3 runs each, median reported** (204 runs: 102 before, 102 after). Served from a local static server with Brotli, long-cache assets, real 404 status and trailing-slash redirects, i.e. a stand-in for a correctly configured host. "Before" = commit `60443e2`. "After" = this branch as measured before two late CSS-only merges from the UX session (PRs #3, #4: single-value spacing/colour edits, no new assets). The after figures also include the UX session's PRs #1–2, so accessibility gains are shared work.
**Limits.** Lab data on localhost: TTFB is ~20–50 ms here and will be higher in production. There is **no field data**: production `binary-fusion.com` still serves the old PHP site, so CrUX/PageSpeed numbers would describe a different website. WebGL timings come from an Apple M5 GPU, not a mid-range phone. Rich Results Test and the Schema.org validator have no API; JSON-LD was parsed and checked by script against Google's documented required properties. HTML was validated with the W3C Nu checker API.
Raw evidence: `docs/seo-perf-review/` (file list at the end).

---

## 1. Executive summary

**SEO health: strong on-page, weak off-page and launch plumbing.** Titles, descriptions, canonicals, headings, alt text, sitemap, robots, breadcrumbs and JSON-LD were already correct on all 17 pages (Lighthouse SEO 100 before and after). What stands between this build and rankings is not markup: it is redirects from the live site's URLs, host configuration, analytics, a working contact form, a privacy policy, and authority (reviews, links, content).

**Performance: was good on inner pages and poor on Home mobile; now good everywhere in the lab.**

| | Before | After |
|---|---|---|
| Home, Lighthouse mobile (P-A-BP-SEO) | 74-96-100-100 | **99-100-100-100** |
| Home mobile LCP / TBT / CLS | 4.75 s / 161 ms / 0 | **1.81 s / 66 ms / 0** |
| Inner pages, mobile performance (range) | 91–99 | **99–100** |
| Inner pages, mobile LCP (range) | 1.56–3.36 s | **1.62–2.24 s** |
| Accessibility (range, mobile) | 94–100 | **100** |
| Max CLS, any page/profile | 0.036 | **0.000** |
| Desktop performance (range) | 98–100 | **100** |

### Top 10 issues

| # | Issue | Status | Expected impact |
|---|---|---|---|
| 1 | Live site URLs (`/about-us`, `/portfolio-details-*`, …) have no redirects to the new URLs | Redirect map shipped (`_redirects`); **host must apply it** | Keeps existing rankings and backlinks at launch |
| 2 | Home mobile LCP 4.75 s: 108 KB WebGL bundle + Google Fonts on the critical path | **Fixed** → 1.81 s | Home passes Core Web Vitals in the lab |
| 3 | Contact form posts to `#`; no privacy policy | Open, owner | Traffic cannot convert; legal exposure |
| 4 | Render-blocking Google Fonts (2 extra origins, ~0.95 s blocked on slow 4G) | **Fixed** (self-hosted, preloaded) | FCP −0.6 s on every page |
| 5 | Oversized images (357 KB screenshot, 198 KB logo shown at 40 px) | **Fixed** (WebP) | Image-heavy pages −50–60 % bytes |
| 6 | No security or cache headers on the live host; `www` answers 200 | Config shipped (`_headers`); **host must apply** | Repeat-view speed, trust, no duplicate host |
| 7 | Preview files, `docs/`, `3D/` and a 5.9 MB PNG sit in the deployable root | Open (deploy allow-list) | Avoids index bloat and leaks |
| 8 | Organization schema lacks `sameAs`, phone, founder; no Google Business Profiles | Open, owner facts needed | Entity recognition, local pack |
| 9 | No analytics, Search Console or Bing Webmaster | Open, owner | Nothing can be measured after launch |
| 10 | Insights lives on `blog.` subdomain; no niche solution/technology pages | Open, owner | Long-tail rankings (the realistic growth path) |

## 2. Page scorecard

Title / Meta / H1 / Canonical / OG are script-verified (title + description compared byte-for-byte with the copy-doc SEO META table). Lighthouse columns: mobile median of 3, before → after. KB = transfer size inside the Lighthouse window; requests likewise.

| Page | Title | Meta | H1 | Canon. | Schema | OG | LH mobile before | LH mobile after | LCP s | CLS | TBT ms | KB | Req. | Desktop perf |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | ✓ | ✓ | ✓ | ✓ | Org+WebSite | ✓ | 74-96-100-100 | **99-100-100-100** | 4.75 → **1.81** | 0.000 → 0.000 | 161 → 66 | 246 → 279 | 12 → 19 | 98 → 100 |
| Services hub | ✓ | ✓ | ✓ | ✓ | Breadcrumb | ✓ | 99-96-100-100 | **100-100-100-100** | 1.68 → **1.62** | 0.000 → 0.000 | 0 → 0 | 75 → 74 | 7 → 6 | 99 → 100 |
| Custom software | ✓ | ✓ | ✓ | ✓ | Breadcrumb+FAQ+Service | ✓ | 99-96-100-100 | **100-100-100-100** | 1.69 → **1.62** | 0.000 → 0.000 | 0 → 0 | 77 → 76 | 7 → 6 | 100 → 100 |
| Mobile apps | ✓ | ✓ | ✓ | ✓ | Breadcrumb+FAQ+Service | ✓ | 94-96-100-100 | **100-100-100-100** | 2.90 → **1.69** | 0.003 → 0.000 | 0 → 0 | 667 → 258 | 10 → 9 | 99 → 100 |
| UI/UX | ✓ | ✓ | ✓ | ✓ | Breadcrumb+FAQ+Service | ✓ | 99-96-100-100 | **100-100-100-100** | 1.63 → **1.70** | 0.000 → 0.000 | 0 → 0 | 268 → 133 | 8 → 7 | 99 → 100 |
| AI | ✓ | ✓ | ✓ | ✓ | Breadcrumb+FAQ+Service | ✓ | 99-96-100-100 | **100-100-100-100** | 1.66 → **1.63** | 0.000 → 0.000 | 0 → 0 | 76 → 75 | 7 → 6 | 99 → 100 |
| Team augmentation | ✓ | ✓ | ✓ | ✓ | Breadcrumb+FAQ+Service | ✓ | 96-96-100-100 | **100-100-100-100** | 2.72 → **1.62** | 0.007 → 0.000 | 0 → 0 | 76 → 75 | 7 → 6 | 99 → 100 |
| Training solution | ✓ | ✓ | ✓ | ✓ | Breadcrumb+FAQ+Service | ✓ | 95-96-100-100 | **100-100-100-100** | 2.76 → **1.62** | 0.000 → 0.000 | 0 → 0 | 76 → 75 | 7 → 6 | 99 → 100 |
| Work hub | ✓ | ✓ | ✓ | ✓ | Breadcrumb | ✓ | 99-94-100-100 | **99-100-100-100** | 1.56 → **1.96** | 0.000 → 0.000 | 0 → 0 | 703 → 273 | 12 → 11 | 100 → 100 |
| FRA case | ✓ | ✓ | ✓ | ✓ | Breadcrumb+Article | ✓ | 97-96-96-100 | **100-100-96-100** | 2.46 → **1.92** | 0.000 → 0.000 | 0 → 0 | 275 → 141 | 9 → 8 | 99 → 100 |
| T-Ranz case | ✓ | ✓ | ✓ | ✓ | Breadcrumb+Article | ✓ | 91-96-96-100 | **99-100-96-100** | 3.36 → **2.24** | 0.006 → 0.000 | 0 → 0 | 447 → 204 | 9 → 8 | 99 → 100 |
| PQM case | ✓ | ✓ | ✓ | ✓ | Breadcrumb+Article | ✓ | 96-96-100-100 | **100-100-100-100** | 2.72 → **1.77** | 0.008 → 0.000 | 0 → 0 | 100 → 84 | 8 → 7 | 100 → 100 |
| Realbex case | ✓ | ✓ | ✓ | ✓ | Breadcrumb+Article | ✓ | 99-96-100-100 | **100-100-100-100** | 1.63 → **1.62** | 0.011 → 0.000 | 0 → 0 | 89 → 82 | 8 → 7 | 100 → 100 |
| DoshEats case | ✓ | ✓ | ✓ | ✓ | Breadcrumb+Article | ✓ | 99-96-100-100 | **100-100-100-100** | 1.67 → **1.77** | 0.004 → 0.000 | 0 → 0 | 117 → 84 | 8 → 7 | 100 → 100 |
| How we work | ✓ | ✓ | ✓ | ✓ | Breadcrumb | ✓ | 96-96-100-100 | **100-100-100-100** | 2.72 → **1.62** | 0.008 → 0.000 | 0 → 0 | 76 → 75 | 7 → 6 | 99 → 100 |
| About | ✓ | ✓ | ✓ | ✓ | Breadcrumb | ✓ | 95-96-100-100 | **100-100-100-100** | 2.74 → **1.62** | 0.000 → 0.000 | 0 → 0 | 76 → 75 | 7 → 6 | 99 → 100 |
| Contact | ✓ | ✓ | ✓ | ✓ | Breadcrumb | ✓ | 99-100-100-100 | **100-100-100-100** | 1.63 → **1.63** | 0.000 → 0.000 | 0 → 0 | 75 → 74 | 8 → 7 | 99 → 100 |

Notes: Home's KB rises because the 3D bundle and below-fold logos now finish loading inside the measurement window *after* first paint instead of competing with it; bytes on the critical path fell (two font-CSS hops gone, logos 2–20× smaller). Best Practices 96 on FRA and T-Ranz is Lighthouse's `image-aspect-ratio` on the auto-pan frame, which crops a tall screenshot by design (owner-approved motion moment). INP cannot be measured in the lab; TBT is the proxy.

## 3. Technical SEO findings

### 3.1 Crawl & index

| Check | Result | Evidence |
|---|---|---|
| Internal links | All 17 indexable URLs resolve **200**; every page is linked from the header/footer of every page → **click depth 1** from Home for all pages. 0 broken internal links. | `docs/seo-perf-review/crawl.txt` |
| Orphans | None. Sitemap set = linked set (17 = 17). | same |
| External links | `blog.binary-fusion.com` 200 · `realbex.com` 200 · `clutch.co/profile/binary-fusion` **403 to bots** (Cloudflare) — URL is still a guess per `TODO.md`; cannot be verified automatically. | curl, 15 Dec 2026 |
| robots.txt | Valid, `Allow: /`, references sitemap, does not block CSS/JS/img. Disallows the 3 preview files. ⚠ `index-original.html` is **both** `Disallow`ed and `noindex` — Google can't see a noindex it isn't allowed to crawl. Better: don't deploy preview files at all (see 3.4). | `robots.txt` |
| sitemap.xml | 17 URLs, absolute, trailing-slash, match canonicals, `lastmod` valid ISO date, no 404/redirect/noindex URLs. | `sitemap.xml` |
| Canonicals | Exactly one per page, absolute, self-referencing, trailing slash, https, apex. 404 has none (correct, it's noindex). | `onpage.json` |
| Trailing slash / index.html | Local static server 301s `/about` → `/about/`. `/about/index.html` also serves 200 (duplicate) — needs a host rule or relies on canonical. | local test |
| Meta robots | No accidental noindex. 404 = `noindex` (correct). | |
| 404 status | Static `404.html` exists; **status depends on host config**. Lighthouse confirmed a 404 status on the test server; production host config unknown → OWNER INPUT NEEDED (§11). | `lh/err.log` |
| URL structure | Lowercase, hyphenated, ≤2 levels, descriptive. ✅ | |

### 3.2 Production vs this build (critical for launch)

`https://binary-fusion.com` today serves the **old PHP/Laravel site** (`x-powered-by: PHP/8.3.37`), not this build. Its URLs differ, so launch without redirects throws away whatever those URLs rank for:

| Live URL (200 today) | New target | Status in this branch |
|---|---|---|
| `/about-us` | `/about/` | 301 in `_redirects` |
| `/contact-us`, `/quote` | `/contact/` | 301 in `_redirects` |
| `/portfolio` | `/work/` | 301 in `_redirects` |
| `/portfolio-details-tranz` | `/work/t-ranz/` | 301 |
| `/portfolio-details-nstn` | `/work/pqm-nstn/` | 301 |
| `/portfolio-details-realbex` | `/work/realbex/` | 301 |
| `/portfolio-details-dosh-eats` | `/work/dosheats/` | 301 |
| `/portfolio-details-dosh-network`, `-caviar-dynasty`, `-ischolaris` | `/work/` (no case study yet) | 301 — OWNER: build pages or accept |
| `/services` | `/services/` | host's normal slash redirect |

Other live-site issues the new build must not inherit: `https://www.binary-fusion.com/` answers **200** (duplicate host, no redirect to apex); live `/sitemap.xml` is **404**; live `robots.txt` is `Disallow:` (empty); live site sends **no security headers** and `cache-control: no-cache, private` on HTML. No JSON-LD on the live home.

### 3.3 On-page

All 17 titles and descriptions match the copy-doc SEO META table **verbatim** (script-checked, `docs/seo-perf-review/onpage.txt`). One h1 per page. `lang="en"`, viewport, UTF-8, favicon (SVG), apple-touch-icon, theme-color on every page (404 was missing the last two — fixed).

| Item | Finding | Action |
|---|---|---|
| Title length | 15/17 within 28–62 chars. `About Binary Fusion` (19) and `Contact Binary Fusion` (21) are short; `Case Studies — Binary Fusion` (28) has no keyword. | Copy-doc decision → §11 |
| Brand at end | Case-study titles and `Team Augmentation — Senior Developers` carry **no brand**. | Copy-doc decision → §11 |
| Description length | 115–146 chars, all under 155. Realbex (115) could take one more benefit. | optional |
| Heading order | `/work/` jumped h1 → h3 (Lighthouse `heading-order`, W3C error). | **Fixed** (cards → h2) |
| Invalid HTML | FRA case: `<figcaption>` outside `<figure>` (W3C error, line 137). | **Fixed** (`<p>`) |
| Thin pages | `/work/` 343 words, `/contact/` 381 words. Everything else 480–1,136. | Content add → §5 (copy doc has no extra copy) |
| Duplicate content | Footer/header shared (normal). No near-duplicate bodies. Service pages each have a distinct FAQ set. | — |
| Cannibalisation | `/services/custom-software-development/` vs Home both target "custom software development company"; Home title uses exact phrase. Acceptable (Home = brand+head term, service = service intent) but internal anchor text should keep sending "custom software development" to the service page. `/solutions/training-and-assessment-platforms/` vs FRA case: distinct intent (solution vs proof). | monitor in GSC |
| Internal linking | Service pages link to their case studies ("Recent builds"); case studies link to Contact; **case studies do not link back to the service pages** that cite them. | Medium (M-4) |
| Breadcrumbs | Visible `<nav aria-label="Breadcrumb">` + BreadcrumbList on all inner pages. ✅ | |
| Images | Every content image has alt from copy-doc captions; marquee duplicates use `alt=""` + `aria-hidden`. width/height on every `<img>`. File names descriptive. | ✅ |
| Link text | No "click here". Descriptive anchors. ✅ | |
| Contrast (affects a11y score) | Primary button text on ink CTA 4.42:1 (fails AA); hub numbers 4.42:1; footer mailto distinguished by colour only (1.07:1 vs body). | Fixed (first two by UX PR #1, footer link here) |

### 3.4 Deploy hygiene

The repo root also contains `3D/` (8.2 MB), `docs/` (10 MB), `trusted partners/`, `files/`, `styleguide.html`, `hero-options.html`, `index-original.html`, `DESIGN-PLAN.md`, `TODO.md`, `CLAUDE.md`, `tools/`, and `assets/img/brand/binary-fusion-mark-3d.png` (**5.9 MB**, unreferenced). None should be deployed. Use a deploy allow-list (publish `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `favicon.svg`, `apple-touch-icon.png`, `_headers`, `_redirects`, `assets/`, and the page folders) — OWNER: which host?

### 3.5 International & local

- **hreflang: not needed.** One language (English), one URL per page, no regional variants. Adding hreflang would only add risk.
- `og:locale` is `en_US` while two of three offices are outside the US — harmless; leave.
- NAP: three addresses in the footer of every page and in Organization JSON-LD; text matches. **No phone number** anywhere (GBP needs one per location) and **no map links** — OWNER INPUT NEEDED.
- UK is claimed in copy ("live in … the UK") and in `areaServed`, but there is no UK office listing — consistent with `TODO.md` `[FILL: UK office]`.
- Google Business Profile readiness: addresses ready; needs phone, opening hours, category ("Software company"), and per-office landing content (§5).

### 3.6 E-E-A-T

| Signal | Status |
|---|---|
| Named leader | "— Bulbul, Founder & CEO" on About only; no surname, no photo, no LinkedIn (TODO) |
| Named authors | None (no blog on-domain yet) |
| About depth | 692 words, story + values + offices ✅ |
| Case evidence | 5 named clients, real screenshots for 2 (FRA, T-Ranz); 3 still logo-only |
| Certifications | "Laravel & AWS certified" claimed; no certificate links/IDs |
| Reviews | Clutch 5.0 badge (third-party, links out) ✅; review count not shown |
| Contact transparency | Email + 3 addresses ✅; no phone; form posts to `#` (TODO) |
| Privacy / terms | **Missing** — required before the form collects data (GDPR / AU Privacy Act) |

## 4. Structured data report

### 4.1 Current markup (validated by parsing every block; FAQ text diffed against visible `<summary>`/answers)

| Page(s) | Types | Result |
|---|---|---|
| Home | `@graph`: Organization (3 PostalAddress, logo, contactPoint, areaServed, knowsAbout) + WebSite | Valid. Missing `sameAs` (needs confirmed profile URLs), `telephone`, `founder`. Logo is the 180×180 apple-touch-icon — acceptable (≥112px), a dedicated square logo is better. |
| 5 service pages + Training solution | BreadcrumbList + FAQPage + Service | Valid. FAQ Q&A text matches visible text exactly (6/6 pages, 22 questions). Note: since Aug 2023 Google shows FAQ rich results only for gov/health sites — markup still helps AI/Bing, no SERP feature expected. |
| Services, Work, How We Work, About, Contact | BreadcrumbList | Valid |
| 5 case studies | BreadcrumbList (+ **Article, added in this branch**) | Valid |
| 404 | none | correct |

No errors. No markup describes invisible content. No Review/AggregateRating markup — correct: Google treats self-hosted reviews of your own business as self-serving and ineligible.

### 4.2 Added in this branch — Article on each case study (example, T-Ranz)

```json
{"@context":"https://schema.org","@type":"Article",
 "headline":"Case Study: T-Ranz Vehicle Rental Platform",
 "alternativeHeadline":"The operations platform behind a 107-vehicle rental fleet.",
 "description":"A custom rental operations system: 107-vehicle fleet, seasonal rate engine, reconciliation & a 90-column report builder. Client since 2023.",
 "url":"https://binary-fusion.com/work/t-ranz/","mainEntityOfPage":"https://binary-fusion.com/work/t-ranz/",
 "image":"https://binary-fusion.com/assets/img/work/tranz-og.jpg","inLanguage":"en",
 "author":{"@type":"Organization","@id":"https://binary-fusion.com/#organization","name":"Binary Fusion","url":"https://binary-fusion.com/"},
 "publisher":{"@type":"Organization","@id":"https://binary-fusion.com/#organization","name":"Binary Fusion","logo":{"@type":"ImageObject","url":"https://binary-fusion.com/apple-touch-icon.png"}},
 "about":{"@type":"Organization","name":"T-Ranz Rentals"}}
```
`datePublished` is recommended by Google but not required — add once the owner confirms publish dates (OWNER INPUT NEEDED). No dates were invented.

### 4.3 Recommended next (needs owner facts — do not ship with placeholders)

**Organization additions** (Home `@graph`):
```json
"sameAs": [
  "https://clutch.co/profile/<OWNER INPUT NEEDED>",
  "https://www.linkedin.com/company/<OWNER INPUT NEEDED>"
],
"telephone": "<OWNER INPUT NEEDED>",
"founder": {"@type": "Person", "name": "<OWNER INPUT NEEDED: full name>", "jobTitle": "Founder & CEO"}
```

**ProfessionalService per office** (only once each office has a phone + GBP listing; one node per office, linked to the Organization):
```json
{"@context":"https://schema.org","@type":"ProfessionalService",
 "@id":"https://binary-fusion.com/#office-roswell",
 "name":"Binary Fusion — Roswell, GA",
 "parentOrganization":{"@id":"https://binary-fusion.com/#organization"},
 "url":"https://binary-fusion.com/contact/",
 "address":{"@type":"PostalAddress","streetAddress":"695 Mansell Rd, Ste. 230","addressLocality":"Roswell","addressRegion":"GA","postalCode":"30076","addressCountry":"US"},
 "telephone":"<OWNER INPUT NEEDED>",
 "hasMap":"<OWNER INPUT NEEDED: Google Maps URL of the GBP listing>"}
```
Repeat for Gregory Hills NSW 2557 and Dhaka 1212 with their addresses (already public on the site).

**Service enrichment** (existing Service nodes): add `"offers":{"@type":"Offer","priceSpecification":{"@type":"PriceSpecification","minPrice":…,"priceCurrency":"USD"}}` **only after** the owner confirms the `[CONFIRM ranges]` items in `TODO.md`.

## 5. Keyword-to-page map, gaps, new pages

Head terms (from strategy §1.1, §1.2, §2.2 and `docs/seo-plan.md` §4.1). Intent: C = commercial/service, I = informational, N = navigational, L = local.

| Cluster | Target queries (examples) | Intent | Page today | Fit |
|---|---|---|---|---|
| Brand | binary fusion, binary fusion software | N | Home, About | ✅ |
| Custom software | custom software development company, enterprise software development, bespoke software development | C | Home + `/services/custom-software-development/` | ✅ (head term = long road) |
| SaaS | SaaS development company, multi-tenant SaaS development | C | Custom Software (section) + PQM case | ⚠ no dedicated page |
| Mobile | mobile app development company, Flutter app development, iOS Android app development | C | `/services/mobile-app-development/` | ✅ |
| UI/UX | enterprise UI UX design, dashboard design agency | C | `/services/ui-ux-design/` | ✅ |
| AI | AI integration services, AI document processing development | C | `/services/ai-development/` | ✅ |
| Augmentation | hire Laravel developers, dedicated development team, offshore Flutter developers | C | `/services/team-augmentation/` | ⚠ title lacks "hire"; no per-tech pages |
| LMS / training (spearhead) | custom LMS development, assessment platform development, exam software development | C | `/solutions/training-and-assessment-platforms/` + FRA + PQM | ✅ strongest cluster |
| Rental / fleet | car rental software development, fleet management system development | C | T-Ranz case only | ❌ no solution page |
| Prop-tech UAE | UAE Pass integration, Dubai Land Department API integration | C | Realbex case only | ⚠ case only |
| Food / marketplace | food delivery app development, multi-vendor marketplace development | C | DoshEats case only | ⚠ case only |
| Engagement / cost | software development cost, fixed price vs dedicated team | I/C | `/how-we-work/` (cost section) | ⚠ no standalone guide |
| Local | software development company Sydney / Atlanta / Dhaka | L | footer only | ❌ no location pages |
| Insights | build breakdowns, how-to | I | `blog.binary-fusion.com` (subdomain) | ⚠ authority not shared |

**Pages with no clear query:** `/work/` (hub — fine as navigation, but thin), `/contact/` (navigational, fine).

**New page ideas** (copy must come from the owner/copy doc — nothing invented here):

| Priority | Page | Intent / query | Proof available | Owner input |
|---|---|---|---|---|
| High | `/solutions/booking-and-operations-platforms/` | rental / fleet / booking software development | T-Ranz | copy, metrics |
| High | `/insights/` on the main domain (move or proxy the blog) | informational long-tail | — | decision: subfolder vs subdomain |
| High | Privacy policy + terms | trust, legal | — | legal text |
| Medium | `/technologies/laravel/`, `/flutter/` | "hire Laravel developers", "Flutter development company" | certifications, cases | copy |
| Medium | `/solutions/multi-tenant-saas/` | SaaS development | PQM | copy |
| Medium | Cost guide ("What a custom LMS costs") | high-intent informational | FAQ ranges once confirmed | confirmed price ranges |
| Low | Location pages (Australia, United States) | local | real offices | unique local content, phone, clients — no city-swap templates |
| Low | Case studies for Dosh Network, Caviar Dynasty, iScholaris (live-site URLs that now redirect to `/work/`) | preserve old rankings | live site portfolio | permission + copy |


## 6. Performance findings

### 6.1 After-fix detail per page (mobile unless stated)

| Page | LCP element (as reported by Lighthouse) | FCP s | LCP s | Speed Index s | TTFB ms (local) | Desktop LCP s | Unused CSS KB |
|---|---|---|---|---|---|---|---|
| Home | `img` | 0.91 | 1.81 | 1.35 | 44 | 0.42 | 0 |
| Services hub | `img` | 1.02 | 1.62 | 1.02 | 15 | 0.48 | 14 |
| Custom software | `img` | 1.02 | 1.62 | 1.02 | 21 | 0.39 | 13 |
| Mobile apps | `img` | 0.94 | 1.69 | 0.94 | 19 | 0.42 | 13 |
| UI/UX | `img` | 1.02 | 1.70 | 1.02 | 18 | 0.47 | 13 |
| AI | `h2` | 1.03 | 1.63 | 1.03 | 19 | 0.48 | 13 |
| Team augmentation | `img` | 1.02 | 1.62 | 1.02 | 18 | 0.46 | 13 |
| Training solution | `img` | 1.02 | 1.62 | 1.02 | 19 | 0.47 | 13 |
| Work hub | `img` | 0.91 | 1.96 | 0.91 | 15 | 0.41 | 14 |
| FRA case | `img` | 1.02 | 1.92 | 1.02 | 20 | 0.57 | 13 |
| T-Ranz case | `img` | 1.04 | 2.24 | 1.04 | 19 | 0.60 | 13 |
| PQM case | `img` | 1.02 | 1.77 | 1.02 | 17 | 0.48 | 14 |
| Realbex case | `img` | 1.02 | 1.62 | 1.02 | 16 | 0.48 | 14 |
| DoshEats case | `img` | 1.02 | 1.77 | 1.02 | 16 | 0.48 | 14 |
| How we work | `img` | 1.02 | 1.62 | 1.02 | 17 | 0.44 | 13 |
| About | `img` | 1.02 | 1.62 | 1.02 | 16 | 0.48 | 13 |
| Contact | `img` | 1.03 | 1.63 | 1.03 | 16 | 0.52 | 14 |

**Reading the LCP column.** On most pages Lighthouse names the header logo. The hero copy enters with the owner-approved fade-up (starts at `opacity: 0`), and Chrome does not count an element that first paints transparent as an LCP candidate. The reported LCP is therefore honest about *when the page first shows content* but understates when the headline is readable by roughly the entrance duration (≤ 0.5 s). Not a defect; do not lengthen the entrance.

### 6.2 Critical path

| Finding | Before | After | Evidence |
|---|---|---|---|
| Render-blocking requests | `fonts.googleapis.com` CSS (≈ 940–955 ms blocked, mobile) + `styles.css` | `styles.css` only (≈ 300 ms) | `render-blocking-insight`, Home r2 |
| Font delivery | 2 extra origins (DNS+TLS each), 47.7 KB woff2 discovered late | same-origin 47.3 KB variable woff2, `preload`ed, one file for 400–700 | network-requests |
| Font CLS | up to 0.036 (About, desktop) | 0.000 (`size-adjust` fallback) | scorecard |
| Home waterfall | hero bundle (108 KB br) requested at ~125 ms, competing with CSS/font; long tasks 162–323 ms during load | bundle requested after `load` + idle; one 151 ms long task well after LCP | `long-tasks`, Home r2 |
| Preconnect | 2 (Google) | none needed (single origin) | |
| Inline scripts | Home has two small inline blocks (panels, hero loader) | unchanged; fine | |

### 6.3 JavaScript

| File | Raw | gzip | Brotli | Notes |
|---|---|---|---|---|
| `main.js` | 11.4 KB | 3.6 KB | 3.1 KB | Under the 14 KB rule. `defer`. No long task > 50 ms on inner pages. |
| `hero-mark.bundle.js` (Home only) | 522 KB | 133 KB | 110.6 KB | Approved exception. 37.7 KB (34 %) unused per Lighthouse coverage. See §7. |
| `vendor/three.module.js` | 1,295 KB | — | — | Build input only; must not be deployed/linked (it is not). |

No third-party JavaScript. No deprecated APIs, no console errors (Best Practices audits pass).

### 6.4 CSS

`styles.css` 92.6 KB raw / 19.6 KB gzip / 16.4 KB Brotli, one render-blocking file. Lighthouse reports ~13–14 KB of unused rules per inner page (Home-only sections) and 0 on Home. It still contains preview-only blocks (dark hero variant B, `.bm-*` animated SVG mark, `?hero=light` toggles). Removing them would cut roughly a fifth of the file (estimate from line ranges, not measured) but they are kept "for reference" per `CLAUDE.md`, so this is an owner call (§11). Splitting CSS per page is not worth it at 16 KB.

Expensive properties: `backdrop-filter` on 2 rules (nav capsule 20 px, mobile 12 px) — within the ≤ 3 cap. `filter: blur(48–80px)` on 7 decorative orb/glow rules; all are static layers moved with `transform` only. `will-change: transform` on 2 rules (orbs, auto-pan) — appropriate. All 30+ `@keyframes` animate only `transform`/`opacity` (script-checked). Layout-animating transitions: `flex-grow` on the service panels (owner-approved exception) and the sweep buttons' `width/height` pseudo-element (small, hover-only). Lighthouse `non-composited-animations` lists ~10 elements on Home, no CLS contribution.

### 6.5 Images

All `<img>` have width/height; below-fold images are `loading="lazy"` (now also `decoding="async"`); case-study hero screenshots are eager with `fetchpriority="high"`. Remaining: screenshots ship one size (1600 w / 1440 w) to every device — a 960 w `srcset` variant would save a further ~30 KB (FRA) and ~55 KB (T-Ranz) on phones (measured by test encode). Logos in the Home marquee are rendered twice (22 `<img>`, 11 unique files, browser de-duplicates the downloads).

### 6.6 Layout shift, caching, third parties

CLS sources found: font swap only (fixed). Hero canvas has a reserved box; sticky CTA bar is fixed-position; nothing is injected above content. Cache: the test server sent 1-year cache on assets, so `uses-long-cache-ttl` passes; production must send the `_headers` values. Third parties after this branch: **none** on page load (Google Fonts removed). Outbound links only: Clutch, blog subdomain, realbex.com.

### 6.7 Best practices & security

HTTPS/HSTS/CSP cannot be verified until the new build is hosted; the live host sends **none** of HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. No mixed content in the build (all asset URLs root-relative). W3C Nu checker: 2 errors before (heading skip on `/work/`, `<figcaption>` outside `<figure>` on FRA) — both fixed; remaining output is the informational "Section lacks heading" warning on 6 pages (decorative/CTA sections).

## 7. Three.js hero deep-dive

**What it is.** `hero-mark.bundle.js`: esbuild bundle of `hero-mark.js` + the parts of Three.js r0.167 it imports. Transmission (glass) material = scene rendered twice per frame; PMREM environment generated at start; extruded geometry with 28 bevel segments welded on the main thread.

| Property | Measured |
|---|---|
| Size | 522 KB raw · 133 KB gzip · 110.6 KB Brotli · 37.7 KB unused (34 %) |
| Tree-shaken | Partly (ES-module import of the monolithic `three.module.js`; esbuild drops unused exports, but Three's renderer pulls most of the core) |
| Load strategy | Before: `<script type="module">` at end of body, fetched during load. **After: injected after `load` + `requestIdleCallback`** |
| Init cost, 4× CPU throttle, real GPU (Metal) | v24 (start of audit): long tasks 234 + 464 ms. v25/26 (current): 104 + 172 ms |
| Lighthouse TBT attributable (Home mobile) | Before 161 ms total; after 66 ms, all after LCP |
| Frame rate | 61 fps, ~5 draw calls/frame, canvas 492×492 px at a 412 px-wide viewport (Apple M5 — **not** representative of a mid-range Android GPU) |
| Pauses off-screen / hidden tab | Yes: draw calls 301/s in view → **0/s** scrolled away (IntersectionObserver + `visibilitychange`, added by the UX session during this audit; the first measurement of v24 had neither) |
| DPR cap | 2 desktop, 1.5 touch |
| Reduced motion | Single static frame, no loop |
| Fallback | Static image revealed on WebGL failure or no-JS (now a lazy 36 KB WebP; was a 299 KB PNG downloaded on every visit while hidden). Verified painting with JS off and WebGL off: `home-nojs-nowebgl.png` |

**Cost of the hero, isolated (before fixes, mobile, 3 runs each):** Home with the bundle blocked: performance 95–96, LCP 2.72–2.80 s, TBT 0. Home with it: 74, 4.75 s, 161 ms. So the mark cost ~21 points and ~2 s of LCP when it loaded on the critical path. After deferral Home scores 99 with the mark still live.

**Remaining options (owner trade-offs, none recommended as "delete"):**

| Option | Saving | Cost / risk | Effort |
|---|---|---|---|
| A. Keep as is (deferred) | — | 108 KB + GPU work for every visitor, after first paint | done |
| B. Static poster first, swap to WebGL when ready | Mark visible ~1–1.5 s sooner on slow connections (estimate; hero-ready time measured 1.5–1.8 s on localhost) | Needs a poster that matches the first WebGL frame exactly or the swap is visible | M |
| C. No WebGL on small screens / `saveData` / low `deviceMemory`: show the static mark | 108 KB and all GPU/battery cost on phones (measured size) | Phones lose the live tilt (it needs a pointer anyway) | S |
| D. Trimmed Three build (import from `three/src` paths, drop unused loaders/materials) | up to ~37 KB Brotli-equivalent of unused code (Lighthouse coverage; real saving likely less) | Fragile across Three upgrades | M |
| E. Lower geometry (`bevelSegments` 28 → ~12, torus 220 → ~120 segments) | Shorter init long task (not measured; proportional to vertex count) | Must be checked visually: owner rule is "no facets" | S |

## 8. Asset optimisation table

Converted in this branch (cwebp q78–80, resized to rendered size where oversized). Originals stay in the repo for share images and future re-encodes.

| File | Before | After | Action |
|---|---|---|---|
| `work/tranz-site.jpg` (1440×1900) | 357 KB | 114 KB | → WebP |
| `work/fra-dashboard.jpg` (1600×1084) | 191 KB | 58 KB | → WebP |
| `work/fra-app-1.png` | 207 KB | 12 KB | → WebP |
| `work/fra-app-2.png` | 103 KB | 14 KB | → WebP |
| `work/fra-app-3.png` | 50 KB | 10 KB | → WebP |
| `work/fra-ios-1..3.jpg` | 105 / 108 / 79 KB | 26 / 31 / 19 KB | → WebP |
| `work/tranz-app-1..3.jpg` | 83 / 77 / 55 KB | 25 / 20 / 14 KB | → WebP |
| `clients/driveways.png` (1428×452 shown ≤ 48 px high) | 198 KB | 8 KB | resize to 96 px high → WebP |
| `clients/datocomm.png` | 95 KB | 5 KB | same |
| `clients/dosheats.png` (2000×291) | 41 KB | 8 KB | same |
| `clients/pqm.png`, `yum2go.png`, `aargon-logo.png`, `realbex.png`, `pediatric.png` | 24 / 22 / 19 / 13 / 11 KB | 8 / 6 / 8 / 7 / 1 KB | → WebP |
| `brand/clutch-logo.png` (500×143 shown at 59×17) | 13 KB | 2 KB | resize 180 w → WebP |
| `brand/binary-fusion-mark-3d-static.png` (hero fallback) | 299 KB, eager while hidden | 36 KB, lazy | 800 w WebP |
| Default share image | 1600×1084 (cropped unpredictably by X/LinkedIn) | `work/fra-og.jpg` 1200×630, 101 KB | new file |
| Inter | Google Fonts, 2 origins | `assets/fonts/inter-latin.woff2` 47 KB (+ latin-ext 83 KB, loaded only if needed) | self-host |

Still open:

| File | Now | Target | Action |
|---|---|---|---|
| `work/tranz-site.webp` | 114 KB | ~59 KB on phones | add 960 w `srcset` variant |
| `work/fra-dashboard.webp` | 58 KB | ~28 KB on phones | add 960 w `srcset` variant |
| `work/tranz-og.jpg`, `fra-og.jpg` | 110 / 101 KB | keep JPEG (share scrapers), ≤ 100 KB | optional re-encode |
| `brand/binary-fusion-mark-3d.png` | 5.9 MB, unreferenced | 0 | exclude from deploy |
| `clients/webmobilefusion.png`, `assets/img/FRA/*` | 110 KB / 1.4 MB, unreferenced | 0 | exclude from deploy |
| AVIF | — | further −10–25 % vs WebP (test encodes) | needs `<picture>`; low priority |

## 9. Recommended headers / caching config

Shipped in this branch as `_headers` + `_redirects` (Netlify / Cloudflare Pages syntax). Summary:

| Path | Cache-Control |
|---|---|
| HTML (`/`, `/*.html`, folder URLs) | `public, max-age=0, must-revalidate` |
| `/assets/css/*`, `/assets/js/*` (versioned `?v=N`) | `public, max-age=31536000, immutable` |
| `/assets/fonts/*` | `public, max-age=31536000, immutable` |
| `/assets/img/*` (not versioned) | `public, max-age=2592000, stale-while-revalidate=86400` |

Security headers on everything: HSTS (1 year, includeSubDomains), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic/geo/payment/usb off), `X-Frame-Options: DENY`, enforcing CSP `frame-ancestors 'none'; base-uri 'self'; object-src 'none'`, plus a **Report-Only** full CSP (inline scripts/styles still exist, and the future form endpoint will need `form-action`/`connect-src` additions) — promote to enforcing after a week with no reports.

`?v=N` query busting works with `immutable` as long as every change bumps N (the current workflow). Content-hashed file names would remove the human step; not required.

Compression: serve Brotli (fallback gzip) for HTML/CSS/JS/SVG/JSON/XML. Measured: styles.css 92.6 KB → 16.4 KB br; hero bundle 522 KB → 110.6 KB br; main.js 11.4 KB → 3.1 KB br. HTTP/2 or HTTP/3 (any modern CDN).

**Apache (`.htaccess`) equivalent**, if the host stays on Apache/PHP:
```apache
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://binary-fusion.com%{REQUEST_URI} [L,R=301]
RewriteRule ^about-us/?$ /about/ [L,R=301]
RewriteRule ^(contact-us|quote)/?$ /contact/ [L,R=301]
RewriteRule ^portfolio/?$ /work/ [L,R=301]
RewriteRule ^portfolio-details-tranz/?$ /work/t-ranz/ [L,R=301]
RewriteRule ^portfolio-details-nstn/?$ /work/pqm-nstn/ [L,R=301]
RewriteRule ^portfolio-details-realbex/?$ /work/realbex/ [L,R=301]
RewriteRule ^portfolio-details-dosh-eats/?$ /work/dosheats/ [L,R=301]
RewriteRule ^portfolio-details-(dosh-network|caviar-dynasty|ischolaris)/?$ /work/ [L,R=301]
ErrorDocument 404 /404.html
<FilesMatch "\.(css|js|woff2)$">Header set Cache-Control "public, max-age=31536000, immutable"</FilesMatch>
<FilesMatch "\.(webp|jpg|png|svg)$">Header set Cache-Control "public, max-age=2592000"</FilesMatch>
<FilesMatch "\.html$">Header set Cache-Control "public, max-age=0, must-revalidate"</FilesMatch>
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "DENY"
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript image/svg+xml application/xml
```

**nginx**: `return 301 https://binary-fusion.com$request_uri;` server blocks for http and www; `error_page 404 /404.html;`; `location ~* \.(css|js|woff2)$ { add_header Cache-Control "public, max-age=31536000, immutable"; }`; `brotli on; gzip on;`; the redirect map as `location = /about-us { return 301 /about/; }` lines.

## 10. Performance budget proposal

| Metric (Lighthouse mobile, Moto G Power, simulated slow 4G) | Budget | Home | Inner pages |
|---|---|---|---|
| LCP | ≤ 2.5 s (stretch 2.0 s) | 1.81 s ✅ | 1.62–2.24 s ✅ |
| CLS | ≤ 0.05 | 0.000 ✅ | 0.000 ✅ |
| TBT (lab proxy for INP) | ≤ 200 ms | 66 ms ✅ | 0 ms ✅ |
| INP (field, once CrUX exists) | ≤ 200 ms | no field data | no field data |
| Transfer, initial load, excluding hero WebGL bundle | ≤ 300 KB | 171 KB ✅ | 74–273 KB ✅ |
| Hero WebGL bundle (br) | ≤ 115 KB, never on the critical path | 110.6 KB | — |
| Requests (initial) | ≤ 20 Home / ≤ 12 inner | 19 ✅ | 6–11 ✅ |
| CSS (br) | ≤ 20 KB | 16.4 KB | 16.4 KB |
| main.js (br, rule ≤ 14 KB raw) | ≤ 14 KB raw | 11.4 KB raw ✅ | same |
| Any single image | ≤ 150 KB (screenshots), ≤ 15 KB (logos) | max 58 KB ✅ | max 114 KB ✅ |

Enforce with `lighthouse-ci` `assert` presets (or a pre-deploy script running Lighthouse 3× and comparing the median against these numbers).

## 11. Owner trade-offs and questions

**Trade-offs**
1. **WebGL hero** — options A–E in §7. Current state (A) already meets the budget; C is the cheapest further win for phones.
2. **Preview-only CSS** (dark hero B, animated SVG mark, toggles) stays in the production stylesheet "for reference". Removing it shrinks CSS for every visitor; keeping it preserves the `?hero=` toggles.
3. **Hero fade-up** hides the headline from LCP accounting (§6.1). Leave it.
4. **Auto-pan frames** cost 4 Best Practices points on two case studies. Leave them.
5. **Titles are copy-doc verbatim.** Five case-study titles and Team Augmentation carry no brand; About/Contact/Work titles are short and keyword-free. Changing them means changing the copy doc.

**Questions (OWNER INPUT NEEDED)**
1. Which host will serve the new build (Netlify / Cloudflare Pages / Apache / nginx)? Decides whether `_headers`/`_redirects` work as shipped or need the `.htaccess`/nginx version in §9.
2. Real Clutch profile URL, LinkedIn company URL, other profiles (for `sameAs`).
3. A phone number per office, and are Google Business Profiles wanted for all three?
4. Founder's full name / photo / LinkedIn for About and schema.
5. Publish dates for the five case studies (`datePublished`).
6. Insights: move to `/insights/` on the main domain, or stay on `blog.`?
7. Form endpoint + booking tool, and who supplies the privacy policy?
8. The three live-site portfolio pages with no new case study (Dosh Network, Caviar Dynasty, iScholaris): rebuild, or redirect to `/work/` as shipped?
9. Analytics choice (GA4 vs Plausible/Fathom) — affects CSP and the cookie-consent question.
10. UK office: list it or drop "UK" from office-related copy?

## 12. Prioritised fix list

Status: ✅ fixed in this branch · ⚙ config shipped, host must apply · ⬜ open.

### Critical
| ID | Page(s) | Issue | Evidence | Fix | Gain | Effort | Status |
|---|---|---|---|---|---|---|---|
| C-1 | launch | Live URLs have no redirect to new URLs | §3.2 (12 live URLs return 200 today) | `_redirects` 301 map (or `.htaccess` in §9) | Keeps existing rankings/links | S | ⚙ |
| C-2 | Home | Mobile LCP 4.75 s, perf 74; WebGL bundle + fonts on critical path | `lighthouse-before.txt`, `home-controls-before.txt` | `index.html`: inline loader injects `hero-mark.bundle.js` after `load` + idle; fonts self-hosted | LCP 1.81 s, perf 99 | S | ✅ |
| C-3 | Contact, all | Form `action="#"`, no privacy policy | `contact/index.html`, `TODO.md` | Wire endpoint; add `/privacy/`; link in footer | Leads can arrive; legal | M | ⬜ owner |

### High
| ID | Page(s) | Issue | Evidence | Fix | Gain | Effort | Status |
|---|---|---|---|---|---|---|---|
| H-1 | all | Render-blocking Google Fonts | `render-blocking-insight` ≈ 950 ms | `@font-face` in `styles.css` §0 + `<link rel="preload" … inter-latin.woff2>` | FCP 1.6–1.7 → 1.0 s | S | ✅ |
| H-2 | image pages | Oversized PNG/JPG | §8 | WebP at rendered size; `fetchpriority`, `decoding` | 667 → 258 KB (Mobile apps), 703 → 273 KB (Work) | S | ✅ |
| H-3 | host | `www` serves 200; http→https only on apex | curl, §3.2 | Host-level 301 `www` → apex | No duplicate host | S | ⬜ host |
| H-4 | host | No cache/security headers | curl -I live site | `_headers` (§9) | Repeat views, trust signals | S | ⚙ |
| H-5 | deploy | Preview pages, `docs/`, `3D/`, 5.9 MB PNG deployable | §3.4 | Deploy allow-list | No leaks/index bloat | S | ⬜ |
| H-6 | Home | Organization lacks `sameAs`, phone, founder | §4.1 | Snippet in §4.3 | Entity/knowledge panel | S | ⬜ owner |
| H-7 | all | No analytics / Search Console / Bing | — | Verify domain, submit sitemap, add analytics | Measurement | S | ⬜ owner |
| H-8 | site | Blog on subdomain; no niche solution/tech pages | §5 | `/insights/`, booking-platform solution page | Long-tail traffic | L | ⬜ owner |

### Medium
| ID | Page(s) | Issue | Evidence | Fix | Gain | Effort | Status |
|---|---|---|---|---|---|---|---|
| M-1 | all | Contrast 4.42:1 (primary button on ink, hub numbers), footer link colour-only, `/work/` heading skip | Lighthouse a11y 94–96 | `#fff` button text; `--accent-text`; underline; cards `h2` | A11y 100 | S | ✅ (with UX PR #1) |
| M-2 | all but T-Ranz | Share image 1600×1084, no alt | head | `fra-og.jpg` 1200×630 + `og:image:alt`, `twitter:image:alt` | Clean link previews | S | ✅ |
| M-3 | case studies | No Article schema | §4 | Article JSON-LD (landed via content session's commit; duplicate avoided) | Richer entity data | S | ✅ |
| M-4 | case studies | No links back to the service pages that cite them | link graph | Add "Services used" links (snapshot bar already lists services as text) | Internal relevance | S | ⬜ |
| M-5 | Work, Contact | Thin (343 / 381 words) | `onpage.txt` | Work hub got its own intro in the content session; contact is fine as navigational | — | S | partly |
| M-6 | 8 pages | Titles short or unbranded | §3.3 | Copy-doc change | CTR | S | ⬜ owner |
| M-7 | PQM, Realbex, DoshEats | Logo instead of product screenshot | `TODO.md` | Supply screenshots | Trust, image search | M | ⬜ owner |
| M-8 | FRA, T-Ranz, cards | One screenshot size for all devices | §6.5 | 960 w `srcset` variants | −30–55 KB on phones | S | ⬜ |
| M-9 | Home | 37.7 KB unused in hero bundle | `unused-javascript` | §7 option C or D | Fewer bytes on phones | M | ⬜ |
| M-10 | all | Preview-only CSS in production file | §6.4 | Owner decision | ~3 KB Brotli (estimate) | S | ⬜ owner |

### Low
| ID | Page(s) | Issue | Fix | Status |
|---|---|---|---|---|
| L-1 | 6 pages | W3C warning "Section lacks heading" | Use `<div>` for decorative sections or add `.sr-only` headings | ⬜ |
| L-2 | 404 | Missing theme-color / apple-touch-icon | Added | ✅ |
| L-3 | robots | `index-original.html` both disallowed and noindex | Don't deploy it (H-5) | ⬜ |
| L-4 | case studies | Article lacks `datePublished` | Owner dates | ⬜ owner |
| L-5 | FRA, T-Ranz | `image-aspect-ratio` (auto-pan) | By design | n/a |
| L-6 | host | Full CSP is Report-Only | Enforce after a clean week | ⬜ |
| L-7 | all | Clutch URL unverified (403 to bots) | Confirm real URL | ⬜ owner |
| L-8 | FRA | `<figcaption>` outside `<figure>` | → `<p>` | ✅ |

**Counts:** Critical 3 (1 fixed, 1 config shipped, 1 open) · High 8 (2 fixed, 1 config shipped, 5 open) · Medium 10 (3 fixed, 1 partly, 6 open) · Low 8 (2 fixed, 1 by design, 5 open).

## 13. Quick wins still open (< 30 min each)

1. Apply `_redirects`/`_headers` on the host (or paste the `.htaccess` block from §9) and add the `www` → apex 301.
2. Deploy allow-list so preview files and `docs/` never ship.
3. Add confirmed `sameAs` URLs to the Home Organization JSON-LD.
4. Verify the domain in Search Console and Bing Webmaster Tools; submit `sitemap.xml`.
5. Link each case study's "Services" snapshot items to the matching service pages.
6. Add 960 w `srcset` variants for the two large screenshots.
7. Confirm the Clutch profile URL.

---

### Evidence files (`docs/seo-perf-review/`)

| File | Contents |
|---|---|
| `lighthouse-before.txt` / `.json` | Median + all three runs per page/profile, commit `60443e2` |
| `lighthouse-after.txt` / `.json` | Same, this branch |
| `home-controls-before.txt` | Home with the hero bundle blocked (3× mobile, 3× desktop) and with real-GPU flags |
| `hero-webgl-v24.jsonl`, `hero-webgl-before.jsonl`, `hero-webgl-after.jsonl` | Puppeteer probe: renderer, time-to-ready, fps, draw calls in view / scrolled away, long tasks, at 1× and 4× CPU |
| `onpage.txt` | Per page: title, description, canonical, headings, OG, JSON-LD types, head links, images |
| `crawl.txt` | Internal link status + inbound counts, external link list |
| `home-nojs-nowebgl.png` | Home with JS and WebGL disabled (fallback mark paints) |
