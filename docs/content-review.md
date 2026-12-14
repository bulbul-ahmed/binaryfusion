# Binary Fusion website — content review

Date: 15 Dec 2026 · Scope: content only (copy, proof, conversion path, SEO content, consistency). Design is in scope only where it hurts readability or credibility.
Method: read `docs/binary-fusion-website-strategy.md` → `docs/binary-fusion-website-copy.md` → every built page (17 pages + 404). Checked the rendered pages on a local static server (port 4179). Ran scripted checks for titles, meta, h1 count, links, alt text, JSON-LD and leftover markers. No site files were changed.

Gap labels: **STRATEGY GAP** (strategy asks for it, copy doc lacks it) · **BUILD DRIFT** (copy doc has it, page differs) · **CONTENT WEAKNESS** (present but weak or unproven) · **MISSING ENTIRELY** (no layer has it).
Suggested copy is marked **SUGGESTED**. It is a draft, not final.

---

## 1. Executive summary

- **Leads would be lost on day one.** The contact form posts to `action="#"` (`contact/index.html:137`). The only "Book a 30-minute intro call" link is a `mailto:` (`contact/index.html:150`). Every CTA on the site ends at this page. As built, the form also promises a confirmation it can't send.
- **The trust engine is half-built.** Case studies are "where deals are actually won" (strategy §2.2), but 7 screenshot slots render as grey frames with filename labels, e.g. "fra-cognify.png". PQM, Realbex and DoshEats show no real product UI at all.
- **Not one outcome number on the whole site.** All five "The outcome" sections are qualitative, and every metric is a `[FILL]`. The Home FRA headline claims an outcome ("gets candidates hired") with no evidence behind it.
- **Proof is thin and only one client speaks.** The site has one testimonial: 9 words from an unnamed "Secretary". The Clutch rating is shown without a review count (strategy §1.3 says there are 3 reviews), and the Clutch URL is a guess. The "We run products of our own" claim names no product.
- **The 5-second test is weak on Home.** The H1 "Where global enterprises forge what's next." doesn't say what Binary Fusion does, who it is for, or why it is different, and there is no subline. It also uses "enterprises" as a noun, which strategy §1.1 rules out. The owner approved this hero, so changing it is an owner decision.
- **Unconfirmed commercial terms are live as fact.** Price ranges (4 pages), the two-week paid trial, the four-hour overlap guarantee and the "no-questions exit" all render while still marked `[CONFIRM]`. Once published, these are promises.
- **No people.** There is no founder photo or surname and no team or leadership names. Certifications are text only. "A deliberately small senior team" is the core differentiator, and a buyer can't check it.
- **Legal and data basics are missing.** There is no privacy policy, no terms and no data-protection or GDPR statement. The UK schools and compliance buyers in ICP 4 will look for these first.

---

## 2. Scorecard

1 = poor, 5 = strong. Scores reflect the page as a visitor sees it today.

| Page | Clarity | Proof | CTA | SEO | Completeness | Verdict |
|---|---|---|---|---|---|---|
| Home `/` | 2 | 3 | 4 | 3 | 3 | Rich below the fold, but the hero states no offer. The FRA block has dead store links and an unproven headline. |
| Services hub `/services/` | 4 | 2 | 4 | 3 | 3 | Clear routing. AI and Team Aug have no proof points. |
| Custom Software | 5 | 3 | 4 | 4 | 4 | Strongest service page. Price ranges are still unconfirmed. |
| Mobile App Dev | 4 | 2 | 4 | 4 | 4 | "Keep their ratings" with no ratings or store links shown. |
| UI/UX Design | 4 | 2 | 4 | 4 | 3 | "Every screenshot is our design work" while several frames are blank placeholders. |
| AI Development | 4 | 1 | 3 | 4 | 3 | Good thinking, zero shipped proof, no case link. |
| Team Augmentation | 4 | 2 | 3 | 3 | 3 | Body-shop objections handled well. Terms unconfirmed, no proof cards, no named engineers. |
| Training & Assessment (solution) | 5 | 3 | 4 | 4 | 4 | On target for ICP 1. Missing metrics, so the outreach page can't close on numbers. |
| Work hub `/work/` | 3 | 2 | 3 | 2 | 2 | Thin (≈120 words of its own). Its H1 is copied from Home and it has no copy-doc source. |
| FRA case | 4 | 2 | 5 | 3 | 3 | Good story. Two placeholder frames, no metrics, no dates, about 550 of the ~1,000 words the strategy calls for. |
| T-Ranz case | 5 | 4 | 4 | 4 | 4 | Best case study. Two placeholder frames, and the hero shows the customer site, not the admin it describes. |
| PQM case | 4 | 1 | 4 | 3 | 2 | No real screenshot, no dates, no metrics. Acronym not explained elsewhere. |
| Realbex case | 4 | 1 | 3 | 2 | 2 | Thinnest case: no screenshot, stack, dates or metrics, and the live URL isn't linked. |
| DoshEats case | 4 | 1 | 3 | 2 | 2 | No screenshot, stack, dates or metrics, and no App Store link. |
| How We Work | 5 | 3 | 3 | 4 | 4 | Answers most objections. Missing payment terms, warranty and SLA definitions. |
| About | 4 | 2 | 3 | 3 | 2 | No faces, no surname, no team, no own-product names. |
| Contact | 4 | 2 | 1 | 3 | 3 | Right fields and expectation-setting, but nothing is wired. No privacy note, no phone. |
| 404 | 4 | n/a | 4 | n/a | 4 | Fine. Copy unconfirmed. |

---

## 3. Findings

### Critical

**C-01 · Contact (sitewide funnel) · MISSING ENTIRELY**
- Problem: the form submits nowhere, and the booking link is a mailto. Every "Book a call", "Book an intro call" and "Or write to us instead" link across all pages points to `/contact/`.
- Evidence: `contact/index.html:137` `<!-- TODO: wire form endpoint (action="#" …) -->`. `contact/index.html:150` `href="mailto:sales@binary-fusion.com?subject=Intro%20call"`. Step 1 promises "You get a confirmation immediately" (`contact/index.html:159`).
- Why it matters: the primary KPI (call bookings, strategy §1.6) can't happen. The confirmation promise is false until there is a backend.
- Fix: wire the form to a real endpoint with an auto-reply, and swap the mailto for a calendar link or embed. Don't launch without both.
- Owner input needed: **yes**. OWNER INPUT NEEDED: form backend choice (HubSpot / Formspree / own) and the booking tool URL.

**C-02 · FRA, T-Ranz, PQM, Realbex, DoshEats · BUILD DRIFT**
- Problem: 7 screenshot slots render as grey boxes with a filename label, and captions teach things the visitor can't see.
- Evidence: `work/fire-recruitment-australia/index.html:166,169` (labels "fra-aptitude.png", "fra-cognify.png"). `work/t-ranz/index.html:164,173`, caption "107 vehicles, each with service tracking…" over an empty frame. `work/pqm-nstn/index.html:137`, `work/realbex/index.html:137`, `work/dosheats/index.html:137` (hero frames). Confirmed in the rendered FRA page.
- Why it matters: strategy §1.5 #1 says "Screenshot-first case studies" are the top trust mechanism. An empty frame labelled with a filename reads as unfinished, the opposite of Tier-2.
- Fix: supply real captures. Until then, hide each empty figure and its caption rather than showing a labelled placeholder. Make the T-Ranz hero the admin dashboard, because the copy describes the admin.
- Owner input needed: **yes**. OWNER INPUT NEEDED: the 7 screenshots plus publish permission per client.

**C-03 · All 5 case studies + Home · STRATEGY GAP / CONTENT WEAKNESS**
- Problem: there is no quantified outcome anywhere. Home turns the FRA headline into an outcome claim.
- Evidence: TODOs at `work/fire-recruitment-australia/index.html:198`, `work/t-ranz/index.html:204`, `work/pqm-nstn/index.html:186`, `work/realbex/index.html:186`, `work/dosheats/index.html:186`. `index.html:439` "The e-learning centre that gets candidates hired." with `index.html:448` "TODO: add a hard outcome metric".
- Why it matters: strategy §1.4 bans "stats without sources", and the outcome section is where a buyer decides. Stating an outcome without a number reads as marketing.
- Fix: get at least one number per case. Until FRA confirms one, revert the Home H2 to the copy-doc version ("Fire Recruitment Australia" plus the description).
- Owner input needed: **yes**. OWNER INPUT NEEDED: candidates trained / app rating / pass outcomes (FRA), bookings or admin hours (T-Ranz), schools and learners (PQM), usage (Realbex), orders and restaurants (DoshEats).

**C-04 · Sitewide footer + Contact · MISSING ENTIRELY**
- Problem: there is no privacy policy or terms, and the form has no consent or privacy line.
- Evidence: `TODO.md:55` "Privacy policy (+ terms) — not in copy doc". There is no "privacy" string in `index.html` or `contact/index.html`.
- Why it matters: the form collects personal data from UK, EU and AU visitors (GDPR, AU Privacy Act). For ICP 4 (compliance buyers), a missing privacy policy is a credibility failure as well as a legal one.
- Fix: add a Privacy Policy page, a footer link and one line under the Send button. **SUGGESTED:** "We use your details only to reply to this enquiry. Privacy policy →"
- Owner input needed: **yes**. OWNER INPUT NEEDED: privacy policy and terms text (legal), and the data controller entity name.

### High

**H-01 · Home hero · CONTENT WEAKNESS (owner-approved deviation)**
- Problem: the H1 says nothing about what Binary Fusion does, and there is no subline. "enterprises" as a noun contradicts the positioning.
- Evidence: `index.html:173` "Where global enterprises forge what's next." Copy doc Home H1: "We build the software your business runs on." Strategy §1.1: use "enterprise-grade as an adjective… not the size of the company you claim to be". Blueprint §3: "Hero — claim + subline naming what you build and where it's live".
- Why it matters: most visitors decide here whether you're Tier 1 or Tier 2 (strategy §2.2). "Forge what's next" is the generic line strategy §1.3 warns against.
- Fix: keep the approved look, but restore the copy-doc H1 or add the copy-doc subline. **SUGGESTED** subline (verbatim from the copy doc): "Web platforms, mobile apps, and SaaS products — designed, built, and supported by a senior engineering team, with live systems running today in Australia, the UK, the US, and the UAE."
- Owner input needed: **yes**. OWNER INPUT NEEDED: confirm whether the approved "no subtitle" rule still stands.

**H-02 · Home, T-Ranz, footer · CONTENT WEAKNESS**
- Problem: third-party proof is thin and partly unverifiable.
- Evidence: Clutch URL is guessed (`index.html:184` "TODO: confirm Clutch profile URL"). The rating shows "5.0" with no review count (`index.html:186`). The only testimonial sitewide is "The team has saved us time and reduced errors." (`index.html:672`), attributed to a role, not a name.
- Why it matters: if the Clutch link 404s, the main verification signal becomes a red flag. Strategy §4.3 wants a source line on stats ("via Clutch, verified").
- Fix: confirm the URL, show "5.0 · N verified reviews", and add more quotes (FRA is already in your Clutch network, strategy §1.3). Use a name or full title where the client allows.
- Owner input needed: **yes**. OWNER INPUT NEEDED: real Clutch URL, review count, more review quotes with permission.

**H-03 · Home + About · CONTENT WEAKNESS**
- Problem: "We run products of our own" is a headline differentiator with nothing behind it. The product-name sentence was dropped.
- Evidence: `index.html:572` "We run products of our own." `about/index.html:160` `TODO: [FILL: name 1–2 own products…]`.
- Why it matters: it is a Pillar-1 claim repeated on two pages, and a technical buyer will ask "which ones?"
- Fix: name and link at least one product, or demote the claim until you can.
- Owner input needed: **yes**. OWNER INPUT NEEDED: product names and URLs you are willing to show.

**H-04 · Home trusted-by marquee · BUILD DRIFT**
- Problem: 11 logos sit under "Platforms live in production". Five of them (Driveways, Aargon Collection Agency, dAtoComm, Yum2Go, Pediatric) have no case study, and none of this is in the copy doc.
- Evidence: `index.html:204–219`. `index.html:205` "TODO: confirm trusted-by heading copy (not in copy doc)". There is no TODO.md entry for logo permissions.
- Why it matters: unnamed-context logos look like the "500+ happy clients" Tier-1 tell (strategy §1.3). A client logo shown without permission is a relationship risk.
- Fix: confirm permission for each logo and confirm the heading. Consider dropping logos you can't back with a story. Log this in TODO.md.
- Owner input needed: **yes**. OWNER INPUT NEEDED: permission per logo, and what Binary Fusion built for the 5 non-case clients.

**H-05 · Custom Software, Mobile, Training, How We Work, Team Aug · CONTENT WEAKNESS**
- Problem: commercial terms still marked `[CONFIRM]` are rendered as fact.
- Evidence: `services/custom-software-development/index.html:214` "$10,000 and $40,000". `services/mobile-app-development/index.html:210` "$12,000–$35,000". `solutions/training-and-assessment-platforms/index.html:201` "$25,000–$40,000". `how-we-work/index.html:198`. `services/team-augmentation/index.html:158` "paid trial with a no-questions exit". `services/team-augmentation/index.html:180` "We guarantee at least four hours".
- Why it matters: published ranges and guarantees become what buyers hold you to. Strategy §1.3 also warns that the Clutch "$25–49/hr" listing contradicts these anchors.
- Fix: the owner signs off each number or term. Otherwise remove the sentence.
- Owner input needed: **yes**. OWNER INPUT NEEDED: confirm each range, trial terms, overlap hours and buyout policy.

**H-06 · AI Development · STRATEGY GAP**
- Problem: there is no shipped AI proof and no case card. The "Where it fits" examples read as if they were delivered work.
- Evidence: `services/ai-development/index.html:173` "A training platform that gives candidates instant feedback…". The page has no "Recent builds" section. Strategy §3 asks every service page for "Proof — 1–2 case study cards".
- Why it matters: AI is the most hype-saturated category (strategy §1.1), so unproven AI claims cost trust fastest.
- Fix: add a real shipped AI feature if one exists, or reframe the examples clearly as possibilities. **SUGGESTED:** "Where it could fit what we build:"
- Owner input needed: **yes**. OWNER INPUT NEEDED: any AI feature shipped in a client or own product.

**H-07 · About · STRATEGY GAP**
- Problem: no faces, no full founder name, no team or leadership. Certifications are bare text.
- Evidence: `about/index.html:195` "— Bulbul , Founder & CEO" and `:196` "[CONFIRM name format + photo]". Footer "Laravel Certified · AWS Certified" (`index.html:822–823`) has no count and no verification link.
- Why it matters: strategy §1.5 #7 says "Anonymous companies feel like risks." The senior-team claim is the core promise and needs visible people behind it.
- Fix: add a founder photo and full name, a short team section (names, roles, years of experience, certifications), and the number of certified engineers.
- Owner input needed: **yes**. OWNER INPUT NEEDED: photos, names and roles, certification count and credential links, comfort level with team photos.

**H-08 · Home FRA block · CONTENT WEAKNESS**
- Problem: the App Store and Play buttons are dead links, and one stat conflicts with the case study.
- Evidence: `index.html:457,461` `href="#"` ("Download on the App Store"). `index.html:446` "Live on both app stores". `index.html:445` "6 core course modules", while the case study lists 7 named modules (`work/fire-recruitment-australia/index.html:158`).
- Why it matters: dead links on the flagship block undercut "proof you can click" (Pillar 3), and conflicting numbers invite doubt.
- Fix: add the real store URLs, and reconcile the module count with FRA.
- Owner input needed: **yes**. OWNER INPUT NEEDED: FRA store URLs, the correct module count.

**H-09 · PQM, Realbex, DoshEats (+ FRA) · STRATEGY GAP**
- Problem: snapshot bars are incomplete, and no case gives a timeline, team size or scope.
- Evidence: Realbex and DoshEats snapshots show only Industry and Platforms (`work/realbex/index.html:129`, `work/dosheats/index.html:129`). PQM has no engagement period (`work/pqm-nstn/index.html:129`). FRA shows "Multi-year, ongoing" with no dates (`work/fire-recruitment-australia/index.html:129`).
- Why it matters: strategy §3 asks for "industry · platforms shipped · stack · engagement". Buyers use timeline and team size to judge fit.
- Fix: fill in the stack and dates. Consider adding "Team" and "Duration to v1" fields.
- Owner input needed: **yes**. OWNER INPUT NEEDED: stack, dates, team size and time to first launch per case.

**H-10 · FRA case · STRATEGY GAP**
- Problem: the flagship case is short of the strategy's target length.
- Evidence: about 565 words in `<main>`, including the CTA. Strategy §3: "FRA gets the longest treatment (~1,000 words)". The copy doc version is also about 600 words.
- Why it matters: this is the outreach anchor page for ICP 1.
- Fix: add a "How the engagement ran" section (phases, cadence, what launched first) and a client quote. The extra copy needs owner facts.
- Owner input needed: **yes**. OWNER INPUT NEEDED: launch sequence, years and phases, an FRA quote.

### Medium

**M-01 · Services ↔ case studies · STRATEGY GAP**
- Problem: internal linking is lopsided. Case studies never link back to the services used. AI and Team Aug link to no case. Realbex isn't linked from any service or solution page.
- Evidence: case CTAs go only to `/contact/` or the Training page (e.g. `work/realbex/index.html:207`). There are no case cards on `services/ai-development/` or `services/team-augmentation/`.
- Why it matters: strategy §1.6 says "Every service page ends with the call CTA plus one relevant case study link". Cross-links also help SEO.
- Fix: add a "Services used" line to each snapshot bar (e.g. FRA → Custom software · Mobile apps · UI/UX). Add Realbex as proof on Custom Software ("hard integrations") and T-Ranz on Team Aug.
- Owner input needed: no.

**M-02 · How We Work · MISSING ENTIRELY**
- Problem: the security and compliance posture is one paragraph, with no data-protection, hosting-region or certification detail.
- Evidence: `how-we-work/index.html:187` (one paragraph). There is no GDPR, DPA or data-residency mention anywhere.
- Why it matters: ICP 4 (UK schools, compliance) buys on this.
- Fix: add a short "Data protection" block covering DPA signing, data residency in the client's chosen region, the incident process, and any certifications.
- Owner input needed: **yes**. OWNER INPUT NEEDED: whether you sign DPAs, hold ISO 27001 or similar, your breach-notification practice.

**M-03 · How We Work · MISSING ENTIRELY**
- Problem: several buyer objections go unanswered: payment terms and milestones, warranty or bug-fix period, what "support SLAs" means, contract and IP-assignment mechanics, and Dhaka working hours relative to clients.
- Evidence: `how-we-work/index.html:155` "Monitoring, support SLAs, and a roadmap" (SLAs never defined). No payment or warranty copy on any page.
- Why it matters: the strategy's brief for How We Work is "answers the questions buyers are embarrassed to ask early".
- Fix: add an FAQ block to How We Work (FAQPage schema).
- Owner input needed: **yes**. OWNER INPUT NEEDED: payment schedule, warranty period, SLA tiers, contract template stance.

**M-04 · Home + nav · STRATEGY GAP**
- Problem: Insights goes off-site, and the teaser shows no posts.
- Evidence: `index.html:132` `href="https://blog.binary-fusion.com"`. `index.html:748` "optionally surface the 3 latest posts". Copy doc Home §10 asks for "three latest posts, titles + dates".
- Why it matters: a nav item that leaves the site with no preview weakens the "living company" signal and spends link equity elsewhere.
- Fix: hardcode three real post titles and dates, and decide the destination.
- Owner input needed: **yes**. OWNER INPUT NEEDED: blog destination and the three posts to feature.

**M-05 · Sitewide SEO · STRATEGY GAP**
- Problem: 16 of 17 pages share one OG image (FRA dashboard), so case links shared in Slack all look the same.
- Evidence: scripted check, 16× `og:image … fra-dashboard.jpg`, 1× `tranz-og.jpg`.
- Why it matters: strategy §4.7 asks for "Open Graph images per case study".
- Fix: one OG image per case study, made from its screenshot once those exist.
- Owner input needed: no (after C-02).

**M-06 · Home H1 · CONTENT WEAKNESS (SEO/accessibility)**
- Problem: the H1 contains no target keyword, and its `<br>` line breaks have no spaces, so extracted text reads "globalenterprises forgewhat's next."
- Evidence: `index.html:173` `Where global<br>enterprises forge<br>what's next.`. The rendered accessibility tree shows the joined words.
- Why it matters: search engines and screen readers get garbled words in the page's only H1.
- Fix: add a space before each `<br>`, and see H-01 for the keyword.
- Owner input needed: no.

**M-07 · Work hub · STRATEGY GAP**
- Problem: the page is thin and has no copy-doc source. It reuses Home's H2 and intro word for word.
- Evidence: `work/index.html:124` "Platforms with real operations inside them." (same as `index.html:374`). About 120 words of its own. `TODO.md:81`.
- Why it matters: it is a ranking target ("Case Studies — Binary Fusion"), and repeated copy weakens both pages.
- Fix: **SUGGESTED** H1: "Five live platforms, four countries." Add one line per card naming the country and the hardest problem solved, using copy-doc facts only.
- Owner input needed: no (confirm copy).

**M-08 · Sitewide · CONTENT WEAKNESS (consistency)**
- Problem: numbers and lists conflict between pages.
- Evidence: "12–24 weeks" (`services/custom-software-development/index.html:215`) vs "12–20 weeks" (`solutions/training-and-assessment-platforms/index.html:187`). Team Aug stack: "Laravel, Node.js, and Flutter" (`services/index.html:159`) vs "Laravel, Node.js, React, and Flutter" (`services/team-augmentation/index.html:132`). "every week" demo vs "every Friday" (`solutions/…:187`).
- Why it matters: small contradictions are what diligence-minded buyers notice.
- Fix: pick one timeline range and one stack list, and use them everywhere.
- Owner input needed: **yes** (which timeline range is accurate).

**M-09 · Home + How We Work · CONTENT WEAKNESS**
- Problem: the retention proof is framed in a way that undercuts the company's age.
- Evidence: `index.html:589` "Our first rental client went live in 2023". `how-we-work/index.html:155` "our first rental client, live since 2023". About says "our first clients are still our clients" (`about/index.html:137`) with no proof. The retention stat is missing (`index.html:591`).
- Why it matters: for a company founded in 2020, the longest proof point shown dates from 2023. Pillar 5 needs a 2020–21 client or a stat.
- Fix: add the retention stat or an earliest-client example.
- Owner input needed: **yes**. OWNER INPUT NEEDED: retention stat, or the longest-running client relationship you can name.

**M-10 · Contact · CONTENT WEAKNESS**
- Problem: the form omits fields that would qualify and measure leads, and there is no phone number.
- Evidence: `contact/index.html:139–147` (name, email, company, type, budget, message). Strategy §1.6 measures "which case study precedes conversion".
- Why it matters: a timeline field qualifies urgency, and "how did you hear" feeds the strategy's measurement plan. AU and US enterprise buyers often expect a local phone number.
- Fix: **SUGGESTED** optional fields: "When do you need it live?" (Within 3 months / 3–6 months / Later / Not sure) and "How did you hear about us?". Also restore the proposal turnaround days (`contact/index.html:163`).
- Owner input needed: **yes**. OWNER INPUT NEEDED: proposal turnaround days, phone numbers if you list them.

**M-11 · UI/UX + Mobile · CONTENT WEAKNESS**
- Problem: claims point at proof the page doesn't show.
- Evidence: `services/ui-ux-design/index.html:175` "Every screenshot on this website is our design work". `services/mobile-app-development/index.html:130` "…and keep their ratings." with no rating shown. DoshEats "live on the App Store" isn't linked (`work/dosheats/index.html:185`).
- Why it matters: the claims point at proof a visitor can't see or can't click.
- Fix: show the store rating and link, and confirm the design-authorship claim covers every screenshot used (e.g. the T-Ranz customer site).
- Owner input needed: **yes**. OWNER INPUT NEEDED: app ratings, DoshEats store URL, confirmation that Binary Fusion designed every screen shown.

**M-12 · TODO.md · BUILD DRIFT (tracking)**
- Problem: TODO.md misses open items and has stale entries.
- Missing: trusted-by logos and heading (`index.html:205`), "What we do" headline (`index.html:265`), FRA flagship headline (`index.html:440`), the Insights blurb (`index.html:748`), the Home H1 deviation from the copy doc, the "6 core course modules" stat (`index.html:445`), and the dead store links listed separately (`index.html:465`; currently folded into the FRA line).
- Stale: `TODO.md:99` "/work/t-ranz/ case study page not built yet" (it exists). `TODO.md:39` "tranz-dashboard.png — home hero (rear frame)" (the hero is now the 3D mark). `TODO.md:38` lists `fra-dashboard.png` as missing (a `.jpg` is live).
- Fix: update TODO.md.
- Owner input needed: no.

**M-13 · PQM naming · CONTENT WEAKNESS**
- Problem: "PQM for NSTN" appears on Home, the hub, Custom Software and the Training page without expansion. Only the case page spells it out.
- Evidence: `index.html:414` "View PQM for NSTN case study". `work/pqm-nstn/index.html:124` "Prevent Quality Mark · National Safeguarding Training Network".
- Why it matters: two unexplained acronyms on the flagship vertical's second proof point.
- Fix: **SUGGESTED** card text: "PQM — safeguarding training for UK schools (NSTN)".
- Owner input needed: no.

### Low

- **L-01 · Every page · BUILD DRIFT (SEO).** The footer column headings are `<h4>` straight after the page's last `<h2>`, which skips a level (e.g. `index.html:782`). Fix: use `<h2 class="…">` styled small, or a non-heading element. No owner input.
- **L-02 · Footer/About · CONTENT WEAKNESS.** The office label is "Atlanta, USA" (`index.html:815`) but the address is Roswell and About says "Roswell, Georgia" (`about/index.html:180`). Pick one label. No owner input.
- **L-03 · About · CONTENT WEAKNESS.** "Six years later" and "Six years in" (`about/index.html:126,137`) will go stale in 2027. **SUGGESTED:** "Since then, …". No owner input.
- **L-04 · Footer · CONTENT WEAKNESS.** The Work column says "T-Ranz" (`index.html:796`) but every other mention says "T-Ranz Rentals". No owner input.
- **L-05 · Home vs How We Work · CONTENT WEAKNESS.** The process strip has 4 steps (`index.html:619–655`) while How We Work has 5 phases (Launch is missing from the strip). This is in the copy doc too. Add Launch or say "from discovery to run". No owner input.
- **L-06 · PQM case · BUILD DRIFT.** The CTA adds "This is our home ground." (`work/pqm-nstn/index.html:205`), which isn't in the copy doc for PQM and duplicates FRA. No owner input.
- **L-07 · Realbex · CONTENT WEAKNESS.** "live at realbex.com" (`work/realbex/index.html:185`) isn't linked. Link it (Pillar 3). No owner input.
- **L-08 · SEO schema · STRATEGY GAP.** The Organization schema has no `sameAs` (Clutch, LinkedIn), and case studies have no Article/CreativeWork schema. No social links exist anywhere, though strategy §2.3 lists them for the footer. OWNER INPUT NEEDED: LinkedIn and other profile URLs.
- **L-09 · Titles · CONTENT WEAKNESS.** The Team Aug and case-study titles drop the brand ("Team Augmentation — Senior Developers"). They match the copy doc, so this is a copy-doc decision. No owner input.
- **L-10 · 404 · BUILD DRIFT.** The 404 copy isn't in the copy doc (`404.html:115`). Confirm it. No owner input.

---

## 4. Missing-content list (priority order)

1. Working contact form backend, auto-reply and a booking calendar link (C-01).
2. Privacy Policy page, footer link and form consent line; Terms (C-04).
3. Seven real product screenshots plus a T-Ranz admin hero (C-02).
4. One outcome metric per case study (C-03).
5. Two or three more client testimonials with attribution, plus the Clutch review count (H-02).
6. Founder photo, full name and a team/leadership block with certification count (H-07).
7. Named own product(s) with a link (H-03).
8. Snapshot-bar fills: stack, dates, team size for all five cases (H-09).
9. AI proof: one shipped AI feature, or reframed copy (H-06).
10. "Data protection" block on How We Work (M-02).
11. How We Work FAQ: payment terms, warranty, SLA tiers (M-03).
12. Three featured Insights posts on Home (M-04).
13. Per-case OG images (M-05).
14. Work hub intro copy (M-07).
15. Social profile links and `sameAs` (L-08).
16. Later (strategy §1.1): a second vertical page for booking and operations platforms, anchored by T-Ranz.

---

## 5. Owner questions

**Proof and numbers**
1. FRA: candidates trained, app store rating, success or completion figure, engagement start date, correct module count (6 or 7), App Store and Google Play URLs.
2. T-Ranz: bookings processed or admin hours saved. Can the admin dashboard, vehicles table and report builder be published?
3. PQM/NSTN: engagement dates, schools onboarded, learners certified, a screenshot, and confirmation of the stack (Next.js, NestJS, PostgreSQL, Stripe).
4. Realbex: stack, dates, usage metric, screenshot.
5. DoshEats: stack, dates, order volume or restaurant count, App Store URL, screenshot.
6. A retention stat, or your longest-running client relationship (since 2020–21?).
7. The total number of products shipped since 2020 (strategy launch checklist).

**Permissions**
8. Written permission to name and show screenshots for all five clients.
9. Permission for each of the 11 marquee logos, and what was built for Driveways, Aargon, dAtoComm, Yum2Go and Pediatric.
10. More Clutch quotes you can publish, ideally with the reviewer's name and title.

**Commercial decisions**
11. Confirm or remove: $10k–$40k / $40k–$150k+ (custom), $12k–$35k / $35k–$100k+ (mobile), $25k–$40k (training), the "from $10,000" anchor.
12. Team Aug: two-week paid trial terms, the "no-questions exit", the four-hour overlap guarantee, the buyout policy.
13. Which first-release timeline is accurate: 12–20 or 12–24 weeks?
14. Proposal turnaround in business days.
15. Payment schedule, warranty or bug-fix period, SLA tiers.
16. Contact form budget bands: do they match what you'll accept?

**Company and people**
17. Founder full name and photo; team names, roles and photos you're comfortable publishing.
18. How many engineers hold Laravel and AWS certifications, and do you have verification links?
19. Your own SaaS product names and URLs.
20. UK office: is there one to list?
21. Phone numbers per office, if you want to list them.
22. Security: do you sign DPAs, and do you hold any certifications (ISO 27001, Cyber Essentials)? Where do you usually host client data?
23. Any shipped AI feature (client or own product) you can describe?

**Links and destinations**
24. The real Clutch profile URL and current review count.
25. Insights destination (blog subdomain or `/insights`) and the three posts to feature.
26. LinkedIn and other social profile URLs.
27. Form backend and booking tool.
28. Home hero: keep "Where global enterprises forge what's next." with no subline, or restore the copy-doc H1 or subline (H-01)?

**Off-site (strategy §1.3)**
29. Clutch listing: raise the minimum project, and change or remove the "$25–49/hr" band. Start the review push to 8+.

---

## 6. Quick wins (under 30 minutes, no owner input)

> **Status 15 Dec 2026: all 13 applied.** Also fixed: the Home "What we build" flagship card was showing a `fra-dashboard.png` placeholder (missed above). It now uses the real `fra-dashboard.jpg`. Stylesheet bumped to `?v=9`.
>
> **Also done since:** M-07 (Work hub H1, lead and country labels — wording to confirm), L-08 (Article schema on all five case studies; `sameAs` still waits on profile URLs), L-05 (Home strip keeps 4 steps per the copy doc and the 4-column grid limit; intro and CTA now point to the five phases).

1. Add a space before each `<br>` in the Home H1 (`index.html:173`) so the text reads correctly to crawlers and screen readers (M-06).
2. Hide the 7 placeholder `<figure>`s and their captions until real files exist, so no filename labels show (C-02, interim).
3. Remove or hide the two `href="#"` store buttons on Home until the URLs arrive (`index.html:457,461`) (H-08).
4. Link "realbex.com" in the Realbex outcome (L-07).
5. Standardize "T-Ranz Rentals" in the footer Work column on every page (L-04).
6. Standardize the US office label ("Roswell, GA, USA") in the footer and About (L-02).
7. Replace "Six years later / Six years in" with date-proof wording (L-03).
8. Remove the extra "This is our home ground." line from the PQM CTA (L-06).
9. Add a "Services used" line to each case-study snapshot bar, with links to the matching service pages (M-01).
10. Add a Realbex case card to Custom Software, and a T-Ranz or FRA card to Team Augmentation (M-01).
11. Expand "PQM for NSTN" on cards (M-13).
12. Update TODO.md: add the missing items and delete the stale ones (M-12).
13. Change the footer `<h4>` column headings so they don't skip heading levels (L-01).
