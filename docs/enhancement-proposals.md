# Binary Fusion — Enhancement Proposals (motion, trust, polish)

Status: **Phase 1 implemented 15 Dec 2026** (A0, A1, A2, A3, A5 minus `feat-rotate`, A7, A8, A9,
A11 pause/time-delta, C1, C6 nav `aria-current` + underline offsets, C8). Not done in Phase 1:
C2 curly quotes/en-dashes (copy-doc text is verbatim — needs owner OK to retypeset), A8 "headers-only"
reveal scoping (would need HTML restructuring on all 17 pages — kept whole-container reveals, now
12px/320ms and instant for anything on-screen at load). Extra fixes found while verifying: Services
dropdown rendered as a horizontal row (`.nav-links ul` flex leaked into `.sub`), drawer CTA inherited
24px ink link styles, menu ✕ icon was skewed, error states used off-palette red `#B4232A`,
`.spx-wrap` radius 28px > 16px cap. Sweep durations (A6) untouched pending owner decision.
Phase 2/3 items remain proposals.
Date: 15 Dec 2026 · Branch reviewed: `seo-foundation` (working tree incl. uncommitted CSS/HTML)
Inputs read: `CLAUDE.md`, `docs/binary-fusion-website-strategy.md`, `docs/binary-fusion-website-copy.md`,
`TODO.md`, `assets/css/styles.css` (2,180 lines), `assets/js/main.js` (8.4 KB), `assets/js/hero-mark.js`.
All 17 pages + 404 captured at 1440×900 and 390×844 (mobile emulation, DPR 2) — see
`docs/enhancement-proposals/screens/` (`<page>-<desktop|mobile>-<fold|full>.jpg`).

> Capture note: full-page captures force all `.reveal` elements visible. Images with
> `loading="lazy"` below the fold sometimes render as **blank white frames** in the long captures
> (`home-desktop-full.jpg` FRA + T-Ranz blocks, `svc-custom-desktop-full.jpg` "Recent builds").
> That is partly a capture artifact — but it is also exactly what a fast-scrolling visitor sees on a
> slow connection, which is why proposal **A12** exists.

Labels: **WITHIN RULES** · **NEEDS OWNER APPROVAL** (rule named + trade-off) · **REJECTED**.
Proof is never invented: where proof is needed, it says **OWNER INPUT NEEDED**.

---

## 1. Executive summary — the 5 highest-impact moves

Enterprise trust here comes from *less*, done precisely. The biggest wins are not new motion; they
are removing drift that already reads as "agency template", and filling the proof gaps a CTO or
procurement lead checks before they book a call.

1. **Restore the restraint the system promises (A1–A4, compliance pass).** The site currently breaks
   its own law in ways a design-literate buyer feels: glass blur on the "What we do" content panels
   (5 blur surfaces + nav), card hover shadows, a gradient-filled card, an infinitely scrolling logo
   marquee, a pulsing ring, bouncy overshoot easing and 550–700 ms button sweeps. Bringing these back
   to spec is the single fastest "more enterprise" move — S effort, negative KB.
2. **A real "Security, ownership & delivery" trust block + legal footer (B8, B9, C14).** The copy
   already promises NDAs, least-privilege, client-owned cloud and audit logs — but it's one
   paragraph on How We Work and nothing in the footer. Procurement looks for: privacy policy, terms,
   company registration, a security contact (`security.txt`), and a findable data-handling statement.
   Missing today; the contact form collects personal data without a privacy link.
3. **Case-study "Results at a glance" + attributed proof (B4, B5).** Case pages have a snapshot bar
   but no outcome numbers and no client voice except T-Ranz on Home. Add a static outcomes row
   (tabular numerals, sourced) and a named quote block per case, sticky snapshot on desktop.
   OWNER INPUT NEEDED for every number and quote.
4. **Risk reducers at every CTA + a calmer contact flow (B10, B11, A9).** "We reply within one
   business day" exists in the closing CTA; extend it into a named-human, three-step "what happens
   next" next to every primary CTA, a real booking link, a submit → sending → confirmation state,
   and per-office local time. This moves the "act faster" needle more than any animation.
5. **Perceived performance as a trust signal (A11, A12, C11).** The hero's right half is empty until a
   135 KB-gz WebGL bundle parses (`home-desktop-fold.jpg`), the rAF loop never pauses off-screen, and
   there's no fallback if WebGL fails. Add a static poster of the mark that cross-fades to live
   WebGL, pause rendering off-screen/hidden tab, and give screenshots a tinted LQIP so frames never
   flash white. Pair with cross-document View Transitions (A10) for "instant" page changes at ~0 KB JS.

---

## 2. Current-state audit

### 2.1 What already works — keep it

| What | Where | Why it builds trust |
|---|---|---|
| Real product UI as hero imagery (FRA dashboard, T-Ranz site + app) | `home-desktop-full.jpg`, `case-fra-desktop-full.jpg`, `work-desktop-full.jpg` | Strategy §4.1 rule 1 is honoured: "proof you can click" beats any illustration. |
| Copy voice: specific, unhyped, named numbers (107 vehicles, 90+ report columns, 2023) | Home T-Ranz block, case studies | Radical specificity is unfakeable. |
| Light hero with one 3D sapphire mark, ink H1, two CTAs, chip proof, Clutch badge | `home-desktop-fold.jpg` | Distinctive without being noisy; clearly Tier-2 not Tier-1. |
| Editorial `.split` layout (sticky heading left, prose right) | `about-desktop-full.jpg`, `svc-custom-desktop-full.jpg`, `how-we-work-desktop-full.jpg` | Reads like a consultancy report, not a landing page. |
| Dark case hero + snapshot bar (Industry · Platforms · Stack · Engagement) | `case-fra-desktop-full.jpg` | Exactly the "scan in 5 seconds" pattern technical buyers want. |
| Honest pricing anchors + FAQ ranges | How We Work "What it costs", service FAQs | Rare in this tier; removes the #1 pre-call question. |
| "What happens after you hit send" 3-step list | `contact-desktop-full.jpg` | The right instinct — extend it (B10). |
| Founder note signed by name | `about-desktop-full.jpg` | Human, accountable. Needs a face (B6). |
| Next-project footer on case studies | `case-fra-desktop-full.jpg` | Reading session never dead-ends. |
| Reduced-motion handling, skip link, `:focus-visible`, native `<details>` FAQ | `styles.css` §2, §19, §24 | Solid base — refine, don't rebuild. |
| 404 page with two clear exits | `404-desktop-fold.jpg` | Calm and on-brand. |
| 88/88 `<img>` carry `width`/`height`; 61 are `loading="lazy"` | all pages | CLS discipline already in place. |

### 2.2 What feels cheap, generic or off-spec

Ranked by how much a sceptical enterprise visitor would notice.

| # | Issue | Where (file / screenshot) | Rule it breaks | Proposal |
|---|---|---|---|---|
| D1 | **Glass on content**: "What we do" panels (`.spx-panel`) are `rgba(255,255,255,.45)` + `backdrop-filter: blur(8px)` and hold service copy. ×5 panels + capsule = 6 blur surfaces in one viewport. | `styles.css:1427-1432`; `home-desktop-full.jpg` (section 3) | "Glass on content", "≤3 blur surfaces" (NEVER list) | A1 |
| D2 | **Shadows off screenshot frames**: `.diff-card:hover` (1781), `.spx-mini:hover` (1500), `.proc-body.is-current` (1766), `.build` card hover (1551), `.spx` rail buttons (1451, 1522). | `styles.css` lines cited | "shadows off screenshot frames" | A2 |
| D3 | **Gradient-filled card**: "The team that builds — and stays." card uses `linear-gradient(160deg, brand-blue → deep)`; `.proc-fill` uses `--brand-gradient` on a UI bar. | `styles.css:1802`, `1717`; `home-desktop-full.jpg` (Why us) | Gradient only on orbs/glow/logo — "NEVER buttons/text/cards" | A3 |
| D4 | **Infinite logo marquee** (32s linear) — a de-facto carousel and an extra perpetual motion. Also logos lack per-client permission (TODO.md). | `styles.css:1926`; `home-desktop-full.jpg` | "carousels", "a 4th motion moment" | A4 |
| D5 | **Perpetual ambient loops beyond the 3 moments**: `spx-pulse` ring (2.4s ∞), `feat-zoom` (20s scale on FRA browser), `feat-float` phone, `feat-rotate` 12s screen crossfade (slideshow), `proc-pop` 1.22 scale pop. | `styles.css:1477, 1616, 1628, 1633, 1729` | "a 4th motion moment"; micro ≤220ms | A3, A5 |
| D6 | **Bouncy easing** `cubic-bezier(.34,1.56,.64,1)` on icons/rail buttons — consumer-app feel. | `styles.css:1452, 1782` | Not in spec; reads playful | A5 |
| D7 | **Slow button sweeps** 550–700ms on every pill CTA (hero, capsule, feat, spx, cta-btn, hww). Feels laggy on repeat hover; micro budget is 150–220ms. | `styles.css:185-220, 1231-1285, 1508, 1601, 1814, 1888` | Micro ≤220ms; "button darken 8%/150ms" | A6 |
| D8 | **Layout-property animation**: `.proc-fill` animates `width`; sweep `::before` animates `width/height`. | `styles.css:198, 1244, 1511, 1717` | "Animate ONLY transform/opacity" | A6 |
| D9 | **Empty hero right half on load** until WebGL bundle executes; no fallback if WebGL fails (`catch` only sets `window.__bfError`). | `home-desktop-fold.jpg`; `hero-mark.js:452` | Perceived perf; "no-jank hero" | A11 |
| D10 | **WebGL rAF loop never pauses** (off-screen, hidden tab) and advances `t += 0.016` per frame → 2× speed on 120 Hz displays. | `hero-mark.js:441-451` | Perf/battery; motion consistency | A11 |
| D11 | **Blank white frames** before lazy screenshots decode; work-index cards for PQM/Realbex/DoshEats are logo-on-tint placeholders — fine, but inconsistent with FRA/T-Ranz real shots. | `svc-custom-desktop-full.jpg` "Recent builds", `work-desktop-full.jpg` | Perceived quality | A12, B4 |
| D12 | **4th blur surface when Services dropdown opens over hero** (capsule + chip-row + clutch + `.sub`). | `index.html` classes | "≤3 blur surfaces per viewport" | A7 |
| D13 | **No legal footer**: no privacy, terms, cookies, company registration; contact form collects personal data without a privacy link. No LinkedIn/Clutch `sameAs`. | every page footer; `contact-desktop-full.jpg` | Enterprise/procurement expectation; GDPR/AU Privacy Act | B9 |
| D14 | **No faces anywhere.** About is text-only; founder note has no photo; "the engineers you meet" have no names. | `about-desktop-full.jpg` | Strategy §1.5 #7 "Faces" | B6 |
| D15 | **No outcomes on any case study** ("The outcome" is a qualitative paragraph); quotes absent on 4/5 cases. | `case-fra-desktop-full.jpg` | Strategy §3 case skeleton (6) | B4, B5 |
| D16 | **Clutch "5.0" without review count or link-out cue**; Laravel/AWS "Certified" with no verifiable badge or count. | hero chips, footer | Stats without sources (banned vocab rule) | B1, B2 |
| D17 | **Same OG image (FRA dashboard) on 17/18 pages** — a link to About or Team Augmentation previews as an LMS screenshot in Slack. | `<meta og:image>` all pages | Share-preview polish | C10 |
| D18 | **Contact form**: `action="#"`, booking is `mailto:`, success state is a hidden `<p>` that appears without a sending state. | `contact/index.html:153`; `main.js` | Conversion + trust | A9, B11 |
| D19 | Dead weight: dark-variant `bm-*` spins, `.brandmark[data-anim]` previews, `spx-blob*` keyframes ship to every page. | `styles.css:600-684, 1323-1389, 1415` | Perf hygiene | C12 |

Mobile notes (`*-mobile-fold.jpg`, `*-mobile-full.jpg`): hero stacks cleanly, CTAs are full-width,
no horizontal overflow (`scrollWidth === innerWidth` verified at 375px). Sticky CTA bar appears on
service + case pages only, as specced. The FRA case hero H1 runs 6 lines at 390px — acceptable but
heavy before the screenshot (see C2).

---

## 3. Motion spec — every animation on the site

Durations in ms unless noted. "RM" = `prefers-reduced-motion: reduce` behaviour. Status:
**Keep** · **Tune** (proposal ID) · **Remove** (ID) · **New** (ID).

### 3.1 The three sanctioned moments

| Animation | Trigger | Property | Duration | Easing | Delay | RM fallback | Status |
|---|---|---|---|---|---|---|---|
| Hero orbs ×3 (`drift-a/b/c`) | load, loop | transform | 36s / 44s / 52s alt | ease-in-out | 0 | static | Tune A8 (easing → `cubic-bezier(.45,0,.55,1)`, pause off-screen) |
| Hero copy fade-up (`.hero-copy > *`) | load | opacity, transform 16px | 320 | ease-out | 80ms steps | static visible | Tune A8 (480ms, `cubic-bezier(.16,1,.3,1)`, 60ms steps, max 4 children) |
| Hero frames `rise` / `idle-float` | load / loop | transform, opacity | 480 / 6s alt | ease-out / ease-in-out | 420 / 1.2s | static | Keep (dark variant only) |
| 3D mark first frame fade | WebGL first frame | opacity | 800 | ease | — | first frame static | Tune A11 (poster → live crossfade 400ms) |
| 3D mark idle float + pointer tilt | rAF loop | WebGL transform | continuous | sin | — | frozen frame | Tune A11 (time-based, pause off-screen) |
| Closing CTA orbs | loop | transform | 36–52s | ease-in-out | — | static | Keep |
| FRA auto-pan (`autopan`) | loop | transform translateY | 26s, 2s end holds | ease-in-out | — | static top | Tune A8 (pause on hover/focus — verify; add `animation-play-state` on `:hover,:focus-within`) |
| T-Ranz auto-pan (`.tz-pan`) | loop | transform | 30s | ease-in-out | — | static | Keep (owner-approved) |
| Process line draw | scroll | stroke-dashoffset | scroll-mapped | linear | — | fully drawn | Keep |
| Process numbers tick | scroll | color | 300 | ease-out | — | final state | Keep |

### 3.2 Owner-approved extras

| Animation | Trigger | Property | Duration | Easing | RM | Status |
|---|---|---|---|---|---|---|
| `.xpanels`/`.spx` flex-grow | click rail | flex-grow | 280 (spec) / **450 actual** `.spx-panel` | `cubic-bezier(.4,0,.2,1)` | none | Tune A1 (back to 280, `cubic-bezier(.2,0,0,1)`) |
| `.tz-flow` rail Quote→Reservation→Charter | loop | opacity, scaleX | 9s | ease-in-out | static all-on | Keep |
| Hero sweep CTAs | hover/focus | width/height (`::before`), color | 700 | `cubic-bezier(.65,0,.35,1)` | none | Tune A6 |

### 3.3 Micro-interactions

| Animation | Trigger | Property | Duration | Easing | RM | Status |
|---|---|---|---|---|---|---|
| `.btn` colour | hover | background/border/color | 150 | ease-out | none | Keep |
| Capsule sweep "Book a call" | hover | width, color | 550 | `.65,0,.35,1` | none | Tune A6 |
| `.feat-cta`, `.spx-cta`, `.cta-btn`, `.hww-cta` sweeps | hover | width / scaleX, color | 600–700 | `.65,0,.35,1` | none | Tune A6 |
| Arrow nudge (`.arrow-link::before`, `.svc-row::after`) | hover | transform 4px | 150 | ease-out | none | Tune A6 (180ms, `cubic-bezier(.2,0,0,1)`) |
| `.card` hover | hover | border, transform −2px | 150 | ease-out | no lift | Keep |
| `.card-shot .ph`, `.ccard-media img` | hover | transform scale 1.04 | 400 | ease-out | none | Keep |
| `.diff-card` hover | hover | transform −3px, **shadow** | 200 | ease | — | Tune A2 (−2px, no shadow) |
| `.diff-card .card-icon` | hover | transform | 250 | **overshoot** | — | Tune A5 |
| `.spx-mini` hover | hover | transform −3px, **shadow** | 150 | ease | — | Tune A2 |
| `.build` card hover | hover | transform, **shadow** | 200 | ease | — | Tune A2 |
| `.proc-body.is-current` | scroll | border, **shadow** | 400 | ease | — | Tune A2 |
| `.proc-fill` | scroll | **width** | 500 | `.65,0,.35,1` | — | Tune A3/A6 (scaleX, solid brand-blue) |
| `proc-pop` | step done | transform scale 1.22 | 450 | ease | none | Remove A5 |
| Nav toggle chevron | open | transform rotate | 150 | ease-out | — | Keep |
| Dropdown `.sub` | hover/click | opacity, transform | 150 | ease-out | — | Keep |
| Capsule `is-scrolled` | scroll >80px | border, bg | 150 | ease-out | — | Tune A7 |
| Skip link | focus | top | 150 | ease-out | — | Tune C8 (transform) |
| Marquee | loop | transform | 32s linear | — | wraps static | Remove A4 |
| `spx-pulse` ring | loop | transform, opacity | 2.4s ∞ | ease-out | none | Remove A5 |
| `feat-zoom` (FRA browser) | loop | transform scale 1.06 | 20s alt | ease-in-out | none | Remove A5 (auto-pan already moves it) |
| `feat-float` (FRA phone) | loop | transform 12px | 6s alt | ease-in-out | none | Remove A5 (or reduce to ±6px — see A5) |
| `feat-rotate` phone screens | loop | opacity | 12s | ease-in-out | first screen | NEEDS APPROVAL A5 |
| `.feat-browser`/`.feat-phone-wrap` entrance | in view | opacity, transform 20/38px | 550/600 | ease | visible | Tune A8 (16px, 220–320ms) |
| Reveals `.reveal` | in view | opacity, transform 16px | 220 | ease-out | visible | Tune A8 |
| Drawer | open | `hidden` toggle (no motion) | — | — | — | New A7 |
| `<details>` FAQ | toggle | none | — | — | — | New A9 |
| Form focus / invalid | focus/submit | none | — | — | — | New A9 |
| Submit loading → success | submit | none | — | — | — | New A9 |
| Page-to-page | navigation | none | — | — | — | New A10 |
| Image decode fade | load | none | — | — | — | New A12 |
| Focus ring | focus | none (instant) | — | — | — | New C8 |

### 3.4 Unified motion tokens (proposed, A0)

```css
:root {
  --ease-out:    cubic-bezier(.2, 0, 0, 1);     /* micro: hover, focus, nudge — decisive, no overshoot */
  --ease-enter:  cubic-bezier(.16, 1, .3, 1);   /* entrances: reveals, hero copy — long soft tail */
  --ease-inout:  cubic-bezier(.45, 0, .55, 1);  /* loops: orbs, auto-pan, idle float */
  --ease-exit:   cubic-bezier(.4, 0, 1, 1);     /* drawer/dropdown close — gets out of the way */
  --dur-1: 120ms;  /* press, focus ring */
  --dur-2: 180ms;  /* hover colour, arrow nudge, card lift */
  --dur-3: 220ms;  /* reveals, dropdown, drawer, details */
  --dur-4: 320ms;  /* button sweep, view transition */
  --dur-5: 480ms;  /* hero entrance only */
}
@media (prefers-reduced-motion: reduce) { :root { --dur-1:0s; --dur-2:0s; --dur-3:0s; --dur-4:0s; --dur-5:0s; } }
```

---

## 4. Proposals

Format per item: **ID · Title** — Label · Pages · What & why · Spec · Implementation · Cost · Risk.

### A. Motion (within the rules)

**A0 · Motion tokens** — WITHIN RULES
- Pages: all. **Why:** one shared timing vocabulary is what makes Stripe/Linear feel "engineered" —
  nothing moves at a random speed. Today the CSS has 14 distinct durations and 6 easings.
- Spec: tokens in §3.4; every `transition`/`animation` references them.
- Impl: add to §1 Tokens; find/replace literal values. RM handled once at token level (keep the
  existing `animation: none` rules too, for loops).
- Cost: +0.4 KB CSS, −0.3 KB after dedupe · S · Risk: low (visual regressions on hover only).

**A1 · Make "What we do" panels opaque and on-spec** — WITHIN RULES (fixes D1)
- Pages: Home §3. **Why:** blur behind body copy lowers contrast and reads as a Dribbble shot;
  it is also the most visible NEVER-list break on the page a buyer sees first.
- Spec: `.spx-panel` → `background: var(--surface); border: 1px solid var(--border);` remove
  `backdrop-filter`. Keep the `.section--tint` behind it for richness. flex-grow transition
  `280ms var(--ease-out)` (spec value; currently 450ms). Body fade `opacity 200ms 80ms`.
- RM: no flex transition, instant swap (already). a11y: rails are buttons with `aria-expanded` —
  keep; add `aria-controls` → panel body id.
- Cost: −0.2 KB · S · Risk: panels look flatter; mitigate with 1px `--brand-blue` 24%-alpha border on
  the active panel.

**A2 · Remove off-frame shadows; standardise card hover** — WITHIN RULES (fixes D2)
- Pages: Home (why-us, process, what-we-build, xpanels), services. **Why:** shadow-on-hover is the
  single most "template" tell; the system reserves depth for screenshots so product UI is the only
  thing that "floats".
- Spec (all cards): hover → `border-color: rgba(11,18,32,.16)`, `transform: translateY(-2px)`,
  `var(--dur-2) var(--ease-out)`. Active process step: `border-color: var(--brand-blue)` + 2px inset
  left rule (`box-shadow: inset 2px 0 0 var(--brand-blue)` is a border technique — **or**, to be
  literal about the rule, a `::before` 2px bar). Rail buttons: 1px border, no shadow.
- RM: no translate, border change only. Cost: −0.3 KB · S · Risk: none.

**A3 · Gradient back in its box** — WITHIN RULES (fixes D3)
- Pages: Home why-us feature card, process bar. **Why:** gradient on a card reads "SaaS template";
  the brand gradient is meant to be rare so the mark and orbs own it.
- Spec: feature card → `background: var(--ink)` (dark card on light section — not a "section", so
  doesn't break the two-dark-sections rule) **or** `var(--brand-deep)` solid. Recommend ink: it
  echoes the closing CTA. `.proc-fill` → solid `var(--brand-blue)`, animated with
  `transform: scaleX()` (origin left) instead of `width`.
- Cost: 0 KB · S · Risk: owner liked the blue card — show both in a `?card=ink` preview first.

**A4 · Replace the logo marquee with a static, permission-cleared proof row** — WITHIN RULES (fixes D4)
- Pages: Home "Platforms live in production". **Why:** moving logos signal "logo wall", hide
  logos mid-read, and can't be read by a procurement person screenshotting the page. Static wins.
- Spec: single row on desktop (≤6 logos, `filter: grayscale(1); opacity:.64` → hover `opacity:1`,
  `var(--dur-2)`), 3×2 grid on mobile. Each logo links to its case study where one exists. Only
  logos with written permission (TODO.md): FRA, T-Ranz, NSTN/PQM, Realbex, DoshEats → 5 logos.
  Caption under row: "Five platforms. Four countries. Each one has a case study." (OWNER INPUT
  NEEDED: approve caption or keep heading only — copy doc has no line here).
- Note: grayscale is not a hue — it's within the palette rule; the Clutch red exception doesn't
  extend to client logos, so grayscale actually *fixes* a latent palette breach (T-Ranz red,
  DoshEats red).
- Cost: −0.6 KB CSS, −6 duplicate `<img>` · S · Risk: fewer logos shown (the 5 without case
  studies drop until permission confirmed).

**A5 · Retire extra perpetual loops and overshoot** — WITHIN RULES (fixes D5, D6)
- Remove `spx-pulse`, `proc-pop`, `feat-zoom`; swap overshoot easing for `--ease-out`.
- `feat-float` (FRA phone): reduce to the spec's idle float ±6px / 6s (same as hero frames) — it
  is part of moment 2's composition. **WITHIN RULES** at those values.
- `feat-rotate` (3 phone screens crossfading every 4s) — **NEEDS OWNER APPROVAL**: it is a
  slideshow (carousel rule) running alongside the auto-pan. Trade-off: it shows three screens in
  one slot (good proof density) vs. two simultaneous moving things in one block. Recommendation:
  keep it but slow to 18s cycle, and pause it together with the auto-pan on hover/focus; or replace
  with a static 3-phone fan (as on the FRA case page) — preferred.
- Cost: −1.1 KB · S · Risk: Home feels slightly calmer — that's the point.

**A6 · Faster, transform-only button sweep** — NEEDS OWNER APPROVAL (owner-approved 700ms sweep; spec says micro ≤220ms)
- Pages: every pill CTA. **Why:** a 700ms sweep feels sluggish on the 2nd hover and lags behind
  the cursor on fast pointer moves; enterprise UIs feel *responsive*. Animating `width/height`
  also triggers layout.
- Spec: sweep `::before` is full-size, `transform: scaleX(0) → scaleX(1)` from the arrow side
  (`transform-origin: right center`), `var(--dur-4)` = **320ms** `cubic-bezier(.65,0,.35,1)` on
  enter, **180ms** `--ease-exit` on leave; text colour 200ms with 60ms delay; arrow translateX(3px)
  180ms. Press: `scale(.98)` 120ms. One shared `.btn--sweep` class replaces 6 near-identical
  implementations (`.hww-cta`, `.feat-cta`, `.spx-cta`, `.cta-btn`, capsule, hero).
- Trade-off: 320ms is above the 220ms micro cap but keeps the owner's sweep character; 220ms
  feels like a colour flip. Ask the owner to compare 220 vs 320 in a preview.
- RM: colour change only, no sweep. a11y: `:focus-visible` triggers the same state + 2px ring
  (C8). Cost: −1.8 KB CSS (dedupe) · M · Risk: low.

**A7 · Nav condense on scroll, drawer + dropdown motion, glass cap** — WITHIN RULES (fixes D12)
- Capsule on scroll >80px: already adds hairline + fill. Add condense: inner padding via
  `transform: scale(.98)` on the capsule is cheap but blurs text — **instead** keep size, change
  only `background-color` (.55 → .78 alpha) + border, `var(--dur-3) var(--ease-out)`. No shrink.
  (Shrinking nav height animates layout and shifts click targets — rejected R4.)
- Dropdown `.sub`: `opacity 0→1` + `translateY(-4px→0)`, 180ms `--ease-out` open, 120ms
  `--ease-exit` close. **Make `.sub` opaque (surface + border, no blur)** while hero chips are in
  view → stays ≤3 blur surfaces. Simplest: `.sub` never blurs (it lists links = content-ish).
- Drawer: today `hidden` toggles instantly. Add: `opacity 0→1` + `translateY(-8px→0)` 220ms enter,
  160ms exit (JS: remove `hidden`, next frame add `.is-open`; on close, wait `transitionend`).
  Focus trap (Tab cycles within drawer), `inert` on `<main>` while open, return focus to button.
  Menu icon morphs ☰→✕ via two line `transform: rotate(±45deg)` 180ms.
- RM: instant. Cost: +0.5 KB JS, +0.3 KB CSS · S · Risk: low.

**A8 · Tune the three moments (entrance choreography + idle)** — WITHIN RULES
- *Living hero* entry (sum ≤ 900ms):
  | t (ms) | element | from → to | dur | easing |
  |---|---|---|---|---|
  | 0 | orbs | opacity 0 → target | 1200 | `--ease-inout` |
  | 60 | eyebrow | opacity 0, y 12px → 0 | 480 | `--ease-enter` |
  | 120 | H1 | opacity 0, y 16px → 0 | 480 | `--ease-enter` |
  | 240 | CTA row | opacity 0, y 12px → 0 | 480 | `--ease-enter` |
  | 360 | chip-row + Clutch (one unit) | opacity 0 → 1 | 320 | `--ease-enter` |
  | when ready | 3D mark poster→live | see A11 | 400 | `--ease-out` |
  Orbs: `--ease-inout`, pause with `animation-play-state: paused` when hero is off-screen (one
  IntersectionObserver toggling `.is-offscreen` on `<html>` — also pauses closing-CTA orbs when not
  visible, saving GPU on long pages).
- *Auto-pan*: `.feat-browser:hover` pauses (styles.css:1619, 1675) but **keyboard focus does not**
  on the Home FRA/T-Ranz frames (only `.autopan-wrap:focus-within` at 918). Add
  `.feat:focus-within .autopan-media { animation-play-state: paused; }` so focusing the block's
  CTA freezes the pan (spec: "pauses on hover/focus"). Add a visible
  "Paused" affordance? → REJECTED (R6). Hold frames: keyframes `0%,8% {y:0} 46%,54% {y:-end}
  92%,100% {y:0}` (= ~2s holds on 26s).
- *Process line draw*: map progress with `--ease-inout` applied to `p` (smoothstep `p*p*(3-2p)`)
  so the line accelerates into the middle and settles on the last step. Step numbers: colour 220ms;
  current step gets `--brand-blue` border (A2), no scale pop.
- *Reveals* (D-consistency): only section **headers** and **first card row** reveal; long prose
  and FAQ never do (stops "everything fades in"). Threshold: `rootMargin: 0px 0px -12% 0px`,
  `threshold: 0`. Stagger max 3 children at 60ms. Duration 320ms `--ease-enter`, 12px rise
  (220ms felt abrupt with ease-out; 320ms with a long-tail curve reads calmer at the same perceived
  speed). Elements already in viewport at load get `.is-in` synchronously (no flash).
- RM: everything static. Cost: +0.3 KB JS · S · Risk: low.

**A9 · Form, FAQ and focus micro-interactions** — WITHIN RULES
- *Field focus*: border `--border` → `--accent` + 3px ring `rgba(0,122,191,.18)` via `outline`
  (not shadow): `outline: 3px solid rgba(0,122,191,.18); outline-offset: 0`, 120ms.
- *Validation*: validate on blur (not keystroke) after first submit attempt; invalid → border
  `--ink`, inline message in slate with a 1.5px "!" SVG, `aria-describedby`. No red (palette) —
  ink + icon + text is enough and accessible (don't rely on colour). Error summary at top on
  submit with links to fields (GOV.UK pattern).
- *Submit*: button → `aria-busy="true"`, label "Sending…", 16px 1.5px-stroke spinner
  (`transform: rotate` 800ms linear), disabled; min display 400ms to avoid flicker. Success →
  replace form with a confirmation panel (B11) — focus moves to its heading. Failure → keep data,
  show "Couldn't send — email sales@… directly" with the address.
- *FAQ `<details>`*: plus icon rotates 45° (180ms). Content: `::details-content` with
  `interpolate-size: allow-keywords` + `block-size` transition is layout animation → use only
  `opacity 0→1` + `translateY(-4px→0)` on the answer `p` (220ms) when `[open]`. Progressive: no
  JS. RM: none.
- Cost: +0.6 KB JS, +0.5 KB CSS · S · Risk: low.

**A10 · Cross-document View Transitions** — NEEDS OWNER APPROVAL (could be read as a 4th motion moment)
- Pages: all. **Why:** instant-feeling navigation is the most "product-grade" signal a static
  site can give; Chrome/Edge/Safari 18.2+ support it with **zero JS**.
- Spec: `@view-transition { navigation: auto; }`. Root: old page `opacity 1→0` 120ms
  `--ease-exit`, new page `opacity 0→1` 220ms `--ease-enter` (no slide). Shared element: the
  capsule nav gets `view-transition-name: site-nav` so it stays perfectly still between pages
  (this is the real win — the chrome feels persistent like an app). Optional: case card image
  (`work/` → case hero screenshot) morph via matching `view-transition-name` per case — **only**
  if owner approves; keep it ≤320ms.
- RM: `@media (prefers-reduced-motion) { @view-transition { navigation: none; } }`. Browsers
  without support: normal navigation. Cost: +0.3 KB CSS, 0 JS · S · Risk: hero entrance also plays
  after the transition — skip hero fade-up when `document.referrer` is same-origin? → no: let CSS
  handle via `@media (prefers-reduced-motion)` only; accept. Argument: it is a page *transition*,
  not an on-page moment, and it removes the white flash between pages (which is itself motion).

**A11 · Hero mark loading choreography + render budget** — WITHIN RULES (fixes D9, D10)
- Spec: render `assets/img/brand/binary-fusion-mark-3d-static.png` (converted to AVIF/WebP
  ~40 KB, `fetchpriority="high"`, explicit size) as a poster `<img>` inside `#hero-mark`. When the
  first WebGL frame is drawn, crossfade canvas `opacity 0→1` 400ms `--ease-out` and fade the poster
  out 400ms (canvas over poster, so no gap). If WebGL/module fails → poster stays. Result: no empty
  right half; LCP stays text-based.
- Pause: IntersectionObserver on `.brandstage` + `visibilitychange` → stop the rAF loop when
  hidden; resume with time-based delta (`t = performance.now()/1000`), fixing 120 Hz double speed.
  Cap DPR at 1.5 on `pointer: coarse`.
- Defer: load the bundle with `<link rel="modulepreload">` *after* `load` (or `requestIdleCallback`)
  so it never competes with fonts/LCP.
- RM: poster only, no WebGL at all (saves 135 KB gz on reduced-motion/data-saver — also honour
  `navigator.connection.saveData`). Cost: +~40 KB image, +0.4 KB JS; saves CPU/GPU · M · Risk: the
  static PNG must match the sapphire look (re-export from the live canvas via
  `canvas.toDataURL()` at 2×).

**A12 · Screenshot blur-up / tinted LQIP** — WITHIN RULES (fixes D11)
- Spec: every `.frame`/`.ccard-media`/phone `<img>` sits on a background of its own dominant
  colour (inline `style="background:#E9EEF5"`) plus an inline 24px-wide base64 LQIP
  (`background-image`, `filter` not needed — scaled bitmap is naturally soft; ~300 B each). Image
  `decoding="async"`; on `load` add `.is-loaded` → `opacity 0→1` 220ms `--ease-out`. No-JS:
  images visible (class only added by JS; CSS `.js img.fade:not(.is-loaded){opacity:0}`).
- Above-the-fold case hero screenshot: `loading="eager" fetchpriority="high"`, no fade.
- Cost: ~300 B per image inline (~10 KB total HTML), +0.2 KB JS · M (build a small
  `tools/lqip.sh` with `sips`/ImageMagick) · Risk: low.

### B. Trust & credibility UI

**B1 · Proof bar with sources** — WITHIN RULES (content gaps flagged)
- Pages: Home under hero (replaces marquee slot together with A4), About.
- Spec: 4 static stats, tabular numerals (C1), each with a one-line source in 13px slate:
  "Since 2020 — founded in Dhaka" · "4 countries — AU, UK, US, UAE platforms live" · "5.0 on Clutch —
  N verified reviews ↗" · "Laravel & AWS certified — N engineers".
  OWNER INPUT NEEDED: Clutch review count; number of Laravel-/AWS-certified engineers; optionally
  "platforms shipped since 2020" (strategy launch checklist #3).
- Why: strategy bans stats without sources; a count beside "5.0" is what makes it believable.
- Cost: 0 KB · S · Risk: if review count is 3, show it anyway — honesty beats omission, and it
  motivates the Clutch push (strategy §1.3).

**B2 · Clutch badge as live, verifiable link** — WITHIN RULES
- Link the badge to the real profile (TODO: URL unconfirmed), add `rel="noopener"` and a visually
  hidden "opens Clutch profile" label. Add the review count (B1). Optional: Clutch's official
  widget — REJECTED (R9: third-party JS, layout shift, breaks palette).
- OWNER INPUT NEEDED: confirmed Clutch URL.

**B3 · Review snippets near decisions** — WITHIN RULES (content-bound)
- Place one short verified quote (≤20 words, attributed role + company + country + "via Clutch")
  under: Contact form, Team Augmentation hero, Training solution page. Typography: 20px w400 ink,
  no glyphs; attribution 14px slate.
- OWNER INPUT NEEDED: the other two Clutch reviews' text + permission; any written testimonials
  from FRA/NSTN/Realbex/DoshEats.

**B4 · Case study "Results at a glance" + sticky snapshot** — WITHIN RULES (outcomes = owner input)
- Pages: all 5 case studies. Under the dark hero: the existing snapshot bar becomes
  `position: sticky; top: 88px` on ≥1024px **only while within the case body** (pure CSS, sticky
  inside an article wrapper; opaque surface, hairline bottom border — not glass). Adds an
  "Outcomes" row (3 static stats max, tabular numerals, each with source/date) before "The
  situation". If no metrics exist yet, **omit the row** (never placeholders) — keep "Live since
  2023 · Ongoing" style facts that are already true.
- Add "Timeline" line (Discovery → Launch dates) and "Team" line (e.g. "3 engineers, 1 designer").
- NDA-safe framing pattern for clients that can't share numbers: "Metric shared under NDA on the
  call" is REJECTED (R10, reads evasive) → instead use verifiable operational facts (fleet size,
  modules, platforms, countries).
- OWNER INPUT NEEDED: per case — dates, team composition, 1–3 outcome metrics with source
  (FRA: candidates trained / pass rate / app rating; T-Ranz: bookings processed / admin hours
  saved; PQM: schools / learners; Realbex: listings / users; DoshEats: orders / restaurants).
- Cost: +0.6 KB CSS · M · Risk: sticky bar on small laptops eats 56px — hide below 800px height.

**B5 · Client voice block per case** — WITHIN RULES (content-bound)
- Spec: before "Next project": quote 28px w400 ink, attribution with name, role, company, city,
  optional 48px round photo (radius = capsule, allowed), "Verified on Clutch ↗" when applicable.
- OWNER INPUT NEEDED: quotes + names/photos + permission per client.

**B6 · Faces: founder + leads** — WITHIN RULES (content-bound)
- About: founder photo (4:5, 320px, 14px radius, natural light, no studio-blue tint), name, role,
  LinkedIn link. Add "The people you'll work with" grid: 4–6 leads, photo, name, role, one line
  (certification, years). Contact: "You'll talk to <name>, <role>" with photo beside the form.
- Why: strategy §1.5 #7 — anonymous studios feel like risk; "the engineers you meet are the
  engineers who ship" needs faces to land.
- OWNER INPUT NEEDED: photos (real, consistent lighting), names, roles, consent; decide on
  "Bulbul" vs full name (TODO.md).

**B7 · "How we deliver" governance strip on How We Work** — WITHIN RULES
- Add a compact table: Cadence (weekly demo, 2-week sprints) · Visibility (staging from week 1,
  shared Slack) · Quality gates (code review on every merge, CI on every push — already in copy) ·
  Escalation (named lead, founder reachable) · Handover (docs + repo + cloud in your account).
  All facts already in the copy doc; this re-presents them as a scannable governance spec.
  Optional SLA row: OWNER INPUT NEEDED (support response times per retainer tier).
- Cost: 0.3 KB · S.

**B8 · Security & data handling section (and anchor)** — WITHIN RULES; standalone page NEEDS OWNER APPROVAL (new page not in sitemap/copy doc)
- Today: one paragraph "Ownership and security, in writing". Proposal: expand into a 2-column
  list on How We Work with anchor `#security`, linked from footer + Contact NDA line:
  NDA before first call · client-owned repos & cloud · least-privilege, role-based, revocable
  access · production credentials never on laptops · backups + audit logs · data residency in the
  client's chosen region · vulnerability disclosure contact (C14).
- Certifications: **do not** imply ISO 27001 / SOC 2. OWNER INPUT NEEDED: any real certification,
  Cyber Essentials (UK), insurance (PI / cyber), DPA template availability, sub-processor list.
- Standalone `/security/` page: only if owner can supply ≥6 concrete commitments beyond the copy
  doc — otherwise the section is stronger than a thin page.

**B9 · Legal footer row** — NEEDS OWNER APPROVAL (content not in copy doc; legal text from owner)
- Footer bottom row: © 2026 Binary Fusion Ltd. (OWNER INPUT NEEDED: registered legal name,
  company/registration number, registered address, BIN/ABN if relevant) · Privacy · Terms ·
  Cookies (only if analytics sets cookies) · Accessibility (C9) · Security (`/.well-known/security.txt`).
  Contact form: one line under submit — "We use your details only to reply. Privacy policy."
- Socials: LinkedIn + Clutch icons (1.5px stroke inline SVG, slate) — and `sameAs` in JSON-LD.
- Why: procurement and legal check these first; missing privacy link on a data form is a GDPR /
  AU Privacy Act exposure.
- Cost: 0.2 KB · S (after content) · Risk: none.

**B10 · Risk reducers beside every primary CTA** — WITHIN RULES (copy lines need confirmation)
- Under each "Book an intro call" (hero, service heroes, closing CTA): one 14px slate line using
  existing copy-doc phrases: "30 minutes · no deck, no obligation · NDA on request · reply within
  one business day". Closing CTA already has "We reply within one business day." — extend.
- Named contact: closing CTA gets "You'll speak with <name>, <role>" + 32px photo — OWNER INPUT
  NEEDED.
- Cost: 0 KB · S · Risk: repetition — keep it to one line, same wording everywhere.

**B11 · Contact experience** — WITHIN RULES (wiring needs owner decisions)
- Two clear paths side-by-side: (1) "Book a 30-minute call" — inline scheduler link (Cal.com /
  Calendly; open in new tab or `<dialog>`; **no** third-party iframe on page load), (2) the form.
- Form: keep 6 fields (already right); make Company optional; budget select keeps "Not sure yet".
- Direct lines: email (exists) + phone/WhatsApp per office (OWNER INPUT NEEDED) + per-office
  **local time** rendered client-side ("Dhaka 9:42 pm · Sydney 2:42 am · Roswell 11:42 am") via
  `Intl.DateTimeFormat` — static text fallback "Dhaka (GMT+6) · Sydney (AEST) · Roswell (ET)".
  Why: tells an Australian buyer when a reply is realistic; reinforces "four working hours of
  overlap" from How We Work.
- Confirmation state (in-page, focus-managed, `role="status"`): heading "Got it — <first name>.",
  then the 3-step what-happens-next with the step 1 ticked, the expected reply time computed from
  their local time ("expect a reply by Tuesday, 6pm your time"), and a "Book the call now instead"
  link. Also a dedicated `/contact/thanks/` (noindex) for analytics conversion tracking.
- Proposal turnaround: OWNER INPUT NEEDED (`[FILL]` X business days).
- Cost: +0.7 KB JS · M · Risk: endpoint choice (TODO.md) — Formspree/HubSpot/own.

**B12 · Engagement models with "best for" + start point** — WITHIN RULES
- How We Work "Four ways to engage" cards: add a "Best for" line and "Typical start" line from
  existing copy (fixed-scope from $10k; augmentation monthly). Confirm ranges are publishable
  (TODO.md). Cost: 0 · S.

### C. Enterprise polish details

**C1 · Tabular numerals + stat lockups** — WITHIN RULES
- `font-variant-numeric: tabular-nums lining-nums;` on stats, snapshot bars, prices, process
  numbers, dates. Stat lockup: number 40px w600 ink, `letter-spacing:-0.02em`, label 14px slate,
  source 13px slate 70%. Inter supports `tnum`, `ss01` (alt digits), `cv11` (single-storey a) —
  recommend `font-feature-settings: "cv11","ss03"` site-wide for a slightly more engineered feel —
  NEEDS OWNER APPROVAL (changes the face's character).
- Cost: 0.1 KB · S.

**C2 · Typographic refinement** — WITHIN RULES
- `hanging-punctuation: first last` on quotes (Safari only; harmless elsewhere).
- Curly quotes and true apostrophes everywhere (`what's` → `what’s`), en-dashes in ranges
  (`$40,000–$150,000`), thin spaces before units where used.
- Inter variable font with `opsz` axis: load `Inter:opsz,wght@14..32,400..700` → headings get
  tighter display optics automatically. Self-host subset WOFF2 (see C11).
- Eyebrow + heading lockup: eyebrow → 12px gap → H2, always; eyebrow never alone. Audit pages
  where H2 has no eyebrow (inconsistent today on services pages vs Home).
- Mobile case H1 (6 lines at 390px): reduce clamp floor to 2.25rem on `.chero h1`.
- Cost: S.

**C3 · Icon system spec** — WITHIN RULES
- One set: 24px grid, 1.5px stroke, round caps/joins, `currentColor`, rendered at 20px inside the
  48px `.card-icon` tile; 16px inline (arrows, checks, external-link). Store as `<symbol>`s in one
  inline sprite per page (or `/assets/img/icons.svg` + `<use>`) — no library. Measured drift
  on Home/Services/About: stroke-width 1.5 ×8, 1.6 ×76, 2 ×34, 2.2 ×2, 2.4 ×6 — normalise to 1.5
  (CTA-circle arrows may stay 1.75 for optical weight — NEEDS OWNER APPROVAL).
- Cost: −1–2 KB HTML via `<use>` · M.

**C4 · Architecture / data-flow diagrams in case studies** — WITHIN RULES
- One clean inline SVG per case in "Engineering notes": boxes (1px ink 16% border, 8px radius,
  surface fill), 1.5px slate connectors, brand-blue only for the "hard problem" path. Static. E.g.
  FRA: Web / iOS / Android → single API → progress engine → entitlements. Facts come from existing
  engineering notes (no invention). Caption teaches one thing.
- Cost: ~2–4 KB per SVG · M · Risk: owner/engineers verify accuracy.

**C5 · Annotated screenshots** — WITHIN RULES
- 2–3 numbered callouts on the FRA dashboard ("① per-module progress", "② Dream Job milestone"):
  14px ink-on-surface pill markers positioned in % over the image, legend list below for a11y (the
  legend is the real content; markers `aria-hidden`). Static. Uses existing caption copy.
- Cost: 0.4 KB CSS · M.

**C6 · Navigation polish** — WITHIN RULES
- Active state: current section link gets `aria-current="page"` + 2px brand-blue underline
  (`text-underline-offset: 6px`). Services dropdown: two columns with one-line descriptors
  (copy from services hub) — a "mini mega-menu" only if ≤6 items; full mega-menu REJECTED (R7).
- Breadcrumbs: already on inner pages — add `aria-label="Breadcrumb"` + BreadcrumbList on services
  pages too.
- "← All work" link at top of each case (above breadcrumb on mobile) and next/previous pair at
  bottom (exists as next only).
- Footer: add "Security", "Accessibility", "Privacy" + socials (B9).
- Link underline animation: body links `text-decoration-thickness: 1px`, `text-underline-offset:
  3px`, colour `rgba(0,109,169,.35)` → `--accent-text` on hover (150ms). No growing-underline
  animation (R5).
- Cost: S.

**C7 · Print styles for case studies** — WITHIN RULES
- `@media print`: hide nav/sticky CTA/orbs/closing CTA; ink on white; screenshots max 100% width,
  no shadows; show link URLs after case links (`a[href^="http"]::after{content:" (" attr(href) ")"}`);
  page breaks before H2; footer prints company + URL. Why: case studies get printed/PDF'd into
  procurement packs. Cost: +0.8 KB CSS · S.

**C8 · Focus system** — WITHIN RULES
- `:focus-visible { outline: 2px solid var(--brand-blue); outline-offset: 3px; border-radius: inherit; }`;
  on dark sections `outline-color: #fff`. Appears instantly (no transition on outline — 0ms is
  correct for a11y); pill buttons get offset 3px so the ring follows the capsule. Skip link: animate
  `transform` not `top`.
- Cost: S.

**C9 · Accessibility statement** — NEEDS OWNER APPROVAL (new page/content)
- `/accessibility/` (noindex optional): target WCAG 2.2 AA, what's tested (keyboard, VoiceOver,
  reduced motion, 200% zoom), known issues, contact. Short, honest. Signals maturity to public-sector
  / education buyers (ICP 4). Cost: S.

**C10 · Per-page OG images + share polish** — WITHIN RULES
- One 1200×630 OG per page type: Home (mark + H1), each case (its own screenshot — T-Ranz done),
  services (service name over tint + small product crop), About (founder photo when available).
  Static JPGs generated once (Figma/script); ≤120 KB each. `og:image:alt`, `twitter:image:alt`.
- Favicon set: `favicon.svg` exists — add `apple-touch-icon.png` 180px, `icon-512.png`,
  `site.webmanifest` (name, theme `#0B1220`), `mask-icon`.
- Cost: images only · M.

**C11 · Performance targets** — WITHIN RULES
- Targets (mobile, Moto G Power / 4G throttled): LCP ≤ 2.0s, CLS ≤ 0.02, INP ≤ 150ms, TBT ≤ 150ms;
  Lighthouse Perf ≥ 95 on all pages except Home (≥ 90 with WebGL deferred), A11y 100, BP 100, SEO 100.
- Self-host Inter (WOFF2, latin subset, `font-display: swap`, `<link rel="preload">` for the 400 +
  600 weights) — removes two third-party connections and a privacy concern (Google Fonts IP logging
  is a GDPR issue in the EU). Drop weight 700 if only the hero uses it (or keep only for H1).
- Prefetch on hover/touchstart: `<script type="speculationrules">` with
  `{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}` — 0 KB JS, Chromium only;
  others unaffected.
- Images: AVIF/WebP with JPG fallback via `<picture>`; current `tranz-site.jpg` 357 KB and
  `fra-dashboard.jpg` 191 KB can drop ~50%.
- Cost: M · Risk: low.

**C12 · CSS diet** — WITHIN RULES (fixes D19)
- Move reference-only CSS (dark hero B, `bm-*`, `.brandmark[data-anim]`, `spx-blob*`, unused
  `.hero--b` variants) into `assets/css/reference.css` loaded only by `hero-options.html` /
  `styleguide.html`. Expected: styles.css 88 KB → ~70 KB (≈ −4 KB gz).
- Cost: M (careful with the live light hero, which is `.hero--b.hero--light`).

**C13 · Empty / error states** — WITHIN RULES
- Insights teaser: render nothing but the link if no posts (current) — fine; never "coming soon".
- Form network error, JS-disabled form (posts to endpoint normally), WebGL failure (A11 poster),
  image 404 (tinted LQIP stays — A12). 404: add search-free "Popular" list (Work, FRA case,
  Contact) — copy needs approval.

**C14 · Small enterprise signals** — mixed
- `/.well-known/security.txt` (Contact, Expires, Preferred-Languages) — WITHIN RULES, needs a
  security contact email: OWNER INPUT NEEDED.
- `humans.txt` — REJECTED (R11).
- Careers link — strategy says no careers page at launch; keep it out. NEEDS OWNER APPROVAL to change.
- Region note in footer: "Serving clients in Australia, the UK, the US and the UAE · Prices in USD"
  — WITHIN RULES (facts already in copy; "USD" needs confirmation).
- Status/uptime page — REJECTED for now (R12).

### D. Benchmark (see §6)

---

## 5. Trust-signal checklist

| Signal | Status | Where / note |
|---|---|---|
| Real product screenshots | ✅ Present | FRA, T-Ranz; ⚠ PQM/Realbex/DoshEats logo placeholders (OWNER INPUT: screenshots + permission) |
| Named clients with permission | ⚠ Partial | 5 case clients named; marquee shows 11 logos, 6 without case/permission |
| Clutch rating | ✅ Present | ⚠ no review count, profile URL unconfirmed |
| Review quotes | ⚠ 1 of 3 | T-Ranz only (OWNER INPUT: other reviews) |
| Outcome metrics on cases | ❌ Missing | OWNER INPUT per case |
| Certifications | ⚠ Claimed | Laravel/AWS text only — OWNER INPUT: count, verification links/badges |
| ISO 27001 / SOC 2 / Cyber Essentials | ❌ Not claimed | Correct unless real — OWNER INPUT if any |
| Years in business | ✅ Since 2020 | |
| Team size | ❌ Missing | Copy says "deliberately small" — OWNER INPUT: number or "N engineers" |
| Office locations | ✅ 3 offices + addresses | ⚠ UK `[FILL]` |
| Founder name | ✅ | ❌ no photo |
| Team faces | ❌ Missing | OWNER INPUT |
| Process transparency | ✅ Strong | How We Work |
| Pricing anchors | ✅ Present | ranges `[CONFIRM]` |
| IP / ownership statement | ✅ Present | |
| Security & data handling | ⚠ One paragraph | B8 |
| NDA on request | ✅ Contact + How We Work | |
| Response promise | ✅ "within one business day" | extend (B10) |
| What happens next | ✅ Contact | add proposal turnaround `[FILL]` |
| Booking option | ⚠ `mailto:` | OWNER INPUT: scheduler |
| Direct phone | ❌ Missing | OWNER INPUT |
| Privacy policy / terms | ❌ Missing | OWNER/legal INPUT — blocker before form goes live |
| Company registration details | ❌ Missing | OWNER INPUT |
| Accessibility statement | ❌ Missing | C9 |
| security.txt | ❌ Missing | C14 |
| LinkedIn / sameAs | ❌ Missing | OWNER INPUT URLs |
| App Store / Play links | ⚠ Hidden | OWNER INPUT URLs |
| Awards | ❌ None claimed | Only if real (Clutch "Top Developers" lists are common — OWNER INPUT) |
| Per-page OG | ⚠ 2 of 18 distinct | C10 |

---

## 6. Benchmark notes

Patterns described from public sites as generally known (late 2026); re-verify live before
implementing. No assets, layouts or copy to be copied.

| Site | Pattern worth adapting | Why it builds trust | Maps to |
|---|---|---|---|
| **Stripe** | Motion tokens applied with near-mechanical consistency; buttons respond in ~150ms with a tiny arrow nudge. Docs-grade typography with tabular numbers in every figure. | Consistency reads as engineering rigour; the site feels like the product. | A0, A6, C1 |
| **Linear** | Persistent chrome between pages; restrained dark/light rhythm; changelog dates everywhere ("shipped" proof). Product UI shown large and crisp, never in fake devices. | Instant, quiet navigation = product quality; dated shipping = "living company". | A10, B4 timeline |
| **Vercel** | Speculative prefetch → near-instant navigation; customer stories lead with one hard number + logo + quote; security/compliance page with plain-language controls list. | Speed is the proof of competence; outcomes before narrative. | C11, B4, B8 |
| **thoughtbot** | Named people on everything (case studies credit the team, blog bylines with faces); playbook/process published openly. | "You can meet the people" — the antidote to bait-and-switch. | B6, B7 |
| **Netguru** (Tier-2 reference in strategy) | Case-study "at a glance" header (industry, services, timeline, team size) + measurable results block; Clutch review counts displayed with the rating. | Procurement can scan scope and scale in seconds; rating with count is verifiable. | B1, B4 |
| **Thoughtworks** | Legal/footer completeness (entity names, privacy, accessibility, modern slavery statement per region); per-region office pages with local context. | Signals institutional maturity to enterprise legal teams. | B9, C9, B11 time zones |
| **Basecamp / 37signals** | Plain-English policies (privacy, security, uptime) written in the brand voice, not legalese. | Policies people actually read = trustworthy; consistent with BF's "plain-English updates" promise. | B8, B9 |
| **GOV.UK Design System** | Error summary + inline errors, validation on submit, never colour alone; focus states that are unmistakable. | Accessibility done properly is a credibility signal for education/public buyers (ICP 4). | A9, C8 |

---

## 7. Prioritised roadmap

### Phase 1 — quick wins (≤ 1 day, no owner content needed)
1. A1 opaque "What we do" panels (+ 280ms) — fixes glass-on-content.
2. A2 remove off-frame shadows; unify card hover.
3. A3 gradient card → ink/solid; `.proc-fill` scaleX solid.
4. A5 remove `spx-pulse`, `proc-pop`, `feat-zoom`; overshoot → `--ease-out`; phone float ±6px.
5. A0 motion tokens.
6. A7 dropdown opaque (glass cap), drawer fade/focus-trap.
7. A8 reveal scope + threshold + entrance timings.
8. A9 FAQ icon, field focus ring, submit busy state.
9. C1 tabular numerals; C2 curly quotes/en-dashes; C8 focus ring; C6 link underline offsets,
   `aria-current`.
10. A11 pause-offscreen + time-based delta (JS only; poster comes in Phase 2).

### Phase 2 — ≤ 1 week
1. A11 poster + crossfade + deferred bundle; save-data/RM skip WebGL.
2. A12 LQIP + fade-in for all screenshots (`tools/lqip.sh`).
3. A6 unified sweep button (after owner picks 220 vs 320ms).
4. A10 View Transitions + speculation-rules prefetch (after approval).
5. C11 self-hosted Inter (opsz), AVIF/WebP, perf budget check.
6. C7 print styles; C10 OG images + favicon set; C12 CSS diet.
7. B7 governance strip, B12 engagement "best for", B10 risk-reducer lines.
8. C3 icon sprite audit; C5 annotated FRA screenshot; C4 FRA architecture diagram (engineer review).
9. A4 static logo row (5 permitted logos).

### Phase 3 — needs owner content / approval
1. B9 legal footer + privacy/terms (blocker before form goes live) + C14 security.txt.
2. B11 booking tool + form endpoint + phone numbers + proposal turnaround + thanks page.
3. B1/B2 proof bar with Clutch count + certification counts; confirmed Clutch URL.
4. B4/B5 case outcomes, timelines, team, quotes — per client permission.
5. B6 founder + team photos; named contact at CTAs.
6. B8 security section (+ any real certifications); C9 accessibility statement.
7. B3 extra review snippets; PQM/Realbex/DoshEats screenshots.

---

## 8. Owner questions

1. **Approve the compliance pass (A1–A5)?** It removes the logo marquee, the pulsing ring, card
   shadows and the blue gradient card — all currently live.
2. **Button sweep speed (A6):** keep 700ms, or tighten to 320ms (recommended) / 220ms (strict spec)?
   We'll show a side-by-side preview.
3. **View Transitions (A10):** approve as a page-level transition (not an on-page moment)? With or
   without the case-card → case-hero image morph?
4. **FRA phone slideshow (A5 `feat-rotate`):** keep (slowed, paused with pan), or replace with a
   static 3-phone fan (recommended)?
5. **Inter stylistic sets (C1):** try `cv11`/`ss03` for a more engineered face, or keep default?
6. **Proof numbers:** Clutch review count; certified engineer counts (Laravel, AWS); team size;
   platforms shipped since 2020; retention stat.
7. **Case content per client:** engagement dates, team composition, 1–3 outcome metrics with source,
   a quote with name/role/photo, screenshot + logo permission (PQM, Realbex, DoshEats screenshots).
8. **Logos:** written permission for which of the 11 marquee logos? (A4 proposes the 5 case clients.)
9. **People:** founder photo + full name format; 4–6 team leads with photos/roles; who is the
   named contact at CTAs?
10. **Legal:** registered company name(s) per country, registration numbers, registered address;
    privacy policy + terms (lawyer-provided); any cookie-setting analytics?
11. **Security:** any real certifications/assessments (ISO 27001, SOC 2, Cyber Essentials), insurance,
    DPA template, security contact email for `security.txt`.
12. **Contact:** scheduler (Cal.com / Calendly), form endpoint, phone/WhatsApp per office, proposal
    turnaround days, UK office.
13. **New pages:** allow `/accessibility/` and optional `/security/`? `/contact/thanks/`?
14. **Currency/region line:** are prices always USD?

---

## 9. Rejected ideas

| ID | Idea | Why rejected |
|---|---|---|
| R1 | Animated stat counters on proof bar | NEVER list; Tier-1 tell (strategy §4.3). |
| R2 | Scroll-linked parallax on screenshots / orbs | NEVER list; adds motion without proof. |
| R3 | Custom cursor / magnetic buttons | NEVER list (cursor effects); gimmick. |
| R4 | Nav shrinks height on scroll | Animates layout, shifts targets; fill change gives the same "condensed" cue. |
| R5 | Growing-underline link animation | Decorative; adds a motion pattern for no trust gain. |
| R6 | Visible play/pause control on auto-pans | Hover/focus pause + reduced-motion already satisfy WCAG 2.2.2 for <5s-relevant loops; a control adds chrome. Revisit if auto-pans ever exceed one per viewport. |
| R7 | Full mega-menu | 6 service items don't need it; mega-menus signal SI-scale (strategy Tier-3 vocabulary). |
| R8 | Testimonial carousel | NEVER list; hides proof. Static quotes instead (B3/B5). |
| R9 | Clutch embedded JS widget | Third-party JS, CLS, red/orange UI beyond the badge exception, privacy. |
| R10 | "Results shared under NDA" placeholders | Reads evasive; omit the row or use verifiable operational facts. |
| R11 | `humans.txt` | Nobody in the buying committee reads it. |
| R12 | Public status/uptime page | BF doesn't run a shared hosted product for clients; client systems live in client clouds. Would imply an SLA that isn't offered. |
| R13 | Lottie/3D illustrations for services | Strategy §4.1 bans them; stock-feel. |
| R14 | Dark mode toggle | Doubles QA, breaks the two-dark-sections rhythm; no buyer value. |
| R15 | Scroll-snapping case studies / horizontal scroll galleries on desktop | Scroll-jacking-adjacent; hides content. (Mobile swipe gallery with edge-peek is in strategy §4.6 — keep as native overflow-x scroll, no JS, if owner wants it.) |
| R16 | Chat widget (Intercom etc.) | Third-party JS + "a bot will answer" undercuts "you talk to engineers". |
| R17 | Sound, confetti on form success | Consumer-grade. |
| R18 | Typing/scramble text effect on hero H1 | Gradient/glowing/animated text family; hurts LCP and readability. |
| R19 | Second WebGL scene (e.g., on About) | Three.js is hero-only by approval; would need the 510 KB bundle elsewhere. |

---

*Screens: `docs/enhancement-proposals/screens/` — 72 captures. Key references:*
`home-desktop-fold.jpg` (empty hero right half pre-WebGL), `home-desktop-full.jpg` (marquee,
glass panels, gradient card, blank lazy frames), `case-fra-desktop-full.jpg` (case template, no
outcomes), `about-desktop-full.jpg` (no faces), `contact-desktop-full.jpg` (form, no privacy link),
`svc-custom-desktop-full.jpg` (blank recent-build frames), `work-desktop-full.jpg` (logo placeholders),
`how-we-work-desktop-full.jpg` (security as one paragraph), `404-desktop-fold.jpg`, `*-mobile-*.jpg`.
