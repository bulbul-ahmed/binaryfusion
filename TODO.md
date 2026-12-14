# TODO — open fills, confirms, and wiring

Every `[FILL]`/`[CONFIRM]` marker omitted from rendered pages is logged here with its
location. Nothing bracketed is visible on any page. Resolve before publishing.

## Global (header / footer — affects every page)

- [ ] **Insights destination** — nav + footer + insights teaser currently link to
      `https://blog.binary-fusion.com`. Confirm: blog subdomain or move under `/insights`.
      (`index.html` — header nav, drawer, footer Company column, Section 10)
- [ ] **Clutch profile URL** — badge links to `https://clutch.co/profile/binary-fusion`
      (guessed). Confirm real profile URL. (`index.html` — footer badges)
- [ ] **[FILL: UK office, if listing]** — omitted from footer offices row.
      (`index.html` — footer offices)
- [x] **Brand assets** — `logo-cropped.svg` installed (nav, 26px); `favicon.svg`
      derived from the logo's circular icon mark. Note: provided logo SVG contains a
      stray zero-area red polygon (`fill:#B70000`) — invisible, left as-is in the
      logo, dropped from the favicon. Square `icon.png` still welcome for app-icon
      uses but not required.

## Home `/index.html`

- [ ] **[FILL: retention stat if available]** — omitted from "We stay after launch."
      block. (Section 6 — Differentiators)
- [ ] **[CONFIRM: remove anything you don't want public]** — technology strip renders
      the full stack list from the copy doc. (Section 9 — The stack we ship with)
- [ ] **Insights teaser** — copy doc asks for "three latest posts, titles + dates only";
      no posts available, section renders heading + All insights link only. Wire feed
      or hardcode three real titles. (Section 10)
- [x] **og:image** — now points at the real `/assets/img/work/fra-dashboard.jpg` (all pages).
- [ ] **Hero H1 deviates from copy doc** — "Where global enterprises forge what's next." (owner-
      approved) vs copy-doc "We build the software your business runs on."; no subline. Strategy
      §1.1 avoids "enterprise" as a noun. Owner to reconfirm. (Section 1)
- [ ] **Trusted-by logo marquee** — 11 logos under "Platforms live in production" (heading not in
      copy doc). Need permission per logo; 5 (Driveways, Aargon, dAtoComm, Yum2Go, Pediatric) have
      no case study. (Trusted-by strip)
- [ ] **"What we do" headline** — "Five ways to put a senior team on your roadmap." not in copy
      doc. Confirm. (Section 5)
- [ ] **FRA featured headline** — "The e-learning centre that gets candidates hired." not in copy
      doc and claims an outcome with no metric. Confirm or revert to copy-doc H2. (Section 4)
- [ ] **FRA "6 core course modules" stat** — case study names 7 modules. Confirm number. (Section 4)
- [ ] **FRA store badges** — now `hidden` until real App Store / Google Play URLs exist; unhide
      `.feat-badges` when added. (Section 4)
- [ ] **Insights blurb** — "Notes from the build." + blurb not in copy doc. Confirm. (Section 10)

## Screenshots — `/assets/img/work/` (all pages)

Placeholder frames are now **hidden** (`hidden` attribute + `<!-- hidden until … -->`
comment) so no grey box or filename label shows. When a real file lands: swap the
placeholder `<svg>` for the commented `<img>` and remove `hidden` from the wrapper
(`.autopan-wrap` on PQM/Realbex/DoshEats, `figure.shot` on FRA/T-Ranz):

- [x] `fra-dashboard.jpg` — live (featured auto-pan, case hero, cards, og:image)
- [ ] `tranz-dashboard.png` — T-Ranz admin dashboard; should replace the customer-site hero on `/work/t-ranz/`
- [ ] `tranz-vehicles.png` — what-we-build card
- [ ] `pqm-platform.png` — what-we-build card
- [ ] `dosheats-app.png` — what-we-build card
- [ ] `fra-aptitude.png` · `fra-cognify.png` — FRA case, "What we built" two-up
- [ ] `tranz-vehicles.png` · `tranz-report.png` — T-Ranz case, "What we built"
- [ ] `pqm-platform.png` · `realbex-platform.png` · `dosheats-app.png` — case-study hero frames
      (Work index + service cards show client logos for these until screenshots exist)
- [x] FRA iOS screens — `fra-ios-1..3.jpg` (600w JPG, from `assets/img/FRA/iOS*.png`) used in FRA case

## Site-wide wiring

- [ ] **Contact form endpoint** — wired for Formspree, ONE step left: owner creates the
      Formspree form (delivers to `sales@binary-fusion.com`), then set
      `action="https://formspree.io/f/FORM_ID"` on the form in `contact/index.html`.
      While `action="#"` nothing is sent and the form says so ("Your message was not sent").
      Done 15 Dec 2026: `main.js` POSTs with `fetch` (15 s timeout, double-submit guard),
      real "Message sent." line, "not sent" notice on any failure with answers kept,
      honeypot `_gotcha`, `_subject`, `maxlength` limits, plain POST fallback without JS,
      `formspree.io` added to the report-only CSP in `_headers`.
      After the ID is in: send one real test from staging; confirm it lands in the inbox
      (not spam); turn on Formspree's spam filter; drop the `url === "#"` branch in `main.js`.
      Success/"not sent" wording is not in the copy doc — owner to confirm.
      Step 1 on `/contact/` says "You get a confirmation immediately": the on-page line is
      that confirmation; an email auto-reply to the visitor is a paid Formspree feature.
      `main.js` is 13,999 B of the 14 KB budget — `?orbs=2x` review aid removed to fit;
      analytics events will need another trim.
- [ ] **Booking link** — "Book a 30-minute intro call" on `/contact/` is a `mailto:`;
      swap for Calendly (or similar). All other "Book" CTAs go to `/contact/`.
- [ ] **Content review** — see `docs/content-review.md` for full findings, owner questions and
      remaining (non-quick-win) fixes.
- [ ] **Privacy policy** (+ terms) — not in copy doc; needed before the form collects
      data (UK/EU GDPR, AU Privacy Act). Owner/legal to supply; add footer link.
      Must name Formspree as the processor that receives form submissions.
- [x] `sitemap.xml`, `robots.txt`, `404.html` built (404 copy not in doc — confirm).

## Case studies (`/work/*/`)

- [ ] **FRA** — [CONFIRM stack list] (rendered: Laravel, Flutter, AWS, Firebase) ·
      [FILL dates] for engagement · [FILL outcome metrics: candidates trained,
      completion/success, app ratings] · real App Store / Play links (Home)
- [ ] **T-Ranz** — [CONFIRM] stack (rendered) · [FILL bookings / hours saved]
- [ ] **PQM** — [CONFIRM] stack (rendered) · [FILL dates] (engagement omitted) ·
      [FILL schools / learners]
- [ ] **Realbex** — [CONFIRM] stack + [FILL] engagement (both omitted from snapshot) ·
      [FILL usage metrics]
- [ ] **DoshEats** — [CONFIRM] stack + [FILL] engagement (both omitted) ·
      [FILL order volume / restaurant count]
- [ ] **Permissions** — client naming + screenshots for all five cases

## Services & solutions

- [ ] Custom Software FAQ — [CONFIRM ranges] ($10k–$40k / $40k–$150k+) — rendered
- [ ] Mobile FAQ — [CONFIRM ranges] ($12k–$35k / $35k–$100k+) — rendered
- [ ] Training solution FAQ — [CONFIRM ranges] ($25k–$40k) — rendered; FAQ question
      drops the literal "/ [tool]" placeholder
- [ ] Team Augmentation — [CONFIRM trial terms] · [CONFIRM overlap policy] ·
      [CONFIRM buyout policy] — copy rendered as written
- [ ] Work index `/work/` — no copy in doc. H1 "Five live platforms, four countries." + lead
      written from SEO-meta-table facts; cards use each case's H1 + country in eyebrow. Confirm.
- [ ] Home process strip — intro now "From discovery to launch and beyond…" and CTA "See all
      five phases" (strip keeps the copy doc's 4 steps; How We Work has 5). Confirm wording.

## Company pages

- [ ] How We Work — [CONFIRM] overlap guarantee · [CONFIRM publishing price anchors]
- [ ] About — [FILL own product names] (sentence omitted) · [FILL + UK office] ·
      [CONFIRM founder name format + photo] (rendered "— Bulbul, Founder & CEO")
- [ ] Contact — [FILL proposal turnaround days] ("within X business days" omitted) ·
      [FILL UK] office

## Home — T-Ranz featured block (`/index.html`, Section 4b)

- [ ] Outcome metric (bookings processed / admin hours saved) — copy doc `[FILL]`, if
      T-Ranz will share
- [ ] Admin platform screenshots (`tranz-dashboard`, `tranz-vehicles`, `tranz-report`) —
      block currently shows public customer site captures (14 Dec 2026); swap or add
      when owner supplies admin captures

## SEO (see `docs/seo-plan.md`)

- [x] **Shrink Three.js** — Home now loads `hero-mark.bundle.js` (511 KB / 135 KB gz, was 1.2 MB / 260 KB gz). Rebuild with `tools/build-hero-mark.sh`.
- [ ] **`sameAs`** — add confirmed Clutch / LinkedIn / GoodFirms / Google Business Profile URLs to Home Organization JSON-LD.
- [ ] **Search Console + Bing Webmaster + analytics** — verify domain, submit sitemap, track form/booking conversions.
- [ ] **Deploy exclusions** — don't ship `styleguide.html`, `hero-options.html`, `index-original.html`, `/3D/`, `/docs/`; 404 must return status 404.
- [ ] **Insights on `/insights/`** — prefer subfolder over `blog.` subdomain for SEO.
- [ ] **Team Augmentation title** — consider "Hire Senior Developers — Team Augmentation | Binary Fusion" (copy-doc change).
