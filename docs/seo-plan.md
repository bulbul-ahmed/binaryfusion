# Binary Fusion — SEO Audit & Growth Plan

_Audit date: 15 Dec 2026 · Scope: all 17 public pages of the static site_

---

## 1. Verdict: is the site SEO-optimized?

**The on-page basics are strong. The things that bring in traffic and clients are not set up yet.**
Search engines can read the site correctly, but at launch it has no authority, no
content engine and no tracking. Google will index it. It won't rank it for competitive
terms until the off-page and content work below is done.

| Area | Status | Notes |
|---|---|---|
| Unique `<title>` + meta description per page | ✅ Good | All within length limits, keyword-led, taken from the copy doc |
| Canonical URLs, `lang`, one `<h1>` per page | ✅ Good | |
| Clean folder URLs, breadcrumbs | ✅ Good | BreadcrumbList schema on every inner page |
| FAQPage schema | ✅ Good | On the 5 service pages + training solution |
| `sitemap.xml` + `robots.txt` | ✅ Good | robots now also blocks the dev/preview files |
| Image alt text | ✅ Good | Every image has one, from the copy-doc captions |
| Semantic HTML, mobile, no JS needed to read content | ✅ Good | Static HTML: the best case for crawling |
| Organization / WebSite / Service schema | ✅ **Fixed today** | See §2 |
| Social share previews (OG/Twitter) | ✅ **Fixed today** | Added dimensions, site name, locale and a T-Ranz-specific image |
| Layout shift (CLS) from images | ✅ **Fixed today** | Added width/height to 40 images |
| Page weight / Core Web Vitals | ✅ **Fixed today** | 3D hero bundled + minified: 1.2 MB → 511 KB (135 KB gzipped) |
| **Analytics + Search Console** | ❌ Missing | You can't see rankings, traffic or leads |
| **Blog / content engine** | ❌ Missing | Insights points to a subdomain that doesn't exist yet |
| **Backlinks / authority** | ❌ Weak | Main ranking factor for "software company" terms |
| **Google Business Profiles** | ❌ Missing | 3 real offices, none listed |
| Contact form + booking | ❌ Not wired | Traffic can't become leads yet (form posts to `#`) |
| Thin pages | ⚠️ Minor | `/work/` (341 words) and `/contact/` (379 words) are light |

---

## 2. Foundation fixes made today (in code)

1. **Home JSON-LD upgraded** to an `@graph` with:
   - `Organization` (stable `@id`, logo, image, `areaServed` AU/UK/US/UAE, `knowsAbout`, sales `contactPoint`, all 3 offices)
   - `WebSite` (publisher points to the Organization)
2. **`Service` schema** on all 5 service pages + the training-platform solution page.
   Each one links back to the Organization `@id` and lists the four markets.
3. **Open Graph completed on all 17 pages:** `og:image:width/height`, `og:site_name`,
   `og:locale`. Case studies use `og:type=article`.
4. **T-Ranz has its own share image** (`/assets/img/work/tranz-og.jpg`, 1200×630).
   Before, it showed the FRA screenshot when shared.
5. **`apple-touch-icon.png`** (180×180) + `theme-color` on every page.
6. **CLS fix:** intrinsic `width`/`height` on every raster image (client logos, phone
   screens, case-study frames), plus a `height:auto` guard on `.logo-card img`.
7. **Font payload:** Home no longer downloads the unused Inter 800/900 weights.
8. **Indexing hygiene:** `index-original.html` now `noindex` (it duplicated Home).
   `robots.txt` blocks `styleguide.html`, `hero-options.html` and `index-original.html`.
   The 404 page no longer has a canonical tag (it conflicted with `noindex`).
9. Stylesheet cache-bust bumped to `styles.css?v=9`.

---

## 3. Remaining technical work (before / at launch)

### 3.1 Three.js — done
Home now loads `assets/js/hero-mark.bundle.js`, built with esbuild: minified, with only the
Three.js code the mark uses. Size went from 1.2 MB to 511 KB (260 KB → 135 KB gzipped). After editing `hero-mark.js`,
run `tools/build-hero-mark.sh`. Possible next step: on small screens, show the static PNG instead of the WebGL mark.

### 3.2 Hosting & deploy checklist
- HTTPS only. Redirect `www` → apex (or the reverse) with **301**. Keep trailing-slash URLs consistent.
- Turn on Brotli/gzip. Set long cache headers on `/assets/` (files are already version-busted).
- **Don't deploy** `styleguide.html`, `hero-options.html`, `index-original.html`, `/3D/`, `/docs/`.
- Serve `404.html` with a real **404 status** (not a 200 soft-404).
- Optional: convert the PNG/JPG screenshots to WebP/AVIF. `fra-app-1.png` alone is 207 KB.

### 3.3 Measurement (do on day 1)
- **Google Search Console** + **Bing Webmaster Tools**. Verify the domain and submit `sitemap.xml`.
  Bing also feeds ChatGPT search and Copilot.
- **Analytics:** GA4, or Plausible/Fathom for privacy. Track the contact-form submit
  and the "Book a call" clicks as conversions.
- Run PageSpeed Insights on Home, one service page and one case study. Target LCP < 2.5s,
  INP < 200ms, CLS < 0.1.

### 3.4 Small on-page items (owner decision: the copy doc is the source of truth)
- `Team Augmentation — Senior Developers`: consider "Hire Senior Developers — Team Augmentation | Binary Fusion".
- `About Binary Fusion` / `Contact Binary Fusion` are fine. Could add "Custom Software Company in Dhaka, Sydney & Atlanta" if it fits.
- Add `sameAs` to the Organization schema once the real **Clutch**, **LinkedIn**, GoodFirms
  and Google Business Profile URLs are confirmed. This is a strong entity signal for Google and AI search.
- `/work/` index: add 1–2 lines of copy per case card (industry, country, result). That fixes the thin page.

---

## 4. Growth strategy: how to reach more clients

### 4.1 Where you can actually win
Head terms like "custom software development company" are dominated by large agencies
and directories, so expect years, not months. Your advantage is **proof in specific
niches**. Target long-tail, high-intent searches where a buyer already knows what they need:

| Cluster | Example target queries | Proof you already have |
|---|---|---|
| **Training / LMS platforms** | custom LMS development · assessment platform development · exam software for recruitment · CPD/safeguarding training platform | FRA, PQM/NSTN |
| **Vehicle rental / fleet software** | car rental software development · custom fleet management system · rental booking engine development | T-Ranz (107 vehicles) |
| **UAE prop-tech** | UAEPass integration developer · Dubai Land Department API integration · real-estate platform development Dubai | Realbex |
| **Marketplaces / food delivery** | food delivery app development · multi-vendor marketplace development | DoshEats |
| **Hire / augment** | hire Laravel developers · offshore Flutter developers · dedicated development team Bangladesh · Laravel development company Australia | Team augmentation offer |
| **AI integration** | AI document processing development · custom AI assistant on company data | AI service page |

### 4.2 New pages to build (in priority order)
1. **Industry pages** (`/industries/…`): education & training, transport & rental,
   real estate, food & marketplaces. Each one = the problem + a case study + FAQ + CTA.
2. **Technology pages** (`/technologies/laravel/`, `flutter/`, `react/`, `node/`, `aws/`).
   These catch "hire X developers" and "X development company" searches.
3. **Location pages**, only where there's a real office or real clients:
   Australia (Sydney / Gregory Hills), United States (Atlanta / Roswell), UAE (Dubai), UK.
   Each needs unique content: local clients, timezone overlap, the address. **No templated
   city-swap pages**: Google penalises them.
4. **Cost / decision pages**: these attract buyers who are about to purchase.
   "How much does a custom LMS cost?", "Flutter vs native in 2027",
   "Build vs buy rental software", "Offshore vs local development team".

### 4.3 Content engine (the Insights section)
- **Move Insights to `/insights/` on the main domain**, not `blog.binary-fusion.com`.
  A subfolder passes its authority to the service pages, and a subdomain mostly doesn't.
- Cadence: **2 solid articles/month**, each 1,200–2,000 words, written or reviewed by a
  named engineer with an author bio. That is E-E-A-T: real experience with real projects.
- Every article links to one service page + one case study. Every case study links back.
- Formats that work for agencies: build breakdowns ("How we built a 90-column report
  builder"), cost guides, comparisons, checklists ("RFP template for an LMS project").
- Add `Article` schema + author `Person` schema when the blog launches.

### 4.4 Authority & off-page (the biggest ranking lever)
- **Clutch:** push from the current review count to **8–15 reviews**. Start with FRA and
  T-Ranz. Clutch profiles themselves rank for "top Laravel developers [country]".
- **Also list on:** GoodFirms, DesignRush, The Manifest, Sortlist, TechBehemoths.
  Each one is a backlink and a lead source.
- **Google Business Profile** for Gregory Hills NSW, Roswell GA and Dhaka. Free, and
  it shows up in Maps and "software company near me" searches. Ask clients for Google reviews.
- **Client credit links:** ask FRA, T-Ranz, PQM and the others for a "Built by Binary
  Fusion" footer link or a mention on their about/partners page.
- **Co-marketing:** publish each case study with the client and share it from both LinkedIn pages.
- **Founder/engineer LinkedIn:** post the case studies and build notes weekly. LinkedIn
  is where your B2B buyers actually are.
- **Digital PR:** contribute to industry publications (EdTech, fleet/rental trade media,
  UAE prop-tech). Answer journalist requests (Qwoted, Featured).

### 4.5 AI search visibility (ChatGPT, Perplexity, Google AI Overviews)
More and more buyers ask an AI "who builds custom LMS platforms?". To be cited:
- Keep facts consistent everywhere: name, founding year, offices, services. Consistency
  across Clutch, LinkedIn, GBP, the site and the schema tells the AI these all describe one company.
- Clear Q&A blocks: the FAQ sections already help. Add them to industry and technology pages.
- Get mentioned on third-party lists (Clutch, GoodFirms, "top X companies" articles).
  AI answers lean heavily on these.
- Bing Webmaster Tools matters here (ChatGPT search uses Bing's index).

### 4.6 Conversion: traffic only matters if it becomes leads
- Wire the contact form (Formspree / HubSpot) and add **Calendly** for "Book a 30-minute call".
- Add a privacy policy (required before the form collects data under GDPR / AU Privacy Act).
- Put a CTA after every case study and FAQ block (mostly in place already).
- Track: visits → form/booking → qualified call → proposal → won. Review it monthly.

---

## 5. 12-month roadmap

| Phase | When | Work | Outcome |
|---|---|---|---|
| **0 · Launch-ready** | Weeks 1–2 | Hosting checklist · GSC/Bing/analytics · form + Calendly · privacy policy · `sameAs` | Site indexed, fast, measurable, captures leads |
| **1 · Entity & local** | Month 1 | Google Business Profiles ×3 · Clutch review push · GoodFirms/DesignRush/Manifest listings · client credit links | First backlinks, brand searches resolve, Maps presence |
| **2 · Niche pages** | Months 2–3 | 4 industry pages · 3 technology pages (Laravel, Flutter, React) · `/insights/` launch with 4 articles | Ranking for long-tail niche terms |
| **3 · Content engine** | Months 3–6 | 2 articles/month · 2 cost/comparison guides · location pages (AU, US, UAE) | Steady organic growth, first inbound leads from search |
| **4 · Scale authority** | Months 6–12 | Digital PR · guest posts · new case study every quarter · refresh top pages | Compete for mid-tail terms ("Laravel development company Australia") |

**Realistic expectations:** niche long-tail terms in 3–6 months. Competitive mid-tail
in 6–12 months. Broad head terms need sustained link-building beyond 12 months.

## 6. KPIs to track monthly
- Organic clicks and impressions (Search Console), split into branded and non-branded
- Number of keywords in the top 10 / top 3, per cluster in §4.1
- Referring domains (backlinks)
- Clutch review count + rating
- Organic → form/booking conversions, and qualified leads from organic
- Core Web Vitals pass rate (Search Console)
