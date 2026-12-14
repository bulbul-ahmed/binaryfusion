# Binary Fusion website — launch-readiness review

Reviewed 15 Dec 2026; **updated the same day after `seo-perf-fixes` was merged into `main`** (see "Changes since first review" below). Review only: no DNS record, hosting setting or form was changed or submitted.

**What was reviewed:** `main` at `aa9b043` (includes `seo-perf-fixes`, the UX branches and PR #5), the 18 production pages served from the local server on port 4173, the live site at `https://binary-fusion.com`, and public DNS. Sections 3.1–3.4 and 3.8 findings on the form, legal pages, permissions and off-site items were not affected by the merge.

**Evidence folder:** `docs/launch-readiness/`
- `local-crawl.txt` — status, meta, links, anchors, header/footer hashes for all 18 pages
- `dns-and-tls.txt` — public DNS, mail records, registrar dates, certificate
- `live-site-headers.txt` — response headers of the current live site
- `lighthouse/home.json`, `case-fra.json`, `contact.json` — Lighthouse 12.8.2 mobile reports

Not captured: page screenshots (the smoke test ran in hidden iframes; results are in §3.7).

**Changes since first review** (after merging `seo-perf-fixes`, re-checked on `main`):
- B3 (release not consolidated) — **resolved**. One open point: `favicon.ico` on branch `v2-p0-fixes` is still not merged.
- Google Fonts — **resolved**. Production pages make no third-party request; Inter is self-hosted with `OFL.txt`.
- `_headers` and `_redirects` now exist on `main`. The 12 missing redirects were added afterwards, so the file now matches §5.2. The CSP is still report-only with `'unsafe-inline'` scripts (§6).
- Share images — now 1200×630 on every page. Three case studies still use FRA's image.
- Lighthouse re-run: Home 64 → 76, FRA case study 94 → 98, Contact 98 → 99 (§3.7).
- Duplicate `Article` schema created by the merge was removed (`234c84c`); `styles.css` cache version bumped to 16 (`289dc2c`).
- Seven blockers remain. Verdict unchanged.

---

## 1. Verdict: NO-GO

The pages themselves are in good shape: all 18 load, no console errors, no broken links, no visible placeholders, identical header and footer everywhere, Lighthouse accessibility and SEO at 100. But the site cannot take a lead today. The contact form shows "sent" and throws the message away. There is no privacy policy, no chosen host and no deploy process, and `www` still needs a redirect to the apex at the host. The domain's email runs on the same shared server as the old site, so a careless cutover would stop mail. Client permissions and several published commercial terms are still unconfirmed. None of this is large work — most blockers are one decision plus an hour or two — but each one loses leads, rankings or client trust if skipped.

Realistic path: about 2 working days of dev time once the owner answers the questions in §10.

**Two things to do now, regardless of launch date** (they concern the site that is live today):

> **Security warning — current live site.** `https://binary-fusion.com/blog` returns HTTP 500 with a full Laravel debug page (`APP_DEBUG` is on in production). The page shows the database error, the server account path (`/home/binaciqy/public_html/…`) and the application's stack trace to anyone. Set `APP_DEBUG=false` on the old server today, and check that no other secrets are reachable. I did not probe further.

> **Domain expiry.** `binary-fusion.com` expires on **26 Feb 2027** (GoDaddy), about ten weeks from now. Renew it and turn on auto-renew before the launch.

---

## 2. Blockers

| # | Blocker | Evidence | Owner | Effort |
|---|---|---|---|---|
| B1 | **Contact form is a dead end.** `action="#"`; the script fakes a 600 ms "Sending…", shows the success line and clears the form. The lead is lost and the visitor is told "You get a confirmation immediately". With JavaScript off, the form posts to the page itself. No spam protection, no length limits. | `contact/index.html:144-145, 161`; `assets/js/main.js:268-280` | dev + business owner (pick service, inbox) | 2–4 h |
| B2 | **No privacy policy, terms or legal identity.** No policy page, no footer link, no notice beside the form, no company legal name or registration number anywhere. The form collects name, work email, company, budget and free text. | no `privacy`/`terms` page in repo; footer `contact/index.html:230-238`; `TODO.md:72` | legal + business owner; dev to add pages | text: legal; build: 2–3 h |
| B3 | ~~Release is not consolidated.~~ **Resolved 15 Dec.** `seo-perf-fixes` and the UX branches are merged; `main` is `aa9b043` and matches `origin/main`. Left: `v2-p0-fixes` (`favicon.ico`) is not merged — decide whether it ships. | `git log --graph main` | dev | done |
| B4 | **No host, no deploy process, no exclusions.** `_headers` and `_redirects` are now in the repo (Netlify / Cloudflare Pages format), but no host is chosen, there is no build or CI step, and nothing keeps private files out. A plain "deploy the repo" would publish `docs/` (incl. the copy and strategy docs and every review), `CLAUDE.md`, `TODO.md`, `/3D/`, `tools/`, three preview pages and the 1.3 MB unbundled Three.js. | root listing; `TODO.md:122` | dev + business owner (host account) | 2–3 h |
| B5 | **Email shares the old web server.** MX → `mail.binary-fusion.com` → `104.219.248.46`, a Namecheap shared-hosting machine (`server139.web-hosting.com`); SPF names the same IPs. If the hosting plan is cancelled or the `mail` record is touched during cutover, `sales@binary-fusion.com` stops receiving. | `docs/launch-readiness/dns-and-tls.txt` | business owner + dev | 1 h to plan; keep hosting or move mail first |
| B6 | **Host redirect rules are missing.** ~~Redirect map incomplete~~ — fixed 15 Dec: `_redirects` now holds all 23 rules (every old URL found, plus `/blog`). Still open: `www` and apex both serve 200 today, so the `www` → apex rule must be set at the host (§5.3), and the rules need testing once deployed (§11 step 4). Add any further old URLs from the Search Console export. | `_redirects`; §5; `live-site-headers.txt` | dev | 30 min at cutover |
| B7 | **Client permissions not on file.** 11 client logos, real screenshots of FRA and T-Ranz, one client quote, and named integrations (UAEPass, DLD) are published. `TODO.md:34-36, 88` lists permissions as open. Five logos (Driveways, Aargon, dAtoComm, Yum2Go, Pediatric) sit under "Platforms live in production" with no case study. | §7 | business owner + clients | owner time |
| B8 | **Unconfirmed commercial claims are live.** Price ranges, the two-week paid trial, the four-hour overlap guarantee, notice period and "Laravel Certified / AWS Certified" are rendered while the copy doc still marks them `[CONFIRM]`. Home says "6 core course modules"; the FRA case study lists 7. | §7.2; `TODO.md:92-103` | business owner | 30 min of answers; dev 30 min |

**High priority, not blocking** (fix before or within the first week): analytics and Search Console access (§3.5), DMARC reporting (§3.1), own share image for the PQM, Realbex and DoshEats case studies (§3.7), enforcing the CSP (§6), booking link (§3.1), phone numbers dropped from the new site (§10).

---

## 3. Readiness matrix

PASS / FAIL / UNKNOWN. UNKNOWN = needs owner information or access.

### 3.1 Contact form and lead handling

| Check | Result | Evidence |
|---|---|---|
| Form submits to a real destination | **FAIL** | `contact/index.html:144` `action="#"`; `main.js:268` intercepts and discards |
| Field names, types, labels | PASS | `contact/index.html:147-155` — `name`, `email` (type email), `company`, `building`, `budget`, `message`; every field has `<label for>` and `aria-describedby` |
| `required` and autocomplete | PASS | name/email/building/budget/message required; `autocomplete` name, email, organization |
| Max lengths | **FAIL** | no `maxlength` on any field; add e.g. name 100, email 254, company 120, message 5000 |
| Error messages | PASS | per-field `.field-error`, `aria-invalid`, focus moves to first bad field (`main.js:250-267`) |
| Success message | **FAIL** | shown without any send; text promises an immediate confirmation that does not exist (`contact/index.html:161`) |
| No-JS behaviour | **FAIL** | `novalidate` + `action="#"`: posts to `/contact/`, which a static host answers with 405 or the same page |
| Spam protection | **FAIL** | no honeypot, time-trap, captcha or service filter |
| Thank-you state / redirect | **FAIL** | inline status line only; no thank-you page, so no clean conversion URL |
| Who receives leads, auto-reply, sending domain | UNKNOWN | OWNER INPUT NEEDED: Q1–Q3 |
| SPF | PASS (weak) | `v=spf1 +a +mx +ip4:104.219.248.44 +ip4:104.219.248.46 include:spf.web-hosting.com include:spf.mtasv.net ~all` — soft-fail; includes Namecheap hosting and Postmark |
| DKIM | PASS | selectors `default` (host), `s1`/`s2` (SendGrid CNAMEs) |
| DMARC | **FAIL** | `v=DMARC1; p=none;` — no `rua` address, so no reports and no protection against spoofing |
| CRM routing and backup copy | UNKNOWN | none exists; OWNER INPUT NEEDED: Q4 |
| `mailto:` links | PASS | 21 links, all `sales@binary-fusion.com` |
| `tel:` links | n/a | none. The old site shows `+880 1716 887449` and `+61 (04) 5108 3400`; the new one shows no phone. OWNER INPUT NEEDED: Q13 |
| Office details | PASS (one label to confirm) | footer `contact/index.html:225-227` matches the old site's three addresses; JSON-LD matches. Copy doc calls the US office "Atlanta", the page says "Roswell, GA" |
| Booking link | **FAIL** | "Book a 30-minute intro call" is a `mailto:` (`contact/index.html:158-159`); OWNER INPUT NEEDED: Q5 |

**Recommended form set-up** (static site, no backend): a hosted form endpoint — Formspree or Basin — with (a) submissions stored in the service dashboard as the backup copy, (b) notification email to the sales inbox plus one second person, (c) auto-reply from the service, (d) a honeypot field and the service's spam filter; add Cloudflare Turnstile (invisible, no cookies) only if spam gets through. Keep the page working without JS by giving the form a real `action` and a `/contact/thanks/` page as the redirect target; let the script enhance it with `fetch` and the inline status. Cost on the 14 KB JS budget: about 0.4 KB (current `main.js` is 13.7 KB — trim the preview-variant code first).

**End-to-end test script for the owner** (run on staging, then again on production right after launch):

1. Open `/contact/` on a desktop browser. Submit the empty form → five field errors appear, focus lands on Name.
2. Fill it with real-looking data: name "Launch Test", your own non-company email (e.g. a Gmail address), message "Launch test 1 — please ignore". Submit.
3. Check: the button shows "Sending…", then the success line or the thank-you page.
4. Within 2 minutes: the lead arrives in the sales inbox. Check the spam folder too. Note the sender address and subject.
5. The Gmail address receives the auto-reply. Check its spam folder. Open "Show original": SPF = pass, DKIM = pass, DMARC = pass.
6. The submission is listed in the form service's dashboard (backup copy).
7. CRM or Slack notification arrives, if set up.
8. Reply to the lead email from the sales inbox → the reply reaches the Gmail address (reply-to is the visitor, not the form service).
9. Repeat steps 2–6 on a phone on mobile data.
10. Turn JavaScript off in the browser and submit once more → the lead still arrives and the thank-you page shows.
11. Fill the hidden honeypot field with dev tools and submit → no lead arrives.
12. Click every "Book a call" CTA on Home, one service page and one case study → each lands on `/contact/` (or the booking tool).
13. Delete the test leads from the CRM so they don't count as conversions.

### 3.2 Domain, migration and redirects

| Check | Result | Evidence |
|---|---|---|
| Old site live at the domain | Yes | Laravel on PHP 8.3 behind Cloudflare; sets an `XSRF-TOKEN` cookie; loads GA4 `G-05P1NNTBSQ` and Crisp chat |
| Old URL inventory | PASS (crawl) | 23 URLs found by crawling two levels; old `/sitemap.xml` is 404. Wayback Machine query failed (service error) — UNKNOWN whether older URLs exist |
| Old → new 301 map complete | PASS (untested) | `_redirects` on `main` has 23 rules covering every old URL found by the crawl, plus `/blog`. Not testable until deployed; Wayback and Search Console may still add URLs |
| High-value old URLs without an equivalent | FLAG | 7 portfolio pages (Dosh Network, Caviar Dynasty, iScholaris, YahooEats, Trashy Tenant, Pediatric, Driveways) and 3 service pages (technical support, installation, consultation) have no new page; mapped to the nearest hub |
| Apex vs www | **FAIL** today | both return 200. Decision: apex (matches every canonical); `www` → apex 301 needed |
| http → https | PASS | `http://binary-fusion.com/` → 301 → https |
| Trailing slash and `/index.html` | UNKNOWN until host chosen | internal links all use the folder form (crawl: 0 links to `index.html`); Cloudflare Pages and Netlify both normalise these |
| Single hop, no chains | UNKNOWN until deployed | test list in §11 |
| Canonical, sitemap, OG on the production domain | PASS | 17 canonicals and `og:url` values match `https://binary-fusion.com/<path>`; sitemap lists the same 17; 404 page is `noindex` with no canonical |
| `blog.binary-fusion.com` | PASS (stays) | WordPress, 200, own sitemap with 9 posts. Linked 3× per page from the new site. Not affected by the launch as long as its DNS record is untouched |
| Search Console verified | UNKNOWN | four `google-site-verification` TXT records exist, so someone has verified. OWNER INPUT NEEDED: Q9 |
| Bing Webmaster | UNKNOWN | Q9 |
| Change of Address | n/a | the domain does not change |
| Monitoring plan | drafted | §12 |

### 3.3 Legal, privacy and compliance

Not legal advice — items marked "legal review" need a qualified person.

| Check | Result | Evidence / note |
|---|---|---|
| Privacy policy exists and is linked | **FAIL** | none in repo; none on the old site either (`/privacy-policy`, `/privacy` → 404) |
| Cookie policy | **FAIL** (small) | can be one section of the privacy policy |
| Terms of use | **FAIL** | none. Legal review: whether needed at launch |
| Company legal name, registration number, registered address per office | **FAIL** | footer says "© 2026 Binary Fusion" only. OWNER INPUT NEEDED: Q6. Legal review: disclosure duties for the Bangladesh, Australia (ABN/ACN) and US entities |
| Lawful basis and notice next to the form | **FAIL** | no notice. Proposed on-system wording under the button, 14 px slate: "We use these details only to reply to your enquiry. See our privacy policy." — legal review |
| Data-retention statement | **FAIL** | goes in the policy; Q7 |
| Processor disclosure | **FAIL** | list in the policy: host (Cloudflare), form service, email host (Namecheap), analytics, Google Fonts if kept |
| Cookies and storage set today | PASS — none | checked all 18 pages at two widths: `document.cookie` empty, `localStorage` and `sessionStorage` empty, no service worker, no IndexedDB. No consent banner needed as built |
| Consent banner | not needed now | stays unnecessary with cookieless analytics (§3.5). GA4 would make one necessary; the on-system form is a plain opaque bar (surface, 1 px border, two existing button styles) — it must not use glass, since it holds body copy |
| Third-party requests on load | PASS | none. After the merge, Home loads from the site's own origin only; Inter is self-hosted (`assets/fonts/`, preloaded). `fonts.googleapis.com` remains only in the three preview pages, which must not ship (§9) |
| Accessibility statement | missing (recommended) | Lighthouse accessibility is 100 on the three pages tested; a short statement page helps procurement |
| Applicable laws | legal review | UK GDPR and EU GDPR (UK/EU visitors), Australian Privacy Act (Sydney office), US state laws, Bangladesh data rules |

### 3.4 Rights, permissions and claims

| Check | Result | Evidence |
|---|---|---|
| Written approval per client asset | UNKNOWN (all) | register in §7 |
| Clutch link goes to the real profile | PASS | `https://clutch.co/profile/binary-fusion` loads: "Binary Fusion Reviews (3)". The `TODO.md:11` "guessed" note can be closed |
| Rating matches the live profile | PASS | live: "Overall Review Rating 5.0 (3)"; site: "5.0 on Clutch". The site never states a review count |
| T-Ranz quote matches Clutch | UNKNOWN | reviewer "Secretary, T-Ranz Rentals, Sydney, Verified" matches; the exact sentence "The team has saved us time and reduced errors." was not in the collapsed review text. Owner to check word for word |
| Clutch brand terms | UNKNOWN | the site uses the Clutch logo PNG with hand-built red stars rather than Clutch's own widget or badge. Owner to check Clutch's current brand guidelines, or switch to the official badge |
| Factual claims backed by the copy doc | partly | §7.2: 9 claims are not in the copy doc or still marked `[CONFIRM]` |
| `[FILL]` / `[CONFIRM]` / TODO visible to users | PASS | none visible; 96 TODO comments remain in the HTML source (readable via View Source — strip at build) |
| Placeholder screenshots visible | PASS | all 7 placeholder frames carry `hidden` |
| Inter licence | PASS | `assets/fonts/OFL.txt` ships beside the two `.woff2` files |
| Three.js licence | PASS | MIT notice kept at the top of `vendor/three.module.js` and at the end of `hero-mark.bundle.js` (`--legal-comments=eof`) |
| Icons | PASS | inline SVG drawn in the pages; no icon library |
| Stock photos, copied copy | PASS | none found; images are client logos, product screenshots and the brand mark |
| Store badges | PASS (hidden) | App Store / Google Play buttons are `hidden` with `href="#"` (`index.html:456-463`); follow Apple and Google badge rules when they go live |
| FRA screenshot as share image for other clients | **FAIL** | `fra-og.jpg` (an FRA dashboard crop) is the `og:image` on 17 pages and the Article `image` for DoshEats, PQM and Realbex |

### 3.5 Analytics, tracking and measurement

| Check | Result | Evidence |
|---|---|---|
| Analytics installed | **FAIL** | none on the new site. The old site runs GA4 `G-05P1NNTBSQ` — history will stop at launch |
| Event plan | drafted | §8 |
| Conversion goals and UTM rules | drafted | §8 |
| Search Console / Bing | UNKNOWN | Q9 |
| Google Business Profile per office | UNKNOWN | Q10. NAP on the site to match exactly: see §8.3 |
| JS budget | PASS (very tight) | `main.js` is 13.7 KB of 14 KB after absorbing Home's two inline scripts. Analytics event code (about 0.6 KB) and form `fetch` (about 0.4 KB) will not fit without trimming — e.g. remove the `?orbs=` / `?hero=` preview code |

**Recommendation: Plausible** (or Fathom). No cookies, so no consent banner and no new UI; EU-hosted; outbound-link, file-download and 404 tracking built in; custom events and goals for the form. Cost: about US$9–19 a month; script about 1–3 KB, loaded from their domain (or proxied through the host), outside `main.js`. Cloudflare Web Analytics is free and also cookieless, but has no custom events, so it cannot count form conversions. GA4 with consent mode is free and keeps the existing property's history, but needs a consent banner for UK/EU visitors, loads roughly 130 KB of script, and loses the visitors who decline. Keep the old GA4 property read-only for year-on-year comparison.

### 3.6 Hosting, security and operations

| Check | Result | Evidence / note |
|---|---|---|
| Hosting chosen and configured | **FAIL** | `_headers` and `_redirects` are in the repo, but no host is chosen and nothing is deployed. Recommendation: **Cloudflare Pages** — DNS is already on Cloudflare, it reads both files as they are, serves `404.html` with a real 404, gives a preview URL per branch and one-click rollback. Q8 |
| HTTPS | PASS (current) | Google Trust Services certificate via Cloudflare, valid to 10 Feb 2027, auto-renewed |
| HSTS | **FAIL** (current site sends none) | set `max-age=31536000; includeSubDomains`. Preload: wait 30 days, and only if every subdomain (blog, mail/webmail) is https-only |
| TLS grade | UNKNOWN | run SSL Labs after cutover (§11) |
| Security headers | partial | `_headers` sets HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options and an enforced `frame-ancestors`/`base-uri`/`object-src` policy. The full CSP is **report-only** and allows `'unsafe-inline'` scripts; `connect-src` and `form-action` are `'self'`, so they will block the form service and analytics once those are added. Final draft in §6 |
| Caching | PASS with risk | `_headers`: HTML revalidates, `/assets/css`, `/assets/js` and `/assets/fonts` one year `immutable`, images 30 days. File names don't change — only `?v=N` — so every CSS/JS edit must bump the version on all 18 pages (this was missed once on 15 Dec and fixed in `289dc2c`). Safer: drop `immutable` and use `max-age=86400`, or automate the bump |
| `?v=N` busting | PASS with risk | `styles.css?v=16`, `main.js?v=9`, `hero-mark.bundle.js?v=26`; manual, in 18 files. Images have no version — renaming is the only way to refresh one |
| 404 returns 404 | UNKNOWN until hosted | `404.html` exists, `noindex`. The local Python server does not use it |
| Files that must not ship | **FAIL** | list in §9 |
| `?hero=` / `?orbs=` / `?mark=` preview variants | open | `main.js:10-15`, `hero-mark.js:13-15`. Harmless, but `?mark=prism` breaks brand rules and any variant URL can be shared. Recommend stripping from the production bundle; canonical tags already stop indexing |
| `security.txt` | missing | add `/.well-known/security.txt` with a contact and expiry |
| Favicon set | partial | `favicon.svg`, `apple-touch-icon.png` (180×180). `favicon.ico` only on unmerged branch `v2-p0-fixes`. No web manifest (optional) |
| `robots.txt` | PASS | allows all, lists sitemap; three `Disallow` lines name preview files that should not be deployed at all — remove the lines once the files are excluded, since they advertise the paths |
| Uptime, SSL-expiry and form monitoring | **FAIL** | none. Plan in §11 step 9 |
| Deploy process, rollback, backups | **FAIL** | undefined. Q8. Repo has a GitHub remote (`origin`), so git-connected deploys are possible |
| Hero bundle rebuild documented | PASS | `tools/build-hero-mark.sh`, `CLAUDE.md` |
| Staging protected from indexing | UNKNOWN | no staging exists. Cloudflare Pages preview URLs send `X-Robots-Tag: noindex`; add Cloudflare Access for a password |
| Home inline scripts | PASS | moved into `main.js` on 15 Dec. No page has an executable inline script now (JSON-LD blocks are data). The hero bundle URL and its `?v=` live on `#hero-mark[data-src]` in `index.html`. `_headers` can drop `'unsafe-inline'` from `script-src` |

### 3.7 Final QA sweep

| Check | Result | Evidence |
|---|---|---|
| All pages 200 | PASS | 18/18 (`local-crawl.txt`) |
| Console errors | PASS | none on any page at 375 px and 1440 px |
| Broken links, images, anchors | PASS | 0 missing files, 0 missing anchors. Only `#` targets: two hidden store badges and the form action |
| Placeholder text visible | PASS | none |
| Title, description, canonical, OG, Twitter card | PASS | all 17 indexable pages; one `<h1>` each; JSON-LD parses on every page |
| Title/description length | PASS | titles 19–62 characters, descriptions 115–146 |
| Social preview | partial | every page now has a 1200×630 image (`fra-og.jpg` on 17 pages, `tranz-og.jpg` on T-Ranz) with `og:image:alt`. PQM, Realbex and DoshEats still show FRA's dashboard. Test with LinkedIn Post Inspector after launch |
| Brand and spelling consistency | minor | US spelling overall with UK exceptions ("centre", "kilometres"); "e-learning centre" vs "e-Learning Centre" in alt text; "T-Ranz" vs "T-Ranz Rentals"; "résumé" vs "resume". Owner to pick UK or US |
| Mobile 375 px and desktop 1440 px | PASS | no horizontal overflow on any page; no broken eager images |
| Hero WebGL | PASS | canvas renders (506×506), no `__bfError`; static fallback image present and shown by `<noscript>` |
| Header / drawer / footer identical | PASS | one hash each across 18 pages (ignoring `aria-current`) |
| Lighthouse mobile baseline | recorded | below |

**Lighthouse 12.8.2, mobile, local server (no compression, HTTP/1.0 — treat as a floor and re-run on staging). Re-run on merged `main`; first-review figures in brackets:**

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|---|
| Home | **76** (64) | 100 | 100 | 100 | 2.8 s (4.5) | 5.3 s (8.0) | 50 ms | 0 | 815 KB (1,495) |
| FRA case study | 98 (94) | 100 | 96 | 100 | 1.2 s | 2.4 s (2.9) | 0 ms | 0 | 246 KB (379) |
| Contact | 99 (98) | 100 | 100 | 100 | 1.2 s | 2.0 s | 0 ms | 0 | 175 KB |

Home is still the slow page: LCP 5.3 s on this uncompressed local server against a 2.5 s target. The hero bundle now loads after the page is idle, and images are WebP. The local server sends no gzip or Brotli, so production should be faster — measure on staging before judging. `docs/seo-perf-review.md` holds the SEO review's own before/after figures. The FRA page fails one audit: `image-aspect-ratio`.

### 3.8 Off-site readiness

| Check | Result | Note |
|---|---|---|
| LinkedIn `linkedin.com/company/binaryfusion` | UNKNOWN | linked from the old site, not from the new one. Website field and tagline to update. Q11 |
| Facebook `facebook.com/binaryfusion` | UNKNOWN | same |
| Clutch profile | mismatch | profile says clients "across the United States and the United Kingdom", 2–9 employees, min project $5,000+, $25–49/hr. Site says Australia, UK, US and UAE, with project ranges from $10,000. Align the profile text |
| Google Business Profile | UNKNOWN | Q10 |
| Email signatures, directory listings | UNKNOWN | Q11 |
| `sameAs` in Organization JSON-LD | missing | add Clutch and LinkedIn URLs (`TODO.md:120`) |
| Launch assets | partial | needs a 1200×630 Home share image; description can reuse the Home meta description |
| Crisp live chat | dropped | the old site has it, the new one doesn't. Q12 |

---

## 4. Lead-flow diagram

**Today:**

```mermaid
flowchart LR
  V[Visitor on /contact/] --> F[Form submit]
  F --> J[main.js: preventDefault, wait 600 ms]
  J --> S[Shows 'confirmation' line, resets form]
  S --> X[(Lead discarded)]
  V -. mailto .-> M[sales@binary-fusion.com on Namecheap shared host]
```

**Target:**

```mermaid
flowchart LR
  V[Visitor] --> C[CTA: Book a call / Start a project]
  C --> P[/contact/]
  P --> F[Form: validation + honeypot]
  P -. alternative .-> B[Booking tool] --> CAL[Calendar invite to both sides]
  F --> E[Form service endpoint]
  E --> SP{Spam filter}
  SP -- spam --> Q[(Held in service spam folder)]
  SP -- clean --> ST[(Stored in service dashboard = backup)]
  ST --> N[Notification to sales@ + second inbox]
  ST --> AR[Auto-reply to visitor, SPF/DKIM aligned]
  ST --> CRM[CRM / Slack via webhook, if used]
  F --> T[/contact/thanks/ + analytics event 'form_submit']
  N --> H[Human reply within one business day]
```

---

## 5. Redirect map and host config (draft — not in the repo)

### 5.1 Old → new

| Old URL (all 200 today) | New URL | In `_redirects` on `main`? | Note |
|---|---|---|---|
| `/` | `/` | – | |
| `/about-us` | `/about/` | yes | |
| `/contact-us` | `/contact/` | yes | |
| `/quote` | `/contact/` | yes | |
| `/services` | `/services/` | host adds the slash | |
| `/portfolio` | `/work/` | yes | |
| `/portfolio-details-tranz` | `/work/t-ranz/` | yes | |
| `/portfolio-details-nstn` | `/work/pqm-nstn/` | yes | |
| `/portfolio-details-realbex` | `/work/realbex/` | yes | |
| `/portfolio-details-dosh-eats` | `/work/dosheats/` | yes | |
| `/portfolio-details-dosh-network` | `/work/` | yes | no equivalent |
| `/portfolio-details-caviar-dynasty` | `/work/` | yes | no equivalent |
| `/portfolio-details-ischolaris` | `/work/` | yes | no equivalent; closest theme is `/solutions/training-and-assessment-platforms/` — owner's call |
| `/portfolio-details-yahooeats` | `/work/` | yes (added 15 Dec) | no equivalent |
| `/portfolio-details-trashy-tenant` | `/work/` | yes (added 15 Dec) | no equivalent |
| `/portfolio-details-pediatric` | `/work/` | yes (added 15 Dec) | logo on Home, no case study |
| `/portfolio-details-driveways` | `/work/` | yes (added 15 Dec) | logo on Home, no case study |
| `/software-development-details` | `/services/custom-software-development/` | yes (added 15 Dec) | |
| `/web-design-development-details` | `/services/custom-software-development/` | yes (added 15 Dec) | |
| `/app-development-details` | `/services/mobile-app-development/` | yes (added 15 Dec) | |
| `/ui-ux-details` | `/services/ui-ux-design/` | yes (added 15 Dec) | |
| `/technical-support-details` | `/services/` | yes (added 15 Dec) | no equivalent |
| `/installation-service-details` | `/services/` | yes (added 15 Dec) | no equivalent |
| `/consultation-service-details` | `/services/` | yes (added 15 Dec) | no equivalent |
| `/blog` | `https://blog.binary-fusion.com/` | yes (added 15 Dec) | currently a 500 error page |

Before launch, export the top pages and top linked pages from Search Console (last 16 months) and add any URL not in this table.

### 5.2 `_redirects` (Cloudflare Pages / Netlify format)

```text
/about-us                            /about/                                  301
/contact-us                          /contact/                                301
/quote                               /contact/                                301
/portfolio                           /work/                                   301
/blog                                https://blog.binary-fusion.com/          301

/portfolio-details-tranz             /work/t-ranz/                            301
/portfolio-details-nstn              /work/pqm-nstn/                          301
/portfolio-details-realbex           /work/realbex/                           301
/portfolio-details-dosh-eats         /work/dosheats/                          301
# No case study on the new site -> hub. Listed one by one so new case studies can take them over.
/portfolio-details-dosh-network      /work/                                   301
/portfolio-details-caviar-dynasty    /work/                                   301
/portfolio-details-ischolaris        /work/                                   301
/portfolio-details-yahooeats         /work/                                   301
/portfolio-details-trashy-tenant     /work/                                   301
/portfolio-details-pediatric         /work/                                   301
/portfolio-details-driveways         /work/                                   301

/software-development-details        /services/custom-software-development/   301
/web-design-development-details      /services/custom-software-development/   301
/app-development-details             /services/mobile-app-development/        301
/ui-ux-details                       /services/ui-ux-design/                  301
/technical-support-details           /services/                               301
/installation-service-details        /services/                               301
/consultation-service-details        /services/                               301
```

Each rule also needs to work with a trailing slash; Cloudflare Pages and Netlify match both forms. Test both (§11).

### 5.3 Host-level rules (Cloudflare dashboard, not a file)

- **www → apex:** Rules → Redirect Rules → "WWW to root" template: `https://www.binary-fusion.com/*` → `https://binary-fusion.com/${1}`, 301, keep the query string. `www` needs a proxied DNS record.
- **http → https:** SSL/TLS → Edge Certificates → "Always Use HTTPS" on. SSL mode "Full (strict)".
- **`/index.html` and missing slash:** Cloudflare Pages redirects `/about/index.html` → `/about/` and `/about` → `/about/` on its own.
- **Do not change:** the `blog`, `mail` and MX records, the SPF/DKIM/DMARC TXT records, the `google-site-verification` TXT records.

### 5.4 Build step so only public files deploy (draft)

Cloudflare Pages build command `sh tools/build-site.sh`, output directory `_site`:

```sh
#!/bin/sh
# Copy only public files into _site/. Everything else stays out of the deploy.
set -e
cd "$(dirname "$0")/.."
rm -rf _site && mkdir _site
cp index.html 404.html robots.txt sitemap.xml favicon.svg apple-touch-icon.png _headers _redirects _site/
[ -f favicon.ico ] && cp favicon.ico _site/
for d in about contact how-we-work services solutions work .well-known; do [ -d "$d" ] && cp -R "$d" _site/; done
mkdir -p _site/assets/js
cp -R assets/css assets/img _site/assets/
[ -d assets/fonts ] && cp -R assets/fonts _site/assets/
cp assets/js/main.js assets/js/hero-mark.bundle.js _site/assets/js/
# reference-only images
rm -rf _site/assets/img/FRA _site/assets/img/brand/binary-fusion-mark-3d.png \
       _site/assets/img/brand/binary-fusion-mark-crystal-static.png \
       _site/assets/img/clients/webmobilefusion.png
find _site -name .DS_Store -delete
# strip TODO comments from shipped HTML
find _site -name '*.html' -exec perl -0pi -e 's/<!--\s*TODO.*?-->//gs' {} +
```

Check the orphan-image list against the merged release before using the `rm` line: `binary-fusion-mark-3d-static.png` is used (hero fallback) and must stay.

---

## 6. Draft CSP and security headers

Built from what the pages load today: own CSS and JS, one ES module, inline `style="…"` attributes on every page, a `<noscript><style>` block, one `data:` SVG in the stylesheet, JSON-LD blocks (not executed, not affected by `script-src`), WebGL with no `eval`, workers or blobs.

This replaces the report-only policy now in `_headers`. Assumptions: fonts self-hosted (done), Home's two inline scripts moved into `main.js` (done), Formspree and Plausible chosen. Swap the two hosts if other services are picked.

```text
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()
  X-Frame-Options: DENY
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' https://plausible.io; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://formspree.io https://plausible.io; form-action 'self' https://formspree.io; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests

/*.html
  Cache-Control: public, max-age=0, must-revalidate
/
  Cache-Control: public, max-age=0, must-revalidate
/assets/css/*
  Cache-Control: public, max-age=31536000, immutable
/assets/js/*
  Cache-Control: public, max-age=31536000, immutable
/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/assets/img/*
  Cache-Control: public, max-age=2592000, stale-while-revalidate=86400
/favicon.svg
  Cache-Control: public, max-age=604800
/apple-touch-icon.png
  Cache-Control: public, max-age=604800
```

Notes:
- `style-src 'unsafe-inline'` is needed for the inline `style` attributes and the `<noscript>` block. It is the one justified exception; scripts stay strict. Removing it means moving about 40 inline styles into `styles.css`.
- `_headers` today uses `interest-cohort=()` in Permissions-Policy; that name is retired — use `browsing-topics=()`.
- If a booking tool is embedded (not just linked): add its host to `frame-src` and `script-src`.
- Roll out as `Content-Security-Policy-Report-Only` on staging first, click through all 18 pages with the console open, then enforce.
- The `immutable` lines are safe only while every CSS/JS edit bumps `?v=N` in all 18 pages.

---

## 7. Permissions and claims register

"Approval on file?" is **owner to confirm** for every row. Nothing here is assumed approved.

### 7.1 Third-party assets

| Third party | What is used | Where | Approval on file? |
|---|---|---|---|
| Fire Recruitment Australia | Name; logo `clients/FireRecruitmentAustralia.webp`; web screenshot `work/fra-dashboard.jpg` (Home, 6 service/solution pages, Work, case study, and `og:image` on 16 pages); app screenshots `fra-app-1..3.png`, `fra-ios-1..3.jpg`; product names "Amplify for Cognify", "Dream Job Secured"; stats | `index.html:217, 394, 437-446, 478-486`; `work/fire-recruitment-australia/index.html` | owner to confirm — name, logo, each screenshot, product names |
| T-Ranz Rentals | Name; logo `clients/t-ranz.webp`; screenshots of their public site and app `tranz-site.jpg`, `tranz-app-1..3.jpg`, `tranz-og.jpg`; quote "The team has saved us time and reduced errors." attributed to "Secretary, T-Ranz Rentals"; "107 vehicles", "client since 2023" | `index.html:218, 500-543, 672-677`; `work/t-ranz/index.html:136-214`; 5 service pages | owner to confirm — incl. reuse of the Clutch review text on the site |
| PQM / NSTN | Names; logos `clients/pqm.png`, `clients/nstn.webp`; "entire network of UK schools" | `index.html:219-220, 414`; `work/pqm-nstn/index.html` | owner to confirm |
| Realbex | Name; logo `clients/realbex.png`; link to realbex.com; UAEPass and Dubai Land Department integration named | `index.html:221`; `work/realbex/index.html:7, 138, 159-185` | owner to confirm — and whether naming UAEPass/DLD is allowed |
| DoshEats | Name; logo `clients/dosheats.png`; "live in Las Vegas and Duluth, Georgia" | `index.html:222, 422`; `work/dosheats/index.html` | owner to confirm |
| Driveways | Logo only, under "Platforms live in production" | `index.html:223, 234` | owner to confirm |
| Aargon Collection Agency | Logo only | `index.html:224, 235` | owner to confirm |
| dAtoComm | Logo only | `index.html:225, 236` | owner to confirm |
| Yum2Go | Logo only | `index.html:226, 237` | owner to confirm |
| Pediatric | Logo only | `index.html:227, 238` | owner to confirm |
| Clutch | Logo `brand/clutch-logo.png`, red stars, "5.0", "Verified review on Clutch" | `index.html:191-197, 669-677`; footer of all 18 pages | profile and rating verified live; brand-terms compliance — owner to check |
| Toyota (Hiace), Uber Eats | Names inside T-Ranz copy | `work/t-ranz/index.html:157` | descriptive use; low risk |
| Stripe, Figma, Slack, and the tech-stack names | Names only, no logos | several | descriptive use; low risk |
| Teachable, Kajabi, Moodle | Competitor names in an FAQ and its JSON-LD | `solutions/training-and-assessment-platforms/index.html:30, 207` | legal review: comparative statements must be accurate |
| Apple / Google store badges | Hidden | `index.html:456-463` | follow badge guidelines when shown |
| Founder | "— Bulbul, Founder & CEO" | `about/index.html:203` | copy doc `[CONFIRM name format + photo]` |

Unused files that should not ship: `assets/img/FRA/*` (4 files, one with a space in its name), `brand/binary-fusion-mark-3d.png`, `brand/binary-fusion-mark-crystal-static.png`, `brand/clutch-logo.svg`, `clients/webmobilefusion.png`, three `.DS_Store`.

### 7.2 Claims that need an owner decision

| Claim on the site | Where | Status |
|---|---|---|
| "Laravel Certified", "AWS Certified" | footer of all 18 pages; `index.html:189`; `about/index.html:156`; `services/team-augmentation/index.html:165` | in copy doc; no evidence on site. Owner to confirm who holds which certificate, and that both are current |
| MVPs "$10,000–$40,000", platforms "$40,000–$150,000+" | `services/custom-software-development/index.html:226` and FAQ JSON-LD | copy doc `[CONFIRM]`. The contact form also offers "Under $10k" |
| Apps "$12,000–$35,000" / "$35,000–$100,000+" | `services/mobile-app-development/index.html:218` | `[CONFIRM]` |
| Training platforms "$25,000–$40,000" | `solutions/training-and-assessment-platforms/index.html:209` | `[CONFIRM]` |
| "Two-week paid trial", no-questions exit | `index.html:359`; `how-we-work/index.html:147`; `services/team-augmentation/index.html:166` | `[CONFIRM trial terms]` — reads as a contractual promise; legal review |
| "guarantee at least four hours" of overlap | `services/team-augmentation/index.html:198`; `how-we-work/index.html:183` | `[CONFIRM]` — the word "guarantee" |
| "6 core course modules" | `index.html:445` | not in copy doc; case study lists 7 (`work/fire-recruitment-australia/index.html:169`) |
| "The e-learning centre that gets candidates hired." | `index.html:439` | not in copy doc; outcome claim with no figure |
| "Platforms live in production" over 11 logos | `index.html:211-212` | not in copy doc; implies all 11 are live Binary Fusion builds |
| "Live on both app stores" (FRA) | `index.html:446` | store links hidden — no proof on the page |
| "Every screenshot on this website is our design work, running in production" | `services/ui-ux-design/index.html:183` | T-Ranz shots show the customer-facing site, not the admin system the case study describes — confirm Binary Fusion built both |
| "our first clients are still our clients" | `about/index.html:145` | earliest dated client on the site is 2023; founded 2020 |
| "We build and operate our own SaaS products" | `index.html:573`; `about/index.html:167` | copy doc `[FILL product names]` — no product named |
| "We reply within one business day" / "You get a confirmation immediately" | 11 pages; `contact/index.html:134, 161, 167` | operational promise; true only once B1 is done and someone owns the inbox |
| Stacks for FRA, T-Ranz, PQM | `work/*/index.html:140` | `[CONFIRM]` |
| US office label | footer "Roswell, GA, USA" | copy doc says "Atlanta, USA" |
| T-Ranz "Engagement: August 2023" and "live since 2023" | `work/t-ranz/index.html:140, 214` | implies launch within five months — confirm |

---

## 8. Analytics plan

### 8.1 Events

Naming: `snake_case` event, `snake_case` properties. Add `data-track="cta"` and `data-loc="hero"` attributes in the HTML; one delegated listener in `main.js` sends them.

| Event | Fires when | Properties | Goal? |
|---|---|---|---|
| `cta_click` | any primary or secondary CTA button | `label` (button text), `location` (`hero`, `nav`, `sticky_bar`, `closing_cta`, `fra_feature`, `tranz_feature`, `service_panel`, `case_next`), `page` | – |
| `nav_click` | header, drawer or footer link | `label`, `area` (`header`/`drawer`/`footer`) | – |
| `form_start` | first focus in any contact-form field (once per page view) | `page` | – |
| `form_submit` | endpoint returns success, or `/contact/thanks/` loads | `building`, `budget` (the two select values — not name, email or message) | **primary conversion** |
| `form_error` | submit blocked by validation, or endpoint error | `type` (`validation`/`network`/`server`), `field` (first invalid field id) | – |
| `booking_click` | "Book a 30-minute intro call" | `location` | **conversion** |
| `email_click` | any `mailto:` | `location` | **conversion** (secondary) |
| `phone_click` | any `tel:` (if phones return) | `location` | conversion (secondary) |
| `outbound_click` | Clutch, LinkedIn, realbex.com, blog | `host`, `url`, `location` | – |
| `case_scroll` | 25 / 50 / 75 / 100 % of a `/work/*/` page (once each) | `case` (slug), `depth` | – |
| `faq_open` | a `<details>` opens | `question` (first 60 chars), `page` | – |
| `not_found` | `404.html` loads | `path`, `referrer` | – |
| `hero_fallback` | WebGL failed and the static mark showed | `reason` | – |

Never send personal data (name, email, message text) as an event property.

### 8.2 Goals and UTM rules

- Goals: `form_submit` (primary), `booking_click`, `email_click`. Report weekly: visits → `/contact/` views → `form_start` → `form_submit`.
- UTM: all lowercase, hyphens, no spaces.
  - `utm_source` — where: `linkedin`, `clutch`, `google`, `newsletter`, `email-signature`
  - `utm_medium` — type: `social`, `paid-social`, `cpc`, `email`, `referral`, `directory`
  - `utm_campaign` — `yyyy-mm-name`, e.g. `2027-01-site-launch`
  - `utm_content` — optional variant, e.g. `founder-post`
- Never put UTM tags on internal links.
- Put a tagged link on the Clutch profile, LinkedIn page and email signatures at launch.

### 8.3 NAP to match everywhere (as printed in the site footer)

- Binary Fusion — House 31, Road 1, Block B, Aftab Nagar, Dhaka 1212, Bangladesh (HQ)
- Binary Fusion — 7A Narooma Street, Gregory Hills, NSW 2557, Australia
- Binary Fusion — 695 Mansell Rd, Ste. 230, Roswell, GA 30076, USA

The old site writes these slightly differently ("House#31, Road#1, Block#B") and omits "7A" in places. Phone numbers: none on the new site (Q13) — a Google Business Profile needs one per office.

---

## 9. Do-not-ship list

| Path | Why | Recommendation |
|---|---|---|
| `docs/` (57 MB) | copy source, strategy, content/UX/SEO reviews, this report | exclude |
| `CLAUDE.md`, `DESIGN-PLAN.md`, `TODO.md` | internal design rules and open-issue list | exclude |
| `.git/`, `.gitignore`, `.claude/`, `.DS_Store` | repo internals; `.claude/worktrees/` holds a full second copy of the site | exclude |
| `3D/` (8.2 MB) | reference renders | exclude |
| `tools/` | build script | exclude |
| `files/`, `trusted partners/` | untracked-looking working folders at the root (not reviewed in detail) | exclude; owner to confirm what they are |
| `styleguide.html`, `hero-options.html`, `index-original.html` | preview pages; `robots.txt` names them | exclude, then remove the three `Disallow` lines |
| `assets/js/hero-mark.js` (23 KB) | unbundled source; Home loads the bundle | exclude |
| `assets/js/vendor/three.module.js` (1.3 MB) | only used by the build | exclude |
| `assets/img/FRA/` | unused originals, one filename with a space | exclude |
| `assets/img/brand/binary-fusion-mark-3d.png`, `binary-fusion-mark-crystal-static.png`, `clutch-logo.svg` | unused | exclude |
| `assets/img/clients/webmobilefusion.png` | unused | exclude |
| `?hero=`, `?orbs=`, `?mark=` variants | preview aids in shipped JS | strip from the production `main.js` and bundle, or accept and document |
| `<!-- TODO … -->` comments (96) | reveal open issues, placeholder file names and unconfirmed claims in View Source | strip at build (§5.4) |
| Source maps | none exist | – |

Keep: the 18 pages, `robots.txt`, `sitemap.xml`, `favicon.svg`, `favicon.ico` (once merged), `apple-touch-icon.png`, `assets/css`, `assets/js/main.js`, `assets/js/hero-mark.bundle.js`, `assets/fonts` (once merged), used images, `_headers`, `_redirects`, `/.well-known/security.txt`.

---

## 10. Owner questions

**Leads**
1. Which inbox receives website leads — `sales@binary-fusion.com` only, or a second person as well?
2. Which form service: Formspree, Basin, HubSpot forms, or your own endpoint?
3. Should the visitor get an auto-reply, and from which address?
4. Is there a CRM or a Slack channel the lead should also go to?
5. What is the booking link (Calendly, Cal.com, other), or should "Book a call" stay as email for launch?

**Legal**
6. What are the legal entity names, registration numbers and registered addresses for the Bangladesh, Australia and US offices?
7. Who writes the privacy policy and terms, and how long do you keep enquiry data?

**Hosting and access**
8. Which host, and who deploys? (Recommended: Cloudflare Pages connected to the GitHub repo, deploying `main`.)
9. Who has access to Google Search Console and the old GA4 property `G-05P1NNTBSQ`? Is Bing Webmaster set up?
10. Is there a Google Business Profile for Dhaka, Sydney and Roswell?
11. Who updates LinkedIn, Facebook, the Clutch profile and email signatures on launch day?
12. The old site has Crisp live chat. Drop it, or carry it over?
13. The old site shows two phone numbers. Leave phones off the new site, or add them?
14. After launch, does the Namecheap hosting plan stay (it runs your email), or does email move first?
15. Does `favicon.ico` from branch `v2-p0-fixes` ship, and is `main` the only release branch from now on?

**Permissions and claims**
16. For each of the 11 client logos: is there written permission? (yes / no per client)
17. Do FRA and T-Ranz approve the screenshots, and does T-Ranz approve the quote on the site?
18. Are the three price ranges, the two-week paid trial and the four-hour overlap guarantee approved as published?
19. Who holds the Laravel and AWS certifications, and are they current?
20. FRA: 6 or 7 course modules?
21. UK or US spelling across the site?

---

## 11. Launch-day runbook

Do the launch on a Tuesday–Thursday morning (Dhaka time), not before a holiday. Two people: one deploys, one checks.

**T-7 to T-1 days**
1. Confirm `main` is the release (B3 done). Tag it `launch-1`. *Check:* local crawl shows 18 × 200, 0 broken links.
2. Wire the form, add privacy page, footer link and form notice. *Check:* test script §3.1 passes on staging.
3. Create the Cloudflare Pages project from the repo with the build step in §5.4. *Check:* preview URL loads; `/docs/`, `/TODO.md`, `/CLAUDE.md`, `/styleguide.html`, `/assets/js/vendor/three.module.js` all return 404; preview responses carry `X-Robots-Tag: noindex`.
4. Add `_headers` in report-only CSP mode. *Check:* no CSP violations in the console on all 18 pages; then enforce.
5. Lower the TTL of the apex and `www` DNS records to 300 s (proxied records switch at once, but do it anyway).
6. Take a full backup of the old site: files, database, `.env`. Save the old-site crawl. Screenshot the current DNS zone.
7. Export Search Console top pages and links; add any missing URL to `_redirects`.
8. Set `APP_DEBUG=false` on the old site (do this today, not at T-1).

**Launch day**

| Step | Action | Check after |
|---|---|---|
| 1. DNS | In Cloudflare Pages add custom domains `binary-fusion.com` and `www.binary-fusion.com`; this repoints the apex and `www` records. Touch nothing else. | `dig +short MX binary-fusion.com` still `mail.binary-fusion.com`; `dig +short mail.binary-fusion.com` still `104.219.248.46`; `blog.binary-fusion.com` still loads. Send a test email to `sales@` from outside — it arrives |
| 2. SSL | Wait for the Pages certificate to show Active. "Always Use HTTPS" on. | `curl -sI https://binary-fusion.com/` → `HTTP/2 200`, `strict-transport-security` present, no `x-powered-by: PHP` |
| 3. Deploy | Confirm production serves tag `launch-1`. | View source of Home: `styles.css?v=` matches the tag; no `<!-- TODO` |
| 4. Redirects | Run: `for p in about-us contact-us quote portfolio blog portfolio-details-tranz portfolio-details-nstn portfolio-details-realbex portfolio-details-dosh-eats portfolio-details-yahooeats app-development-details ui-ux-details; do curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://binary-fusion.com/$p; done` | every line is `301` to the mapped URL. Then `curl -sIL` on `http://www.binary-fusion.com/about-us` → at most two hops ending in 200. `https://binary-fusion.com/nope` → 404 with the custom page |
| 5. Smoke test | Open all 18 pages on desktop and on a phone. | no console errors; hero mark renders; nav, drawer, FAQ, service panels work; images load |
| 6. Form test | Run the test script in §3.1 on production. | lead in inbox, auto-reply received, backup copy stored |
| 7. Headers | `curl -sI https://binary-fusion.com/` and `/assets/css/styles.css` | CSP, nosniff, Referrer-Policy present; HTML `max-age=0`; assets long cache. Run securityheaders.com and SSL Labs; note the grades |
| 8. Search Console | Submit `https://binary-fusion.com/sitemap.xml`; URL-inspect Home, one service page and one case study and request indexing. Same sitemap in Bing Webmaster. | sitemap status "Success", 17 URLs discovered |
| 9. Monitoring | Uptime monitor (UptimeRobot or Better Stack, 5-min checks) on `/`, `/contact/` and one case study; keyword check for "Binary Fusion"; SSL-expiry alert; domain-expiry alert; weekly synthetic form check or the form service's failure alerts. Analytics: confirm the first real page view and a test `form_submit`. | alert reaches a phone when a monitor is paused and resumed |
| 10. Off-site | Update LinkedIn, Clutch, Facebook, signatures; validate the share card in LinkedIn Post Inspector. | preview shows the right title, description and image |

**Rollback** (decide within 30 minutes if the form, email or Home is broken and can't be fixed in 15):
1. Bad deploy, DNS fine → Cloudflare Pages → Deployments → previous deployment → "Rollback". Takes seconds.
2. Whole launch must be undone → remove the custom domains from the Pages project and restore the apex and `www` records to the old origin from the zone screenshot (keep them proxied). The old site returns within about a minute. This is why the old hosting must stay active for at least 30 days.
3. Email broken → compare MX, `mail` A record and SPF against `docs/launch-readiness/dns-and-tls.txt` and restore.
4. After any rollback: note what failed, fix on staging, relaunch another day.

---

## 12. First-week checklist

**Day 1**
- [ ] Uptime monitor green for 24 h; no alert missed.
- [ ] One real or test lead traced end to end (form → inbox → reply).
- [ ] Send and receive mail on `sales@` from Gmail and Outlook.
- [ ] Host analytics / Cloudflare: list of 404 paths in the first 24 h → add redirects for any real old URL.
- [ ] Analytics shows page views, and `form_submit` appears as a goal.
- [ ] Search Console: sitemap read, no "Couldn't fetch".
- [ ] Share the launch post; check the card on LinkedIn, X and Slack.

**Day 3**
- [ ] Search Console → Pages: new URLs moving to "Indexed"; old URLs showing "Page with redirect", not "Not found (404)".
- [ ] `site:binary-fusion.com` — old `/portfolio-details-*` results starting to drop out; no `/docs/`, `/styleguide.html` or preview URL listed.
- [ ] Re-run Lighthouse mobile on Home, FRA case study and Contact against production; compare with the baseline in §3.7. Target: Home LCP under 2.5 s.
- [ ] Form-service dashboard: spam volume. Add Turnstile if more than a few a day.
- [ ] CSP: check the browser console on a few pages for blocked resources.
- [ ] Confirm brand-name search still shows the site in first position.

**Day 7**
- [ ] Search Console: coverage errors, Core Web Vitals (field data starts to appear later; note the date), queries and clicks vs the week before launch.
- [ ] Bing Webmaster: sitemap processed, crawl errors.
- [ ] Leads this week vs a normal week on the old site. Any drop → check form, spam folder, redirects on `/quote` and `/contact-us`.
- [ ] Add a DMARC `rua` address, read the first reports, plan the move from `p=none` to `p=quarantine`.
- [ ] Decide on HSTS preload (only if every subdomain is https-only).
- [ ] Close or re-date every open item in `TODO.md`.
- [ ] Day 30: cancel nothing on the old hosting until email has moved or the owner confirms the plan stays for mail.
