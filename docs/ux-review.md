# Binary Fusion — UI/UX QA Report

**Scope:** every page in `sitemap.xml` (17) + `404.html`, at 320 / 375 / 390 / 768 / 1024 / 1280 / 1440 / 1920 px wide, in these modes: default, reduced motion, keyboard only, about 200% zoom (720 CSS px), JS off, WebGL off, and Slow 4G with 4× CPU throttling.
**Method:** I served the site locally (`python3 -m http.server`) and drove it with headless Chromium (Playwright 1.65, Chromium 1255, SwiftShader WebGL). Tools: axe-core 4 (WCAG 2.0/2.1/2.2 AA + best practice), Lighthouse 12 (mobile + desktop, every page), a computed-style contrast scan of every text node, DOM measurements (overflow, hit areas, spacing, radius, shadows, blur, headings) and token maths for contrast pairs. Screenshots are in `docs/ux-review/screens/`.
**Read-and-report only.** I changed no site files.

> **Heads-up: the code changed during the audit.** A parallel session was editing this working tree while I tested. It changed `styles.css`, `main.js`, `hero-mark.js` and every page; none of it is committed. I re-tested every finding against the tree as it stood at **01:05** and report that state. Items fixed mid-audit are listed in §11, "Fixed during the audit (uncommitted)". Line numbers refer to the current files and will drift while that work continues.
>
> **Limits:**
> - Only Chromium was tested. WebKit and Firefox are not installed, so Safari `backdrop-filter` and `text-wrap` behaviour is unverified.
> - Lighthouse ran against a local server with no gzip or brotli, so transfer sizes and LCP read high next to production.
> - No VoiceOver pass was done. axe and the Lighthouse a11y audit are the minimum substitute.

---

## 1. Executive summary

**Verdict:** the design is credible and premium, and its proof is strong: real screenshots, named clients, the Clutch badge, ownership claims. Typography and the palette are mostly disciplined, and the case studies read well. But **the conversion path is broken at the last step**, and the build still breaks several NEVER rules in `CLAUDE.md`. Both must be fixed before launch.

**Score: 6.4 / 10.** Design quality is about 8. Spec compliance and conversion plumbing are about 5.

### Top 10 issues
| # | ID | Issue | Severity |
|---|---|---|---|
| 1 | B-01 | The contact form sends nothing (`action="#"`), shows a "confirmation" message, then wipes the form. Every enquiry is lost silently. | Blocker |
| 2 | B-02 | "Book an intro call" appears about 35 times but never books anything. It goes to a form, and the "Book" link on Contact is a `mailto:`. | Blocker |
| 3 | C-01 | The primary button in every dark closing CTA (17 pages) and FRA "Read the case study" render `#FAFAF7` on `#007ABF` = **4.42:1**, which fails 1.4.3. | Critical |
| 4 | C-02 | Banned carousel patterns: prev/next arrows on "What we do", an auto-scrolling logo marquee, and auto-rotating phone screens. | Critical (spec) |
| 5 | C-03 | With JS off, phones and tablets have **no navigation**: the menu button does nothing and the links are `display:none`. | Critical |
| 6 | C-04 | If WebGL fails, the hero's right half is an empty blurred blob. The error is swallowed and there is no static fallback. | Critical |
| 7 | C-05 | Home at 320 px overflows horizontally (layout viewport 344 px; the hamburger is clipped). Cause: `.brandmark { margin-right:-48px }`. | Critical |
| 8 | M-01 | The process strip is hover-only (spec: scroll-mapped line draw). Keyboard and touch users never see it change. The current card's body text is 3.94:1. | Major (spec + a11y) |
| 9 | M-05 | The mobile sticky CTA sits over the footer (covers the email and copyright row), with no safe-area inset. | Major |
| 10 | M-08 | Contact UX: the form starts below the fold on phones, required fields are not marked, and input borders are 1.41:1 (fails 1.4.11). | Major |

**Counts (open):** Blocker 2 · Critical 5 · Major 16 · Minor 14 · Polish 8 = **45 open**. A further **14 were fixed during the audit**.

---

## 2. Scorecard (1–5, current tree)

| Page | Hier. | CTA | Color | Type | Layout | Resp. | A11y | Motion | Perf |
|---|---|---|---|---|---|---|---|---|---|
| Home `/` | 4 | 3 | 3 | 4 | 3 | 3 | 3 | 2 | 2 |
| Services hub | 4 | 3 | 3 | 4 | 4 | 4 | 3 | 4 | 5 |
| Custom Software | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| Mobile App | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| UI/UX Design | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| AI Development | 4 | 2 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| Team Augmentation | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| Training & Assessment | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 4 |
| Work index | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| FRA case | 5 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| T-Ranz case | 5 | 4 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| PQM case | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| Realbex case | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| DoshEats case | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| How We Work | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| About | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 |
| Contact | 3 | 1 | 4 | 4 | 3 | 3 | 3 | 5 | 5 |
| 404 | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 5 | 5 |

How the scores were set:
- **Perf** follows the Lighthouse table in §10.
- **A11y** is capped at 3 on every page that has the failing dark-CTA button.
- **Contact CTA = 1** because of B-01 and B-02.

---

## 3. CTA inventory

The nav "Book a call" button and the footer link lists appear on every page; they are covered once below. Sizes are desktop / mobile, in CSS px, measured.

| Page(s) | Location | Label | Style | Destination | Size | Verdict |
|---|---|---|---|---|---|---|
| All 18 | Capsule nav | Book a call | Primary, sweep, pill | /contact/ | 112×36 | ⚠ 36 px tall (`.btn--sm min-height:0`, styles.css:270). Under 44 px on 1024 px touch tablets. The label promises a booking it does not deliver (B-02). |
| All 18 | Drawer | Book a call | Primary | /contact/ | 47 h | ⚠ B-02. |
| Home | Hero | Book an intro call | Primary, sweep | /contact/ | 223×53 | ⚠ B-02. Otherwise good. |
| Home | Hero | See the work | Secondary, sweep | /work/ | 192×53 | ✅ |
| Home | Hero | Rated 5.0 on Clutch (badge) | Glass chip link | clutch.co (new tab) | 323×54 | ⚠ Accessible name ≠ visible text (2.5.3). The URL is still unconfirmed (TODO). |
| Home | What we do | Explore service ×5 | Primary, inset sweep | each service page | 200×49 | ⚠ Generic label: use "Explore custom software". A fourth sweep geometry (44 px circle, inset 2 px). |
| Home | What we do | Previous / Next service ×5 | Round icon buttons | (JS) | 48×48 | ❌ Carousel arrows are banned (C-02). |
| Home | What we do | 5 rail buttons | Panel rail | (JS) | 105×478 | ✅ `aria-expanded` is correct. ⚠ No `aria-controls`. |
| Home | What we build | View the Fire Recruitment Australia case study / View T-Ranz case study / View the PQM case study — safeguarding training for UK schools / View DoshEats case study | Text links | case pages | 26 h (51–77 on mobile) | ⚠ Four different label patterns. The PQM one wraps to 3 lines on mobile. Standardise to "Read the {client} case study". |
| Home | What we build | See all our work | Secondary (plain, no sweep) | /work/ | 173×49 | ⚠ Secondary without sweep, next to sweep variants: the same class looks two ways. |
| Home | FRA (dark) | Read the case study | Primary, sweep | /work/fire-recruitment-australia/ | 237×49 | ❌ 4.42:1 text (C-01). |
| Home | FRA (dark) | Building a training platform? Talk to us | Text link (white) | /contact/ | 294×26 | ✅ Good vertical-matched tertiary link. |
| Home | T-Ranz | Read the case study | Primary, sweep | /work/t-ranz/ | 237×49 | ✅ |
| Home | T-Ranz | Book an intro call | Text link | /contact/ | 145×26 | ⚠ Repeats the hero primary as a text link. "Running a fleet? Talk to us" would match the FRA pattern. |
| Home | Why us card | Book an intro call | **`.cta-btn` white full-width pill** | /contact/ | 301×56 | ❌ A third button style (M-03). |
| Home | Process | See how we work | Secondary, `hww-cta` sweep | /how-we-work/ | 233×49 | ✅ Label. ⚠ A fifth sweep variant. Wrapped in an inline `style="text-align:center;margin-top:56px"` (56 is off-scale). |
| Home | Insights | Read the blog | Secondary | blog.binary-fusion.com (new tab) | 181×49 | ⚠ Opens a new tab with no indicator. The nav "Insights" link opens in the same tab, which is inconsistent. |
| 16 pages | Closing CTA (dark) | Book an intro call | Primary, sweep | /contact/ | 223×53 | ❌ 4.42:1 (C-01). B-02. |
| 11 pages | Closing CTA | Or write to us instead | Secondary, sweep, dark | /contact/#form | 255×53 | ⚠ The anchor lands *under* the fixed nav (target top 0 px against a nav bottom of 84 px; M-09). |
| Home | Closing CTA | Or write to us instead | Secondary, sweep | /contact/ (no `#form`) | 255×53 | ⚠ Same label but a different target from the other pages. Both closing CTAs go to the same page, so there is no real choice. |
| 11 pages (services + cases + solution) | Mobile sticky bar | Book an intro call | Primary (plain) in a glass bar | /contact/ | 342×51 | ⚠ Covers the footer (M-05). No safe-area inset. |
| Services hub + 5 services | Page hero | Book an intro call / See the work | Primary + secondary, sweep | /contact/, /work/ | 223×53 / 192×53 | ✅ On mobile the buttons are centred under left-aligned copy (M-11). |
| AI Development | Page hero | Book an intro call only | Primary | /contact/ | 223×53 | ⚠ The only service page without the secondary "See the work". AI is the vertical with the least proof, so it needs that link most. |
| Services hub | Hub rows | Custom software development … Team augmentation (5) | Text links | service pages | 26 h | ✅ |
| 3 services + solution | Related work | Case cards (whole card is a link) | Card link | case pages | 381–584 × 445–626 | ✅ Big targets. ⚠ No visible "Read case study →" affordance on some cards. |
| Training & Assessment | Hero | See: Fire Recruitment Australia | Secondary, sweep | FRA case | 328×53 | ⚠ The "See:" prefix is awkward. Use "See the FRA case study". |
| Work index | Cards ×5 | Card links | Card link | each case | 1192×433 wide / 584×599 | ✅ ⚠ h1 jumps to h3 (heading-order). |
| 5 case studies | Next-project band | Next project — {client} | Band link + 64 px arrow | next case | 1192×202 | ✅ A good loop. |
| 5 case studies | Closing CTA | Vertical-matched H2 + Book an intro call | Primary | /contact/ | 223×53 | ✅ The vertical framing is good ("Running an operations-heavy business on workarounds?"). ❌ C-01. |
| How We Work | Engagement models | Details | Text link | /services/team-augmentation/ | 518×26 | ❌ "Details" has no scent. Use "See team augmentation". |
| Contact | Form | Send message | Primary (plain) | (submit) | 163×49 | ❌ B-01. A busy state now exists (added mid-audit). |
| Contact | Form foot | Book a 30-minute intro call | Inline text link | `mailto:` | — | ❌ B-02. Labelled as booking but opens the mail client. |
| 404 | Hero | Back to home / See the work | Primary + secondary | /, /work/ | 196×53 / 192×53 | ⚠ The copy promises "a way to reach us … one click away" but there is no Contact CTA. |

**Clicks to the contact form:** 1 click from every page (nav "Book a call", closing CTA, or sticky bar). The *form* is easy to reach. The *booking* the labels promise is never reachable.

---

## 4. Contrast

Ratios are measured (axe plus a computed-style scan of every text node) or computed from tokens. Thresholds: 4.5 for body text, 3.0 for large text and UI components.

| Foreground / background | Where | Ratio | Result |
|---|---|---|---|
| ink `#0B1220` / paper | headings, footer links | 17.90 | ✅ |
| ink / tint `#F4F9FE` | headings in tint sections | 17.68 | ✅ |
| slate `#5B6472` / paper | body | 5.72 | ✅ |
| slate / surface | card body | 5.98 | ✅ |
| slate / tint | body in tint sections | 5.65 | ✅ |
| slate / hero glass (white .55 over tint) | chip `small`, "Rated on" | 5.83 | ✅ |
| slate / `#F1F1EE` | frame toolbar labels | 5.29 | ✅ |
| accent-text `#006DA9` / paper · surface · tint | inline links, arrow links | 5.34 · 5.58 · 5.27 | ✅ |
| white / brand-blue `#007ABF` | primary buttons (light sections), phase and process numbers | 4.63 | ✅ (thin margin) |
| **paper `#FAFAF7` / brand-blue** | **primary buttons inside `.section--ink` (closing CTA ×17, FRA)** | **4.42** | ❌ 1.4.3 |
| white / button hover `#0670AE` | primary hover | 5.33 | ✅ |
| brand-blue / white | sweep hover text, `.cta-btn`, `build-eyebrow` 12 px | 4.63 | ✅ |
| **brand-blue / paper** | `.hub-num` 14 px (Services hub) | **4.42** | ❌ |
| **brand-blue / blue-8% chip on surface** | `.diff-chip` 12 px (Home), `.flist-note` 12 px (Training page) | **4.15** | ❌ |
| **brand-blue / blue-10% tag** | `.build-feat-tag` 11 px (Home) | **4.05** | ❌ |
| **white .88 / brand-blue** | process "current" card body, 15 px | **3.94** | ❌ |
| white / blue (process card h3, 18.4 px/600) | process current card | 4.63 | ✅ |
| **ink at 35% opacity / surface** | `.tz-step` labels in their dim phase, 13 px | **2.27** | ❌ (animated; fails for 2/3 of each 9 s loop) |
| paper 75% / ink | dark-section body | 10.26 | ✅ |
| paper 72% / ink | dark eyebrows | 9.52 | ✅ |
| paper 60% / ink | `.snap dt` | 6.89 | ✅ |
| white 72% / black | store badges (currently hidden) | 10.54 | ✅ |
| Clutch red `#E62415` / hero tint | stars (aria-hidden, decorative brand mark) | 4.45 | ➖ exempt (logo/brand) |
| Clutch red / surface | testimonial stars | 4.54 | ➖ |
| **accent-text link / slate text** | inline links with no underline | **1.07** | ❌ 1.4.1 previously (axe `link-in-text-block` on all 18 pages). Now passes on re-test; re-confirm once that work lands. |
| **input border ink .16 / white** | all form fields | **1.41** | ❌ 1.4.11 (non-text contrast) |
| secondary button border ink .28 / tint | hero "See the work" | 1.88 | ⚠ The label carries identity. Consider ≥3:1 (§8). |
| dark secondary border white .30 / ink | closing "Or write to us" | 2.67 | ⚠ Same note. |
| focus ring brand-blue / paper · ink · tint | `:focus-visible` 2 px offset 3 | 4.43 · 4.04 · 4.36 | ✅ (≥3) |
| process bead border ink .14 / paper | inactive step beads | 1.35 | ⚠ decorative, but it is the only state cue |
| azure `#00B1FF` as text | — | — | ✅ No text uses azure. Icon-only uses: on ink 7.79, on paper 2.30 (not used). |

**Palette check (rendered output):** every computed colour maps to the tokens or their alpha mixes, plus these sanctioned exceptions:
- Clutch red (badge and testimonial stars only).
- `#B4232A` error red, now replaced by ink plus an icon mid-audit.
- `#000` store badges (hidden).
- Tint stops `#EAF5FF`, `#DCEEFF`, `#E9F4FF`, `#EAF3FB` on `.spx-wrap` and `.ccard-media`. These are off-token hues: see m-06.

**Dark-section rhythm:**
- Home: hero (light) … FRA (ink) … closing CTA (ink). That is exactly two dark sections and they are not adjacent ✅. The "Why us" `.diff-cta` is now a solid ink card, which adds a third dark *block* mid-page (p-03).
- Case studies: dark case hero + dark closing CTA, 5 light sections between ✅.
- Contact and 404: none.

---

## 5. Findings

Format for each finding: **ID · pages · viewport · category · type.** Then the problem, the evidence, the impact, the fix, and the effort (S = under 1 h, M = under 1 day, L = more).

### Blocker

**B-01 · Contact · all · Conversion/Forms · UX IMPROVEMENT (launch blocker)**
- **Problem:** the form posts to `action="#"`. `main.js` (submit handler, about line 255) shows "Sending…", then "You get a confirmation immediately, and a human reply within one business day.", then `form.reset()`. Nothing is sent and no confirmation email exists. The visitor believes they enquired; Binary Fusion never hears about it.
- **Evidence:** `contact/index.html:153`, verify run (`action: "#"`), `screens/contact-submitted-1440.png`.
- **Impact:** a 100% loss of form leads, made worse by a false promise.
- **Fix:** wire the endpoint (Formspree, HubSpot, or your own). Until then, replace the success copy with "Email us at sales@binary-fusion.com" and do **not** reset the form. Add an auto-reply to make the "confirmation immediately" claim true. **Effort:** M.

**B-02 · All pages · all · Conversion · UX IMPROVEMENT**
- **Problem:** "Book an intro call" or "Book a call" appears in the nav, hero, closing CTA, sticky bar and Why-us card (about 35 instances). It always opens `/contact/`, a form. On Contact, the only "Book a 30-minute intro call" link is a `mailto:`. Strategy §1.6 defines the primary CTA as a **calendar embed**.
- **Evidence:** `contact/index.html:150` (TODO present).
- **Impact:** a label/destination mismatch on the highest-intent click. Buyers who want a slot get a form, and some abandon.
- **Fix:** add a scheduler (Calendly or Cal.com inline embed) as a `#book` block at the top of Contact, and point every "Book…" CTA to `/contact/#book`. Keep the form for "Or write to us instead". **Effort:** M.

### Critical

**C-01 · 17 pages · all · Color/A11y · SPEC BREACH (contrast) + WCAG 1.4.3**
- **Problem:** `.section--ink a { color: var(--paper) }` (styles.css:150) outranks `.btn--primary { color:#fff }`. Every primary button inside a dark section therefore renders `#FAFAF7` on `#007ABF` at **4.42:1**.
- **Evidence:** axe `color-contrast` on `/`, `/work/`, `/about/`, `/work/t-ranz/` … (re-verified 01:05). `screens/home-closingcta-1440.png`.
- **Fix:** add `.section--ink .btn--primary { color:#fff; }`, which gives 4.63:1. Add the same for `.section--ink .feat-cta`. **Effort:** S.

**C-02 · Home · ≥1200 / all · Motion/Components · SPEC BREACH (NEVER: carousels, carousel arrows)**
Three patterns remain:
1. `.spx-nav` previous/next arrow buttons in every "What we do" panel. There are 10 buttons (`index.html:284…360`, styles.css:1595). CLAUDE.md: "Never add carousel arrows or autoplay."
2. The trusted-by **logo marquee** auto-scrolls continuously (`.marquee-track`, 32 s linear infinite, styles.css:1992).
3. FRA and T-Ranz **phone screens auto-rotate** every 4 s (`.feat-screen` `feat-rotate`, styles.css:1706). That is an auto-advancing carousel.

The marquee and phone rotation also fail **WCAG 2.2.2** (moving more than 5 s with no pause control for touch or keyboard; the logos aren't focusable, so `:focus-within` never fires).
- **Evidence:** `screens/home-whatwedo-1440.png`, `home-trust-1440.png`, `home-fra-1440.png`.
- **Fix:**
  - Delete `.spx-nav` and its JS branch.
  - Render the logos as a static wrapped row. The reduced-motion layout already exists; make it the default.
  - Show one static phone screen, or three phones side by side as on the case pages.
- **Effort:** S.

**C-03 · All · <1024 · Navigation/Resilience · UX IMPROVEMENT**
- **Problem:** with JS disabled, `.nav-links` is `display:none` below 1024 px and `.menu-btn` has no fallback. **There is no way to reach any page except via footer links**, 3,000+ px down.
- **Evidence:** `screens/nojs-home-390.png` (verify: drawer stays hidden after a tap, 0 `<noscript>`).
- **Fix:** make the menu button `<a href="#site-footer-nav">` until JS upgrades it, or use `<noscript><style>.drawer{display:flex!important;position:static}</style></noscript>`. **Effort:** S.

**C-04 · Home · all · Hero/Resilience · UX IMPROVEMENT**
- **Problem:** when WebGL is unavailable (blocklisted GPUs, some corporate VDI, Lockdown Mode), Three.js throws. `hero-mark.js:464` swallows the error into `window.__bfError`, and the canvas stays at `opacity:0`. The right half of the hero is an empty, blurred blue blob (the `.brandstage::before` glow). Enterprise visitors on locked-down machines are exactly the audience.
- **Evidence:** `screens/webgl-disabled-home-1440.png`.
- **Fix:** put `<img src="/assets/img/brand/binary-fusion-mark-3d-static.png" alt="" class="hero-mark-fallback">` inside `#hero-mark`. Hide it only after the first successful `renderer.render`, and in the `catch` leave it visible. The same image doubles as the no-JS state (currently also blank). **Effort:** S.

**C-05 · Home · 320–360 · Layout · SPEC BREACH ("No horizontal scroll at any width")**
- **Problem:** `.brandmark { margin-right:-48px }` (styles.css:684) is a leftover offset for the old PNG's transparent padding. At 320 px it pushes the document to **344 px**, so the whole page side-scrolls and the capsule's hamburger is clipped.
- **Desktop impact:** the mark box ends 24 px past the container (1364 vs nav edge 1340 at 1440). The visible ring edge sits about 30 px *inside* the nav edge, so the spec's "right edge aligned to the nav" is also not met.
- **Evidence:** `screens/home--320-fold.png`. Verify: `innerWidth 344` at a 320 device.
- **Fix:** set `margin-right:0` below 768 px. At desktop, set the margin so the *rendered ring* meets `capsule.right`. Measure from the canvas: ring radius ≈ 0.42 × canvas width. **Effort:** S.

### Major

**M-01 · Home · all · Motion/A11y · SPEC BREACH (motion moment 3)**
- **Problem:** the spec calls for a scroll-mapped line draw with numbers ticking slate→blue, fully drawn without JS. What ships is a hover-activated stepper: the inline script at `index.html` about line 857, `mouseenter` only.
  - Keyboard and touch users always see step 1.
  - Without JS, the rail is empty, not "fully drawn".
  - `main.js`'s `.process-line` code is now dead because the markup no longer has `.process-line`.
  - The "current" card sweep-fills brand-blue with body text at 3.94:1.
- **Evidence:** `screens/home-process-1440.png`, `home-process-hover3-1440.png`.
- **Fix:** restore the scroll mapping. Drive `.proc-fill` `scaleX` from scroll progress, add `is-done` per step, and drop the blue card fill or use solid white text. CSS default: `transform:none` (fully drawn). **Effort:** M.

**M-02 · Home · all · Motion · SPEC BREACH (a 4th+ motion moment)**
Beyond the three sanctioned moments plus the approved exceptions, these still run continuously or on load:
- `.brandstage::before` breathe (4.5 s) and `.brandmark` float (5 s), both on top of the WebGL idle float.
- `spx-pulse` ring on the active service marker.
- `spx-card-in` staggered mini-cards: 4 children, while the spec caps staggers at 3.
- `.feat-phone` float.
- `.tz-step` loop (approved).
- `.spx-plus` rotate 90° + scale on hover, and the old icon wiggle (removed from diff cards but still on `.spx-mini .mi`, styles.css about line 1500).

Each of these was counted by `document.getAnimations()` on load.
- **Fix:** delete the CSS breathe and float on `.brandmark` (WebGL already floats), the pulse ring, the `.spx-mini` rotate, and the phone float. Limit the stagger to 3. **Effort:** S.

**M-03 · Home + all · all · Buttons · SPEC BREACH ("No third style")**
- **Problem:** `.cta-btn` (styles.css:1878) is a white, full-width pill with an inner arrow chip, which is a third style. Across `.btn--sweep`, `.spx-cta`, `.feat-cta`, `.hww-cta` and the capsule sweep there are **five geometries** for the two classes: 46 px circle at 5 px inset vs 44 px at 2 px; pill vs 10 px radius; plain `.btn--secondary` vs sweep. The sticky bar and "Send message" use un-swept primaries.
- **Fix:** keep one `.btn--primary` and one `.btn--secondary`. Make the sweep a modifier with one geometry, and replace `.cta-btn` with `.btn--primary`. **Effort:** M.

**M-04 · Sitewide · all · Glass/Shadows/Radius · SPEC BREACH**
- **Shadows** outside screenshot frames: the glass drop shadow `0 8px 32px -12px` on `.capsule`, `.chip-row` and `.clutch` (styles.css:156 `.glass`; the spec allows an *inset highlight* only), plus `.spx-plus`, `.spx-nav` and `.spx-mini:hover`.
- **Radius over 16:** `.chip-row` 24, `.testi` 20, `.insights-band` 20, `.note-card` 20.
- **Card radius:** `.icard`, `.ccard`, `.phase`, `.office`, `.stack-card` and `.build-card` use 16–18 px against the card token of 14.
- **Glow in a light section:** `.build-shot::before` uses the brand-gradient glow in a light tint section. The spec allows the glow only *behind frames in dark sections*.
- **Fix:** strip the outer shadow from `.glass`, set every card to `var(--radius-card)`, and remove `.build-shot::before`. **Effort:** S.

**M-05 · 11 pages · <768 · Sticky CTA · UX IMPROVEMENT**
- **Problem:** the bar hides only while `.cta` intersects. After the closing CTA scrolls past, it reappears over the footer and covers the email/copyright row at the very bottom. It uses `bottom:16px` with no `env(safe-area-inset-bottom)`, so on notched iPhones it can sit on the home indicator.
- **Evidence:** `screens/sticky-cta-footer-390.png`, `main.js:225-240`.
- **Fix:** observe `.footer` as well (`past && !closingIn && !footerIn`). Set `bottom: calc(16px + env(safe-area-inset-bottom))` and add `viewport-fit=cover`. Give `body` `padding-bottom:96px` on pages with the bar. **Effort:** S.

**M-06 · 4 pages · all · Color · WCAG 1.4.3**
Small brand-blue text on tints fails:
- `.hub-num` 4.42 (Services)
- `.diff-chip` 4.15 (Home)
- `.flist-note` 4.15 (Training)
- `.build-feat-tag` 4.05 (Home)
- `.tz-step` dim phase 2.27

**Fix:** use `--accent-text #006DA9` for small blue text (5.01 on the chip background, 5.34 on paper). For `.tz-step`, dim to opacity .6 at minimum, or dim the number badge only. **Effort:** S.

**M-07 · Home · 390–1440 · Hero · UX IMPROVEMENT**
- **Problem:** the hero stat chips wrap raggedly. At 1440, the three chips break 2+1 with an orphaned left divider (`.chip-row` `flex-wrap:wrap`, styles.css:531; `li + li` border). At 390, a 2-column grid leaves an empty cell. At 768, they stack with stray dividers, and the Clutch "Rated on" wraps to two lines (48 px tall).
- **Evidence:** `home--1440-fold.png`, `home--390-fold.png`, `home--768-fold.png`.
- **Fix:** desktop `flex-wrap:nowrap` with 3 equal columns (`display:grid; grid-template-columns:repeat(3,auto)`). Mobile: 1 column or 3 columns with `small` hidden. Add `.clutch-txt { white-space:nowrap }`. **Effort:** S.

**M-08 · Contact · all · Forms · UX + WCAG 1.4.11 / 3.3.2**
- Required fields have no visible marker, and the optional "Company" isn't labelled optional.
- Input border ink .16 = 1.41:1 (needs 3:1; use ink .45 for 3.03).
- On phones the hero and lead fill the first screen (320–390) and the form starts below the fold.
- There is no error summary.
- The success message focuses correctly ✅ but its content is false (B-01).

**Fix:**
- Add "(optional)" to Company and keep the others unmarked, *or* mark every field with "Required".
- Use border `rgba(11,18,32,.45)`.
- Shorten the contact hero on mobile (`.phero` padding 128→96 top) and put the form first.

**Effort:** S.

**M-09 · 11 pages → Contact · all · Anchors · UX IMPROVEMENT**
- **Problem:** `/contact/#form` scrolls the target to `top:0`, under the 84 px fixed capsule. There is no `scroll-margin-top` on `#form`. Mid-audit, `scroll-margin` was added to the *inputs* only.
- **Evidence:** `screens/contact-anchor-form-1440.png`.
- **Fix:** `:target, [id] { scroll-margin-top: 112px; }`. **Effort:** S.

**M-10 · All · <1024 · Drawer · WCAG 2.5.8 / UX**
- **Problem:** drawer sub-links are 37 px tall (`.drawer .drawer-sub a { padding:4px 0 }`, styles.css:435). Six of them sit stacked with 8 px gaps. The focus trap and `inert` were fixed mid-audit ✅.
- **Fix:** `padding:10px 0` (≥44 px). **Effort:** S.

**M-11 · All inner pages · <768 · Layout · SPEC BREACH (alignment)**
- **Problem:** inner-page heroes left-align the eyebrow, H1 and lead, but `.hero-actions { justify-content:center }` at ≤767 (styles.css:640) centres the buttons under them. Two axes in one block. The spec centres only the Home hero and the closing CTA.
- **Evidence:** `services_ui-ux-design--375-fold.png`, `404--375-fold.png`.
- **Fix:** `.phero .hero-actions { justify-content:flex-start }`. **Effort:** S.

**M-12 · All inner pages · all · Type · SPEC BREACH**
- **Problem:** `.page-h1` (styles.css:2043) is `700`, `clamp(2.4rem,4.6vw,4rem)`, `-0.03em`. The H1 token is `600`, `clamp(2.6rem,5vw,4.75rem)`, `-0.02em`. The 700 weight is owner-approved for the **Home hero only**. Inter 700 now loads sitewide for it, a fourth font file. `.feat-stat strong` also uses 700.
- **Fix:** either bring `.page-h1` to the token, or record the inner-hero exception in CLAUDE.md. **Effort:** S.

**M-13 · Sitewide · all · Spacing · SPEC BREACH (spacing scale)**
- **Problem:** the computed-style scan of Home found **88 off-scale values**. Most visible:
  - `.trust` 56 px padding (the section padding should be identical everywhere)
  - `.spx-head` margin 56
  - `.spx-body` 44 and `.build-feature` 44
  - `.feat` gap 56, 28, 22, 40, 10, 14
  - `.testi` 56/48/36 and `.insights-band` 48/56/40
  - `.diff-cta` 40/18
  - `.card-icon` mb 20
  - `.btn` 14/30/60
  - `.capsule` 12
  - `.clutch` 10/18/12
  - the process-CTA inline `margin-top:56px`
- **Fix:** snap each to the nearest scale step: 56→48 or 64, 44→48, 28→32, 18→16, 14→16, 12→16, 10→8, 40→48, 22→24, 36→32. **Effort:** M.

**M-14 · Home · all · Perf/Hero · UX IMPROVEMENT**
- **Problem:** Lighthouse mobile on Home = **70** (LCP 4.8 s, FCP 4.5 s, TBT 141 ms), against 87–99 on every other page. Under Slow 4G + 4× CPU: **FCP 6.3 s, LCP 12.3 s**, 1.09 MB transferred, of which `hero-mark.bundle.js` is 510 KB raw / 135 KB gz.
- **Cause:** the render-blocking Google Fonts CSS plus a large module that competes for bandwidth with the LCP image and fonts.
- **Already fixed mid-audit:** the rAF loop now pauses offscreen and on hidden tabs, uses delta-time, and caps DPR at 1.5 on touch devices.
- **Fix:** load the hero module on `requestIdleCallback`/after `load`. Serve the static PNG fallback (C-04) as the initial paint and fade the canvas in. Skip WebGL below 768 px (it renders below the fold there anyway). Self-host Inter with `preload`. **Effort:** M.

**M-15 · Home · desktop · Reduced motion · UX IMPROVEMENT**
- **Problem:** with `prefers-reduced-motion`, the mark renders once and stops. Any later resize triggers `renderer.setSize()` (hero-mark.js:431), which clears the canvas and never re-renders, so **the mark vanishes**.
- **Evidence:** verify `opaqueSamples: 0`, `screens/reduced-motion-after-resize-1200.png`.
- **Fix:** call `renderer.render(scene,camera)` inside the ResizeObserver callback. **Effort:** S.

**M-16 · Home · all · A11y · WCAG 2.5.3**
- **Problem:** the Clutch badge has `aria-label="Rated 5.0 on Clutch"`. The visible text reads "★★★★★ 5.0 | Rated on Clutch". Voice-control users saying "click 5.0 Rated on Clutch" fail (axe `label-content-name-mismatch`).
- **Fix:** remove the `aria-label`. The visible text plus the logo `alt="Clutch"` already gives "5.0 Rated on Clutch". Add "(opens in new tab)" as visually hidden text. **Effort:** S.

### Minor
| ID | Page(s) | VP | Type | Problem | Fix | Effort |
|---|---|---|---|---|---|---|
| m-01 | /work/ | all | A11y (heading order) | h1 → h3 in `.ccard--wide`. There is no h2 above the cards. | Add a visually hidden `<h2>Case studies</h2>`, or make card titles h2. | S |
| m-02 | All | ≥1024 touch | CTA | Nav "Book a call" is 36 px tall (`.btn--sm min-height:0`). | `min-height:44px` | S |
| m-03 | Home | all | Spec (centered paragraph) | The testimonial quote `<p>` is centred. The spec centres only the hero and closing CTA. | Left-align the quote, or record the exception. | S |
| m-04 | Home | all | Copy/CTA | Four "View … case study" label patterns; the PQM one is 3 lines on mobile. | "Read the {client} case study" | S |
| m-05 | How We Work | all | CTA scent | "Details" link. | "See team augmentation" | S |
| m-06 | Home, Work, cards | all | Palette | Off-token tint stops `#EAF5FF`, `#DCEEFF`, `#E9F4FF` (`.spx-wrap`), `#EAF3FB` (`.ccard-media`). | Use `#F4F9FE`→paper (the `.section--tint` recipe). | S |
| m-07 | Home | all | Type | FRA stats: the 13.5 px labels inherit line-height 1.7 from 18 px, giving about 30 px between wrapped lines ("platforms — web, iOS & / Android"). | `.feat-stat span { display:block; line-height:1.4 }` | S |
| m-08 | Home | all | Content | "6 core course modules" vs 7 modules on the FRA case (TODO). "Four clear steps" on Home vs "five-phase process" in the How We Work meta. | Reconcile the copy. | S |
| m-09 | 404 | all | CTA | No Contact route, although the copy promises one. | Add a third text link, "Or tell us what you're building". | S |
| m-10 | AI service | all | CTA consistency | The hero has only the primary. | Add "See the work" or the closest case. | S |
| m-11 | Home | all | Components | `.spx-rail` buttons lack `aria-controls`. The rails' accessible name includes the label only ✅. | Add `aria-controls` → panel body id. | S |
| m-12 | Home | all | UX | The Insights band "Read the blog" opens a new tab silently; the nav "Insights" opens in the same tab. | One behaviour, plus a visually hidden "(opens in new tab)". | S |
| m-13 | All | all | Hover affordance | Non-interactive cards (`.diff-card`, `.stack-card`, `.icard`, `.build-card`) lift on hover, which signals clickability. | Keep hover lift only on linked cards (`.ccard`, `.build-card` with a CTA). | S |
| m-14 | Home | all | Eyebrow consistency | Six eyebrow/chip variants (`.spx-eyebrow` 600/.06em, `.build-eyebrow` 12 px blue .1em, `.build-feat-tag` 11 px, `.diff-chip`, `.proc-chip`, `.flist-note`) against the token (13/500/.08em slate). | Collapse to `.eyebrow` plus one chip style. | M |

### Polish
| ID | Note |
|---|---|
| p-01 | "Why us" headline breaks as "The people you / meet write the code." `text-wrap:balance` fighting a narrow card makes an odd rag. Try `pretty`, or widen. |
| p-02 | On mobile the 3D mark renders about 900 px below the fold (`home--390-fold.png`). It costs ~500 KB to show a decoration nobody sees in the first screen. See M-14. |
| p-03 | The solid-ink "Why us" CTA card is a third dark block on Home between FRA and the closing CTA. It is visually heavy next to the FRA section. Try a surface card with a blue primary. |
| p-04 | Work index H1 "Platforms with real operations inside them." is the same as the Home "What we build" H2, so the repetition feels templated. |
| p-05 | Footer badges row ("★ 5.0 on Clutch · Laravel Certified · AWS Certified") wraps 2+1 at 390. |
| p-06 | Process beads' inactive border is 1.35:1 and nearly invisible on paper. |
| p-07 | Hero eyebrow "Custom software development" does the job the H1 doesn't (see §8). Consider ink, not slate, so it reads first. |
| p-08 | `index-original.html`, `hero-options.html` and `styleguide.html` are publicly served at the root. They are not in the sitemap but are crawlable. Add a `noindex` or remove them before launch. |

---

## 6. Responsive notes

| Breakpoint | Notes |
|---|---|
| **320** | Home side-scrolls by 24 px (C-05). Other pages are fine (scrollWidth = 320). The H1 wraps to 4 lines ("forge" alone on its line). The hero CTAs stack, centred, 53 px ✅. |
| **375 / 390** | Inner heroes have left copy with centred buttons (M-11). Contact form is below the fold (M-08). Sticky bar is fine mid-page but sits over the footer (M-05). The chip grid leaves an empty cell (M-07). The drawer works; sub-links are 37 px (M-10). |
| **768** | Hero is 2 columns with a small copy column. Chips stack with orphan dividers, and "Rated on" wraps (M-07). The mark ring overruns the capsule edge. "What we do" is stacked and always expanded ✅. Grids reflow 4→2 ✅. |
| **1024** | Nav switches to full links at exactly 1024. On touch tablets the 36 px "Book a call" is tight (m-02). The mark box overruns the container by 40 px (1048 vs 1008 capsule). |
| **1280 / 1440** | Best states. Chips wrap 2+1 (M-07). The ring stops about 30 px short of the nav edge. The `.spx` accordion with 5 rails looks premium; drop the arrows (C-02). |
| **1920** | Container caps at 1240 ✅. The H1 reaches its 64 px cap. The hero has generous air. No issues beyond those above. |
| **200% zoom (720 CSS px)** | No overflow on Home, Contact or the FRA case (scrollWidth 720). The nav switches to the drawer ✅. |
| **400% reflow (320 CSS px)** | Same as 320. Only Home fails (C-05). |

---

## 7. Accessibility summary (WCAG 2.2 AA)

| Criterion | Status | Where |
|---|---|---|
| 1.3.1 Info & relationships | ⚠ best-practice | /work/ heading skip (m-01) |
| 1.4.1 Use of color | ✅ now / ❌ at audit start | Inline links had no underline (1.07:1 against body). axe now passes; re-confirm on commit. |
| **1.4.3 Contrast (minimum)** | ❌ | C-01 (17 pages), M-06, M-01 (process card) |
| **1.4.11 Non-text contrast** | ❌ | Form input borders 1.41:1 (M-08) |
| **2.2.2 Pause, stop, hide** | ❌ | Marquee, phone rotation, `.tz-flow`. They pause on hover only (C-02). |
| 2.1.1 Keyboard | ⚠ | The process stepper can't be operated by keyboard (content still readable; M-01) |
| 2.4.1 Bypass blocks | ✅ | Skip link present on all 18 pages, visible on focus, `z-index:100` |
| 2.4.3 Focus order / 2.4.11 Focus not obscured | ✅ now | The drawer focus trap and `inert` were added mid-audit. At audit start, Tab left the drawer into the hidden page. |
| 2.4.7 Focus visible | ✅ | 2 px brand-blue outline on every focusable element tested (45 tab stops on Home) |
| **2.5.3 Label in name** | ❌ | Clutch badge (M-16) |
| 2.5.8 Target size (minimum) | ✅ (24 px min met) / ⚠ 44 px goal | Drawer sub-links 37 px, nav button 36 px, footer links 17 px tall with 8 px gaps |
| 3.3.1 / 3.3.2 Errors and labels | ⚠ | Errors are linked by `aria-describedby` ✅ and focus moves ✅. Required fields are not indicated before submit (M-08). |
| 4.1.2 Name, role, value | ✅ now | The dropdown kept showing with `aria-expanded=false` after Esc at audit start; fixed mid-audit. |
| `lang`, landmarks, `alt` | ✅ | `lang="en"`, header/nav/main/footer present. The marquee duplicates use `alt=""` + `aria-hidden` ✅. Decorative SVGs use `aria-hidden` ✅. |
| Lighthouse a11y | 96 on every page | |

---

## 8. Rules worth revisiting

1. **The no-subtitle hero.** "Where global enterprises forge what's next." doesn't say *what* Binary Fusion does or for *whom* within 5 seconds; the slate eyebrow carries it. Strategy §1.1 also avoids "enterprise" as a noun. Allow one 20 px line under the H1, such as the copy-doc line "We build the software your business runs on." It costs nothing visually and fixes the 5-second test.
2. **Brand-blue `#007ABF` as the only primary.** White on it is just 4.63:1, so any tweak (paper text, 88% white, hover tints) fails. Brand-blue as text on paper is 4.42 and fails at small sizes. Consider a darker UI blue for text and button fills, such as `#0070B0` (≈5.2:1 with white), keeping `#007ABF` for decoration.
3. **The secondary-button border (1 px ink at about 0.16–0.28).** It reads elegantly but is 1.6–1.9:1. Users with low vision lose the button's edge. ≥0.45 ink (3:1) would still look quiet.
4. **The WebGL hero exception.** It is the single biggest performance cost (Home mobile 70 vs 87–99 elsewhere) and the biggest failure risk (C-04). Keep it on desktop with a pointer, and show the existing static 3D render on touch and small screens.
5. **"Cards: 32 px padding, 14 px radius" vs the shipped 16–18 px.** The 16 px versions look better at these card sizes. Either tokenise 16 or revert, but pick one.

---

## 9. Quick wins (under 30 minutes each)

1. `.section--ink .btn--primary, .section--ink .feat-cta { color:#fff }` (C-01, fixes 17 pages)
2. Delete `.spx-nav` markup, CSS and JS (C-02 part 1)
3. Make the marquee static by default: move the reduced-motion rule to the base (C-02 part 2)
4. Show the first phone screen only (C-02 part 3)
5. `.brandmark { margin-right:0 }` below 768 (C-05)
6. Static PNG fallback inside `#hero-mark` (C-04)
7. `<noscript>` drawer or an anchor fallback for the menu button (C-03)
8. `renderer.render()` in the ResizeObserver (M-15)
9. Small blue text → `--accent-text` (M-06)
10. `[id]{scroll-margin-top:112px}` (M-09)
11. Sticky bar: hide over the footer, add a safe-area inset (M-05)
12. `.phero .hero-actions{justify-content:flex-start}` (M-11)
13. Input border ink .45 + "(optional)" on Company (M-08)
14. Remove the Clutch `aria-label` (M-16)
15. `.clutch-txt{white-space:nowrap}` + 3-column chip grid (M-07)
16. `.drawer-sub a{padding:10px 0}` (M-10) · `.btn--sm{min-height:44px}` (m-02)
17. Rename "Details", "See: …" and the "View … case study" labels (m-04, m-05)

---

## 10. Lighthouse (local server, no compression)

| Page | Mode | Perf | A11y | BP | SEO | LCP ms | CLS | TBT ms | FCP ms | KB |
|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 70 | 96 | 100 | 100 | 4818 | 0.000 | 141 | 4502 | 788 |
| / | desktop | 96 | 96 | 100 | 100 | 1266 | 0.000 | 0 | 962 | 1245 |
| /services/ | mobile | 95 | 96 | 100 | 100 | 2810 | 0.000 | 0 | 1802 | 180 |
| /services/ | desktop | 99 | 96 | 100 | 100 | 938 | 0.012 | 0 | 609 | 180 |
| /services/custom-software-development/ | mobile | 94 | 96 | 100 | 100 | 2888 | 0.000 | 0 | 1802 | 188 |
| /services/custom-software-development/ | desktop | 100 | 96 | 100 | 100 | 611 | 0.010 | 0 | 611 | 750 |
| /services/mobile-app-development/ | mobile | 92 | 96 | 100 | 100 | 3166 | 0.003 | 0 | 1802 | 775 |
| /services/mobile-app-development/ | desktop | 99 | 96 | 100 | 100 | 937 | 0.000 | 0 | 606 | 775 |
| /services/ui-ux-design/ | mobile | 93 | 96 | 100 | 100 | 2980 | 0.000 | 0 | 1802 | 375 |
| /services/ui-ux-design/ | desktop | 99 | 96 | 100 | 100 | 939 | 0.000 | 0 | 609 | 733 |
| /services/ai-development/ | mobile | 95 | 96 | 100 | 100 | 2807 | 0.000 | 0 | 1803 | 184 |
| /services/ai-development/ | desktop | 99 | 96 | 100 | 100 | 942 | 0.007 | 0 | 610 | 184 |
| /services/team-augmentation/ | mobile | 95 | 96 | 100 | 100 | 2814 | 0.007 | 0 | 1802 | 185 |
| /services/team-augmentation/ | desktop | 99 | 96 | 100 | 100 | 926 | 0.000 | 0 | 600 | 733 |
| /solutions/training-and-assessment-platforms/ | mobile | 98 | 96 | 100 | 100 | 1953 | 0.000 | 0 | 1803 | 185 |
| /solutions/training-and-assessment-platforms/ | desktop | 100 | 96 | 100 | 100 | 615 | 0.008 | 0 | 615 | 401 |
| /work/ | mobile | 92 | 94 | 100 | 100 | 3198 | 0.000 | 0 | 1802 | 806 |
| /work/ | desktop | 99 | 94 | 100 | 100 | 959 | 0.000 | 0 | 611 | 806 |
| /work/fire-recruitment-australia/ | mobile | 94 | 96 | 96 | 100 | 2930 | 0.000 | 0 | 1805 | 382 |
| /work/fire-recruitment-australia/ | desktop | 99 | 96 | 96 | 100 | 804 | 0.005 | 0 | 628 | 677 |
| /work/t-ranz/ | mobile | 87 | 96 | 96 | 100 | 3830 | 0.006 | 0 | 1805 | 554 |
| /work/t-ranz/ | desktop | 99 | 96 | 96 | 100 | 844 | 0.005 | 0 | 646 | 554 |
| /work/pqm-nstn/ | mobile | 95 | 96 | 100 | 100 | 2815 | 0.008 | 0 | 1807 | 205 |
| /work/pqm-nstn/ | desktop | 100 | 96 | 100 | 100 | 624 | 0.000 | 0 | 624 | 205 |
| /work/realbex/ | mobile | 98 | 96 | 100 | 100 | 2003 | 0.011 | 0 | 1853 | 193 |
| /work/realbex/ | desktop | 100 | 96 | 100 | 100 | 619 | 0.000 | 0 | 619 | 193 |
| /work/dosheats/ | mobile | 98 | 96 | 100 | 100 | 2108 | 0.004 | 0 | 1808 | 222 |
| /work/dosheats/ | desktop | 100 | 96 | 100 | 100 | 615 | 0.000 | 0 | 615 | 222 |
| /how-we-work/ | mobile | 98 | 96 | 100 | 100 | 1955 | 0.008 | 0 | 1805 | 182 |
| /how-we-work/ | desktop | 99 | 96 | 100 | 100 | 941 | 0.000 | 0 | 610 | 182 |
| /about/ | mobile | 94 | 96 | 100 | 100 | 2828 | 0.000 | 0 | 1804 | 181 |
| /about/ | desktop | 99 | 96 | 100 | 100 | 945 | 0.036 | 0 | 609 | 181 |
| /contact/ | mobile | 98 | 100 | 100 | 100 | 1953 | 0.000 | 0 | 1953 | 179 |
| /contact/ | desktop | 99 | 100 | 100 | 100 | 940 | 0.000 | 0 | 613 | 179 |
| /404.html | mobile | 99 | 100 | 100 | 66 | 1804 | 0.000 | 0 | 1654 | 174 |
| /404.html | desktop | 100 | 100 | 100 | 66 | 570 | 0.003 | 0 | 570 | 174 |

Read-out: Home mobile is the only weak page (Perf 70, LCP 4.8 s). Every other page scores 87–99 on mobile (T-Ranz is lowest at 87: its LCP is the 1440×1900 `tranz-site.jpg`, so serve a 2× crop at 1200w) and 99–100 on desktop. 404 SEO 66 is expected (it's a 404). CLS stays below 0.02 everywhere, and TBT is ≈0 except on Home. JS budget: `main.js` is 8.7 KB (budget 14 KB ✅); the hero bundle is 510 KB raw / about 135 KB gz (owner-approved exception). CSS is about 90 KB raw. Runs straddled the parallel session's edits, so expect ±5 points of noise.

---

## 11. Fixed during the audit (uncommitted, parallel session)

All verified at 01:05. Each was a finding at audit start:

| Fixed | Was |
|---|---|
| Drawer focus trap + `main.inert` | Tab escaped the drawer into the hidden page after 11 stops |
| Nav `aria-current` + underline | No active-page indicator on any page |
| Dropdown Esc closes visually | `aria-expanded=false` but the menu stayed visible (`:focus-within`) |
| `.spx-panel` backdrop blur removed | 5 blurred content panels + capsule = 6 blur surfaces in one viewport; glass on body copy |
| `.spx-wrap` radius 28→16; drifting blobs removed | radius >16; extra motion |
| FRA Ken-Burns → autopan | Spec motion moment 2 replaced by zoom |
| `.proc-fill` gradient → solid blue | Brand gradient on UI |
| `.diff-cta` gradient → solid ink | Brand gradient on a card |
| Process card blue box-shadow, diff/build hover shadows, icon wiggle | Shadows off frames; extra motion |
| Phone shadow → `--frame-shadow` | Off-token shadow |
| `.sub` dropdown opaque | 4th blur surface over the hero |
| Hero rAF pauses offscreen/hidden, delta-time, DPR 1.5 on touch | Continuous GPU render all session; speed doubled at 120 Hz |
| Form busy state + re-validate on blur | No loading state |
| Inline-link `link-in-text-block` (axe) cleared | 1.4.1 fail on 18 pages |

---

## 12. Recommended sprint order

1. **Day 1, conversion (Blockers):** B-01 form endpoint + honest success copy · B-02 scheduler on Contact + retarget "Book" CTAs.
2. **Day 1, a11y + spec quick wins:** C-01, M-06, M-16, M-08 borders, M-09, M-10, m-02 (all S).
3. **Day 2, NEVER-list breaches:** C-02 (arrows, marquee, rotation), M-02 extra motion, M-03 button consolidation, M-04 shadows/radius/glow, M-11, M-12.
4. **Day 2, resilience:** C-03 no-JS nav, C-04 WebGL fallback, C-05 overflow/alignment, M-15.
5. **Day 3:** M-01 scroll-mapped process line (restores motion moment 3) · M-14 hero loading strategy · M-05 sticky bar · M-07 chips.
6. **Day 3–4:** M-13 spacing sweep, then the Minor and Polish items, then re-run axe, Lighthouse and this report's verify script.

*Screens referenced live in `docs/ux-review/screens/`. Naming: `{page}--{width}-fold.png` (8 widths × 18 pages), `{page}-scroll{n}-{width}.png`, `home-{section}-{width}.png`, and mode shots (`nojs-*`, `webgl-disabled-*`, `reduced-motion-*`, `kbd-*`, `hover-*`, `focus-*`, `drawer-*`, `sticky-cta-*`, `contact-*`, `zoom200-*`, `slow4g-*`).*

---

## 13. Fix log — quick wins applied (15 Dec 2026)

Fixed and re-verified in Chromium (axe now clean on Home, Services, Training, Contact, T-Ranz and About):

| Item | Status | Change |
|---|---|---|
| C-01 | ✅ | `.section--ink .btn--primary { color:#fff }` → 4.63:1 on all dark CTAs |
| C-02 | ✅ | `.spx-nav` arrows removed (markup, CSS, JS); logo marquee is now a static wrapped row (loop duplicates hidden); phone screens show the first screen statically |
| C-03 | ✅ | `<noscript>` style on all 18 pages shows the drawer nav inline below 1024 px |
| C-04 | ✅ | `#hero-mark` carries a hidden static PNG; `hero-mark.js` reveals it when WebGL fails; `<noscript>` reveals it without JS |
| C-05 | ✅ | `.brandmark` margin 0 below 768 px. The 320 px overflow was actually the T-Ranz `.tz-flow` rail; it is now compacted ≤400 px. Home is 320 px wide at 320. |
| M-05 | ✅ | Sticky bar hides while the closing CTA **or footer** is on screen; `bottom` adds `env(safe-area-inset-bottom)` |
| M-06 | ✅ | Small blue text (`.hub-num`, `.diff-chip`, `.flist-note`, `.build-feat-tag`) → `--accent-text`; `.tz-step` dim .35 → .6; process current-card text → white |
| M-07 | ✅ | Hero chips are a 3-column grid at every width (no orphan dividers); `.clutch-txt` no-wrap |
| M-08 | ◐ | Input border ink .45 (3.03:1); Company marked "(optional)". Moving the form above the fold is not done. |
| M-09 | ✅ | `[id] { scroll-margin-top:112px }`: `/contact/#form` now lands below the nav |
| M-10 / m-02 | ✅ | Drawer sub-links 49 px; `.btn--sm` min-height 44 px |
| M-11 | ✅ | Inner-hero buttons left-aligned on mobile |
| M-15 | ✅ | ResizeObserver re-renders after `setSize` (mark no longer vanishes on resize under reduced motion). Bundle rebuilt (v=26). |
| M-16 | ✅ | Clutch `aria-label` removed; visible text is the name, with a visually hidden "(opens in new tab)" |
| Labels (m-04, m-05, "See: …") | ✗ skipped | "See: Fire Recruitment Australia" and "Details" are verbatim in the copy doc. Renaming needs owner sign-off on the copy. |

Still open: B-01, B-02 (need a form endpoint and a scheduler account), M-01–M-04, M-12–M-14, and the remaining Minor/Polish items.

### Majors applied (15 Dec 2026, second pass)

Re-verified in Chromium: axe is clean on Home, Services, FRA case study, Contact, About and How We Work; no sideways scroll at 320 px on six sampled pages.

| Item | Status | Change |
|---|---|---|
| M-01 | ✅ | Process rail is scroll-mapped again (`main.js`): the fill follows scroll progress and each number ticks slate → blue as the fill reaches it. The hover-only stepper and the blue card fill are gone. Without JS or under reduced motion the rail is fully drawn. Below 1024 px the horizontal rail is hidden and steps light as they scroll into view. The dead `.process-line` code is removed. |
| M-02 | ✅ | Removed the CSS breathe and float on the hero mark (WebGL already floats), the phone float and the plus-icon rotate. Service mini-card stagger capped at 3. Running animations on Home are now only the orbs, the auto-pans and the approved T-Ranz rail. |
| M-03 | ✅ | One sweep geometry (pill, 46 px arrow circle) for every primary and secondary sweep button. `.cta-btn`, `.spx-cta`, `.feat-cta` and `.hww-cta` are deleted; their buttons use `.btn--primary` / `.btn--secondary` + `.btn--sweep`. |
| M-04 | ✅ | `.glass` keeps the inset highlight only (no drop shadow). Card radii use `--radius-card` (14 px); the chip row is 14 px. The gradient glow behind the light-section build shot is removed. Remaining shadows are on screenshot and phone frames only. |
| M-08 | ✅ | Contact hero is shorter on phones (`.phero--tight`); the form card now starts at 542 px on a 390×844 screen. |
| M-12 | ✅ | `.page-h1` matches the H1 token: 600, `clamp(2.6rem,5vw,4.75rem)`, −0.02em. `.feat-stat strong` is 600. |
| M-13 | ◐ | 39 off-scale padding/margin/gap values snapped to the scale (18→16, 20/22/26→24, 28/36→32, 40/44→48, 56→64), and the inline `margin-top:56px` is now a class. Values of 10, 12 and 14 px inside small components (chips, pills, icon gaps) are left as they are. |
| M-14 | → | Handled on the `seo-perf-fixes` branch (deferred hero script, self-hosted fonts, WebP fallback). |

### Minor and Polish applied (15 Dec 2026, third pass)

Re-verified in Chromium at 1440 and 390: axe is clean on Home, 404, Work, Services and How We Work; no sideways scroll.

| Item | Status | Change |
|---|---|---|
| m-01 | → | Card titles become h2 on the `seo-perf-fixes` branch. |
| m-02 | ✅ | Done in the first pass (`.btn--sm` 44 px). |
| m-03 | ✅ | Testimonial card and quote are left-aligned. |
| m-04 | n/a | The "View … case study" labels no longer exist on Home. |
| m-05, m-08 | ✗ | Copy changes ("Details", module and step counts) need owner sign-off. |
| m-06 | ✅ | `.spx-wrap` and `.ccard-media` use the `#F4F9FE` → paper tint; the off-token blues are gone. |
| m-07 | ✅ | FRA/T-Ranz stat labels: `display:block; line-height:1.4`. |
| m-09 | ✅ | 404 has a third route, "Book an intro call" → `/contact/`. |
| m-10 | ✗ | Left as is: every service hero has a single primary, so the AI page is consistent with its siblings. |
| m-11 | ✅ | Each `.spx-rail` has `aria-controls` pointing at its panel body. |
| m-12 | ✅ | "Read the blog" carries a visually hidden "(opens in new tab)". |
| m-13 | ✅ | Hover lift removed from non-link cards (`.diff-card`, `.stack-card`, `.spx-mini`, `.icard` without a link). |
| m-14 | ✅ | `.spx-eyebrow` and `.build-eyebrow` match the eyebrow token (13 px / 500 / .08em slate). The four chips share one style. |
| p-01 | ✅ | "Why us" card headings use `text-wrap: pretty`. |
| p-05 | ✅ | Footer badges: tighter gap, no mid-badge wrapping. |
| p-06 | ✅ | Inactive process bead border is ink .45 (3:1). |
| p-08 | ✅ | Already `noindex, nofollow` on the three preview files. |
| p-02 | → | Covered by the deferred hero loader on `seo-perf-fixes`. |
| p-03, p-04, p-07 | ✗ | Design and copy calls for the owner (ink "Why us" card, Work H1, hero eyebrow colour). |

### Spacing clean-up (15 Dec 2026, fourth pass)

M-13 is now complete: the last 38 off-scale padding, margin and gap values are snapped (3/5→4, 6/7/9/10→8, 12/13/14→16, 30→32, 60→64). The nav capsule is 8 px taller as a result (78 px desktop, 62 px mobile). Deliberately kept: `scroll-margin-top: 112px` (clears the nav) and the 72 px mobile section padding from the spec. Verified in Chromium at 1440, 390 and 320: no sideways scroll; axe clean on Home, Contact, Services and T-Ranz.
