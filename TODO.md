# TODO — studyabroad-admin / paneledu.com

Updated 2026-12-04 (evening). Work order follows **Roadmap v2** at the top of ROADMAP.md. `[ ]` open, `[x]` done. "Owner" = needs the owner; "Claude" = can be done in a Claude session without input. Details and history are in ROADMAP.md; reminders are in REMINDERS.md.

## 1. Owner (needs a decision or a manual action)
- [x] **Hosting:** AI bots get through via Cloudflare (done 2026-12-05, see docs/CLOUDFLARE_AI_BOTS.md).
- [ ] **Trust pack inputs:** legal company name, address, phone, WhatsApp number, advisor photos; KVKK notice text for forms.
- [ ] **Money path test**: submit one real application end to end (shortcut and funnel mode, on a phone), upload a transcript from the phone, check it in admin Applications and Doc Review, send one real email of each template, open/edit one entity in admin. This is the only path that earns money.
- [ ] **Payments**: choose the provider for application / pre-acceptance fees (nothing can be built before this).
- [ ] **AI data agent (Epic 8 part 2)**: give the partner-school list; the review queue already exists.
- [x] **Constructor University**: Fall 2027 partner fact sheet applied 2026-12-10 (fees, scholarships, housing, visa, English, deadlines, Turkish YKS placement rule, programme list).
- [ ] **Maastricht AP Calculus**: AB or BC? (text currently says the university does not state it).
- [ ] **STEM Data Gaps artifact**: fill the notes; then tell Claude "notları oku" to apply them.
- [ ] **Pathway category merge**: decide when to merge Pathway / Foundation / Preparation / Pre-Master into one "Hazırlık / Pathway" filter (after manual checks).
- [ ] **Real affiliate links**: when IELTS / TOEFL / Duolingo / PTE / Cambridge accounts exist, paste links into admin > Affiliate Links (no deploy).
- [ ] **Blog**: commission posts; Claude writes them as Markdown in `content/blog/`.
- [ ] **Fee Gaps by hand**: admin > Fee Gaps lists 143 institutions / 6,838 programmes without a tuition fee, with official fee-page links ("Enter fees" per programme). Overview: `docs/fee-gaps.md`.
- [ ] **Mac mini session** (optional): run the browser session from `docs/mac-mini-agent.md` for the pages cloud fetchers cannot open (needs a fresh agent token from Claude; all earlier tokens are revoked).
- [ ] **/modern-web-guidance** website analysis: run in a new session (the skill is not available in this one).

## 2. Claude (can be done without the owner)
- [x] **Phase 0 quick fixes** done 2026-12-04 (only `/test.html` redirect left: needs `.htaccess`).
- [ ] **Analytics** with funnel events (Roadmap v2 item 2).
- [x] **Turkish search** live 2026-12-04 (synonyms, field/country/city/type). Left: typo tolerance, zero-result suggestions.
- [ ] **Fee normalisation** for filter/sort and rounded display.
- [ ] **Turkish card facts** and curated field filter.
- [ ] **Application form** shortening; match results actions; English test e-mail at result.
- [ ] **University page**: sticky bar, facts strip, Turkish meta.
- [x] **School highlights** research finished 2026-12-04 (all 114 batches).
- [ ] School highlights: re-research the low-confidence institutions with a real browser; merge duplicate Manchester entities (444 / 347).
- [ ] Save/shortlist, programme detail pages, comparison, persistent matching (Phase 2).
- [x] Fee Gaps documentation (`docs/FEE_GAPS.md`).
- [ ] Short documentation for staff proposals (Fee Gaps doc is done).
- [ ] UK/US course-page fees: read the per-course fees of the blocked institutions (Cardiff, Hertfordshire, Durham, City St George's, QUB, Nottingham Trent, Sheffield, Birmingham, Essex) once a browser session is available (Part C in `public/agent/tasks.json`).
- [ ] Application fees: 168 of 410 school/level units still have no official application fee (most schools do not publish it); re-check on request.
- [ ] Logos: about 158 institutions have none; 21 entities have no website URL (Shorelight Accelerators, TOP Tech, MUDT, DIFC, UCD ISC, European School of Economics Milan/Florence/Rome, Ascencia Malta/Valencia, ECFY, Centre of Entertainment Arts).
- [ ] Per-programme guide pages (kabul-rehberi) for NL/BE; Boswell-Beta guide; OMPT/IB/AP guides are drafts.
- [ ] Roll out guides to the other 21 German schools; UAE schools are not reachable from the apply funnel.
- [ ] KU Leuven Business Engineering / Sustainability, ULB Business Engineering, UCLL: STEM requirements not verified.
- [ ] Twente Pathway College: last-intake conflict (Sept 2026 vs one-year extension) — verify before publishing.
- [ ] Shorelight: use the datahub Turkey entry rules; Master's Accelerator durations unknown.
- [ ] Imperial/UCL import, UK pathway-partner imports (Durham partial, others pending), Warwick placement rows, King's iBSc decisions.
- [ ] Official-page links for the remaining ~19,000 programmes (only admins and counselors see them).
- [ ] STEM weak spots: sites blocking automated access, 37 small US institutions, German private institutions, Turkish Lise rule missing for ~35% of programmes.

## 3. Done recently (2026-11 to 2026-12)
- [x] Fees: UK, France, Germany, Netherlands, Belgium, Switzerland, Austria, Spain; NL/BE import; logos and websites; duplicate merges.
- [x] STEM entry requirements for 3,359 programmes; staff-only agency notes (20,429).
- [x] Official verification of Excel minimum requirements (401 of 410 units on program pages; Excel application fees not used); 242 units with an official application fee.
- [x] Tuition fees from official pages: about 1,100 more programmes (30,786 of 37,624 now have a fee).
- [x] Admin "Fee Gaps" section; staff proposals saved server-side; PDF with official info (staff only).
- [x] Agent hand-off endpoints (tokens revoked 2026-12-04).
