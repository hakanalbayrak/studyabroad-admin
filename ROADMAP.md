# Roadmap

## Roadmap v2 (2026-12-04): to the next level

Merged from the earlier priorities (2026-10-09), TODO.md, and the UI/UX review of 2026-12-04 (`docs/UIUX_REVIEW.md`, item numbers C-n refer to it). Order inside a phase is the order of work. "Owner" marks what needs the owner; everything else can be built in a Claude session.

**North star:** a Turkish student or parent finds the right programme in Turkish, trusts the people behind the site, and applies or leaves a contact in one sitting. Today the visual layer is good; search, data presentation and trust hold applications back.

### Phase 0: prove the money path (this week)
1. **Owner:** one real application end to end (shortcut and funnel, on a phone), transcript upload, admin Applications and Doc Review, one real email per template. Still the only path that earns money and still untested since the 2026-10-09 restyle.
2. Analytics with funnel events (search, filter, card apply click, form start, submit, lead), privacy-friendly and self-hosted (C-20). Without it nothing below can be measured.
3. One-hour fixes: home hero search goes to `/programs?q=` (C-2); "undefined" in guide articles (C-14); UK/Ireland label (C-13); English titles on login/register (C-17); real 404 for missing universities (C-8); `/test.html` redirect.
4. **Owner (hosting):** allow GPTBot, ClaudeBot, PerplexityBot in the cPanel WAF; they get 403 although robots.txt and llms.txt invite them (C-3).

### Phase 1: findability and trust (2 to 3 weeks)
5. Turkish search: TR to EN subject synonyms, search in `field`, typo tolerance, zero-result suggestions (C-1).
6. Trust pack (C-6): one server-side source for the three headline stats; company block with legal name, address, phone, WhatsApp (**Owner** supplies); KVKK notice next to every submit (**Owner**: text from counsel); "what happens after you apply" box; advisor faces (**Owner** supplies).
7. Fees you can compare: normalised fee column for filter and sort, rounded display, one currency on every budget control (C-5). Keep filling the 6,838 empty fees (admin Fee Gaps, `docs/FEE_GAPS.md`).
8. Turkish card facts: duration, intake, language, country through i18n; requirement summaries from Turkish templates (C-4). Curate the field filter into 10 to 12 Turkish groups (C-9).
9. Application form: 4 required fields then submit, optional profile after; level-aware test questions; inline validation; autocomplete (C-12).
10. Match results get "Başvur", "Listemi e-postama gönder", "Kaydet" (C-7). English test asks for the e-mail at the result step (C-21).
11. University page: sticky phone bar "Başvur / Soru sor", facts strip from programme data, Turkish meta description (C-10, C-11, C-28). The sourced "Neden bu okul?" section (school highlights, live since 2026-12-04) continues until all 477 degree institutions are covered.

### Phase 2: the missing middle of the funnel (1 to 2 months)
12. Save / shortlist on programme and university cards, synced to the portal's existing "Kaydedilenler" (C-7).
13. Programme detail pages with slugs: fees, Turkish requirements, intake, apply CTA, related programmes; about 40k indexable pages (bet 1). University slugs alongside.
14. Programme comparison (2 to 4 side by side) with a shareable link; parent summary page per shortlist with yearly total in TRY (bets 2 and 9).
15. Persistent personal matching: saved wizard profile, "Uygun / Kısmen uygun" badge on every card, prefilled application (bet 3).
16. **Payments** for application / pre-acceptance fees. **Owner:** provider decision first.
17. Performance hygiene: server-render the first 24 cards, featured-only universities endpoint, Cache-Control via `.htaccess`, per-language i18n bundle, 44 px tap targets (C-16, C-18, C-19).

### Phase 3: content and scale (ongoing)
18. Turkish content engine: country guides, cost of living, scholarship lists, admission guides for the top 50 schools from the existing guide system; per-programme guide pages for NL/BE; Boswell-Beta guide; the other 21 German schools (bet 5).
19. Social proof: placed-student stories with consent, partner badges, response-time promise, reviews (bet 4). **Owner** supplies material.
20. **AI data agent** (Epic 8 part 2) so fees, deadlines and requirements stay current without manual passes. **Owner:** partner-school list first.
21. Turkish-first data layer (`*_tr` columns or a translation cache), real EN URLs with hreflang only if the English audience matters (bet 6).
22. Staff console: modular admin with server-side search, lead pipeline with response timers, Turkish UI, HttpOnly cookie sessions instead of tokens in localStorage (C-31, C-32, bet 8).
23. Data completeness backlog: logos (about 158 missing) and websites (21), Imperial/UCL and UK pathway-partner imports, official-page links for about 19,000 programmes, STEM weak spots, Twente Pathway last intake, Shorelight Turkey rules, Constructor fees (**Owner**), Maastricht AP Calculus (**Owner**), Pathway category merge (**Owner** decision).

### What we deliberately do not do now
- WordPress integration (dropped 2026-10-09).
- Scraping personal LinkedIn profiles for career data: login-walled, against its terms, and personal data. Career paths come from institutional reports and official statistics, without names.
- Bypassing CAPTCHAs or bot protection on school sites; blocked pages go to a human or stay empty.

## Priorities (decided 2026-10-09, superseded by Roadmap v2 above)

1. **Verify the money path** (do next): submit one test application end to end (shortcut and funnel mode, including a phone), confirm it shows correctly in the admin Applications and Doc Review sections, upload a transcript from a phone, send one real email of each restyled template, and open/edit one entity in the admin panel. The apply form, admin panel and emails were all restyled on 2026-10-09, and this is the only path that earns money.
2. **Finish checking everything, then build the AI data agent** (Epic 8 part 2): partner-school list from the owner first; the review queue already exists.
3. **Payments** for application / pre-acceptance fees: provider still undecided; needs an owner decision before any work.
4. **Real affiliate links** (reminder, not now): when IELTS / TOEFL / Duolingo / PTE / Cambridge affiliate accounts exist, paste the links into admin > Affiliate Links (no deploy needed).
5. Data completeness (low): official-page links for the remaining ~19,000 programs (only admins and counselors see them), UK pathway-partner university import (Huddersfield done, Durham partial, others pending), Imperial/UCL import, Warwick placement rows and King's iBSc decisions.
6. Blog posts: owner will commission; write them as Markdown in `content/blog/` (cheapest way to publish).
- Dropped: WordPress integration (the blog runs in the app; WordPress would not reduce effort or tokens).

## 2026-10-09: Campus Pop redesign (design system, speed, agent-friendly)

Chosen look: option D "Campus Pop" (cream canvas, ink outlines, cobalt brand, sun-yellow actions, Unbounded + Rubik). Full rules in `DESIGN.md`. Delivered:
- **Design system** in `public/css/site.css`; nav and footer are now server-rendered by `utils/chrome.js` (no JS needed, no layout shift), with skip link, aria-current and a mobile menu.
- **Speed**: fonts self-hosted and subsetted (Turkish letters included, ~93 KB total), Bootstrap CSS/JS self-hosted in `public/vendor/`, Bootstrap Icons trimmed from ~230 KB to 18 KB, font preload, long-lived caching for fonts/images, 5-minute HTML cache. The Cesium orbit iframe was removed from the home hero (the full-screen 3D `/orbit` view is unchanged).
- **Programs page bug fixed**: it only ever loaded the first 10,000 of 23,000+ programs (alphabetical by university). New server-side `GET /api/public/programs/search` (filters, sort, pagination, 24 per page); filters are mirrored in the URL; eligibility check runs over up to 2,500 server-filtered rows.
- **University pages**: grouped by degree, "show more" paging (Sheffield went from 29,000 px to about 3,800 px tall), CollegeOrUniversity JSON-LD.
- **Blog system**: Markdown files in `content/blog/` (see `_TEMPLATE.md`), server-rendered index/posts, TOC, takeaways, FAQ, callouts, related posts, RSS (`/blog/feed.xml`), BlogPosting/BreadcrumbList/FAQPage JSON-LD.
- **Agent/SEO**: dynamic `/sitemap.xml` (static pages, posts, every university), `/llms.txt`, robots.txt allowing AI crawlers, WebSite SearchAction + Organization JSON-LD on home.
- **Emails and PDFs** restyled (`utils/emailBrand.js`, `utils/pdfgen.js`).
- Design skills and reference design systems used for this redesign were removed again (2026-10-09) to cut per-session token use; `DESIGN.md` holds the rules.
- 2026-10-09 (later): admin panel (`public/css/admin.css`, mobile drawer), student portal, affiliate dashboard and the `/orbit` overlays are restyled in Campus Pop. The shared nav button shows the signed-in user's name and links to their dashboard.
- Pending data work: the partial UK pathway-partner university import (Huddersfield 183 programs; Durham 6, Queen's Belfast and UEA empty but active) and the Warwick placement-row question; see conversation notes.

## ⚡ Pending — needs action (as of 2026-07-15)

### 1. DB Migration ✅ DONE (2026-07-15)
All 14 new columns confirmed present in `programs` table.

### 2. SMTP config ✅ DONE
Production `.env` has `SMTP_HOST=smtp.resend.com` — app sends via Resend, not
a cPanel mailbox. Superseded the original cPanel-mailbox plan.

### 3. Email deliverability — Resend domain verification ✅ DONE (2026-08-28)
SMTP relay: Resend (smtp.resend.com), MAIL_FROM: info@paneledu.com ✅
DMARC record: live ✅, `rua` now points to info@paneledu.com (moved 2026-08-28,
was hkn3958@gmail.com — stopped daily aggregate reports landing in personal inbox)
DKIM: paneledu.com shows "Verified" in Resend dashboard ✅
All outgoing mail now carries Resend's DKIM signature → inbox, not spam.

### 4. Google Maps API key ✅ DONE (2026-07-21)
File: `public/orbit/index.html` → `const GOOGLE_MAPS_KEY = '...'`
New key added, website restrictions (paneledu.com/*, *.paneledu.com/*,
studyabroad.kampanya.website/*) confirmed in Google Cloud Console.

---

## Done
- **Removed Finland from the catalog** (2026-09-25) — 8 entities, 144
  programs soft-deactivated (`status='inactive'`, reversible), per
  direction. Down to 17 countries, 22,897 active programs, 326 unis.
- **TR/EN language-consistency audit + fixes** (2026-09-25) — full pass
  over every public page against `public/js/i18n.js`. Fixed: the
  eligibility wizard (`match.html`) showing hardcoded English sub-labels
  and raw English `program_types.name` DB values inside Turkish copy;
  `apply.html` missing 15 dictionary keys that froze the whole Identity
  Info + document-upload screen in Turkish regardless of language, plus
  several unwired funnel-step headings/alerts; `test.html`'s CEFR result
  screen always showing Turkish explanations even after an English-mode
  test; `acceptance.html`'s congrats sentence not using an already-
  translated key; `university.html` printing the raw English type name
  with no translation at all; smaller fixes on `index.html`, `login.html`,
  `register.html`, `portal/index.html`. Added a shared
  `window.i18n.typeLabel()` helper (`m.type.*` keys) so program-type names
  translate consistently everywhere instead of each page reinventing it.
  **Follow-up also done (2026-09-25)**: `programs.html`'s eligibility side
  panel (was entirely English-only regardless of page language — the
  inverse bug) and `about.html`'s full body (mission, values, services,
  affiliate disclosure, company info, contact form) are now fully
  localized, including fixing several existing dictionary entries whose
  stored TR text no longer matched the live page copy. `eligibility.js`
  (the shared match engine) also got a soft `window.t()` hook so its
  criterion labels translate too. Verified: every `data-i18n*`/`t()`/`T()`
  key used anywhere in `public/` now resolves in both `T.tr` and `T.en`
  (595 keys each, no duplicates, no orphans).
- Homepage redesign — search-first, featured cards, paginated results
- Admin UX — save button at top, entity search bar, go-to-top button
- University comparison — side-by-side modal
- Multi-role accounts — admin / affiliate / enduser with JWT (`role VARCHAR(50)`, extensible)
- Affiliate portal + referral tracking (`?ref=CODE`)
- Student portal — saved universities + my inquiries
- Email notifications (SMTP via nodemailer) on new leads
- Lead reply from admin panel with threaded reply history
- Passwordless OTP email sign-in for end users
- Pruned catalog to 5 focus countries — Spain, Netherlands, United Kingdom,
  Germany, Hungary (`scripts/2026-08-09-prune-countries.sql`, soft-deactivated
  via `entities.status='inactive'`, reversible) (2026-08-11)
- Bulk-imported user-supplied catalog export via `/api/bulk/csv-import`
  (2026-09-25): 70 new universities, 70 new locations, 20,865 programs
  across 15 countries (AU, AT, BE, CA, CY, FR, DE, HU, IE, MT, NL, ES, UAE,
  UK, US), all credential levels (Bachelor's/Master's/Diploma/Grad
  Cert/Foundation-Pathway-IYO incl. pre-master/etc.), 0 errors. Credential
  levels now map onto the pre-seeded `program_types` instead of creating
  duplicates (`routes/csvImport.js`). **Note**: this pulls in universities
  from several countries outside the earlier 5-country focus pruning above
  — all created with `status='active'` and live in search. Confirmed
  intentional: the country focus has widened beyond the original 5.
- **Fixed `/programs` filters (2026-09-25)** — root cause: an earlier,
  unlogged bulk import (2026-06-14, 17,829 programs) had created
  `program_types` rows named after raw CSV credential-level strings, all
  silently defaulted to `category='undergraduate'` (no explicit category on
  insert, non-strict MySQL) — this is why the category filter only ever
  showed "undergraduate" and the type-chip row showed confusing duplicates
  (e.g. both "Bachelor Programs" and "Bachelor's Degree"). The 2026-09-25
  CSV import then duplicated most of the same programs under the correctly
  mapped types. One-off cleanup (`routes/catalogCleanup.js`, run once via
  admin API then removed): deduped 15,536 duplicate programs, remapped
  2,149 non-duplicate survivors onto the canonical types, fixed all 7
  affected `program_types.category` values, deleted the 6 now-empty broken
  type rows, reactivated 178 entities that were stuck `status='inactive'`
  from an earlier country-focus prune while still holding active programs,
  and removed **Work & Study** programs entirely (per direction) — also
  skipped going forward in `routes/csvImport.js`. Verified live:
  `/api/public/filter-options` now returns 18 countries, 8 clean program
  types, all 4 correct categories, 23,041 active programs across 334
  universities.
  **Known separate gap, not fixed here**: `programs.field` (discipline tag,
  used for the field-of-study filter chips) is NULL on effectively the
  entire catalog — the "fields" filter has been empty since before this
  session, not something today's import caused. Needs its own pass
  (backfill from the CSV's `Domain` column or similar) if wanted.
- **`programs.field` gap above — fixed (2026-09-26)**: the CSV's "Domain"
  column turned out to be the program's academic subject area (e.g.
  "Business & Economics, Analytics"), not a website domain (an assumption
  briefly and incorrectly acted on — see next bullet). `routes/csvImport.js`
  now writes it straight to `programs.field`; one-off backfill applied it to
  all 23,038 already-imported programs (90 distinct subject areas). The
  "Alan / Fakülte" filter on `/programs` is now populated for the first time.
- **New: per-program source page link (2026-09-26)** — added
  `programs.source_url`: a direct link to that exact program's page on the
  university's own website, editable per-program in the admin panel
  ("Program Page URL" field) and shown as a "view on university website"
  button on both `/programs` cards and university detail pages (falls back
  to the university's own `website_url` if no program-specific link is set
  yet). Piloted end-to-end on Bentley University's 5 programs (real links
  found via search, saved through the API, confirmed live on
  `/api/public/programs?entity_id=353`) — https://paneledu.com/university?id=353
  to check. **Not yet done**: the other ~23,000 imported programs have no
  `source_url` — the CSV export never contained one, so there's no bulk
  shortcut; it has to be found per program (or per university, for
  programs whose page can be found from the university's own listing).
  Scaling this up needs a decision on approach (manual admin entry over
  time vs. a larger automated research pass) — flagged for the user rather
  than run at full scale unattended.
  (Aside, discovered while investigating: an earlier attempt at
  backfilling `entities.website_url` from that same "Domain" column wrote
  garbage into 333 entities' `website_url` before the mix-up was caught;
  rolled back the same session, confirmed no lasting effect.)
- **Investigated the 4 active universities with zero programs** (2026-09-26,
  raised by user re: whether the uploaded Excel is complete):
  - **Alliant International University** — is in the source Excel, but its
    only row is credential level "Work & Study", which the importer skips
    per earlier direction to drop Work & Study programs entirely. Working
    as intended; entity is just an empty shell as a result.
  - **European School of Economics - London** — same story: all 15 of its
    Excel rows are "Work & Study", correctly all skipped.
  - **Constructor University** (id 2, pre-dates this session, 0 programs) —
    turned out to be a **duplicate entity**: the Excel has it as
    "Constructor (Jacobs) University, Bremen" (id 47, 26 programs, already
    live) — confirmed by the user to be the same school under an old name.
    Deactivated the empty id-2 duplicate (`status='inactive'`, reversible)
    and renamed id 47 to the school's current name, "Constructor
    University", for consistency.
  - **Tilburg University** (id 3, pre-dates this session) — genuinely
    absent from the Excel, no name variant found either. Confirmed to the
    user rather than guessed at. Per the user's request, manually researched
    and added its full-time English-taught programs directly from
    tilburguniversity.edu (search-indexed pages, since the site blocks
    direct fetches): **11 Bachelor's + 14 Master's = 25 programs**, each
    with a verified `source_url` to its real official program page. This is
    a solid subset, not Tilburg's entire English-taught catalog (~14
    Bachelor's + 50+ Master's exist in total) — picked the ones confirmable
    with a real, checkable link rather than guessing at the rest. Live:
    `/api/public/programs?entity_id=3` → 25 programs,
    https://paneledu.com/university?id=3 to check.
  - Piloted a second, smaller batch of source_url lookups (CY Tech, KEYCE
    Business School) to test how well this scales beyond well-known
    universities like Bentley: search results for smaller/private schools
    are dominated by third-party aggregators (Mastersportal, educations.com,
    MSM Unify) rather than the school's own site, and even once an official
    domain is found, individual guessed URLs can 404 — one candidate had to
    be discarded after fetch-verification failed. Only saved links verified
    by actually fetching the page (1 of 3 CY Tech programs; the 3 KEYCE
    ones were left unset rather than saving an unverified guess). Confirms
    full-catalog coverage needs either per-link verification (slow) or
    accepting lower confidence for smaller institutions — still awaiting
    direction from the user on which trade-off to take before scaling up.
- **source_url rollout, batch 2 — big/known universities first** (2026-09-27,
  per user direction): for large catalogs (dozens–hundreds of programs per
  university), verifying one specific deep link per program isn't practical
  at reasonable speed, so used a tiered approach:
  - Set `entities.website_url` (verified official domain) for the 19 active
    universities that carry a QS rank — Adelaide, Alberta, UCD, Arizona
    State, Nottingham Trent, Aberdeen, Charles University, Sussex,
    Tasmania, Bangor, Ajman, CQUniversity, Anglia Ruskin University,
    Charles Darwin, American University, Szeged, Oregon State, Australian
    Catholic University — instantly gives every one of their ~2,900
    combined programs a working fallback link (already live via the
    existing UI fallback logic, no further deploy needed).
  - For the smallest of these (**Anglia Ruskin University College** — an
    ARU foundation/pathway partner, real official domain turned out to be
    **arucollege.com**, not aru.ac.uk), went further and set a verified
    per-subject `source_url` on all 23 programs (11 subject pathways ×
    Foundation/First-Year-Degree, e.g. `/undergraduate/law-and-policing/`).
  - Remaining 18 ranked universities (32 to 485 programs each) still only
    have the entity-level fallback link, not per-program deep links — full
    per-program coverage for these would take substantially longer.
  - User asked about offloading this to their own Google AI Plus + a VPS
    agent to save this session's tokens. Checked feasibility: got a Gemini
    API key from the user, confirmed plain generateContent calls work, but
    the Google Search grounding tool (needed for real, non-hallucinated
    URLs) hit `RESOURCE_EXHAUSTED` immediately — grounding needs billing
    enabled on the linked Google Cloud project, separate from the AI Plus
    consumer subscription. User chose not to set up billing; continuing
    the lookups in this session instead with the built-in web search tool.
  - **Charles University** (32 programs, id 183) — went ahead and did full
    per-program `source_url` despite the size, since its 32 programs split
    cleanly across ~9 distinct faculties, each with its own domain (e.g.
    `lf1.cuni.cz`, `mff.cuni.cz`, `fsv.cuni.cz`, `pedf.cuni.cz`,
    `ftvs.cuni.cz`, `ujop.cuni.cz` for the Poděbrady FAST/MedFAST pathway
    programs). All 32 verified via search-indexed official pages, several
    exact per-program pages found (e.g. Computer Science, Economics and
    Finance, History and Area Studies), others linked to the right
    faculty's programme listing page where no single-program page could be
    confirmed. Live: `/api/public/programs?entity_id=183`.
  - **Ajman University** (39 programs, id 264) — single domain (ajman.ac.ae)
    but several different URL path conventions per college (a shared
    `academics/academic-programs-majors/programs/<slug>` catalog path for
    most majors, plus separate `medicine/`, `dentistry/`, `pharmacy/`,
    `engineering/`, `cba/`, `cad/` college-specific paths). Verified 38 of
    39 by actually fetching each candidate page (not just trusting a
    guessed slug — one candidate slug pattern was wrong and had to be
    re-searched, confirming this is worth doing per program). Left
    "Master in Digital Sociology" without a link — no official page found
    for it under any of the tried paths. Live:
    `/api/public/programs?entity_id=264`.
  - **University of Tasmania** (43 programs, id 296) — course pages here are
    keyed by internal course code (e.g. `p3h`, `b3a`, `24v1`), not a
    guessable name slug, so per-program search was unavoidable. Confirmed
    40 of 43 exact course pages (including all 4 joint Maritime Engineering
    variants — standalone, plus partner-university versions with AUT, ECU
    and Flinders). Left 3 unset (Bachelor of Applied Science in Marine
    Engineering, Bachelor of Music ± Honours) — no matching official page
    turned up under any query tried. Live:
    `/api/public/programs?entity_id=296`.
  - **University of Szeged** (57 programs, id 171) — unlike the last two,
    `u-szeged.hu` didn't block automated fetches, so its two central
    listing pages (`/english/bachelor-programmes`,
    `/english/master-programmes`) could just be read directly and gave
    exact links for almost everything in 2 requests instead of dozens of
    searches. Covered all 57, including the Béla Bartók Faculty of Arts'
    two prep courses (on its own `music.u-szeged.hu` subdomain) and the Law
    Faculty's "Gateway" pathway. Live: `/api/public/programs?entity_id=171`.
  - **Central Queensland University (CQUniversity)** (64 programs, id 204) —
    100% coverage. Course codes here (e.g. `cl86`, `700080`) came up
    reliably in search snippets without needing fetch verification, so this
    went faster than Tasmania despite being a bigger catalog. Live:
    `/api/public/programs?entity_id=204`.
  - **University of Alberta** (69 programs, id 239) — 59 of 69 confirmed
    (`ualberta.ca/en/undergraduate-programs/<degree-major-slug>.html`
    pattern, consistent across Business, ALES/Agriculture, Arts and
    Science faculties). Left 10 unset (Ancient and Medieval Studies,
    Chemical and Physical Sciences, Creativity and Culture, Environmental
    Economics and Policy, History, History of Art/Design/Visual Culture,
    Human Geography, Nutrition & Food Science General Program, Performance
    Based Pedagogy, Women's and Gender Studies) — no confirmed dedicated
    page found for these within a reasonable search budget. Live:
    `/api/public/programs?entity_id=239`.

  - **American University** (93 programs, id 107) — 100% coverage. Its
    central `/cas/advising/degrees.cfm` page listed almost every College of
    Arts & Sciences major with a direct link in one fetch; the other
    schools (Kogod Business, SIS, SPA, School of Communication, School of
    Education) needed individual searches. A handful of majors that are
    really specializations within one degree (e.g. Kogod's Management,
    Marketing, International Business) don't have their own page, so those
    point to the school's shared majors-list page instead of a dead-end
    guess. Live: `/api/public/programs?entity_id=107`.

  - **Charles Darwin University** (120 programs, id 198) — 109 of 120
    confirmed (`cdu.edu.au/study/course/<name>-<code>` pattern, code not
    guessable so needed per-program search, but many DB rows are really
    majors/specialisations within one course code — e.g. all 9 "Bachelor
    of Business - X" rows and all 4 "Bachelor of Environmental Science -
    X" rows share their base course's single page). Left 11 unset
    (Associate Degree of Exercise and Sport Science, Bachelor of Digital
    Enterprise, Bachelor of Education Secondary, Bachelor of Health
    Science/Master of Physiotherapy, Bachelor of Medical Laboratory
    Science Honours, Graduate Diploma of Indigenous Policy Development,
    Graduate Diploma of Specialist Education, Master of Arts, Master of
    Education, Master of Nutrition, Master of Pharmacy) — no confirmed
    page found. Live: `/api/public/programs?entity_id=198`.

  - **Australian Catholic University** (126 programs, id 282) — 84 of 126
    (67%). ACU's `acu.edu.au/course/<slug>` URLs are name-derived rather
    than opaque codes (e.g. "bachelor-of-nursing", double degrees as
    "bachelor-of-Xbachelor-of-Y" concatenated with no separator), and this
    held reliably across ~40 verified cases — but the site inconsistently
    indexes some pages with underscores instead of dashes, with no way to
    fetch-verify a guess here (site blocks automated fetches). To stay
    consistent with not saving unverified links, only rows with an actual
    search hit for that exact program got a `source_url`; plausible-but-
    unseen slugs (many similar dual-degree combos, a few standalone majors
    like Bachelor of Occupational Therapy, Bachelor of Creative Arts) were
    left unset rather than pattern-guessed. Live:
    `/api/public/programs?entity_id=282`.

  - **Anglia Ruskin University** (147 programs, id 86) — 115 of 147 (78%).
    `aru.ac.uk` doesn't block automated fetches and its course-search
    results page paginates through the *entire* catalogue (~22 pages),
    each with real names + URLs, so this was read directly rather than
    searched — much faster than a per-program search would have been for
    a catalogue this size. Left 32 unset where the DB's program name
    didn't clearly match anything in the harvested list (mostly narrower
    "Business with X" majors and a few others not offered as their own
    named course). Live: `/api/public/programs?entity_id=86`.

  **Status after this batch**: 11 universities now have real per-program
  links (ARU College, Charles University, Ajman, Tasmania, Szeged, CQU,
  Alberta, American University, Charles Darwin, ACU, Anglia Ruskin
  University ≈ 751 programs), all 19 QS-ranked universities have at least
  an entity-level fallback link. 8 large ranked universities remain
  untouched at the per-program level (Oregon State, Adelaide, UCD, Bangor,
  Sussex, Nottingham Trent, Aberdeen, Arizona State) — these range 162 to
  485 programs each, so covering all of them
  the same way is a multi-session effort, continuing incrementally.

  - **Oregon State University** (162 programs, id 97) — 147 of 162 (91%).
    This catalog turned out to be INTO OSU's pathway-provider listing, not
    a plain OSU export: every Bachelor's row carries an "-International
    Direct" suffix (INTO's direct-entry admission route into a normal OSU
    major), plus 32 rows that are literally INTO's own "Graduate Pathway
    in X" / "Undergraduate Transfer Program - X" tracks (not separate OSU
    degrees at all). Linked the real majors to their actual OSU catalog
    page at `catalog.oregonstate.edu` (the degree itself, not the INTO
    admission route) and pointed all 32 INTO-specific pathway/transfer
    rows at `intoosu.oregonstate.edu/programs`, the one real page that
    describes them. Left 15 unset (Design and Innovation Management,
    Ecampus Business Information Systems, Environmental Sciences,
    General Engineering, German, Management, Radiation Health Physics,
    Speech Communication, Women Gender and Sexuality Studies, Wood
    Innovation for Sustainability, Zoology) — existence confirmed via
    search but no exact catalog page URL surfaced. Live:
    `/api/public/programs?entity_id=97`.

  **Status after this batch**: 12 universities now have real per-program
  links (ARU College, Charles University, Ajman, Tasmania, Szeged, CQU,
  Alberta, American University, Charles Darwin, ACU, Anglia Ruskin
  University, Oregon State ≈ 898 programs), all 19 QS-ranked universities
  have at least an entity-level fallback link. 7 large ranked universities
  remain untouched at the per-program level (Adelaide, UCD, Bangor,
  Sussex, Nottingham Trent, Aberdeen, Arizona State) — these range 205 to
  485 programs each, so covering all of them is a multi-session effort,
  - **University of Adelaide** (205 programs, id 284): 123 saved (60%),
    settled here after several rounds. Adelaide's `degree-finder` uses
    opaque codes (e.g. `bada_bapda.html`) with no derivable pattern, and —
    worth flagging — the University of Adelaide merged with University of
    South Australia into "Adelaide University" on 31 March 2026; confirmed
    the old `adelaide.edu.au` domain and `/degree-finder/` URLs are still
    live under the merged entity. Also discovered a second, newer catalog
    at `adelaide.edu.au/study/degrees/<name-slug>/` from the post-merger
    site — cleaner and name-derived, but several programs were renamed in
    the merger (e.g. old "Bachelor of Criminology" → new "Bachelor of
    Criminology and Criminal Justice"), so it's only used where a clear
    match to our catalog's existing (pre-merger) program name was
    confirmed, not assumed. Remaining ~80 unset mostly need more targeted
    per-program searches than the ones tried so far turned up. Live:
    `/api/public/programs?entity_id=284`.

  - **University College Dublin** (238 programs, id 226) — 100% coverage,
    fastest of any large university this session. Every UCD program name
    in our catalog already carries UCD's own official programme code in
    parentheses at the end (e.g. "... (BSS3)", "MSc Finance FT (B269)"),
    and confirmed via search that `ucd.ie/courses/<code lowercased>` is
    UCD's own stable course-page URL keyed on that exact code (their
    admissions/CAO systems use the same codes as primary identifiers) —
    so instead of searching per program, extracted the code straight from
    each DB row's own name and built the URL directly, verified against
    a handful of codes via search before trusting the rest. Note: UCD also
    has prettier name-based aliases for some courses (e.g.
    `ucd.ie/courses/msc-behavioural-neuroscience`) that coexist with the
    code-based ones — used the code-based form throughout since it's the
    one guaranteed to exist for every program, not just the marketed few.
    Live: `/api/public/programs?entity_id=226`.

  - **Bangor University** (256 programs, id 60) — 210/256 overall (82%):
    Masters 90/96 (94%), Bachelor's 120/160 (75%). Two distinct methods per
    level since Bangor uses two different URL schemes:
    - *Masters*: direct slugify + fetch-verify loop against
      `bangor.ac.uk/courses/postgraduate-taught/<slug>`, retrying 301s
      (follow `Location`) and transient 403s with backoff; final 6 holdouts
      left unset rather than guessed.
    - *Bachelor's*: UCAS codes aren't embedded in our DB names here (unlike
      UCD), so instead harvested the full undergrad catalog by paging
      `bangor.ac.uk/courses?level_of_study=wt_undergraduate_programme&page=N`
      (11 pages) into a Name→URL table, then matched by normalizing both
      sides (stripping degree-type tokens/parentheticals, mapping
      Cymraeg↔Welsh) — got 104/160 this way, then closed most of the rest
      with targeted `WebSearch` hits for the remaining single-subject and
      joint-honours names.
    - **New failure mode found and handled**: a chunk of the WebSearch-
      matched URLs turned out to be real, Google-indexed Bangor pages that
      still 403 — but on inspection the response body is Bangor's own
      themed Drupal **"Access Denied"** page (`<title>Access denied |
      Bangor University</title>`, live `node/<id>` path), not a WAF/rate-
      limit block — confirmed by (a) re-checking a known-good URL
      immediately after in the same session still returning 200, and (b)
      fetching the same blocked URL from a second, independent network
      path (`WebFetch`) and getting the same 403. These are genuinely
      **discontinued/closed-admissions courses** still indexed by Google
      (one page explicitly said "not accepting Sept 2024 entry, see X
      instead"). Treated exactly like an unverifiable link: reverted all
      31 such matches (25 access-denied + 4 redirect-loop-to-nowhere + 2
      hard 404s) back to unset rather than keep a link that shows visitors
      an error page. Live: `/api/public/programs?entity_id=60`.

  - **University of Sussex** (264 programs, id 157) — 235/264 (89%).
    `sussex.ac.uk` isn't bot-blocked at all, so this one was pure
    slugify + direct-fetch-verify (`/study/undergraduate/courses/<slug>`
    and `/study/masters/courses/<slug>`), no search needed for the bulk of
    it — 263/264 on the very first pass. One caught-late bug worth noting
    for future universities: the verify loop originally followed redirects
    up to N hops and accepted whatever it landed on as "verified", but a
    wrong/stale slug on this site 302-redirects to the **generic**
    `/study/masters/courses` or `/study/undergraduate/courses` listing
    page, which itself then 200s — so "followed a redirect to a 200" is
    **not** proof of a real program page. That silently saved 60 programs
    pointing at the bare listing page instead of their own course. Caught
    it by spot-checking a saved URL and finding it 302'd when re-fetched
    without redirect-following; fixed by re-verifying with **no** redirect
    stored 200 (any 30x = fail), reverted the 60 bad saves, and reran.
    Recovered 29 of them (19 were integrated-masters degrees — MSci/MPhys/
    MChem/MEng/MMath — which Sussex files under `/undergraduate/courses/`
    even though our DB tags them "Master Programs"; 10 were subject-area
    names in our catalog, e.g. "Media and Communications", that map to
    Sussex's `/study/subjects/<slug>/masters` hub page rather than a single
    course). Remaining 29 unset: mostly single MA/MSc titles that Google
    still has indexed at a specific-looking URL but which 302 to the
    generic listing on the live site right now (re-confirmed via a second,
    independent fetch path) — same "stale index, dead/changed live page"
    situation as Bangor, left unset rather than guessed. Live:
    `/api/public/programs?entity_id=157`.

  - **Nottingham Trent University** (314 programs, id 162) — 219/314 (70%):
    Bachelor's 139/193 (72%), Master's 80/121 (66%). `ntu.ac.uk`'s WAF
    returns 403 to every direct fetch from this environment (plain curl,
    WebFetch, even a Googlebot UA), so unlike Bangor/Sussex/Adelaide above
    there was no fetch-verification path available at all — this one was
    pure `WebSearch`-title-match end to end: only saved a URL when the
    search result's own title named the exact program and degree type,
    batching 2-4 program names per query. Several systematic near-misses
    worth flagging for whoever continues this: (a) three DB rows specify
    "BA (Hons)" for what NTU's live site titles "BSc (Hons)" — Economics,
    Economics with Business, Economics with International Finance and
    Banking — left unset rather than save a wrong degree-type match;
    (b) a handful of DB program names carry old NTU titles that have since
    been renamed or discontinued (Childhood (SEN and Inclusion) → renamed
    "Special Educational Needs, Disability and Inclusion"; the three
    "Global Studies and X" joint honours — History, International
    Relations, Media — confirmed discontinued after September 2022; IT
    Security MSc → renamed "Cyber Security MSc"; "Human Rights and Justice
    LLM" → shortened to "Human Rights LLM", which the *other* DB row of
    that same name matched instead) — left the stale-named entries unset
    each time rather than assume the rename. The session's built-in
    WebSearch budget (200 calls) ran out partway through the alphabet, at
    "Property Development and Planning" — the remaining ~14% of the
    catalog (Psychology cluster through Zoology, roughly items 271-314)
    wasn't attempted this session; a follow-up session can pick up there.
    Live: `/api/public/programs?entity_id=162` —
    https://paneledu.com/university?id=162 to check.

  - **Arizona State University** (485 programs, id 101) — 481/485 (99%):
    Bachelor's 294/297 (99%), Master's 187/188 (99%), by far the largest
    university in this project's backlog. `asu.edu`/`degrees.asu.edu` isn't
    bot-blocked, but the real time-saver was `https://degrees.asu.edu/
    sitemap.xml` — a single fetch that lists **every** live degree page
    (507 bachelor's `/bachelors/major/<college>/<code>/<slug>` URLs + 829
    `/masters-phd/major/<college>/<code>/<slug>` URLs, the latter mixing
    Master's and PhD pages under one path). That turned this into a mostly
    offline slug-matching problem against our 485 DB rows instead of ~485
    individual WebSearches — the whole catalog was resolved without using
    WebSearch at all, then every one of the 461 distinct candidate URLs was
    still direct-fetched (all 200) and its page `<h1>` compared token-by-
    token against the DB program name/degree type before saving, per the
    non-negotiable verify rule. Notable finding worth flagging since it's
    unique to ASU in this project so far: **the DB's degree-type prefix is
    reversed** vs. every other university here — rows read "BA American
    Studies" / "MS Statistics" (degree first) instead of the usual
    "American Studies BA" suffix style, so matching had to strip the
    leading token and degree-check against the *end* of the fetched page's
    `<h1>` (e.g. "American Studies, BA") rather than the start. Two other
    ASU quirks surfaced during matching: (a) our DB's whole "Digital
    Culture" family (10 rows, base + 9 concentrations) is ASU's renamed
    "Media Arts and Sciences" program on the live site — slugs and titles
    read "media-arts-and-sciences[-concentration]", not "digital-culture"
    anywhere, caught only by noticing the slug-similarity score was ~0 for
    all 10 and manually cross-referencing the school's major list; (b) most
    "LLM Master of Laws (<concentration>)" DB rows (Business Law, Criminal
    Law, Health Law, Indian Gaming, International Law, Patent Practice,
    etc. — 11 of 17) don't get their own page at all, they're all
    concentrations documented on ASU's single general `laws-llm` page,
    while 3 concentrations (Biotechnology and Genomics, Global Legal
    Studies, Tribal Policy/Law/Government) do have their own distinct LLM
    pages — verified via each page's own content, not assumed. Left unset
    rather than guessed (4 programs): BA Environmental Science and BA
    Statistics (ASU's site only has BS versions of both under those exact
    subject names — no BA-titled page exists), MM Music Composition (only
    a DMA Music Composition page exists), and BS Food and Nutrition
    Entrepreneurship (no matching page found under nutrition, food, or
    entrepreneurship listings). Live: `/api/public/programs?entity_id=101`
    — https://paneledu.com/university?id=101 to check.

  - **University of Aberdeen** (433 programs, id 251) — 405/433 (93.5%):
    Bachelor's 299/301 (99.3%), Master's 106/132 (80.3%). `abdn.ac.uk` isn't
    bot-blocked, but the real discovery this time was Aberdeen's **"flexible
    degree" curriculum**: undergrads pick a main subject and can combine it
    with dozens of others, so the DB carries huge families of separate rows
    ("Accountancy", "Accountancy and French", "Accountancy and German", …)
    that don't get their own page on Aberdeen's site — only the single
    subject-area page for the *leading* subject does. Rather than searching
    all 301 Bachelor's rows individually, grouped them by leading subject
    first (95 distinct groups after handling DB spelling/hyphenation
    inconsistencies and a handful of atomic exceptions — e.g. "Molecular and
    Cellular Biology", "Philosophy, Politics and Economics", the Engineering
    family — whose own "and" isn't a joint-honours separator), searched and
    fetch-verified one URL per group, then bulk-applied it to every member
    row. This cut ~301 lookups down to ~95 and got Bachelor's to 99% (the 2
    holdouts — Mechanical Engineering with Biomechanics/with Subsea
    Technology — confirmed absent from Aberdeen's own live degree listing,
    left unset). Also found and reused Aberdeen's own site-search endpoint
    (`/study/undergraduate/degree-programmes/?q=<terms>&view=detailed`) to
    resolve tricky families like all 12 "Law with options in X" degrees and
    the 6 International Business language variants, each of which turned
    out to have its own dedicated page after all. Master's programmes are
    each individually named (no flexible-degree grouping), and a full fetch
    of Aberdeen's own postgraduate-taught listing page
    (`degree-programmes/?view=detailed&limit=All`) gave name→URL pairs
    directly for 99 of 132 in one shot; the rest needed per-program
    WebSearch. **Repeat of the Sussex pitfall, worth flagging again**: for
    the remaining ~25 Master's names, several old numeric-ID URLs found via
    search now 301-redirect to a *different*, live, 200-OK page — e.g.
    "Archaeology of the North" → generic "Archaeology"; "Comparative
    Literature" → renamed "Literatures, Environments and Places"; "Health
    Psychology" → merged into "Applied Health Sciences"; "Biomolecular
    Archaeology" → "Bioarchaeological Science"; several School-of-Biological-
    Sciences programmes (Ecology and Conservation, Environmental Science)
    now redirect to a generic "Exciting Changes Coming to Our Postgraduate
    Degrees in 2026" announcement page. All of these are genuinely
    discontinued/renamed programmes, not save-able matches — caught by
    always following redirects and checking the *final* URL/title, not the
    searched one, then left unset. One exception where a single umbrella
    page legitimately covers several DB rows: Aberdeen's MSc "Strategic
    Studies" page explicitly names its three pathways — Energy Security,
    International Law, Management — in the page body, so those 3 DB rows
    correctly point at that one shared page; a 4th DB row, "Strategic
    Studies and Diplomacy", isn't one of the named pathways and was left
    unset rather than assumed. Session also hit a mid-task infrastructure
    hiccup — the sandbox's Bash container reset partway through, losing all
    local scratch files (intermediate URL lists, save-tracking) though the
    97 programs already PUT to the live API by that point were unaffected;
    recovered by re-querying the live API for already-saved rows and
    rebuilding from there rather than restarting, which is also how the
    "Comparative Literature" redirect above got caught on a second pass.
    Live: `/api/public/programs?entity_id=251` —
    https://paneledu.com/university?id=251 to check.

  **Status after this batch**: 18 universities now have real per-program
  links (ARU College, Charles University, Ajman, Tasmania, Szeged, CQU,
  Alberta, American University, Charles Darwin, ACU, Anglia Ruskin
  University, Oregon State, Adelaide, UCD, Bangor, Sussex, Nottingham
  Trent, Arizona State University, Aberdeen), all 19 QS-ranked universities
  have at least an entity-level fallback link. That closes out this
  project's backlog of large ranked universities queued for per-program
  `source_url` coverage.

- **source_url rollout, batch 4 — pathway-provider colleges (2026-09-30)**:
  switched focus from direct-entry universities to the **Navitas, Kaplan
  and INTO pathway/foundation colleges** in the catalog (Study Group has
  no separately-named entity in our catalog currently — its partner
  universities, e.g. Aberdeen/Surrey/Sussex, are only present as the real
  direct-entry university, already covered above). Identified the correct
  set first by cross-referencing our 335 entity names against each
  provider's own official partner-college list (`navitas.com/study/
  colleges-campuses`, `kaplanpathways.com`, `intostudy.com`) rather than
  guessing from name patterns — this caught that "University of Aberdeen"
  and "University of Sussex" in our catalog are the real universities
  (confirmed: genuine BSc/MSc-named degrees matching the university's own
  site), not Study Group's foundation-year catalog, so no cross-contamination
  there.
  - **19 Navitas colleges** (UK: Birmingham City International College,
    Brunel Pathway College, Hertfordshire, International College Portsmouth,
    Robert Gordon, Keele, Plymouth; Canada: Fraser International College
    (SFU), Manitoba, Toronto Metropolitan, ULethbridge Calgary, Wilfrid
    Laurier; Netherlands: Twente Pathway College; Australia: Deakin
    College; plus ARU College, already 100% from a prior session) — each
    college's own course-listing page was harvested directly (all
    fetchable, no WAF blocks) and matched to our DB's Foundation/First-
    Year/Pre-Master's rows by subject, since these colleges group programs
    by broad subject area rather than by individual named degree.
    **Fraser International College is the one exception**: entity name
    says "(SFU)" but roughly 55 of its 71 DB rows turned out to be **real
    Simon Fraser University major names** (Accounting, Economics,
    Psychology, etc.) rather than FIC's own pathway pages — SFU confirmed
    these are BBA/degree *concentrations*, most without a standalone
    admissions page, so they were linked to SFU's own official A-Z program
    list (`sfu.ca/students/admission/programs/a-z/...`) instead of FIC's
    site, while FIC's actual ~16 "University Transfer Program" rows went to
    fraseric.ca. One Navitas partnership is confirmed **discontinued**:
    Leicester Global Study Centre's Navitas partnership ended September
    2024 — no live page exists anywhere for its 5 DB rows, left unset
    rather than link an archived/dead page.
  - **Kaplan Business School** (Australia, a Kaplan-owned school in its own
    right, not a pathway into another university) — 28/28 (100%), via
    Kaplan's own course directory page giving direct `/node/NNNN` links
    for every program, each verified live.
  - **INTO London** and **INTO Manchester** — INTO's own course pages
    live on `intostudy.com` under a university-slug path; discovered
    mid-task that INTO Manchester's granular old foundation names (8 DB
    rows: Aerospace/Chemical/Civil Engineering, Biosciences, Humanities
    and Social Sciences, Maths and Computer Science, Mechanical and
    Electrical Engineering, Pharmacy, Physical and Natural Sciences,
    Psychology) are still individually live today, just filed under the
    `the-university-of-manchester` slug rather than `into-manchester` —
    8/8 matched exactly once that was found. INTO London's older
    duration-variant rows (standard/extended terms of the same course)
    correctly share one URL each, matching this project's established
    precedent for that pattern.
  - **Overall for this batch: 287/308 (93%)** across all Navitas + Kaplan
    + INTO entities. Left unset: Leicester (5, partnership ended), TMUIC's
    Hospitality/Tourism and Professional Communication (2, no current
    page found), Brunel's Design foundation (1, no current page found),
    and 11 FIC "Bachelor Programs" rows too loosely defined to confidently
    match a specific SFU page (Behavioral Sciences, Computer Graphics and
    Multimedia, Environmental Health and Toxicology, Health Education,
    International Health, Media and Culture, Nutrition, Political Economy
    and Policy, Public Health Program Management, Visual Culture and
    Performance Studies, Technology and Society — this last one's search-
    indexed URL now 404s, a stale-index case like earlier universities in
    this project).

- **source_url rollout, batch 5 — SRH University Germany, all 9 campuses
  (2026-09-30)**: first org-cluster batch in this project — instead of one
  university, covered every SRH University campus entity in the catalog
  (Berlin 71, Cologne 4, Dresden 9, Fuerth 3, Hamburg 10, Heidelberg 23,
  Leipzig 6, Munich 9, Stuttgart 4 = 139 programs, verified via the admin
  API before starting; all had `source_url` unset). **Overall: 93/139
  (66.9%)**.
  - All 9 campuses share one unified site, `srh-university.de` — SRH merged
    5 previously independent SRH universities into this single domain in
    2024, and each program has one canonical page (`/en/<bachelor|master|
    mba>/<slug>/<code>/`) whose own subtitle line (e.g. "Bachelor of Arts |
    Berlin, Heidelberg, Leipzig") lists every campus that actually offers
    it — used as the ground-truth per-campus confirmation, always read from
    the raw fetched HTML (`curl`+`grep`) rather than trusted from a
    WebFetch/WebSearch summary, several of which turned out to hallucinate
    plausible-sounding "Location:" values not actually present on the page.
  - **Berlin 64/71 (90%), Dresden 9/9 (100%), Leipzig 5/6 (83%), Heidelberg
    15/23 (65%)** — harvested from each campus's own `/en/our-campuses/
    <city>/` page (Berlin) and `/en/programme-finder/locations/<city>`
    (Dresden, Heidelberg, Leipzig), which return clean name+URL lists
    server-rendered (no JS needed), then bulk-matched to DB rows by name
    and verified per-URL via direct fetch. Left unset: Berlin's Bachelor
    "User Experience Design & Content Creation" (its guessed URL 301-
    redirects to an unrelated program page — the same known "redirects to
    a generic/other page" pitfall this project has hit before), BSc
    Computer Science – Healthcare Management, Executive MBA General
    Management, Sustainable Battery Production Engineering, two Supply-
    Chain/Hotel-Management rows whose DB names don't match any current
    Berlin page; Heidelberg's Water Management/Technology, Blockchain
    Technology, International Business & Engineering, Global Business and
    Leadership (2 rows) and International Management and Leadership — all
    six of these last Heidelberg names return 404 or redirect to a generic
    category page on the current site, i.e. genuinely discontinued/
    renamed, not guessable; Leipzig's Automotive-Technology-and-Management
    IBA specialization (no page on `srh-university.de`, only on the
    separate `apply.srh.de` application portal, which isn't a program's own
    descriptive page).
  - **Cologne, Fuerth, Hamburg, Munich, Stuttgart: 0/30 (0%) — not a
    coverage gap, a real closure.** WebSearch turned up SRH's own 2026-08-04
    announcement (`srh-university.de/en/folder/news/2026/08-26/srh-
    university-to-realign-its-strategy/`): SRH is closing six locations
    (Bremen, Fürth, Hamburg, Cologne, Munich, Stuttgart) by end 2027/spring
    2028, no new enrolment from winter 2026/27, consolidating around five
    core sites (Berlin, Dresden, Gera, Heidelberg, Leipzig). This matches
    what the live site shows first-hand: each of these 5 campuses' own
    `/en/our-campuses/<city>/` page now states "Applications no longer
    possible at Campus <city>", the programme-finder returns no results
    filtered to them, and every DB program name for these 5 campuses that
    still has a live page on the unified site now lists only a *different*
    (surviving) campus in its own "Location:" line — e.g. Munich's B.A.
    Computer Science page says "Berlin, Heidelberg, Leipzig", not Munich.
    Several plausible guessed/search-indexed URLs for these rows do return
    HTTP 200, but only by redirecting to a generic category-listing page
    that doesn't name the specific campus — caught and rejected per this
    project's standing pitfall check, confirmed via raw HTML rather than
    tool summaries. Left unset rather than saved.
  - Live test links: `https://paneledu.com/university?id=42` (Berlin),
    `?id=323` (Cologne), `?id=43` (Dresden), `?id=322` (Fuerth), `?id=44`
    (Hamburg), `?id=45` (Heidelberg), `?id=321` (Leipzig), `?id=320`
    (Munich), `?id=287` (Stuttgart).

- **source_url rollout, batch 6 — Hungary, all universities (2026-09-30)**:
  first **country-based** batch rather than a named-university or org-cluster
  one — covered every Hungarian university in the catalog other than
  University of Szeged (already 100% from a prior session). Verified counts
  via the admin API before starting: 294 Hungary rows total, 237 across the
  9 target universities, all `source_url` unset. **Overall: 220/237 (93%)**.
  - **Budapest University of Economics and Business** (9, id 366) — 9/9
    (100%), **Hungarian University of Sports Science** (5, id 318) — 5/5
    (100%), **McDaniel College Budapest** (8, id 91) — 8/8 (100%), **Obuda
    University** (22, id 364) — 22/22 (100%): each university's own English
    site was reachable (not bot-blocked) and had either a per-program page
    or, for Obuda specifically, one unified long-form page per degree level
    (`/undergraduate-programs/`, `/graduate-programs/`) that lists every
    programme inline with no separate per-slug URLs — used as-is since it's
    still each program's genuine, specific description on the university's
    own site, not a generic listing page. McDaniel's three Pre-Medical DB
    rows (Extended/Intensive/Year) all point at one page,
    `mcdaniel.hu/home/pre-med-program/`, which explicitly documents all
    three track variants in its own body text.
  - **Budapest Corvinus University** (41, id 173) — 38/41 (93%): the live
    `uni-corvinus.hu` site is bilingual via `?lang=en` on the same URL
    (confirmed by title-checking each page, e.g. "Nemzetközi gazdálkodás"
    →"International Business"). A single fetch of the school's own masters-
    programme directory page yielded direct bachelor's/master's slugs for
    36 of 41 rows in one shot; the remaining 5 (two MBAs, Diversity &
    Inclusion Management MSc, Preparatory Programme) were resolved
    individually via WebSearch. Left unset: "MSc in General Management" (an
    older/duplicate-looking DB row with no live page of that exact name —
    the current "MSc Management" page never uses "General Management" as an
    alt title, so not assumed to be the same program) and "Full-time MBA" /
    "MSc in Diversity and Inclusion Management" (both had search-indexed
    URLs that now redirect to unrelated pages — the "redirects to a generic
    page" pitfall — confirmed via raw HTML, not saved).
  - **Budapest Metropolitan University** (34, id 170) — 31/34 (91%): the
    site's `/en/kepzesek` listing is a Next.js page that only server-renders
    ~12 items at a time, so the full catalog was reconstructed by querying
    its own filter combinations (`?kepzesi_szint=<alapkepzes|mesterkepzes>
    &kepzesi_terulet=<uzlet|muveszet|turizmus|kommunikacio>`) across both
    degree levels and all 4 subject areas. **Caught the known pitfall
    directly**: several plausible guessed slugs (e.g.
    `human-resource-counselling-ma`, `business-development-msc`) all
    returned HTTP 200 but were confirmed to be an identical ~117KB soft-404
    React shell (checked via response byte-size, not just status code) —
    left unset rather than saved. One shared preparatory-programs hub page
    (`/en/preparatory-programs`) legitimately covers 5 DB rows (English
    Preparatory Program, Intensive Preparatory Program, Pre-Master for
    Business/Communication, Professional Foundation for Art/Business
    Programs) since its own body text has a distinct section for each.
  - **International Business School (IBS) Budapest** (28, id 172) — 22/28
    (79%): full bachelor's + postgraduate catalogs harvested directly from
    `ibs-b.hu`'s own programme-listing pages. Notable finding: DB rows named
    "MSc in Strategic International Management with Finance/Marketing/AI
    and Cybersecurity" turned out to correspond to pages whose own URL slugs
    read differently (`msc-in-strategic-finance`, `msc-in-strategic-
    marketing`) — confirmed via each page's `og:title` meta tag, which does
    read "MSc in Strategic International Management with Finance" etc.,
    matching the DB exactly even though the URL doesn't. Left unset (6):
    MBA in Strategic Data-Driven Management, MSc Business Administration and
    Management, MSc International Business Economics, MSc Strategic Human
    Resource Management, and the "with Human Resource Management" / "with
    Hospitality" specialisations of Strategic International Management —
    all of these are referenced by name in the site's own newsletter-signup
    checkbox list (confirming the programs exist) but every guessed/
    search-indexed URL for them returns a genuine 404, not a live page.
  - **Pecs University** (89, id 174) — 84/89 (94%), by far the largest
    university in this batch: `international.pte.hu/study-programs/<slug>`
    resolved almost the whole catalog from one WebFetch of the site's own
    full program-directory page, which lists Bachelor's, Master's, one-tier
    and doctoral programmes with direct links. Left unset (5): "BA Classical
    Music" (the DB name is a generic label — the actual site only has
    instrument-specific pages: Piano/Guitar/Flute/Violin/Viola — no single
    page it unambiguously maps to), and BSc Electrical Engineering, BSc
    Mathematics, MSc Applied Mathematics, and MSc Nursing APRN (Emergency
    Care) — all four have a real, findable URL slug on the site, but every
    one of them currently serves an actual "Access denied" page (HTTP 403,
    confirmed by title-checking the raw response, not just the status code)
    rather than a soft-404 — i.e. genuinely unpublished/restricted pages,
    not guessable.
  - **University of Veterinary Medicine, Budapest** (1, id 90) — 1/1 (100%):
    `univet.hu/en/education/undergraduate-program/`, confirmed by title and
    body content.
  - Live test links: `https://paneledu.com/university?id=173` (Corvinus),
    `?id=170` (Metropolitan), `?id=366` (BGE), `?id=318` (Sports Science),
    `?id=172` (IBS), `?id=91` (McDaniel), `?id=364` (Obuda), `?id=174`
    (Pecs), `?id=90` (Veterinary Medicine).

- **source_url rollout, batch 7 — Czech Republic, all universities
  (2026-09-30)**: second country-based batch — covered every Czech
  university in the catalog other than Charles University (already 100%
  from a prior session). Verified counts via the admin API before
  starting: 172 Czech Republic rows total, 140 across the 7 target
  universities, all `source_url` unset. **Overall: 132/140 (94%)**.
  - **Brno University of Technology** (14, id 232) — 14/14 (100%),
    **Technical University of Liberec** (12, id 234) — 12/12 (100%),
    **Palacky University** (6, id 182) — 6/6 (100%), **Charles University
    - First Faculty of Medicine in Prague** (2, id 230) — 2/2 (100%): all
    four resolved fully. VUT and TUL both publish a central "English
    programmes" catalogue page per faculty/level on their own domain
    (`vutbr.cz`/`tul.cz`) with direct per-program links, harvested and
    matched by name in one pass each.
  - Palacky confirmed the project's known **pathway/foundation-year
    pitfall in reverse**: its "Petroleum Engineering" bachelor+master rows
    turned out to be a real, direct-entry degree — just run out of a
    satellite site (`petroleum.upol.cz`) covering a joint programme in
    Erbil/Olomouc — not a mislabeled pathway provider.
  - Charles University - First Faculty of Medicine's two rows
    ("MedCOMPLEX", "MedFAST (November intake)") **are** the pathway-
    provider pattern confirmed directly this time: these aren't the
    faculty's own program names anywhere on its site — they matched
    ÚJOP UK (Charles University's own Institute for Language and
    Preparatory Studies) foundation-year tracks "Medicine in English
    COMPLEX" (September intake) and "Medicine and Pharmacy in English
    FAST" (November intake) on `ujop.cuni.cz`, confirmed by intake month
    matching exactly. Still Charles University's own institute (not a
    third-party college), so saved as the direct, specific page.
  - **Prague University of Economics & Business** (14, id 236) — 13/14
    (93%): `admissions.vse.cz` and `vse.cz/english` between them list
    every bachelor's and master's programme with a direct subdomain link
    (`bba.vse.cz`, `ibb.vse.cz`, etc.) or a `vse.cz/english/study-at-vse/
    master-programmes/<slug>/` page. Left unset: "Management in Creative
    Industry" — the closest live programme, the Department of Arts
    Management's "Arts Management", is explicitly Czech-language only on
    its own site, not the same English-medium program our DB row names.
  - **Czech Technical University** (37, id 233) — 36/37 (97%): CTU's many
    faculties (FEL, FIT, FS, FA, FJFI, FD, FBMI, FSv, MIAS) each publish
    their own English-programme page; FJFI in particular has one clean
    listing page per degree level covering all 8 of its master's fields
    (Mathematical Physics, Nuclear and Particle Physics, Nuclear
    Engineering, Physical Electronics, Solid State Engineering, Plasma
    Physics and Thermonuclear Fusion, Quantum Technologies, Nuclear
    Chemistry) by exact name. Two MIAS rows ("Project and Process
    Innovation Management", "Sustainability and Climate Change
    Innovations") share MIAS's one Innovation Project Management MSc page
    since both are specialisation tracks within that single program, not
    separate pages. Left unset: "Nuclear Sciences and Physical
    Engineering" (bachelor) — no FJFI bachelor field carries this exact
    name (the closest, "Physical Engineering", is a distinct, separately-
    accredited program), so not assumed to be the same row.
  - **Ostrava Technical University** (55, id 235) — 49/55 (89%), the
    largest university in this batch: `vsb.cz`'s own central bachelor's
    and master's catalogue pages (`/degree-studies/<level>-degree/`) list
    every English-taught programme faculty-by-faculty with a
    `programmeId` query-string link, resolved and bulk-verified by
    fetching each page's own `<h1>Study programme ...</h1>` and confirming
    it matched the DB name exactly (49/49 verified, 0 mismatches). Left
    unset (6): "Applied Sciences and Technologies" and "Engineering"
    (bachelor) and "Petroleum Engineering" (bachelor) have no current
    catalogue entry under those names (Petroleum Engineering is
    master-only at VSB now); "Applied Mechanics" (master) is currently
    offered only as a *branch* inside the "Design and Simulation of
    Machines" programme, not its own page; "Information and Communication
    Security" and "Brownfields Technical Redevelopment" (both master) have
    stale search-indexed pages that return `programme not found` when
    fetched directly — genuinely discontinued, not guessable.
  - Live test links: `https://paneledu.com/university?id=232` (Brno UT),
    `?id=230` (Charles University FFM), `?id=233` (CTU), `?id=235`
    (Ostrava TU), `?id=182` (Palacky), `?id=236` (VSE), `?id=234` (TUL).

- **source_url rollout, batch 8 — Germany (non-SRH), 18 private/international
  universities (2026-09-30)**: third country-based batch — covered every
  German private/international university in the catalog other than the 9
  SRH University campuses (batch 5, separate agent) and pathway-provider
  colleges already covered elsewhere. Verified counts via the admin API
  before starting: exactly 400 rows across the 18 target entities, all
  `source_url` unset. **Overall: 355/400 (88.8%)**.
  - **Berlin International University of Applied Science (11) — 11/11
    (100%) and Whitecliffe University of Applied Sciences (11) — 11/11
    (100%)**: solved together — `berlin-international.de` 301-redirects to
    `whitecliffe.de` (a straight rebrand, confirmed by fetching the live
    site), and both catalog entities carry an *identical* 11-program list
    with sequential-but-separate DB ids, so both point at the same
    `whitecliffe.de/en/programs/<slug>/` pages.
  - **XU Exponential University (6) — 6/6 (100%)**, **Munich University of
    Digital Technologies/MUDT (6) — 6/6 (100%)**, **GISMA University Berlin
    (11) — 11/11 (100%)**, **Fresenius University of Applied Sciences (25)
    — 25/25 (100%)**, **Lancaster University Leipzig (15) — 15/15 (100%)**:
    all fully resolved via each institution's own program-listing pages
    (`xu-university.com`, `uni-munich.de`, `gisma.com/programmes`,
    `hs-fresenius.com/study-programs/`, `lancasterleipzig.de/study/`).
    Fresenius notably splits its fashion/design programmes onto a sister
    domain, `amdnet.com` (AMD Akademie Mode & Design, same corporate group)
    — confirmed via redirect chains from the Fresenius pages themselves,
    not guessed. Lancaster's shared Foundation and Pre-Master's pages each
    legitimately cover both a Business and a Computer Science DB row (one
    page, two tracks documented in its own body text).
  - **Constructor University (26) — 24/26 (92%)**: full bachelor's +
    master's catalogue harvested in two page-fetches from
    `constructor.university/programs/{undergraduate,graduate}-education`.
    Left unset: "BSc Data Science and Software Development" and "MA
    International Relations" — both older/legacy DB names with no current
    page of that exact title (the live MA in IR is a joint program with
    University of Bremen, not on Constructor's own program listing).
  - **University of Europe for Applied Sciences/UE Germany (55) — 53/55
    (96%)**: resolved almost the whole catalog in one shot from the site's
    own `programme-sitemap.xml` (WordPress/Yoast), which lists every
    bachelor/master/MBA/pre-course page directly — far faster than
    per-program search. "Corporate Management MSc" only has a live page in
    German (`/de/studiengaenge/master/corporate-management`), used anyway
    since it's still the program's own specific page. Left unset: "Creative
    Computing MA" (no matching page found) and "Digital Product Management
    BA" (its guessed URL redirects to the generic `/programmes` listing —
    the known pitfall, caught and rejected).
  - **Berlin School of Business and Innovation/BSBI (57) — 55/57 (96%)**,
    the largest single institution in this project so far: same
    sitemap-first approach on `berlinsbi.com/programme-sitemap.xml` (68
    program URLs enumerated directly). Several catalog rows only differ by
    academic partner (UCA, Uninettuno, Chichester, Roehampton, Concordia
    University Chicago) sharing near-identical names — resolved by
    following each partner-specific redirect to its own distinct page
    (e.g. `global-mba-uninettuno` → `global-mba-hamburg-chichester`,
    confirming a partnership rebrand) rather than assuming one generic
    page covers all partners. Left unset: "BA Economics and Business
    Administration" (its URL redirects into a broken `/programmes/
    licenciaturas/` path that itself 404s) and "Fashion & Luxury Brand
    Management Professional Master (BSBI)" (sitemap-listed URL 404s
    live despite being indexed).
  - **Macromedia University (29) — 26/29 (90%)**: resolved via the site's
    bachelor/master "all-courses" listing pages plus a few targeted
    searches for programs outside that index (Acting, Design B.A.,
    Management B.A.). Left unset: "Acting B.A." (its own cluster page now
    lists only Filmmaking — the program appears discontinued), "Design
    Management MA" and "UI/UX Design B.Sc." (both now 404/merged into
    other specializations, confirmed via direct fetch of the live cluster
    pages, not just search snippets).
  - **MDH University of Applied Sciences (21) — 18/21 (86%)**: MDH is
    Mediadesign Hochschule (confirmed by the exact program-name match: Art
    Market Management, Digital Film Design, Legal Tech, etc.) —
    `mediadesign.de/en/{bachelor,master}/` listing plus targeted searches
    for its Information Technology specialisation tracks. Left unset: the
    IT bachelor's "Artificial Intelligence and Data Analytics" and
    "Network Engineering and Cyber Security" tracks and the IT master's
    "Front-end Development and Usability" track — all three now redirect
    to the generic IT program page rather than a specific track page.
  - **Munich Business School (17) — 16/17 (94%)**: `munich-business-school.
    de`'s Master in International Business page documents 7 named
    specialisation sub-pages (Luxury Management, Corporate Finance, Global
    Family Business, etc.) each with its own URL, matched directly. Left
    unset: "Master International Business | Finance" — an old-style
    legacy DB name that's genuinely ambiguous between two current, already-
    used pages (the standalone "Master in Finance" and the "Corporate
    Finance" specialisation), not assumed to be either one.
  - **Schiller International University - Heidelberg (14) — 13/14 (93%)**:
    `schiller.edu/programs/` lists every bachelor/master/MBA program
    directly. Left unset: "BSc Applied Mathematics and Artificial
    Intelligence" — its guessed URL 301-redirects to the unrelated
    Computer Science program page (the known "redirects to a different
    real page" pitfall), and third-party listings note this program is
    only offered at Schiller's Madrid/Paris campuses, not Heidelberg.
  - **EU Business School - Munich Campus (38) — 34/38 (90%)**: the largest
    remaining gap category was its many "MBA in X" pathway programs
    (Dublin Business School / UVic-UCC partner degrees) — most resolved
    via `euruni.edu/en/MBA/<slug>-Munich.html` pages found through the
    school's own Bachelor's/Master's/MBA listing pages. Left unset (4):
    "MBA in Global Banking & Finance", "MBA in International Business",
    "MBA in International Marketing" and "MBA in Digital Business" — all
    four now redirect to the exact same generic `Scripts/Index.aspx?
    id=24005` fallback page (confirmed identical target across all four,
    the clearest case of the "redirects to a generic listing" pitfall
    seen in this project).
  - **IU - International University of Applied Sciences (32) — 19/32
    (59%)**, the weakest coverage in this batch: `iu.org`'s current
    on-campus catalogue (read directly from its own `sitemap.xml`, since
    the rendered pages return an oversized `Link:` preload header that
    breaks normal fetching) has been heavily consolidated into far fewer
    named programs than the DB reflects — e.g. the DB's 8 separate MBA
    specialisations beyond the ones still offered (Big Data Management,
    E-Sports Management, Innovation & Entrepreneurship, Salesforce & Sales
    Management, International Marketing) and the standalone Cyber Security
    *bachelor's* (its guessed URL now redirects to the Cyber Security
    *master's* page — a cross-level pitfall variant, caught and rejected)
    no longer exist as distinct current offerings. Left unset accordingly
    rather than mapping to a mismatched surviving page.
  - **Cologne Business School (19) — 9/19 (47%)**, the other weak point:
    `cbs.de` migrated from an older URL structure
    (`/en/courses/{bachelor,master}/...`) to a newer one
    (`/en/{bachelors,masters}-degree-germany/...`), and most of the old
    slugs now 301-redirect to a *generic* listing page rather than their
    new specific equivalent — caught via raw redirect-target inspection,
    not assumed fixed by a 200 status. Only programs findable directly on
    the new site structure were saved.
  - **PFH Private University of Applied Sciences (7) — 3/7 (43%)**: the
    weakest coverage in this batch. PFH's current English master's listing
    (`pfh.de/en/study-program-degree/master`) shows only General
    Management, MBA and UX Management & Design — its four Stade-campus
    engineering programs (Digitalization and Automation, Industrial
    Engineering, Lightweight Engineering & Composites, New Mobility and
    Modern Drive Concepts) all now redirect to the generic master listing
    page on both the English and German site, suggesting that campus's
    programs were discontinued or restructured; left unset rather than
    guessed.
  - Live test links: `https://paneledu.com/university?id=361` (Berlin
    International), `?id=363` (Whitecliffe), `?id=46` (BSBI), `?id=125`
    (Cologne Business School), `?id=47` (Constructor University), `?id=48`
    (EU Business School Munich), `?id=365` (Fresenius), `?id=124` (GISMA),
    `?id=181` (IU), `?id=49` (Lancaster University Leipzig), `?id=105`
    (Macromedia University), `?id=340` (MDH), `?id=176` (Munich Business
    School), `?id=316` (MUDT), `?id=227` (PFH), `?id=303` (Schiller
    International Heidelberg), `?id=143` (University of Europe/UE
    Germany), `?id=121` (XU Exponential University).
  - **Follow-up (2026-10-04) — IU, CBS, PFH re-pass; overall now 361/400
    (90.3%)**: only previously-empty rows touched, every URL checked by
    final-destination title/h1 (a 200 alone not trusted).
    - **PFH — 7/7 (100%)**: the four Stade/Göttingen engineering masters
      do have live pages, just not under `/study-program-degree/` (those
      slugs redirect to the generic master listing, which is why the first
      pass missed them) but as PFH's own landing pages
      `pfh.de/en/lp/master/{digitalization-and-automation,industrial-
      engineering,lightweight-engineering-composites,new-mobility-
      micromobility}`; h1 names each programme exactly. "New Mobility and
      Modern Drive Concepts" was matched to "New Mobility - Micromobility"
      because that page's own body text still describes "modern drive
      concepts", four semesters, taught in English.
    - **IU — 21/32 (66%)**: added "Bachelor's Pathway" (matched to the
      12-month English "IU Pathway Programme" bridging course into
      bachelor's degrees, `/on-campus/preparation-programmes/`) and
      "International Management - One Year Program" (matched to the 60
      ECTS / 12-month variant, `/masters/international-management-on-
      campus/60-ects/`). Left unset (11): the 5 legacy MBA specialisations
      (404 on-campus, only third-party/online listings remain), Bachelor
      Cyber Security (redirects to the master's page), "Business and IT"
      and "Industrial Engineering and Management" bachelors (nothing in
      `sitemap.xml`), "Data Science - One Year Program" (only a 120 ECTS /
      24-month Data Science page exists, already used by the other row),
      and "Management" / "Management - Two Years" (current page is titled
      "International Management", not clearly the same programme).
    - **CBS — 9/19 (47%), unchanged**: the 10 missing rows are former
      International Business tracks (Digital/Financial/Marketing/HR/
      International Trade/Management Consulting, bachelor + master
      variants and Digital Transformation Management). Their old
      `/en/courses/...` slugs now redirect to the generic bachelor listing
      or to the parent International Business page (h1 does not name the
      track), and the only remaining pages are already used by other rows
      or are generic `/en/topics/...` overviews. Left unset.

- **source_url rollout, batch 9 — Netherlands, all 8 entities (2026-10-08)**:
  fourth country-based batch. A first pass was interrupted before it could
  be documented, so this entry also records what it did (inspected by
  re-reading the saved URLs and re-fetching samples). Verified counts via
  the admin API: 323 active rows across the 8 entities. **Overall:
  308/323 (95.4%)**. Method: direct fetch of each school's own program
  pages; every URL checked by final destination (HTTP 200, no redirect,
  page title/h1 names the same subject and level). All saved URLs were
  re-fetched in a full pass over Radboud, Twente, Fontys, Saxion,
  Wittenborg (and all of Spain part A below); none redirected to a
  generic page.
  - **The three "(Turkish Students Only)" entities are not different
    schools.** Radboud (326), Twente (325) and Tilburg (241) are the real
    universities' *Turkish-track catalogs* — a separate entity used for
    applications that go through the partner's Turkish channel (rows carry
    the note "We can only accept Turkish students and students residing in
    Turkiye"; fees are the non-EU institutional rates, English-taught).
    Their location is a placeholder (Amsterdam) rather than Nijmegen /
    Enschede / Tilburg. Because the programs are the universities' regular
    English-taught programs, they point at the same official pages as the
    mainstream programs (`ru.nl/en/education/{bachelors,masters}/<slug>`,
    `utwente.nl/en/education/{bachelor,master}/programmes/...`).
  - **Radboud University (Turkish Students Only) (326) — 99/100 (99%)**:
    ~25 rows re-fetched; titles/h1 match. Several master's *specialisations*
    legitimately share a parent page (e.g. six "... - Science, Management
    and Innovation" rows share one SMI page whose h1 lists those parent
    masters). Corrected one: "Biology - Adaptive Organisms" had been saved
    as the stale slug `plant-and-animal-molecular-physiology` (its English
    title is the old name); replaced with `/masters/adaptive-organisms`.
    Added "Global Environment and Sustainability" and "Local Environmental
    Change and Sustainable Cities". Note: `ru.nl` returns a 403 "Login"
    page for those three slugs to scripted fetches, so they were accepted
    on exact WebSearch title matches only (the rule for 403 sites). Left
    unset: "Artificial Intelligence - Computational Cognitive Science" —
    Radboud states that specialisation is not starting in 2026-27 or the
    year after (the AI master offers only HCIS and MLNC).
  - **University of Twente (Turkish Students Only) (325) — 104/105
    (99%)**: ~35 rows re-fetched, all match. Renamed programs verified as
    the same programme: "Spatial Engineering" -> page "Spatial Systems &
    Society" (Studielink still uses the old name), "Business
    Administration - Human Resource Management" -> specialisation "People,
    Organisations & the Future of Work". Left unset: "Health Sciences -
    Innovation in Healthcare" (its page redirects to the generic
    specialisations overview; the current master lists only two
    specialisations).
  - **Tilburg University Bachelor Programs (Turkish Students Only) (241)
    — 0/2**: the two rows are umbrella placeholders ("Bachelor Programs
    (Turkish only)", "Master Programs (Turkish students only)"; type
    "Other Credentials"), meaning "apply to any Tilburg BA/BSc/MA/MSc via
    this channel", not single programs. No single official program page
    exists; left unset by design.
  - **Webster University Leiden (133) — 8/8 (100%)**: all on
    `webster.nl/academics/*.php` (listing pages `graduate.php` /
    `undergraduate.php`). Name drift handled: "International Relations
    (MA)" -> "International Relations and Security Studies (MA)";
    "Management: Emphasis on International Business (BA)" -> current
    "Business Administration with an Emphasis in International Business
    (BS)".
  - **ONCampus Amsterdam (327) — 6/6 (100%)**: the pathway provider has
    only two program pages. All five "MQP - <subject>" rows share
    `oncampus.global/our-study-centres/oncampus-amsterdam/oncampus-
    amsterdam-mqp` (its body lists the Business, Accountancy and Control,
    Data Science and Business Analytics, Economics and Econometrics
    pathways); "UPP - Business" -> `/oncampus-amsterdam-upp` (lists the
    Business pathway modules).
  - **Fontys (59) — 34/43 (79%)**: pattern `fontys.nl/en/Programmes/
    <Name>-<level>-full-time.htm`, all re-checked. Left unset (9): the 7
    Venlo/Plymouth MSc rows (Business and Management x2, Finance x2,
    International Logistics & SCM, International Procurement & SCM,
    Operations & SCM) — Fontys marks the logistics MSc "no longer
    offered" and the others 404 / do not exist; "Music and Performing
    Arts" (redirects to "Conservatory of Music", a different name);
    "ICT Software Engineering" (4-year row; only the 3-year *accelerated*
    ICT & Software Engineering page exists).
  - **Saxion (332) — 17/18 (94%)**: `saxion.edu/programmes/{bachelor,
    master}/<slug>`. Left unset: "Facility and Real Estate Management"
    (master's page now 404 "no longer exists").
  - **Wittenborg (58) — 40/41 (98%)**: `wittenborg.eu/<slug>.htm`. Left
    unset: "Master of Business Management with specialisation in Tourism &
    Hospitality" (site has separate "Tourism & Travel" and "Hospitality"
    MBM pages, no combined one; not assumed).
  - Live test links: `https://paneledu.com/university?id=59` (Fontys),
    `?id=327` (ONCampus Amsterdam), `?id=326` (Radboud TR), `?id=332`
    (Saxion), `?id=241` (Tilburg TR), `?id=325` (Twente TR), `?id=133`
    (Webster Leiden), `?id=58` (Wittenborg).

- **source_url rollout, batch 10 — Spain part A: universities/design
  schools (2026-10-08)**: four entities (Spanish business schools are
  covered by separate batches). Verified: 125 active rows. **Overall:
  114/125 (91.2%)**; all saved URLs re-fetched, titles/h1 match.
  - **Istituto Europeo di Design (Barcelona) (330) — 20/22 (91%)**:
    `ied.es/cursos/barcelona/{master,postgrado,foundation,
    bachelor-of-arts-honours,titulo-de-grado-superior-en-diseno}/<slug>`
    (page titles are partly Spanish). "Graphic Design, pathway in
    Advertising" maps to a page whose h1 is now "...pathway in Art
    Direction" (title still says Advertising). Left unset: "Food Design"
    (slug only resolves to the *Bilbao* campus master) and "Design for
    Sustainable Fashion Technology" (slug redirects to Fashion Systems;
    program not in the current 2026/27 Barcelona master's list).
  - **Schiller International University - Madrid (260) — 12/13 (92%)**:
    `schiller.edu/programs/<slug>/`. Left unset: "BS - Applied
    Mathematics and AI" (no program page exists, only blog posts and a
    campus page; guessed slugs 404).
  - **UCAM (Murcia) (31) — 17/18 (94%)**: `international.ucam.edu/
    studies/<slug>` (sports programmes under `/spanish-sports-
    university/`). Left unset: "Master's Degree in Tolerance Studies and
    Global Peace" (only a PDF brochure; no program page).
  - **Universidad Europea de Madrid (175) — 65/72 (90%)**:
    `universidadeuropea.com/en/<slug>/` and `creativecampus.
    universidadeuropea.com/en/<slug>/` for design programs. Left unset
    (7): Civil Engineering (guessed slug redirects to the generic
    engineering listing), Master's Digital Business (redirects to the
    Spanish *online* master), Master's Marketing (only "Digital Marketing"
    / "Marketing Management", different programs), Double Bachelor's
    Business Analytics and Economics, Advanced Degree in Fashion Design,
    International Construction Management MBA, Sports Tourism and
    Sportainment (no dedicated English page found).
  - Live test links: `https://paneledu.com/university?id=330` (IED
    Barcelona), `?id=260` (Schiller Madrid), `?id=31` (UCAM), `?id=175`
    (Universidad Europea de Madrid).

- **source_url rollout, batch 11 — Spain (business schools)
  (2026-10-08)**: the ten Spanish business-school entities. Verified via
  the admin API: 141 active rows, all `source_url` unset. **Overall:
  123/141 (87.2%)**.
  - **EU Business School - Barcelona (32) — 34/40 (85%)**: the sitemap
    only lists category pages, so harvested the school's listing pages
    (`/en/Programs/{Bachelor-s,Master-s-1,MBA,Foundation-Bridging}.html`)
    and verified each `...-Barcelona.html` page's title/h1 by fetch.
    Duplicate legacy rows (same program, two DB rows) share one page. Left
    unset (6): Master in Finance and Master in Management (not offered in
    Barcelona any more; `Finance-Barcelona.html` silently redirects to the
    *MSc International Banking & Finance* page, a different program, so
    rejected), Master in Business Analytics & Data Science (404 for
    Barcelona), "BA Communication & Public Relations" (no page by that
    name), and the two "(London Metropolitan University Diploma)" MBA/MSc
    variants (the live pages never mention that award).
  - **EAE Business School (33) — 13/13 (100%)**: `eaebarcelona.com/en/...`
    program pages plus `eae.es/en/full-time/...` for the Big Data,
    Digital Marketing & E-commerce and Luxury MBA rows. Several programs
    have been renamed (Big Data -> "Business Analytics & AI" on the
    Barcelona site), so the eae.es page with the original name was used.
    "International MBA Barcelona-Berkeley" links to the International MBA
    page (it does not mention Berkeley).
  - **Barcelona Executive Business School/BEBS (54) — 13/13 (100%)**: the
    real domain is `bebs.org` (the `bebs.edu.es` style domains do not
    resolve); all links from `bebs_programs-sitemap.xml`. The "MBA
    International e-Supply Chain" row maps to the renamed "MBA in Supply
    Chain and International Maritime Logistics".
  - **ESEI Business School (122) — 9/10 (90%)**: `eseibusinessschool.com`
    (`esei.edu` is unreachable) via `programmes-sitemap.xml`. The two
    "Business Management" rows split by duration (3 years -> bachelor, 1
    year -> master). Left unset: "International Business" (no such
    programme; only "International Relations and International Business").
  - **European School of Economics - Madrid (35) — 12/15 (80%)**: ESE has
    one multi-campus site, `ese.ac.uk`, whose `/locations/ese-madrid` page
    lists the Madrid courses (`ese.education` is a dead WordPress
    subdomain). Left unset: "BSc International Economics and Political
    Science" (closest is "Global Political Sciences", different), and the
    two "Short Courses with 3 months internship" rows (generic).
  - **INSA Business School (142) — 18/19 (94.7%)**: this is INSA Barcelona
    (`insabarcelona.com`, NOT `insa.es`/`insa.cat`, which are unrelated
    sites), harvested from `estudios-sitemap.xml`. Left unset: "Master in
    e-Tourism & Revenue Management" (no such page).
  - **Toulouse Business School Barcelona (34) — 10/13 (77%)**:
    `barcelona.tbs-education.com` returns a Cloudflare 403 to every fetch,
    so URLs are WebSearch-only, matched on result titles. "Digital
    Transformation" and "Digital Marketing and Analysis" pages carry the
    renamed titles (…& AI for Business; AI-Driven Digital Marketing &
    Analytics). Left unset: MSc Marketing Management (its slug now serves
    the renamed AI-Driven Digital Marketing page), MSc Tourism & Hospitality
    Management (only a generic landing page), MSc Fashion and Luxury
    Management (live program is named "Fashion & Luxury Marketing", mapped
    to the other row only).
  - **ASCENCIA VALENCIA (221) — 6/10 (60%)**: a pathway-style catalog
    (MS Elementary Education, diplomas, MBAs) assembled from aggregator
    listings; the real campus site is `ascencia-business-school.es`, which
    was returning HTTP 522 throughout, so the six links come from WebSearch
    result titles only (not re-fetched). Left unset: both F&B and
    Hospitality *diplomas* (only the MBA pages surfaced), "MS in
    International Marketing" and "Ms in Elementary Education" (no page).
    Worth re-verifying once the site is back up.
  - **Geneva Business School (292) and (Spain campus) (301) — 4/4 (100%)
    each**: `gbsge.com` is Cloudflare-blocked (WebSearch only). Bachelor
    and Master of International Management are single multi-campus pages
    (Geneva/Barcelona/Madrid) so the Barcelona and Madrid rows of both
    entities share them. (`gbs.edu` is an unrelated US school.)
  - Live test links: `https://paneledu.com/university?id=32` (EU),
    `?id=33` (EAE), `?id=54` (BEBS), `?id=122` (ESEI), `?id=35` (ESE),
    `?id=142` (INSA), `?id=34` (TBS), `?id=221` (Ascencia), `?id=292`
    and `?id=301` (Geneva Business School).

- **source_url rollout, batch 12 — France, 22 entities (2026-10-08)**:
  verified via the admin API: 168 active rows across the 22 French
  entities, all `source_url` unset except 1 pre-existing (CY Tech's Big
  Data DU, left untouched). **Overall: 130/168 (77.4%)**, 129 new links.
  Lower than earlier batches mainly because 4 of the 22 entities (15 rows)
  belong to one school group whose websites are currently down (see below). Method: sitemaps /
  WP-REST / listing pages harvested with curl, names matched offline, then
  each final page's title/h1 checked by fetch; several stale slugs
  redirected to a generic listing or to a *different* program (EDC's
  "business consulting" slug lands on Business Development; PSB's
  "sustainability & business development" slug lands on International
  Management) and were rejected.
  - **100%**: EPITA (55) 4/4 (`/en/*-program-overview/`), IMT Atlantique
    (218) 5/5 (exact `msc/<track>` pages, only the `/fr/` paths resolve —
    the `/en/` ones 404), Istituto Marangoni Paris (168) 19/19 (pages are
    multi-campus, one page per course name), Rennes SB (305) 12/12, ISC
    Paris (312) 9/9 (two bachelors use the French pages, which are the
    only ones that exist), Sup de Luxe (311) 4/4, Vatel (219) 2/2 (the
    pages list the "European Bachelor/MBA" degree names verbatim), TOP
    Tech College (215) 8/8 (all from its WP REST `master-programs` page),
    CY Tech (308) 3/3.
  - **Toulouse Business School (56) — 13/13, WebSearch-only**:
    `tbs-education.com` returns 403 to every fetch, so every link comes
    from a real WebSearch hit whose title matches the program (none could
    be fetched to confirm the final page). "MSc International Business"
    uses the Toulouse-campus page (a separate Barcelona page exists).
  - **KEDGE (304) — 15/17**: programme list on `etudiant.kedge.edu`, plus
    `student.kedge.edu` (English) and `wine.kedge.edu`. Unset: "MSc
    Digital Marketing and Sales" and "MSc Sustainable Finance" (search
    results show pages but the live URLs 404; the French "Marketing
    Digital & Data" is a different Mastère Spécialisé).
  - **Montpellier BS (57) — 7/10**: site moved to the new `mbs-education.com
    /international/our-programmes/...` tree. Unset: "Management (Grande
    Ecole)" (typed Bachelor in the DB, the Grande Ecole page is a Master,
    so the level conflicts), "MSc Complex Project Management" and "MSc
    Digital Transformation & Business Consulting" (both 404 live).
    "MA in Management" -> Grande Ecole Programme (Master in Management).
  - **Paris School of Business (302) — 9/11**: unset "MSc International
    Management and Global Leadership" (live page is "...& Business
    Development") and "MSc Sustainability and Business Development".
  - **Schiller Paris (306) — 11/13**: Schiller pages are university-wide
    (all campuses). Unset: "BSc Applied Mathematics and AI" and "MBA in
    International Business" (both redirect to other programs).
  - **EDC Paris (307) — 6/10**: unset Business Consulting, E-Business &
    Digital Transformation, Finance, and Strategic Supply Chain (the
    closest, "MSc Supply Chain Strategy", is not provably the renamed
    program). "MSc Global Sports Management" links EDC's own URL, which
    redirects to the partner Sports Management School page of the same
    name.
  - **Aivancity (309) — 3/4**: "MSc AI and Data Science" -> its Grande
    Ecole program page (titled MSc AI & Data Science). Unset: the BSc (the
    live bachelor is "Applied AI", not "AI and Data Science").
  - **Collège de Paris group — 0/15 (College de Paris 213: 0/5, Ecole
    Conte 214: 0/6, ECEMA 216: 0/1, KEYCE 217: 0/3)**:
    these are all brands of the Collège de Paris group; their programs
    lived on `collegedeparis.com/programs/...` (confirmed via Wayback
    URLs and search hits), but that domain and `collegedeparis.fr` now
    serve an OVH "Site not installed"/404 for every path, so no page can
    be verified. ECEMA's own `ecema.fr` only lists French-language
    mastères (e.g. "Manager des Organisations à l'International"), not
    "International Sales Management". Worth re-checking if the site
    returns. Top Tech College, also in the group, has its own working
    site, hence the 100%.
  - **École de Management Appliqué (256) — 0/7**: `ema.education` now only
    lists a BTS, a "Bachelor Applied Management and Economics" and an "MBA
    Sustainable Leadership"; the old Mastère/Bachelor in Business Law /
    Finance / Creative Industries pages 404, so the DB rows look
    discontinued. Not linked, not deactivated.
  - **ESIGELEC (310) — 0/2**: the only official English page is the single
    "Master of Technology" overview covering both tracks (EES and SEDT);
    its h1 names neither, so it was not used.
  - Live test links: `https://paneledu.com/university?id=55`, `?id=56`,
    `?id=57`, `?id=168`, `?id=213`, `?id=214`, `?id=215`, `?id=216`,
    `?id=217`, `?id=218`, `?id=219`, `?id=256`, `?id=302`, `?id=304`,
    `?id=305`, `?id=306`, `?id=307`, `?id=308`, `?id=309`, `?id=310`,
    `?id=311`, `?id=312`.

- **Batch 13 (UK pathway-partner and top-tier universities) - University of Surrey (EB UK), University of Bristol (2026-10-08)**:
- **Batch 13 (UK pathway-partner and top-tier universities) - The University of Manchester (Turkish Students Only), Anglia Ruskin University (2026-10-08)**:
  Coverage from the live API: Manchester 424/500, Anglia Ruskin 118/147 (3 of this batch's 32 rows; the rest were linked earlier). Method: Manchester's sitemap-index (2027 undergraduate and masters course sitemaps) was fetched, every page was fetched without following redirects, and only HTTP 200 pages whose h1 matched the program name and level were used (21 redirecting and 5 404 pages excluded). Judgement calls: where both a BSc/BEng and an integrated-master page exist, 3-year rows went to the bachelor page and 4-year rows to the MSci/MEng/MEnvSci page; ambiguous BA-vs-BSc or MA-vs-MSc pairs (Geography, American Studies, Economics, Criminology) were left unlinked; MSc Management was chosen over MRes. Language-combination rows (Linguistics/History/Politics/English/Film/Art History/IDM/Modern Language and Business with X) share the single umbrella 'and Modern Languages' page, dental rows use the '(Clin)' pages, 'MBA' uses the Full-Time MBA page, and two Data Science rows use the renamed 'Data Science and Artificial Intelligence' pages; these can be nulled if a stricter standard is wanted. Anglia Ruskin: www.anglia.ac.uk is unreachable, aru.ac.uk was used, and WebSearch hits for most courses were stale (the URLs now redirect to listings), so only 3 live 200 pages were linked (Agri-Food Technology, Entrepreneurship, Tourism Management).
- **Batch 13 (UK pathway-partner and top-tier universities) - University of Brighton, Brunel University London (EB UK), Queen Mary University of London (Turkish Students Only) (2026-10-08)**:
  coverage (linked/total, from the save results): **Brighton 145/209, Brunel 172/227, Queen Mary 93/158**. Method: Brighton from `sitemap.xml` (`/courses/study/*.aspx`), each page fetched without redirects (HTTP 200) and matched on its h1 including level; Brunel by deriving `/study/courses/<slug>` from the name and accepting only a 200 whose h1 equals the program name (stale slugs 301/404 and were left unlinked); Queen Mary by `/undergraduate/coursefinder/courses/2026/<slug>/` (200, title equals name). Judgement calls: Brunel/Brighton January and September intake rows share one course page; a few near-name matches were accepted (Brighton "Sport Journalism" to "Sports Journalism", "Social Science" to "Social Sciences", "with foundation year" to "with integrated foundation year", "Electronic and Communications" to "Communication"; Brunel "Biomedical Sciences BSc" to "Biomedical Science BSc", "Geograpgy" typo to Geography BSc, duplicate Criminology row). Left unlinked: Queen Mary "with Year Abroad / Industrial Experience / Integrated Foundation" variants (no own page), duplicate-named Queen Mary foundation rows, Brunel LLM duration variants and discontinued courses (slugs redirect to listings), Brighton courses absent from the sitemap, Brighton "Pharmacy MPharm with integrated foundation year" (site only has a "preparatory year" page).
  coverage from the live public API (`/api/public/programs?entity_id=`, counting `source_url`): **Surrey (151) 198/302, Bristol (154) 169/302**; the 3 part-time/online Bristol rows were skipped on purpose. Method: official sitemaps (Surrey Drupal `sitemap.xml?page=N`, Bristol `sitemaps/sitemap-ug.xml` and `-pg.xml`) matched to row names offline, then every candidate fetched with a browser User-Agent, no redirects, HTTP 200 required, and the page title/h1 compared with the row name and degree. Flagged: Surrey undergraduate pages are one per subject and cover the BSc/BEng/MEng/"with Professional training" variants (title e.g. "Chemical Engineering BEng (Hons) or MEng"), so those variant rows share a page; Surrey "Business Management (X)" rows link to the "Business Management with X" page and "Music MMus" is accepted. Rejected: Surrey "BA Environment and Sustainability" and "MChem Medicinal Chemistry" (page is BSc only), and ~100 Surrey slugs that 404 or 301 to a subject listing or a differently named course (e.g. Translation MA -> "Translation and AI MA"); Bristol UG pairs whose 2026/2027 URL 302s (e.g. Economics and Finance), Bristol language-combination degrees (no page of their own in the sitemap), and the MSc/MA/Education pathway rows whose slugs 404 (a search hit for MSc International Development was stale: it now 404s). Bristol "Perfusion Science" (page is "Clinical Perfusion Science") and "Applied Neuropsychology (Bristol-based)" were left unlinked as ambiguous.
- **Batch 13 (UK pathway-partner and top-tier universities) - University of Exeter (Turkish students only), University of Sheffield (Turkish Students Only), University of Warwick (Turkish Students Only) (2026-10-08)**:
  coverage from the live public API (`/api/public/programs?entity_id=`, counting `source_url`): **Exeter (343) 311/340, Sheffield (358) 154/165, Warwick (348) 191/204**. Method: official sitemaps (Exeter `sitemap-en.xml` filtered to `/undergraduate-degrees/` and `/masters-degrees/`, Sheffield `sitemap.xml?page=1,2` course URLs under `/undergraduate/courses/2027/` and `/postgraduate/taught/courses/2027/`, Warwick `sitebuilder2/api/sitemap` pages for `/study/undergraduate` and `/study/postgraduate`; Warwick needs the trailing slash) matched offline to row names and level, every candidate fetched with a browser User-Agent, no redirects, HTTP 200 required and h1 compared. Sheffield row names carry no degree, so the degree suffix was chosen from level and duration (3-year Bachelor to BA/BSc/BEng/LLB, Master to MSc/MA/LLM). Flagged: Exeter masters pages that WebSearch still lists (e.g. Computational Engineering, Publishing, Financial Economics) now 301/404 to a generic page and were not linked; Exeter "Middle East Studies MRes" was linked to "MRes Middle East Studies (Social Studies)" and "LLM Intellectual Property and Technology" to "LLM Intellectual Property Law and Technology" (name differs slightly); Exeter Cornwall History rows use the `-cornwall` slugs whose h1 omits "(Cornwall)". Sheffield Economics and Geography (BA vs BSc both exist) were left unlinked as ambiguous, as were Law (Graduate Programme) (page is LLB), Pharmacy (MPharm), Urban Planning (MPlan) and the integrated-only Architectural Engineering and Civil and Structural Engineering. Warwick "with Industrial/International Placement" Bachelor rows were linked to the only pages of that name, which are MBio/MChem integrated-masters pages, and "MORSE MMORSE", "Mathematics and Physics MMathPhys" to their own pages; Behavioural and Economic Science (two track pages), Linguistics with Modern Language and Modern Languages with Translation (titles differ) were left unlinked.
- **Batch 13 (UK pathway-partner and top-tier universities) - Manchester Metropolitan University (Turkish Students Only), Swansea University (2026-10-08)**:
  coverage from the live public API (`/api/public/programs?entity_id=`, counting `source_url`): **Manchester Metropolitan (359) 243/261, Swansea (253) 171/229**. Method: Swansea `sitemap.xml` course pages plus the school listing pages (`/undergraduate/courses/`, `/postgraduate/taught/`) were fetched without redirects (HTTP 200) and matched on the page title (name plus degree); MMU's sitemap has no course pages, so course links were crawled from the `/study/{undergraduate,postgraduate}/subject/*` pages, and slug candidates for unmatched rows were fetched too. MMU returns HTTP 200 for unknown slugs (soft 404), so a link was accepted only when the first `<title>` named the programme and level. Judgement calls: Swansea combined pages (e.g. `BSc (Hons) / MSci (Hons)`, `MSc / PGDip`) are linked for the BSc/MSc rows; MMU `Craft (MA/MSc)` is linked to the MA Craft page; MMU Foundation Year and Top-up rows are linked to their own pages; `Economics (Foundation Year)` was left unlinked because both a BA and a BSc variant exist. About 58 Swansea rows (e.g. Business Management specialisms, several MSc Finance/Management variants, Accounting BSc) and 18 MMU rows have no matching live page and stay unlinked.
- **Batch 13 (UK pathway-partner and top-tier universities) - University of Birmingham, Bournemouth University (EB UK) (2026-10-08)**:
  coverage from the live public API (`/api/public/programs?entity_id=`, counting `source_url`): **Birmingham (104) 195/375, Bournemouth (79) 111/157**. Method: Birmingham's course pages are not in `sitemap.xml`, so the subject index `/study/{undergraduate,postgraduate}/subjects` was crawled to every `*-courses/<slug>` page, each fetched without redirects (HTTP 200) and matched on its `<title>` including award; Bournemouth blocks bots (Cloudflare 403 on sitemap and course pages), so only WebSearch hits on `bournemouth.ac.uk/study/courses/...` whose title names the program were used. Judgement calls: Birmingham Dubai-campus rows, online/distance/blended rows and pathway variants without their own page (e.g. Advanced Chemical Engineering with Energy, History/Music MA pathways except Musicology and Performance, mapped to the pathway pages) were left unlinked; many Birmingham rows have no page any more (course catalogue reorganised); Bournemouth pages marked second/final-year entry only (Politics, English, Archaeology and Anthropology, Photography), closed or not recruiting (International Political Communication, Tourism Management), and archived Forensic Biology were skipped; Bournemouth BA/BSc and duplicate-name rows share one page where the title matched.
- **Batch 13 (UK pathway-partner and top-tier universities) - University of Essex (EB UK), University of Westminster (2026-10-08)**:
  coverage from the live public API (`/api/public/programs?entity_id=`, counting `source_url`): **Essex (81) 254/393, Westminster (103) 140/203**. Method: Westminster's `sitemap.xml?page=N` lists the `*-courses/<year>/<intake>/<mode>/<slug>` course pages; all 455 were fetched without redirects (HTTP 200) and matched to rows on the exact `<h1>` (name + award, normalised), choosing the `/full-time/` variant (2027-28 preferred) and never part-time, distance or block-release variants. Essex's sitemap has no course pages and its search is behind a JS challenge, so the course codes were enumerated by fetching `/courses/{UG,PG}00001-01899/{1..3}` (plus variants seen on the subject pages) without redirects, and each 200 page's `<title>` (e.g. `BSc (Hons) Accounting Degree`) was matched exactly to the row name and award; variant `/1` is preferred (variants such as `(International)` or `(Including Foundation Year)` only match if the row names them), and the saved URL is the verified `/courses/<code>/<variant>` form. Judgement calls: Westminster `Teaching English to Speakers of Other Languages MA` linked to the `(TESOL) MA` full-time page (same course, acronym added); `Master of Business Administration: The Essex MBA` linked to variant `/1`. Left unlinked: renamed or discontinued titles with no current page (e.g. Essex `BSc Marketing`, `MSc Speech and Language Therapy` whose live page is `(Pre-Registration)`; Westminster `Accounting BSc`, `Biomedical Sciences (...)` pathways, `Arabic and English Language BA`) and the one part-time row.
- **Batch 13 (UK pathway-partner and top-tier universities) - Royal Holloway University of London, University of Liverpool (EB UK), UWE Bristol (2026-10-08)**:
  coverage from the live public API (`/api/public/programs?entity_id=`, counting `source_url`): **Royal Holloway (153) 178/286, Liverpool (152) 181/249, UWE Bristol (160) 105/156**. Method: Royal Holloway from `sitemapxml/` (`/studying-here/{undergraduate,postgraduate}/<dept>/<slug>`), slug matched to the row name, every candidate fetched without redirects at the trailing-slash URL (HTTP 200) and kept only if the `<title>` (name + award) equalled the row; Liverpool by deriving `/courses/<name>-<award>` slugs (404 on stale slugs) and requiring the title to equal the row name, plus `-msc/-ma/-llm/-mph` variants for rows lacking an award; UWE from the `courses.uwe.ac.uk/Search?pageSize=5000` listing (the main sitemap has no course pages) matched on subject + level family and verified by title. Judgement calls: UWE `Accounting and Finance BA(Hons)` and `Economics BSc(Hons)` linked to the BSc/BA pages of the same name (award letter differs); UWE `MBA` linked to the full-time MBA page; both `Geography` BA/BSc rows linked to their own awards; Liverpool `Mathematics with Languages` 3-year and 4-year rows share one page; Royal Holloway rows for `Social Science`, `Terrorism and Counter-Terrorism Studies`, `International Relations` MSc and `International Business Management (Strategy and Leadership)` were accepted on h1/path level where the title lacks an award. Left unlinked on purpose: renamed courses (e.g. Royal Holloway `International Business Management`, `History: Hellenic Studies`, `Victorian Literature, Art and Culture`; Liverpool `Human Resource Management`, `Entrepreneurship and Innovation Management`, `Accounting and Finance BA`), Royal Holloway integrated-masters rows with no own page, and rows with no current page.
- **Batch 13 (UK pathway-partner and top-tier universities) - The University of Edinburgh (Turkish Students Only), King's College (Turkish Students Only) (2026-10-08)**:
  coverage from the live public API (`/api/public/programs?entity_id=`, counting `source_url`): **Edinburgh (344) 398/424, King's College London (346) 109/110**. Method: Edinburgh from the programme A-Z lists on `study.ed.ac.uk/programmes/{undergraduate,postgraduate-taught}-a-z` (the old `ed.ac.uk/studying/.../degrees` URLs now 301), names normalised and level-matched, every candidate fetched without redirects (HTTP 200) with the page `<title>` and `<h1>` equal to the listed programme title. King's: 47 matched from `sitemap*.xml` course URLs, 41 more by slug pattern with exact-title verification at HTTP 200, and 21 via WebSearch hits on kcl.ac.uk whose titles name the course (KCL rate-limited at 429 after parallel fetching, so later checks were sequential). Judgement calls: Edinburgh 'Computer Science' left unlinked (BEng and BSc both exist, row does not say which); Design Informatics 'MA' row skipped (only an MSc exists); unlabelled 4-year rows linked to the BSc/BEng (Hons) page not the integrated master's; 'Medicinal and Biological Chemistry MS' linked to the MSc page; Veterinary Medicine linked to the BVM&S page; MBChB linked to the 6-year programme page; eca MA rows linked to their '(eca)' pages. Unlinked Edinburgh (about 26): programmes whose old pages now redirect to subject pages (e.g. Portuguese, Persian, several joint-language degrees) and a few absent from the A-Z (e.g. Fire Engineering Science, Human Complex Trait Genetics). King's: the MNurs nursing row is unlinked. KCL iBSc rows are intercalated programmes for medical students only (linked as listed; flag if they should be hidden).



- **Closed-campus removal (2026-10-04)**: on the owner's instruction, the
  entities that no longer exist were removed from the catalog entirely
  instead of being left linkless: SRH University campuses **Cologne,
  Fuerth, Hamburg, Munich, Stuttgart** (closing; no new enrollment, 30
  programs) and **Leicester Global Study Centre** (Navitas partnership
  ended Sept 2024, 5 programs). 35 programs + 6 entities (with their
  locations/orbit configs) deleted via the admin API after confirming no
  application referenced them. Catalog is now 23,031 programs / 334
  entities. A JSON backup of the deleted program rows was kept in the
  session scratchpad only (not in git). Remaining SRH campuses: Berlin,
  Dresden, Heidelberg, Leipzig.
- **Unmatched legacy rows deactivated (2026-10-04)**: on the owner's
  instruction, the 21 IU (11) and Cologne Business School (10) programs
  with no verifiable current page were set `status='inactive'` (not
  deleted) so they no longer show publicly; reactivate any of them from
  the admin panel if a real page turns up. Both institutions now have
  every *active* program linked (IU 21/21, CBS 9/9, PFH 7/7). Row ids/names
  kept in the session scratchpad only.
- **Orbit 3D view fixed (2026-10-04)**: no code change — the Google Cloud
  project behind the key needed (1) Map Tiles API enabled, billing linked,
  and (2) Map Tiles API added to the key's API restrictions. Verified with
  a referer-matched request to `tile.googleapis.com/v1/3dtiles/root.json`.

## In progress / next
- Programs page pagination (`/programs` still loads all at init) ✅ DONE (2026-07-21)
- University logos (upload/link + display on cards) ✅ DONE (2026-07-21)
- SEO meta tags (dynamic per university detail page) ✅ DONE (2026-07-21)
- Sitemap / robots.txt ✅ DONE (`public/sitemap.xml`, `public/robots.txt` live)
- Admin dashboard charts (lead funnel, conversions) ✅ DONE (2026-07-21)

### Durable critical-alert monitoring ✅ DONE (2026-08-28)
Replaced the temporary session-scoped Gmail-checking stopgap with a permanent,
app-side health check — scope decided: **critical errors only** (DB down /
deploy failed), not a Gmail security-mail scanner (that needs a separate
OAuth integration, out of scope for now).

- `POST /api/deploy` now writes each deploy's outcome to `logs/last-deploy.json`
  (`{ok, timestamp, output}`) and, on failure, immediately emails a critical
  alert via `sendCriticalAlert()` (`utils/mailer.js`).
- `GET /api/auto/monitor` (new, `CRON_SECRET`-gated, same pattern as
  `/api/auto/remind`): checks DB connectivity (`SELECT 1`) and the last
  deploy's outcome; emails a critical alert only if something is actually
  wrong, otherwise responds silently (`{ok: true, problems: []}`).
- Alert destination: `NOTIFY_EMAIL` (`info@paneledu.com`), via Resend — same
  verified sender as everything else.

**cPanel cron job: ✅ live (2026-09-18)** — confirmed working, returns
`{"ok":true,"problems":[]}`:
```
curl -s -H "Authorization: Bearer <CRON_SECRET>" -H "User-Agent: Mozilla/5.0" "https://paneledu.com/api/auto/monitor"
```

**Explicitly out of scope (not built):** scanning Gmail for security/abuse
notices from Google Cloud/registrar/hosting, and DMARC/SPF failure-rate
alerting — both would need a separate inbox-reading integration (OAuth),
which is a bigger, separate piece of work if wanted later.

## Future / larger

### AI Data Agent + Contribution Review Queue
Goal: an agent that compiles ranking data and English-taught Bachelor/Master
programs (with admission requirements) by reading official sources, and submits
its findings for admin review with a source link to verify accuracy.

**Design — split into two independent parts so the agent can never write live data directly:**

1. **Contribution Review Queue (admin panel) — build first, useful on its own**
   - New `contributions` table: `id, type (entity|program|ranking), target_id (nullable
     for new records), payload JSON, source_url, submitted_by, status
     (pending|approved|rejected), reviewer_note, created_at, reviewed_at`.
   - Admin "Review" section: list pending contributions; each shows proposed data
     **side-by-side with current data**, a clickable **source URL**, and
     Approve / Edit-then-approve / Reject buttons.
   - Approving writes the payload into the live `entities` / `programs` tables.
   - API: `POST /api/contributions` (token-gated, used by the agent),
     `GET /api/admin/contributions`, `POST /api/admin/contributions/:id/approve|reject`.

2. **The Agent (separate offline worker, not in the web app)**
   - Rankings: QS, Times (THE), Shanghai (ARWU), US News Global, Leiden.
     Leiden has a CSV download; others are published tables. Import once,
     refresh yearly. Most tractable, high accuracy.
   - Programs + requirements: LLM with web access reads each university's
     official catalog, extracts English-taught Bachelor/Master programs and
     requirements (IELTS/TOEFL, GPA, deadlines, tuition), and submits each as a
     contribution **with the exact source page URL**.
   - Runs in batches; output always lands in the review queue, never live.

**Feasibility notes / risks:**
   - Rankings ingestion is straightforward (finite, yearly).
   - Program extraction is feasible with current LLMs but accuracy varies —
     human review (the queue above) is mandatory. JS-rendered pages need a
     headless browser; some sites have anti-bot measures; data needs yearly
     refresh. Respect each source's Terms of Service.

## Big vision — full applicant funnel (paneledu.com) — planned 2026-06-27

A multi-epic plan to turn the site into an end-to-end study-abroad application
platform. Mobile-first is a HARD requirement across every epic (most users are
on phones — zero layout shift, fully responsive). No email is collected during
browsing; email is only captured at "Apply" or to view a test result.

**Full audit done 2026-09-20** — most of this section was stale: 6 of 8 epics
turned out to already be built (from earlier sessions, never logged here).
Re-verified against the actual code, file by file. Corrected below.

### Epic 1 — Simplified eligibility funnel ✅ DONE
`public/match.html` + `public/js/match.js` — 7-step chip wizard (education
status, degree, fields of interest, English level A1–C2 buckets, budget,
region, AP/IB), mobile-first, exactly matching the original spec. Ranks
client-side against `/api/public/programs` (`rankSchools`/`scoreProgram`,
match.js:117–153) by English fit + rank band + budget comfort + AP/IB bonus.
Discipline tag prerequisite: `programs.field` column, live in
`/api/public/filter-options` and `/programs` filter chips. One shortcut, not
a blocker: **region is a hardcoded JS map** (match.js:49–64), not DB-driven —
fine as long as the 5 focus countries don't grow much.

### Epic 2 — Results list + richer 3D detail page ✅ DONE
match.js results show ranked schools with "easiest acceptance" badges and
expandable department dropdowns. Orbit 3D page already has the corner info
panels (departments, fee, language, intake) — see the Orbit HUD design-
identity work above.

### Epic 3 — Application flow ("Apply now") ✅ BUILT (2026-09-21), needs live verification
Backend was already complete (`database/add_applications.sql`,
`routes/applications.js`). `public/apply.html` now also collects identity
info (DOB, place of birth, nationality, residence, address, high school —
optional, both in shortcut and funnel/cold-start mode) and, after a
successful submission, shows a document upload step scoped to **only
transcript + English test proof** (no passport/diploma/YKS/ÖSYM upload at
this stage, per direction 2026-09-21 — passport comes later in the process).
The English-proof row shows an affiliate link to the specific test
(IELTS/TOEFL/Duolingo/PTE/Cambridge) the chosen program requires when the
student doesn't have a score yet.
Verified via curl against production, then via an automated Playwright pass
against production (2026-09-22) — shortcut mode, funnel mode (all 7 steps),
document upload scoping, the IELTS affiliate hint, and mobile layout for
most steps all confirmed working. A few items are still open (admin-side
display — needs a human with admin login; mobile document-upload screen —
inconclusive due to sandbox network flakiness, not a suspected bug). See
`docs/APPLY_FLOW_CHECKLIST.md` for the itemized results.

### Epic 4 — Pre-acceptance ("ön kabul") engine ✅ DONE
`database/add_preacceptance.sql`, `routes/applications.js` (`POST
/:id/preaccept`), `utils/pdfgen.js` (PANELEDU-branded PDF, explicitly not a
university decision), `public/acceptance.html` (public verification by ref).

### Epic 5 — Admin: application & document management + reminders ✅ DONE
Admin panel has an Applications section and a Document Review queue.
Reminders: per-application, bulk, cron-callable (`/api/auto/remind`), plus
`scripts/remind.js` for stale applications.

### Epic 6 — English level test (lead magnet) ✅ DONE, verified live (2026-09-19)
20-question CEFR test, email-gated result delivery, admin panel section,
now also creates a lead (2026-09-19). Full details above.

### Epic 7 — Affiliate marketing infrastructure ✅ DONE (placeholders), verified live (2026-09-22)
Two separate things got conflated in the original plan:
1. **"Refer a lead to us" affiliate program — already built**:
   `users.affiliate_code`, `leads.referred_by`, `routes/affiliate.js`
   (dashboard, stats), `public/affiliate/index.html`.
2. **Provider-side links (IELTS/TOEFL/Duolingo/PTE/Cambridge) — tracked-
   redirect infrastructure built (2026-09-22)**: new `affiliate_links` table
   (provider_key, label, url, clicks), `GET /api/go/:provider` (counts the
   click, 302s to the current URL), admin **Affiliate Links** panel section
   (edit url/label per provider, see clicks — no deploy needed to change a
   destination). Every hardcoded provider URL (test.html result page,
   result email, apply.html's English-proof hint) now goes through
   `/api/go/<provider>`. Verified live: all 5 providers 302 correctly,
   unknown provider 404s.
- **Still placeholders**: URLs are currently the providers' plain pages, not
  real commission links — swap them in via the admin panel the moment real
  affiliate accounts/links are supplied (user to supply); no code change
  needed for that.

### Epic 8 — AI data agent + contribution review queue — PART 1 ✅ DONE (2026-09-24)
**Part 1 — Contribution Review Queue: built and deployed.**
- `contributions` table (`type`, `target_id`, `payload` JSON, `source_url`,
  `submitted_by`, `status`, `reviewer_note`) — migration run in production.
- `POST /api/contributions` — token-gated (`CONTRIBUTIONS_TOKEN`) public
  submit endpoint for the future agent (or manual entry); verified live
  (returns 403 without a valid token, confirming the route is mounted).
- Admin: `GET/PATCH /api/admin/contributions`, `POST /:id/approve`,
  `POST /:id/reject`, `DELETE /:id` — approve writes whitelisted columns
  into `entities`/`entity_locations`/`programs` (new record or update to an
  existing `target_id`), never accepts arbitrary payload keys.
- Admin panel "Contributions" section — list with status/type filters, a
  review modal showing live-vs-proposed data side by side with an editable
  JSON payload, Approve/Reject actions.

**Part 2 — the actual AI agent (reads ranking sites / university catalogs,
calls `POST /api/contributions`) — NOT STARTED.** The queue above is useful
standalone (manual contributions can already be submitted for review), but
nothing yet generates contributions automatically. Needs a decision on:
data sources, run cadence/trigger, and where the agent itself runs.
- Prioritize a **partner school list** (user to supply) over raw QS top.

### Cross-cutting requirements
- **Mobile-first**: consistently present across pages already built.
- **Account types**: already beyond admin-only — `admin`, `advisor`,
  `affiliate`, `enduser` roles all exist and are in use (middleware/auth.js,
  `users.role`). Adding more (e.g. `counselor`) needs no schema change.
- **Payments** for application fees / pre-acceptance — confirmed **not
  started**, provider TBD (iyzico/PayTR for TR; Paddle/Lemon Squeezy for
  global USD; Stripe only via a foreign entity).
- **WordPress integration** — confirmed **not started**.

### WordPress integration
- WP on root domain for content/blog/marketing; Node app stays on subdomain.

### Additional account types
- Add new `role` values (e.g. `counselor`, `agent`) — no schema change needed.

## 2026-10-10: Match engine (agent groundwork)
- `/match` was returning nothing for any field choice (5 broad chips vs 90 fine `programs.field` values) and loaded only 10,000 of 23,120 programs. Matching is now server-side: `utils/matcher.js` (field/region/degree taxonomy, scoring, reasons), `GET|POST /api/public/match`, `GET /api/public/match/schema`. Listed in `llms.txt`.
- Agent plan: the AI data agent should call this endpoint as its "find schools" tool; extend `PROFILE_SCHEMA` rather than adding new parameters elsewhere. Possible next inputs: GPA, intake month, scholarship preference.

## 2026-10-16: University guides (SEO Q&A)
- `/blog/<slug>` guide per university + FAQ section on `/university?id=` + JSON at `/api/public/universities/<id>/guide`. Built by `utils/guide.js` from live program data (tuition, English, intakes, scholarships, rankings, location) + admin facts + country facts (`guide_profiles` table, created automatically). Spec of questions and admin fields: `content/guide/spec.js`.
- Admin: "University Guides" section (facts, per-question overrides, country facts, draft/published). Seeds: `content/guide/seed/` (Germany, Constructor University).
- Example done: Constructor University (id 47). Next: roll out to the other 21 German schools (facts per school from official pages), then other countries. Add a school = fill facts in admin, set Published.
- Open question: Constructor tuition in DB (EUR 14,737 to 21,053) vs official EUR 20,000/year (2026-27); DB IELTS 6 vs official 6.5.
- Google Trends has no official API; use Search Console queries once the site is verified to pick extra questions.

## 2026-10-16: Change log (what to verify by hand)
| Area | Page | Change | Check |
|---|---|---|---|
| Apply | /apply | GPA chips ascending (<60, 60-69, 70-79, 80-89, 90-100); birthplace and address removed (both modes) | chips order; submit a test application, no pob/address asked |
| Apply funnel | /apply | Continent options: Europe, North America (USA, Canada), Australia, UK (England, Scotland, Wales, Ireland); Asia removed; Ireland moved under UK; UAE no longer reachable here | each option lists the right countries |
| Apply funnel | /apply | Country names in Turkish; program types "Lisans (Bachelor Programs)" style | steps 2 and 3 labels |
| Step-flow buttons | /apply, /match | Action bar inline under last option on desktop, pinned on phones (rule in site.css `.cta-bar`) | desktop: button under options; phone: always visible |
| English test | /test | Email required before start, lead created at start (message updated with result); no email box at the end | start without email blocked; lead appears in Admin > Leads once, updated with level |
| Test to wizard | /test -> /match | "Find programs for your level" button; wizard opens with English level preselected plus a note | button after result; chip preselected; note shown |
| Guides | /blog/constructor-university-bremen, /university?id=47#rehber, /api/public/universities/47/guide | University Q&A guides from live DB values + facts; blog country filter | read the text, fix wrong facts in admin; tuition and IELTS conflict with official site |
| Admin | /admin > University Guides, Entities > Edit blog | Editable answers (prefilled), custom Q&A, country facts, draft/published | edit one answer, save, see it on the page |
| Match engine (10-10) | /match, /api/public/match | Server-side matching | run wizard with fields selected |
Open: Constructor tuition (DB 14,737 to 21,053 EUR vs official 20,000/yr), DB IELTS 6 vs official 6.5; UAE schools not reachable from the apply funnel; roll out guides to the other 21 German schools.

### To do after the 2026-10-16 checks (owner request, 2026-10-17)
- Merge Pathway, Foundation and Preparation (and Pre-Master / language preparatory) program types into ONE category/filter ("Hazırlık / Pathway") across /apply funnel, /programs filter, /match bridge routes and the guides. Do this after the manual checks are finished.
- Constructor University guide: kept as is for now (owner, 2026-10-17). Waiting for updated tuition, scholarship and loan info from the school; then update program fees and the guide facts in admin. Insider note (not published): IELTS 6.0 can be accepted after an interview, official minimum is 6.5.

## 2026-10-17: Guides admin restructure + exam guides
- Admin > University Guides has a content-type dropdown: Universities (country filter chips), Countries (list + edit), Exams, Other (empty).
- Exam guides (draft until published): IELTS, TOEFL iBT, Duolingo, PTE Academic, Cambridge, OMPT (Online Mathematics Placement Test, Dutch universities), SAT, ACT, AP, IB, GRE, GMAT. Content in `content/guide/exams.js`; fees/dates/centres are admin facts (blank until filled). English tests show live requirement stats from programs. Public at /blog/<slug> (category "Sınav Rehberi"), JSON at /api/public/exams/<key>/guide.
- Repeat English-test takers with an existing lead email get a dated student message on that lead (no second lead row).
- Done 2026-10-17: Foundation, Pathway, Pre-Master and Language Preparatory are one filter ("Hazırlık / Pathway") on /programs and the /apply funnel.
- Pending: Constructor update (tuition, scholarship, loans); verify exam facts and add fees/dates before publishing.

## 2026-10-17: Preparation provider import (INTO, Navitas, Kaplan, Study Group, ONCAMPUS)
Scope: UK, Canada, and Navitas Germany. Scraped from the providers' own pages by agents; 350 programs and 46 new centres were imported (prep programs 495 -> 845). Raw scrape files with source URLs and per-provider `gaps` notes: `docs/data/prep-scrape-2026-10-17/*.json`.
Blank fields to complete by hand (admin > Entities > centre > programs):
| Provider | Centres | Programs | No fee | No duration | No English req | No intakes |
|---|---|---|---|---|---|---|
| INTO | 9 | 31 | 31 | 16 | 28 | 11 |
| Kaplan | 14 | 95 | 4 | 92 | 94 | 1 |
| Navitas | 19 | 215 | 66 | 89 | 213 | 203 |
| ONCAMPUS | 8 | 23 | 1 | 1 | 13 | 1 |
| Study Group | 14 | 133 | 2 | 41 | 4 | 5 |
Known gaps: INTO has no fees (published as ranges by term) and no Manchester programs; Navitas Swansea/Brunel/Toronto/ULethbridge/Laurier fees missing, SRH Munich foundation names not published; Kaplan five fees disputed between its pages, durations mostly missing; Study Group Leeds and Royal Holloway fees came from preview mirrors, verify on live pages; ONCAMPUS fee is the lowest 2-semester figure plus a registration fee. Centres already in the catalogue (Plymouth, Portsmouth, Hertfordshire, Keele, etc.) were only topped up with programs missing by name; check for duplicates with different spellings. No Canadian centre exists for INTO, Study Group or ONCAMPUS. Coordinates for the new centres are looked up automatically; check the map pin of each.
Centres were created as separate entities (e.g. "University of Brighton International College (Kaplan)") rather than attached to the partner university.

### 2026-10-17: US and Europe (outside UK) added to the preparation import
Raw files: `docs/data/prep-scrape-2026-10-17/us-europe/*.json` (source URLs and `gaps` per provider). 93 programs, 10 new centres: INTO Saint Louis, UAB, Drew; Kaplan at Arizona State and Pace; Navitas The Hague Pathway College; ONCAMPUS Paris and Ireland; Study Group Dublin ISC (UCD) and James Madison University. INTO Oregon State, Illinois State, Hofstra, George Mason and Navitas Twente, ONCAMPUS Amsterdam were already in the catalogue (nothing added).
To complete by hand: INTO US programs have names only (INTO search pages are JavaScript-rendered; fees, durations, intakes and English requirements blank). INTO centres with only direct-entry/ESL pages were skipped (13 listed in the INTO file's gaps). Study Group FAU and LIU pages were not fetched; DePaul and NJIT have no pathways. Kaplan US fees are ranges without currency (kept null; figures in gaps). Suffolk graduate certificates were not imported (not pre-master pathways). Queens College GSSP is no longer accepting applications. Europe outside UK: only ONCAMPUS (Paris, Ireland, Amsterdam), Navitas (The Hague, Twente) and Study Group Dublin run pathway programs; INTO and Kaplan have none there.

### 2026-10-18: INTO second pass from the course pages
INTO course pages work with WebFetch (UK: `intostudy.com/en/universities/<centre>/courses/<slug>` for Manchester and London, partner sites such as nclisc.com for the others; US: each `<centre site>/courses/<slug>`; the `/courses` list pages on the US sites 404, so slugs came from sitemap.xml). Fees (GBP/USD, first-year price), durations, intakes, English requirements and progression were filled into blank fields; 120 programs updated and 106 new programs added. Raw files: `docs/data/prep-scrape-2026-10-17/into-course-pages/`.
Check: (1) The catalogue's existing INTO Manchester / London fees are 1.5-2x INTO's published fees (e.g. Manchester Foundation 38,900 vs official 17,000-18,750 GBP). The new scraped programs carry official fees, so both price levels now sit in one centre; decide which is right and tidy up. (2) US fees show "$" only; stored as USD. Oregon State Engineering and Environmental Economics Year One pages seemed to contain text from other programs. (3) Degree-specific INTO UK routes (about 250 pages like "BA X with International Year One") were not imported; only the generic pathways. (4) Kent, Leeds, Queen Mary, Westminster etc. appear on INTO's UK page as "top university options" but are not INTO-run centres, not imported.

## 2026-10-30: Pathway progression route guides (ONCAMPUS first)
- New admin type "Pathway geçiş yolları" (University Guides): one page per pathway centre + partner university + degree ("<University> <Degree> nasıl okuyabilirim / kabul alırım / geçiş yaparım"), in the blog under category "Pathway Geçiş Rehberi". Engine: `buildRouteGuide` in `utils/guide.js`, spec in `content/guide/routes.js`. Data lives in `guide_profiles` (scope `route`). Live pathway fee/duration from the centre's programs unless an official fact is set.
- Example imported as drafts: ONCAMPUS Amsterdam (UvA 12 degrees, Wittenborg 4) with Turkish text.
- Scraped but NOT imported yet (raw: `docs/data/oncampus-progression-2026-10-30/*.json`): ONCAMPUS Paris (20 partners, 240 degrees), Ireland/Maynooth (1 partner, 40), UK 8 centres (21 partners, 2,096 degrees). Needs Turkish translation of the requirement strings first and a decision on how many pages to generate (about 2,400).
- Other Amsterdam destinations named by ONCAMPUS (Utrecht, Leiden, Erasmus, Eindhoven, Groningen, VU, Tilburg) have no degree lists on the site.
- Country facts for the Netherlands (visa, work, residence, YÖK denklik) are not written yet; route pages hide those answers until they exist.
- UPDATE 2026-10-30 (owner decision): route guides are now ONE PAGE PER PARTNER UNIVERSITY (44 imported as drafts, admin > University Guides > "Ortak üniversite rehberleri"), not per degree, and the text never names the pathway provider. Degree lists, English and academic figures come from `docs/data/oncampus-progression-2026-10-30/` (Turkish translations of requirement strings were made by hand; noise values dropped). Slug pattern `<university>-kabul-rehberi`. The requirement text is labelled as the criteria of the partner "supported entry" route, direct-entry requirements may differ. Not done: fees, direct-entry requirements, Netherlands/France/UK country facts (visa, work), partner universities as catalogue entities with programs (possible next step), city/country checks for Istituto Marangoni (country blank), NABA/Domus Academy (Italy, Milan).
- UPDATE 2026-10-30 (2): the per-degree Amsterdam pages were restored as scope `pathway` (admin > University Guides > "Hazırlık / pathway sayfaları", 16 drafts, they do name ONCAMPUS Amsterdam and the programme UPP/MQP). University guides now say "şartlara uymuyorsan hazırlık (foundation yılı) veya pathway programını deneyebilirsin" in the "şartlarını karşılamıyorsam" section and link to the pathway pages of that university when they exist (only UvA and Wittenborg for now). Next: pathway pages for the other 42 universities (one per university and centre), then link them the same way.

## 2026-11-01: INTO universities complete (full-time English degrees as catalogue programs)
- INTO's own course finder runs on an open JSON API (`https://search.apis.intoglobal.com/api/v3/course/search?application=UniBrandedB2c&facetTerms=brand:<brand-slug>&facetTerms=level:undergraduate|graduate&pageSize=100&page=N`, max 1000 results per query, so always filter by brand and level). It lists every degree per partner with entry routes (Direct Entry / Pathway / iCAS), intakes and the pathway programmes that lead to it. Compact copy: `docs/data/into-api-2026-11-01/into_degrees.json`.
- Imported from it: 30 INTO partner universities (UK: Manchester, Newcastle, Lancaster, City St George's, Exeter, UEA, Stirling, QUB; US: 22 partners) with about 4,600 Bachelor/Master programs (names, intake months, entry-route note in `description_en`; no fees yet) + one short guide page per university (draft, "Ortak üniversite rehberleri"). Pages say: if you do not meet the requirements, join a scientific preparation programme (hazırlık yılı, International Year One, pre-master); provider is not named.
- Not included: INTO Australia (UWA), SLU Madrid, INTO London/Manchester feeder lists (they have no degree list in the API), PhD/associate/certificate entries, exploratory/undeclared majors.
- Next providers (same approach, check if each has a similar open API/sitemap): Navitas, Kaplan Pathways, ONCAMPUS (degree lists exist as route data already, not yet imported as catalogue programs), Study Group. Level limits per partner must be respected (e.g. Kaplan at Alberta and Oregon: bachelor only).
- Fees, durations and direct-entry requirements are still empty for these programs.

## 2026-11-10: Shorelight universities added
- Source: Shorelight's own site data as loaded by its pages (school finder: 92 partners with majors per school, estimated annual tuition, minimum GPA/IELTS/TOEFL; plus the public "datahub" endpoint with intake and programme data per university). The school finder's search endpoint needs credentials, so the data was read by loading the page in a browser, as any visitor does. Compact copy: `docs/data/shorelight-2026-11-10/shorelight_schools.json`.
- Imported: 83 US schools (owner decision 2026-11-10: US only; Heriot-Watt UK/Dubai/Malaysia and Corpus Christi College were removed again) with about 4,900 full-time Bachelor/Master majors (names, estimated annual tuition in `tuition_fee`, GPA and IELTS/TOEFL minimums from Shorelight), one draft guide page per university, and 16 "<University> International Accelerator" preparation entities with Academic / Extended / Master's Accelerator programs (fee = latest published intake cost; verify what the figure covers).
- Skipped: American Collegiate (pre-college), College Readiness Academy Boston and UC Berkeley summer programs, online/executive/part-time/certificate/doctoral entries, English-only programs.
- Open: Turkish-student entry rules exist per country in the datahub (`academicEntryRequirementsList`, country TURKEY) and could feed the Turkey-specific requirement text; Accelerator durations for Master's programs are unknown; the 71 non-Accelerator schools offer direct entry only through Shorelight and have no preparation program listed.
- Shorelight pages show the Turkey-specific entry requirement only (Lise/Lisans diploması and the lowest minimum grade listed for Turkey in Shorelight's datahub, converted to %, 5-point and 10-point scales; spreadsheet date artefacts like '05-Apr' were decoded as 4/5). Schools without a Turkey row (e.g. University of Kansas) show no academic requirement.

## 2026-11-12: Navitas, Kaplan, Study Group, ONCAMPUS partner universities
- Normalised degree lists per partner university (full-time English Bachelor/Master only at the levels each provider feeds): `docs/data/providers-degrees-2026-11-12/*.json`. Imported as catalogue programs (no fees) plus one short draft guide page per university (existing ones were not overwritten).
- Counts: ONCAMPUS 43 universities / ~2,300 programs (mostly UK, plus Paris/Milan schools, Maynooth, UvA, Wittenborg); Study Group 20 / ~2,100 (UK 14, UCD, US 5); Kaplan 24 / ~4,000 (UK 16, US 5, Canada 3; Alberta, Oregon, Emily Carr, ASU London and Bristol bachelor only; Cranfield master only); Navitas 19 / ~1,450 (UK 10, Canada 6, Lancaster Leipzig, The Hague UAS, Queens College). Catalogue total after this step: 38,963 programs, 541 universities.
- Method: none of the four providers has an open JSON feed like INTO; lists were read from the rendered progression-degree pages with a headless browser (Kaplan: degree finder page per university, filtered by level).
- Left out: SRH University (existing SRH campus entities already in the catalogue; degrees not split by campus), Twente Pathway College (no longer accepting applications), SAE colleges, placement/year-abroad variants, transfer-only programs, Kaplan NTU London separate entry. Integrated master's (MEng/MSci) sit under Bachelor where the provider counts them so.
- Not filled: fees, durations, direct-entry requirements; some Canadian entries are "degree - major" names as printed (Fraser, Manitoba sciences and Laurier arts majors not itemised).
- Possible duplicates: universities that exist in the catalogue under a different spelling can now appear twice (check Goldsmiths, Royal Holloway, Long Island University vs LIU Brooklyn/Post).
- 2026-11-12 follow-up (owner notes): Twente Pathway College is included again (site twentepathway.nl; University of Twente's own page says September 2026 is the last intake while the college site mentions a one-year extension: verify before publishing). University of Twente got 14 bachelor degrees (Engineering & Technology track: 11 BSc; Business, Management and Social Sciences track: International Business Administration, Public Administration, Communication Science). SRH University (generic entity, campuses vary) got 28 bachelor and 22 master degrees; Navitas takes SRH foundation and pre-master applications. Canadian Navitas colleges: International Year One students choose the specialisation in year two, common first-year courses (so Fraser/Manitoba/Laurier lists are not itemised). Kaplan agreements differ per university and level (already respected). Fees/durations/direct-entry requirements: to be filled by the owner regularly; Claude to fill what can be found on partner university tuition pages (degree-level fees are on university sites, not on provider pages).

## 2026-11-10 — UK tuition fees (first pass)
- 1,874 UK Bachelor/Master programs across 28 universities got GBP fees (only where a subject-mapped fee band matched; note appended to description_en).
- Not filled: ~1,354 programs with no band match, plus universities with only per-course samples/ranges/unverified sources (e.g. Southampton, Manchester, York, Birmingham, Royal Holloway, QUB, Keele, Newcastle, Cardiff, Sheffield, Sussex...). Fill manually or in a second research pass.
- Caveat: some figures are 2027/28; verify before relying on them.

## 2026-11-11 — UK tuition fees (second pass)
- 1,987 more UK programs got GBP fees (total ~3,860). Source data: docs/data/uk-fees/ (pass2_* = this pass).
- Several bands are 2027/28 (Manchester, Lancaster, Southampton, York, Surrey, Liverpool, Brunel, Exeter, Plymouth) – flagged in each program's description note.
- Still empty (official pages 403/range-only): Birmingham, Essex PG, Westminster PG, Nottingham Trent, Newcastle, Cardiff, Portsmouth, Birkbeck, Sheffield, Lancashire, Leeds, Durham, Manchester Met, Hull, Aston, Swansea, LSBU, Kingston PG, Brighton, QMUL. Owner to fill manually.

## 2026-11-11 — France tuition fees
- 82 of 156 empty France programs got EUR fees (Istituto Marangoni 45, Omnes 10, Excelia 10, LISAA 11, KEDGE 3, Rennes 1, Strate 2); data in docs/data/fr-fees/. Marangoni figures are 2027/28; LISAA 2025/26.
- Still empty: AIM Paris, Aivancity, Atelier Chardon Savard, ESGCI, IESA, Institut Culinaire de France, MJM, Schiller, École de Management Appliqué, PSB, most Omnes MSc (brand unclear), Rennes MSc (combined M1+M2 price only), KEDGE MSc.
- Data issue: Istituto Marangoni (non-Paris entity) holds London/Dubai/Milan programs under country France – review/split. Marangoni 49546 (Fashion Design & Innovation) skipped (yearly vs total unclear).

## 2026-11-11 — Istituto Marangoni split
- Umbrella entity "Istituto Marangoni" (id 545, 64 programs) removed; programs moved to campus entities by first listed campus (Milano, Firenze, London, Paris; no suffix → Paris). Multi-campus programs live under the first campus only. Dubai campus entity and its programs deleted (not served); ", Dubai" stripped from names.
- London programs have no fee (GBP not researched).
- Marangoni London: 12 of 14 programs got GBP fees (Sep 2027 intake, 2027/28; master fees may be total for 15-month programs – flagged in notes). Not found: Fashion Styling & Visual Merchandising, Responsible Fashion.

## 2026-11-11 — Germany tuition fees
- 55 of 57 empty Germany programs filled (SRH 49 – per-year = 2x per-semester non-EU fee, note has EU fee + EUR 1,000 enrolment; Lancaster Leipzig 6 BSc at EUR 18,500). Data in docs/data/de-fees/.
- Left empty: SRH B.Mus. Classical Music (page 404), Lancaster Leipzig MSc Business Analytics (not on fee page).
- Low confidence: SRH Law, Economics & Governance (11,000) and Water Technology (13,000). Several SRH programs listed as Heidelberg are on other campuses (Berlin/Dresden/Leipzig) – check entity/city assignment.

## 2026-11-11 — Netherlands tuition fees
- Filled non-EU EUR fees for Twente (10, 2026/27), UvA (10, 2027/28 rates), THUAS (6), Tilburg (up to 21, from Regulations Appendix I; 3 mapped to similar CROHO names), Wittenborg (4, year unstated). Data: docs/data/nl-fees/.
- Left empty: UvA MSc Data Science and Business Analytics; Tilburg AI for Psychological Research, Children's Literature/Media & Cultural Entrepreneurship, Economics and Management, Management Analytics.

## 2026-11-11 — Netherlands: 9 more universities
- Added Saxion (+11), Hanze, Rotterdam UAS, Groningen (incl. Campus Fryslân), Maastricht, Utrecht, Erasmus, TU Delft, VU Amsterdam: ~536 English full-time Bachelor/Master programs (data: docs/data/nl-import/). Degree prefixes (MSc/MA/LLM) partly inferred (esp. Utrecht, Erasmus, VU) – verify.
- Fees only set for Saxion bachelors (9,360, 2026/27) and Hanze (9,302, 2025/26); all others empty (universities publish per-programme or ranged non-EU fees, e.g. Utrecht ~21-25k).
- Not done: guide pages, logos/descriptions for the new entities; Saxion master ICT Software Engineering (not confirmed English full-time); some Saxion programs may exist twice under slightly different names.

## 2026-11-11 — Netherlands per-programme fees (9 new universities)
- ~560 programs filled with non-EU EUR fees from official fee tables/PDFs (data: docs/data/nl-fees2/). Years: 2026/27 for all except VU (2027/28 table; stated in notes). Utrecht notes also carry 2027/28 figures.
- Many are faculty/level rate mappings, not page-by-page (Groningen 114, Erasmus several, VU a few) – the rule is in each program note; spot-check.
- Left empty: UCR, MSc Global Challenges for Sustainability (Utrecht); Erasmus Mundus/joint programs and double bachelors (Erasmus, Groningen); VU joint Creative Technology/Mechanical Eng; Maastricht Advanced Master IP Law (LLM, MSc).

## 2026-11-11 — Belgium import
- 19 institutions, 338 English full-time Bachelor/Master programs (KU Leuven 94, UGent 66, VUB 27, UAntwerp 27, UCLouvain 33, ULB 13, ULiège 13, UHasselt 6, UNamur 3, Vlerick 7, AMS 8, Howest 6, Thomas More 19, KdG 5, Artevelde 5, PXL 2, UCLL 2, Odisee 1, LUCA 1). Data: docs/data/be-import/.
- Per program: non-EU fee (2026/27; Vlerick/AMS/VUB 2027/28), non-EU deadline, English test minimums (requirements_json), and an "Admission (non-EU / Turkish applicants)" note in description_en. Turkey-specific rules only published by KU Leuven (bachelors: Lise + YKS), KdG, UCLL; others use general non-EU rules.
- Gaps: Erasmushogeschool Brussel has no English degrees (skipped); LUCA/Odisee data from search snippets; Erasmus Mundus/joint programs often without fee/English score; UGent 14 programs of 2026-27 not in 2027-28; many deadlines are 2026/27 dates. No logos/descriptions/guide pages for the new entities.

## 2026-11-12 — Switzerland fees
- Swiss Hotel Management School: BA International Hospitality Management set to CHF 65,300 (Year 1, 2026/27; programme total ~130,700). BSc Hospitality Business Management (only unofficial 22,000 CHF/yr found) and ONCAMPUS International Year One (no fee published) left empty – fill manually.

## 2026-11-12 — NL/BE entity descriptions + pages
- 29 new Dutch/Belgian entities got description + website (logos still missing). 28 draft kabul-rehberi pages created for them (guide scope route). Stale provider mapping for deleted entity 545 cleared.
- Open items overview and UK fee gap list were published as artifacts (see chat).

## 2026-11-12 — Logos
- Auto-collected 40 of 53 website-bearing entities' logos (apple-touch-icon / site icon, Google favicon fallback) into public/img/logos/ and set logo_url. Quality is icon-size (up to ~180px). Not found: Maastricht, Thomas More, ULiège, ULB, UAntwerp, UEA, Univ. of Szeged, Charles University, ASU, ACU, Ajman, ARU College, Twente International College.
- No other entity has a website_url or logo yet (522 of 575 entities): add website URLs first, then re-run the collector (logos.py approach).

## 2026-11-13 — Websites + logos for all entities
- Website URLs added to 501 entities (found by agents; many well-known domains from memory, spot-checked for reachability; 404 pages replaced by site root). 21 left empty: Shorelight "International Accelerator" entries (523-532), TOP Tech College, MUDT, DIFC, UCD ISC, European School of Economics Milan/Florence/Rome, Ascencia Malta/Valencia, Austria Foundation Center ECFY, Centre of Entertainment Arts.
- Logos auto-collected for 396 of 554 entities with a website (icons up to ~180px; pathway colleges of a provider/group share the group logo, e.g. Kaplan, ONCAMPUS, SRH, Northeastern). About 158 have no logo (blocked sites, no usable icon): re-run later or upload by hand.

## 2026-11-13 — Duplicate entities merged
- Merged 17 duplicate pairs (programs moved to the keeper; duplicates by normalized name dropped, missing fees filled from the dropped copy; provider tags unioned; stale provider rows cleared): Brighton, Brunel, Geneva Business School, NABA, UMass Amherst/Boston, Nevada Reno, Wisconsin River Falls/Superior/Whitewater, Illinois Chicago, Buffalo, Pacific, UWE Bristol, Wilfrid Laurier, Aivancity, Ecole de Management Applique.
- Kept separate on purpose: "Turkish Students Only" variants (Manchester, Tilburg, Sheffield...), campus records (Schiller, Marangoni, IED, EU Business School, LIU Brooklyn), pathway colleges beside their university. UCLL duplicate (UC Leuven-Limburg vs UCLL) still open.

## 2026-11-13 — Netherlands: official coverage + STEM requirements
- Source of truth: Study in NL (Nuffic) public API https://www.studyinnl.org/api/programs (1,704 programmes, full-time English Bachelor/Master = 1,576) cross-checked with per-institution agent inventories (docs/data/nl-official/nl_*.json).
- Added 937 programmes and 27 institutions (TU/e, Leiden, Wageningen, IHE Delft, ISS, Fontys etc.); enriched 1,944 existing with deadline/intake/duration/field/English scores. Specialisations/tracks of an existing programme were folded into the parent (Leiden/UvA/VU/Wittenborg). Dutch catalogue: ~1,980 programmes, 58 institutions.
- Fixed: cities (Saxion, THUAS, UT, Twente Pathway → correct city; Radboud → Nijmegen), coordinates for Dutch locations, "(Turkish Students Only)" labels removed from entity names, UCLL duplicate merged.
- Code fix: routes/programs.js POST/PUT now store requirements_json and field (they were silently ignored before; earlier imports via /api/programs lost them, NL ones re-applied).
- STEM bachelor requirements (IB subjects, AP, A-level, maths tests OMPT/Boswell-Beta/CCVX, Turkish Lise route) written for 167 programmes: requirements_json.qualifications (IB/AP/A-Level/Other) + a "Maths/IB/AP requirements (international applicants)" block in description_en. Data: docs/data/nl-official/out_*.json. Not published by schools: IB minimum total points (most), Fontys/Saxion programme-level details (low confidence flag in text).
- Open: per-programme guide pages (kabul-rehberi per programme) do not exist; route/university pages list programmes only. Boswell-Beta exam guide does not exist (OMPT/IB/AP guides are drafts).
- 2026-11-13 (owner corrections applied): applied-sciences programmes now say "diploma equivalent to HAVO/VWO/MBO-4, Turkish Lise accepted, IB/AP not required"; Radboud/Tilburg/Leiden: Turkish Lise accepted (maths test such as OMPT may be required per programme); other research universities: Lise not sufficient alone, TU/e, Twente and Groningen: Lise + 4 AP generally sufficient. IB minimum-points remarks removed. AP details (required APs, free choice "except Art", not-accepted list) added for TU/e, Twente, Groningen, Delft, VU, UvA, Maastricht, Wageningen, Leiden, Utrecht (docs/data/nl-official/ap_*.json). Official TU/e and UT pages do not state the "any two APs except Art" rule: it comes from the owner.
- 2026-11-13 (UI + data): program cards (university page, program search) now show an expandable "Kabul şartları" panel built from programs.description_en (public/js/progreq.js); description_en was previously never displayed. Qualification entries in requirements_json.qualifications are now short (type only: IB/AP/A-Level/National Diploma) because eligibility.js strips non-digits from `min` and would misjudge long text. Calculus AB/BC wording verified per programme (docs/data/nl-official/cal_1.json); Maastricht's source says only "AP Calculus" (variant not stated: text says so). Meta remarks from research agents ("not verified", "not retrievable"...) were removed from NL/BE admission notes.
- 2026-11-13 Belgium STEM requirements: 26 bachelor programmes processed (docs/data/nl-official/out_BE.json). Only KU Leuven Engineering Technology is solid (IB accepted with maths proof; OMPT-G 60% for 2027-28; A-level incl. maths). KU Leuven Business Engineering/Sustainability (site returned 503), ULB Business Engineering and UCLL were not verified: redo later. Flemish university colleges publish no IB/AP detail.

## 2026-11-14 — STEM entry requirements, all countries
- 3,359 STEM bachelor programmes (UK 1,594, US ~1,111, Canada 229, Australia ~184, Ireland 84, Germany 56, others) got a "Maths/IB/AP requirements" block (typical offer, IB, AP, A-level, tests, maths prerequisite, Turkish Lise route) in description_en plus short requirements_json.qualifications. Raw research: docs/data/stem-world/out_*.json (89 batches + 3 gap-sweep files). Spec: schema in prep17/spec.txt (typical_offer, ib, ap, tests, math_test, a_level, turkish_route, prerequisite_maths).
- Cards show the block via public/js/progreq.js ("Kabul şartları" panel; labels incl. Typical offer and Tests).
- Known weak spots (see the "STEM Data Gaps" artifact): sites blocking automated access (Cardiff, City, Kingston, Leeds, Hull, NTU, QUB, ACU/CQU/CSU...), 37 small US institutions with only test policy, German private institutions (Constructor, Macromedia, MUDT, MDH, XU, Fresenius), Turkish Lise rule missing for ~35% of programmes. AP Calculus AB vs BC: stated only where the source states it.
- Duplicates risk: Bath/Royal Holloway/Loughborough/Surrey list AP Calculus BC specifically; many UK universities state no variant.

## 2026-11-14 — Agency notes (Excel "Minimum Requirements")
- Source: owner's UniversitiesToList.xlsx (20,865 rows; Excel itself is NOT in the repo). 20,429 programs matched by school + program name; 535 Excel rows unmatched (docs/data/agency/excel_unmatched_rows.json).
- Stored staff-only in table program_agency_notes (utils/agencyNotes.js; auto-created). GET /api/staff/program-notes (admin+advisor) and PUT /api/admin/program-notes (admin). public/js/chrome.js shows the note as a dashed "Ajans notu (sadece personel)" box on program cards for admin/advisor logins; visitors get 401 and nothing in public API responses.
- Note text = Minimum Requirements + Notes + application fee + deadline from the Excel. Not copied into public description/gpa fields on purpose.
- Gap-list (STEM Data Gaps artifact): 56 institutions prefilled with Excel agency data in the note boxes; 51 have no Excel data.

## 2026-11-14 to 2026-11-20 — Official verification of agency requirements + fees
- Checked the Excel "Minimum Requirements" of 410 school x level units (bachelor/master) against each school's own website (24 agent batches, then two re-research passes and three rounds with an external browser agent). Results (JSON per batch) live only in the working session folder; not committed.
- Written to programs (description_en, new block "Official entry requirements (verified on school website):" rendered by public/js/progreq.js): English scores (IELTS/TOEFL/PTE/Duolingo), general academic requirement, official application fee, Turkey-specific rule where published, source link. Only high/medium confidence, official domains only. 401 of 410 units have such a block; 233 units have an official application fee (181 amounts, 52 "none"). Excel application fees were not used (owner: they are wrong).
- Staff-only agency notes now end with "Resmi site kontrolü: ..." (Excel agrees / what differs / not verifiable).
- Agent hand-off (routes/agent.js): public task list `public/agent/tasks.json`, token-protected `POST /api/agent/results`, admin `POST /api/admin/agent-token` and `GET /api/admin/agent-results`; results are only stored, never applied automatically. The shared token appeared in chat once: revoke/rotate (no revoke endpoint yet).
- Open: 177 units still without an official application fee (round 4 task list is live; blocked sites need manual check); 9 units unverifiable; fee candidates skipped as unclear (Ajman, Berlin International, BSBI, GISMA, UE Germany, UDIT, McDaniel, Universidad Europea, EDC Paris, IED).

## 2026-11-20 — Autonomous run (prepared for tomorrow)
- Done: duplicate check (Goldsmiths single record; Royal Holloway ISC is a separate pathway centre; Long Island University generic/Brooklyn/Post have no overlapping programmes: keep all); smoke test of /, /programs, /apply, /match, /about, /sitemap.xml, /api/health (all 200); token revoke endpoint `DELETE /api/admin/agent-token[?id=]` added.
- Placeholder / waiting: round-4 results of the browser agent (application fees, 177 units; inbox empty at 2026-11-20). Next step: read `GET /api/admin/agent-results`, filter (explicit "none" only with a quote, no deposit/registration/test fees, level must match page), write via verify_apply logic.
- Ready: tuition round for the browser agent: `public/agent/tasks_tuition.json` (159 institutions, 7,837 Bachelor/Master programmes without a fee: UK 3,937, US 2,970, NL 427, CA 300, IE 80, FR 56, BE 34, IT 27). Hand this to the agent after round 4 (do not swap tasks.json while round 4 runs). Results come back as fee bands per institution; map to programmes with the same subject-band rule used in the UK passes.
- After round 4: rotate the agent token (revoke all, issue a new one) because the old one was shown in chat.
- Needs the owner (not done): money-path test with a real application and phone upload; email template check; Constructor fees; partner-school list for the AI data agent; Maastricht AP Calculus AB/BC; STEM Data Gaps notes; Pathway category merge decision; /modern-web-guidance run in a new session.

## 2026-11-24 — Tuition fees (research agents) + Fee Gaps admin section
- 20 research agents (Sonnet, medium effort) looked for official international tuition on the school sites for 159 institutions with 7,837 fee-less Bachelor/Master programmes (list: `public/agent/tasks_tuition.json`, spec in the working folder). Most agents hit the fetch tool's rate limit/domain safety check, so many pages were not read; a second attempt with 6 agents on 76 institutions was started.
- Written to programmes (fee + note with year and source in description_en): 492 programmes, only where ONE official amount covered a whole level at an institution (TU/e, Delft, ArtEZ, Inholland, HKU, NHL Stenden, NJIT, Saint Louis, Texas State, JMU, Montclair, Saxion bachelor, SOMT, THIM, Windesheim, ISS joint degree, Institut Culinaire, Hanze). Rejected on purpose: multi-band institutions, per-credit/per-semester units, single course-page samples, conflicting figures (ASU grad, George Mason, Glasgow, Westminster, Pace, RGU, Utrecht, Maastricht, Twente, Lancashire, Rotterdam UAS, Saxion master).
- New admin section **Fee Gaps** (`routes/feeGaps.js`, table `fee_gap_links`): per institution with fee-less programmes: country, counts, official fee-page links found by agents, note with bands found, and per-programme fee entry (saved fees leave the list). Overview as file: `docs/fee-gaps.md` (generated 2026-11-24).
- Left: 146 institutions / 7,345 programmes (UK ~3,900, US ~2,900) still need fees; many sites publish fees per course page only.

## 2026-11-25 — Staff proposals + course-page fees (UK/US)
- Staff-only proposal basket extended (admin + advisor only; visitors get 401): proposals can be saved server-side (`staff_proposals`, `/api/proposals`), reopened with current fees, PDF now carries the official application fee and official English scores (never the agency note), "Teklife ekle" button on university pages (`public/js/proposal-basket.js`).
- Course-page fee reading for 38 UK/US institutions (8 agents): 346 more programmes got a fee only where the exact course (or a uniform level, e.g. Leeds Beckett bachelor, 65 pages) was read. Banded institutions are not extrapolated. Still empty: 143 institutions / 6,838 programmes; blocked sites (Cardiff, Hertfordshire, Durham, City St George's, QUB, NTU, Sheffield, Birmingham, Essex) are listed as Part C in `public/agent/tasks.json` for the Mac mini session.

## 2026-12-04 — School highlights, Fee Gaps docs, UI/UX review
- **School highlights** ("Neden bu okul?"): `utils/highlights.js`, table `entity_highlights`, `public/css/highlights.css`; server-rendered on the university page; public JSON `GET /api/public/universities/:id/highlights`; admin `GET/PUT /api/admin/highlights`, `PATCH /api/admin/highlights/:id`. Every shown figure carries its source link; items without an http(s) source are dropped at write time; no person names (heuristic review list + deny list in the working folder).
- Data so far: College Scorecard bulk file (Nov 2026 release) for 140 US institutions (median earnings 10 years after entry, 6-year graduation rate), plus agent research for the first batches (rankings, graduate outcomes, employers, anonymised career paths, innovation figures). Only medium/high-confidence research is published; Wikipedia-sourced rankings are dropped. Research runs in waves of 10 agents x 4 institutions (Sonnet, medium effort: default effort produced about 3 tool calls per school and empty outcomes).
- Known limits: QS and Complete University Guide pages return 403 to agents, so many QS ranks are missing; UK earnings mostly absent (HESA 403); some schools' own sites block agents.
- Possible duplicate entity: "University of Manchester" (444) and "The University of Manchester" (347).
- `docs/FEE_GAPS.md` (how to use admin Fee Gaps), `docs/UIUX_REVIEW.md` (review with evidence, 15 ranked improvements, 9 bigger bets).

## 2026-12-04 (evening) — School highlights research status
- 102 of 114 research batches done (408 institutions): 213 medium/high confidence, 191 low. Published: 292 profiles (140 with College Scorecard data, the rest from research). Low-confidence research is not published.
- Applied manual drops where a figure was national rather than institutional, older than 2020, from one faculty only, from a secondary source or a search snippet (list kept in the working script).
- Reported by agents, NOT verified: Trinity Christian College announced closure at the end of 2025-26; NYIT Vancouver campus closing after spring 2026; Virginia Wesleyan renamed Batten University (July 2026); Berlin International now redirects to Whitecliffe (two entities in the catalogue); BEBS own diploma is not an official Spanish degree; TOP Tech College RNCP status should be checked.
- Left: batches 103-114 (48 small institutions, expected yield low), re-research of low-confidence institutions with a real browser (QS and Complete University Guide pages return 403 to agents), Durham text without Turkish letters.

## 2026-12-04 (night) — Highlights research finished, Phase 0 fixes, catalogue clean-up
- School highlights: all 114 batches done (454 institutions researched). Published profiles: see admin `GET /api/admin/highlights` (305 at the time of writing; about 140 include College Scorecard data). The rest stayed low confidence (blocked sites, no published outcomes) and is not shown. Re-research needs a real browser.
- Phase 0 quick fixes live: home hero search submits to `/programs?q=`; guide link no longer prints "undefined"; UK option reads "Birleşik Krallık ve İrlanda"; Turkish titles on login/register; missing or deleted universities return a real 404. `/test.html` still answers 200 (the web server serves static files before Node; needs an `.htaccess` redirect).
- Catalogue (owner decision): deleted Trinity Christian College (closing) and NYIT Vancouver (closing); deleted Berlin International (now Whitecliffe, identical 11 programmes kept under Whitecliffe); Virginia Wesleyan renamed "Batten University (formerly Virginia Wesleyan University)". 590 entities.
- Still open from agent notes (not acted on): BEBS own diploma is not an official Spanish degree; TOP Tech College RNCP status; LUT international graduate employment caveat; possible duplicate "University of Manchester" (444) vs "The University of Manchester" (347).

## 2026-12-04 (late) — Turkish search live
- `utils/searchTerms.js`: Turkish to English query expansion (about 70 phrases and 150 word stems: subjects, levels, countries, cities; works with or without Turkish letters; unknown words pass through). `/api/public/programs/search` now matches each term group against programme name, field, university, country, city and programme type, returns `interpreted`, and ranks programmes whose name matches first when no sort is chosen. `/programs` shows which terms were used.
- Checked live: "işletme" 7,772 (was 0), "bilgisayar mühendisliği" 1,445 (was 0), "almanya psikoloji" 16, "yüksek lisans finans" 573; English queries unchanged ("computer science" 1,047).
- Not done yet: typo tolerance, suggestions on zero results, FULLTEXT index.
- `/test.html` now redirects to `/test` (the page moved to `pages/test.html`, outside the static folder; no `.htaccess` needed).
- IndexNow (done 2026-12-05): key file at /<key>.txt, auto-sync of new/updated sitemap URLs 60 s after each start, ping on university/highlight edits, POST /api/admin/indexnow; first full submit 587 URLs → 200.
- AI crawlers (done 2026-12-05): paneledu.com now behind Cloudflare (NS jihoon/millie.ns.cloudflare.com) with the "Allow verified AI and SEO bots past origin UA filter" transform rule (see docs/CLOUDFLARE_AI_BOTS.md). Verified: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Applebot, CCBot, Amazonbot, meta-externalagent, AhrefsBot, Googlebot, bingbot get 200 on /, /llms.txt, /sitemap.xml, /programs, /university, /blog; Bytespider still 403 (intended). Mail DNS (MX, SPF, DKIM default+resend, DMARC, send.* SES) intact; www 200, http→https 301; deploy webhook and admin API work.
- 2026-12-05 (owner feedback): /programs filter simplified: 8 faculties (programs.faculty, set by utils/faculty.js from field then program name, synced on start and every 6 h; POST /api/admin/faculty-sync) replace 612 free-text fields; category row removed (URL param still works); countries ordered by program count, first 8 shown. /match and /apply: high-school grade 9-12. Single-choice chips on /match and /apply, apply continent/country/type and the university page's program-type tabs clear on a second tap. Google Search Console: domain verified via TXT (owner).
- 2026-12-06: SEO crawl of all 587 sitemap URLs as bingbot: all 200, no duplicate titles/descriptions, canonicals OK. University pages now server-render name, location, description and the program list (renderProgramListSSR in server.js); pages under 150 words in raw HTML dropped from 280 to 33 (those have 0-2 programs). University URLs re-sent to IndexNow.
- 2026-12-06: SEO titles/descriptions capped (utils/blog.js seoTitle/seoDesc, used by blog, guides and university pages). Admin **Page Check** (docs/PAGE_CHECK.md): per-school gaps, score, checked mark, changed-since-check. First run: 579 pages, 13 with no issues; most common gaps: description 486, source links 329, 'Neden?' 280, logo 207, intakes 136, fees 57, website 21, no programs 2.
- 2026-12-06: School descriptions written for 481 schools (research agents; facts from earlier verified summaries or a source checked in the run; 26 memory-based drafts re-verified, 24 corrected) and 154 logos added from official site logos/icons (visually reviewed). Page Check now: no description 5, no logo 53 (sites blocked or no usable icon), no issues 75 (was 13). Location errors found during research: docs/LOCATION_FIXES.md.
- 2026-12-06: 21 school locations corrected (docs/LOCATION_FIXES.md) via /api/locations (programs untouched); WLIC coordinates/orbit moved to Waterloo; St. George's now Grenada; Northampton International College (192) set inactive (page 404, out of sitemap/search). (Fixed same day: the entity form now updates programs in place; ids are kept, only removed programs are deleted. Deploy check: GET /api/version shows the live commit.)
- 2026-12-09: Logos: +32 more (Wikimedia Commons/Wikipedia files and official sites, each checked visually; pathway programmes use the partner university's logo). Missing logos 207 → 21 (sites block bots and no Wikipedia/Wikidata logo): ArtEZ, Ascencia Malta/Valencia, ECFY Vienna, BUEB, CEA, DIFC, Rietveld, HKU, IHE Delft, Leiden UAS, LISAA, MUDT, NHL Stenden, Nyenrode, South Europe College, Strate, TOP Tech, TU Limburg, Saint Mary (Kansas) IA, Zuyd. Note: Wikidata/Wikipedia API rate-limit this egress (429).
- 2026-12-10: Constructor University (47) updated from the Fall 2027 partner fact sheet + owner notes: list fee EUR 23,850 (net 6,850-16,850 after automatic scholarship + deferral) on all 29 BA/BSc/MSc, scholarship fields, IELTS 6.0 (official 6.5, 6.0 after interview), deadline 31 Jul 2027 (EA 1 Feb). Programme list reconciled with constructor.university: removed BSc Data Science and Software Development (gone), MA International Relations (Uni Bremen programme), duplicate BA IR; renamed Earth Sciences and Sustainability, Electrical and Computer Engineering; added BSc AI, CS Cyber Security, Computer and Information Technology, Management Information Systems, MSc Computer Science and Engineering, Quantum Science and Information, EFY/IFY/Gateway Year (EUR 13,000), Pre-Bachelor Semester (EUR 6,000). Guide facts and 'Neden?' summary updated; Turkish rule: no SAT, YKS placement in a related programme (e.g. Isletme -> Industrial Engineering and Management); EFY from A2 without certificate. Not added: online Applied Computer Science, MBA / One-Year MBA (not priced on the fact sheet).
- 2026-12-10: Constructor research (Nobel laureate president since Feb 2026, JetBrains partnership since 2022 and end of new JetBrains Foundation scholarships from 2027, board members from Accenture/JetBrains/Lürssen, Constructor Group ownership, Entrepreneurship & Innovation Center / Constructor Start, Constructor Labs, 2022 alumni outcomes, Humboldt 2026 #7) added to 'Neden?' and the guide (startup_note, alumni_note filled). No person names, per the highlights rule. IFY: TestAS not required for Turkish applicants (owner).
- 2026-12-10: University pages can show an 'Önemli bilgiler' block (utils/keyFacts.js, css/keyfacts.css) above the program list, built from guide facts; opt-in per school with the guide field 'key_facts = show'; new guide fields fee_table (rows 'Burs | Erteleme | Ödenen') and source_note. Enabled for Constructor (47). Alumni outcomes moved from alumni_note (famous alumni question) to jobs_note.
- 2026-12-10: 'Önemli bilgiler' block now on every school page with enough data (553 of 578): automatic version from catalogue data (fee range per level, scholarships, English by level, start months and deadlines, prep programmes; keyFacts.renderAuto). Hand-written guide facts (key_facts = show) take precedence (Constructor). 25 schools have no block (no programs, or no fees and no English data).
- 2026-12-10: Filled catalogue gaps for the 25 schools without a key-facts block (research agents, official pages/snippets; only empty fields filled, each with a year+source note in description; assumed/derived values dropped). Now 23 of 25 show the block. Added programmes: Alliant (6, fees per credit only -> fee blank; location fixed New York -> San Diego) and ESE London (11, GBP 28,000 BSc / 35,000 MSc / 55,000 MBA). Still missing: IESA (only English found), MJM Paris (nothing official); fees still blank for Oklahoma (per-credit only), Hertfordshire (site 403), Maynooth (only a fee range), Emily Carr (403), masters at Cardiff, Colorado State, DePaul, Jefferson, Western. These remain in admin Fee Gaps.
- 2026-12-11: Fee Gaps fill: 12 research agents mapped official fee bands / course-page fees to programmes (rules by name, explicit per-course, level defaults; per-credit only converted where the official full-time load is stated). 2,580 programmes got an international annual fee with a year+source note; guesses dropped (Bath Pharmacy/Criminology/Sociology, Manchester language BAs, Lancaster BA band, MMU Joint Honours/Fashion, QMUL Geography, KIT track, TMU Commerce, Aston IR). Fee Gaps now 111 institutions / 3,537 programmes (was 133 / 6,117). Main blockers: per-credit pricing without stated load (Illinois State, Texas State, UAB, Manitoba, LIU, Montclair, FAU, US masters), sites blocking bots (Nottingham Trent, City St George's, Kingston, UCD), fees only per course or after country selection (Birmingham, Sheffield, Leeds, Newcastle, Manchester, Arizona State). Snippet-only sources: Hertfordshire, Aston, Cardiff, QUB.
- 2026-12-14: Fee Gaps browser pass (Claude in Chrome on the owner's Mac, results in content/fee-gaps/out/, summary in out/SUMMARY.md) applied: 2,900 more programmes got an official international fee. Fee Gaps now 82 institutions / 637 programmes (was 133 / 6,117 on 11 Dec). Remaining: programmes with no matching current course page (renamed/discontinued), pages without an international fee, and per-credit pricing without a stated load (Manitoba 79).
