# Fee gaps browser pass: summary

First pass: cloud session with Playwright Chromium. Second pass (rows for Essex, Kingston, Portsmouth, Aston, Zuyd, Hull, Manchester Met, Manchester, Birmingham, Newcastle, Bournemouth, KU Leuven, Fisher, Drew, Manitoba updated): Claude in Chrome in the user's own browser. Official university pages only. No CAPTCHA was solved and no bot protection was bypassed.

Total: **2900 of 3537 programmes** now have an annual international fee, in 111 files (`<id>.json`). All files pass the format check (json.load, every regex compiles, ids belong to the institution, fee range 1,000-120,000).

Most UK course pages now show **2027/28** entry fees, so many files use year 2027/28 (the `year` field and each `basis` say which year).

Still blocked from this environment (retry from a real Chrome): Essex (81), Portsmouth (588), Kingston (566), Aston (535), Manchester Metropolitan (359), KU Leuven (606), Zuyd (655), Fisher College (431), Drew (429).

| id | institution | filled/total | confidence | year | what blocked the rest |
|---|---|---|---|---|---|
| 104 | University of Birmingham | 207/236 | high | 2027/28 | No UK-campus course page found for some names (Business Management with X variants exist only at Dubai; several 'with International Year/Continental Europe' variants); BDS and MBChB have different fees for pre-clinical and clinical years; Chemistry with a Modern Language pages show no fee; MSc TESOL and BSc Economics and Politics exist only as MA/BA. Second pass in Chrome re-checked the UG subject and PG law listi... |
| 95 | Illinois State University | 217/224 | medium | 2026/27 | 7 UG programmes with unclear differential-tuition status (Big Data, Computer Networking, Computer Systems Technology, IS-AI, Interdisciplinary Business Analytics, BS/MPA) left blank |
| 101 | Arizona State University | 168/197 | medium | 2026/27 | CISA and Interdisciplinary Forensics majors and multi-college Psychology (humanities vs sciences fee tier unknown), Professional Flight, Thunderbird MGM (no full-time annual basis), 4 grad programmes with unclear programme fee |
| 162 | Nottingham Trent University (EB UK) | 145/152 | high | 2027/28 | 7 not found under these names on NTU course search / 2027-28 Masters fee list (Childhood and Society, Education Studies and Psychology, MSc Digital Finance and Data Analytics, Digital Marketing, Fintech and Financial Markets, Human Resource Management, International Business) |
| 427 | City St George's, University of London | 124/136 | high | 2027/28 | 12 left: no course page under that name (Engineering Systems, Engineering with Business, Radiotherapy & Oncology, Data Analytics and Actuarial Science x2, Finance and Actuarial Science, MSc Computer Games Technology with VR) or placement/term-abroad route fee not stated (4 Maths 'with placement', Int'l Business with Term Abroad) |
| 441 | Texas State University | 119/135 | medium | 2026/27 | 16 Round Rock campus programmes: off-campus fee/different fee set, no annual figure |
| 81 | University of Essex (EB UK) | 124/132 | high | 2027/28 | No matching course page / discontinued or no fee shown: BA Media Studies, LLM Corporate Responsibility, LLM International Trade Law with Professional Placement, MA Organised Crime Terrorism and Security, MSc Cognitive Neuroscience and Neuropsychology (page shows no fee), MSc Human Resource Management, MSc Professional Accounting, Master of Public Policy. |
| 444 | University of Manchester | 69/127 | high | 2027/28 | Second pass: Language programmes are no longer offered for 2027 entry on the University of Manchester site (no fee page), MSc Immunology has no 2027 course page, and the MMath & Physics 2027 page lists only the home fee. No international fee stated for these, so left blank. |
| 436 | Newcastle University | 104/122 | high | 2027/28 | No international fee shown for 2027 entry on the pages of MSc Transport Engineering Planning and Management, MA International Politics (Geopolitics), MSc Leadership in Climate Change and Sustainability, MA Curating Art, MA Global Heritage Management, MA Museum Studies (fee table not rendered); MA Gender pathways (Gender MA withdrawn from 2027 entry); MA International Multimedia Journalism, MA Media and Journalism,... |
| 358 | University of Sheffield | 95/105 | high | 2027/28 | 7 programmes have no 2027 course page (Intl Business Mgmt with Study Abroad, Maths & Statistics BSc/MMath, MEng Architectural Eng, MA English Lit (Creative Writing), MA Language and Linguistics, MA TESOL, Polymers and Composites MSc(Eng)); Education and Psychology BSc and Drug Discovery Science MSc pages show no fee |
| 571 | University of Leeds | 87/94 | high | 2027/28 | 7 programmes have no matching 2027 course page (QRM variants of Global Development/International Relations, Civil Engineering with Transport, MA HRM, MSc Banking and International Finance, MSc Data Analytics and HR, MSc Management Consulting) |
| 443 | University of Alabama at Birmingham | 87/89 | medium | 2026/27 | BS Disability Studies & Rehab Science and MS Global Health (school/rate band unclear); grad annualised at catalogue full-time 9 hrs x 2 semesters |
| 64 | University of Manitoba | 0/79 | low | 2026/27 | Re-checked in Chrome 11 Dec 2026 (umanitoba.ca/registrar/tuition-fees/undergraduate): international tuition is charged per credit hour by the teaching unit (Arts 689.23, Science 804.00, Engineering 683.43, Management 895.68 ...) and no official page states a full-time annual credit load or an annual tuition, so no annual fee is derived for the 79 degree programmes. |
| 368 | Queen's University Belfast | 67/76 | high | 2027/28 | 6 programmes not offered under these names for 2027 (Broadcast Production BA, IP Law LLM, Arts Management MA, Autism Spectrum Disorders MSc, Software Development MSc, TESOL MSc); 3 two-year full-time masters left because annual vs total fee unclear |
| 370 | Durham University | 68/75 | medium | 2027/28 | course search is JS-only; 7 programmes had no reachable matching course page (BA Geography, BS Anthropology and Archaeology, BSc Biology and Chemistry, Biology and Psychology, Mathematics and Philosophy, Philosophy and Physics, BSc Economics and Politics); NatSci pathways use the single Natural Sciences fee |
| 582 | Birmingham City University | 56/67 | high | 2027/28 | Early Childhood Studies not open to international students; 10 have no 2027/28 course page under that name/degree (BCU now lists Criminology/Sociology etc. as BSc, Architecture as BArch; Business with Marketing, Marketing with Advertising and PR, Media Production, Sports Journalism, Human Biosciences not found) |
| 357 | University of Hull | 61/64 | medium | 2027/28 | Undergraduate: BSc Electrical and Electronic Engineering (only BEng/MEng exists), BSc Sport and Exercise with Nutrition (no course page), BSc Financial Management (page shows no international fee). |
| 94 | Hofstra University | 64/64 | medium | 2026/27 | all filled |
| 432 | Lancaster University | 62/62 | high | 2027/28 | all filled |
| 586 | University of Hertfordshire | 51/55 | high | 2027/28 | BA Architecture (now integrated MArch page), 'Economics / Business Economics' (no Business Economics page), MA Film Production and MSc Music and Sound for Film and Games (no course under those names) |
| 566 | Kingston University London | 47/53 | medium | 2027/28 | No clearly matching course page found in the site's course list for: BEng Aerospace Engineering (Space Technology), BEng Electronic Products Engineering, BEng Mechanical Engineering (Automotive), BSc Marketing and Advertising, BSc Psychology with Forensic and Investigative; MSc International Business Management page shows no fee. Kingston undergraduate fees rise each year of study; only the Year 1 (2027/28) figure... |
| 139 | Montclair State University | 52/53 | medium | 2026/27 | MBA/MS Nutrition dual degree has no listed rate; all others = per-credit x 18 (official 'international students must take minimum 9 credits per semester') |
| 580 | University of York | 48/50 | high | 2027/28 | BSc Immunology and Infectious Disease fee TBC on page; MBiol Ecology not in 2027/28 course list |
| 561 | University of Southampton | 43/50 | high | 2027/28 | LLM Intl Commercial & Corporate Law not in course finder; 6 discontinued MSc (old URLs redirect to other courses) |
| 588 | University of Portsmouth | 46/49 | high | 2027/28 | No exact course page found for BSc Earth Science, BSc Environmental Geology, BSc Property Development. |
| 253 | Swansea University | 47/47 | high | 2027/28 | all filled |
| 153 | Royal Holloway University of London | 33/45 | high | 2027/28 | 9 programmes have no current course page (discontinued/404/410 or redirect to general History MA); Information Security and Intl Public Policy only redirect to differently named courses |
| 572 | University of Strathclyde | 39/39 | high | 2027/28 | all filled |
| 568 | Liverpool John Moores University | 32/37 | high | 2027/28 | Policing Studies (no international fee shown), Audio and Music Production (no 2027 page), Nutrition BSc / Policing and Investigations BSc / LLM Criminal Law and Criminal Justice (no course under that name/degree) |
| 226 | University College Dublin | 36/36 | high | 2026/27 | all filled |
| 537 | Birkbeck, University of London | 30/34 | high | 2027/28 | LLM Qualifying Law Degree has unequal 2-year fees; History of Photography and Organizational Behaviour have no course page; Structural Molecular Biology only exists as MRes Structural Biology |
| 433 | Long Island University - Brooklyn | 34/34 | medium | 2026/27 | all filled |
| 442 | Thomas Jefferson University | 30/33 | medium | 2026/27 | Interior Architecture (two annual figures by advanced standing) and two 1+1 dual degrees (different year-1/year-2 figures); some figures are the official schedule's bundled annual tuition & fees |
| 563 | Cardiff University | 26/32 | high | 2027/28 | 5 programmes have no current course page (Global Heritage, Translation Studies, Environment and Development, two International Planning MScs); Urban and Regional Economic Development not listed and blocked by bot challenge |
| 535 | Aston University | 24/29 | high | 2027/28 | No clearly matching course page for: MA International Relations (site only lists an MSc with a different name), MSc Entrepreneurship & Innovation, MSc Human Resource Development, MSc Sustainable Engineering, Masters in Management. |
| 152 | University of Liverpool (EB UK) | 9/29 | medium | 2027/28 | 13 Honours Select 50:50 combos have no published combination fee; 5 programmes 404 (discontinued); BSc Archaeology only redirects to Archaeological Science |
| 164 | London South Bank University (EB UK) | 27/28 | high | 2026/27 | BEng Chemical Engineering: page gives conflicting figures (17,400 header vs 15,900 fee table); fees are 2026/27 entry (no 2027/28 published on course pages) |
| 440 | Suffolk University Boston | 20/28 | medium | 2026/27 | CAS masters (Applied Politics, Global Public Policy, Crime & Justice, MPA/CAS duals), MBA/MHA & MSBA/MHA duals: per credit with no stated full-time load; MS Accounting Essentials not on rates page. Sawyer annualised at lower bound of stated 12-15 credits/semester |
| 438 | Saint Louis University | 7/27 | medium | 2026/27 | most MS/MPH priced as total programme cost (42,000/55,000) for programmes longer than a year; no annual figure |
| 79 | Bournemouth University (EB UK) | 20/26 | high | 2027/28 | 2-year accelerated BA Business and Management page shows only UK fee; BA Business and Management (Human Resource Management) returns 404; BA Communication and Media (accelerated) and BA International Tourism and Hospitality Management pages return an error (no access/not found); BA Marketing Communications for Social Change and BEng Mechatronics and Robotics pages show no international fee for 2027 entry. Site is ... |
| 103 | University of Westminster | 25/26 | high | 2027/28 | MBA with Professional Experience: first-year fee + GBP 1,000 second year, no flat annual fee |
| 446 | University of Oklahoma | 26/26 | medium | 2026/27 | all filled |
| 99 | Simmons University | 0/25 | low | 2026/27 | masters priced per credit; official COA uses half-time 6 credits/semester, no full-time load or annual figure published |
| 434 | Long Island University - Post | 22/22 | medium | 2026/27 | all filled |
| 551 | Omnes Education | 1/20 | medium | 2026/27 | INSEEC MSc pages give different year-1 vs year-2 annual fees (no single annual fee); other MSc/bachelor names not matchable to a specific school programme |
| 562 | University of Sunderland | 19/19 | high | 2027/28 | all filled |
| 558 | University of Amsterdam | 14/15 | medium | 2027/28 | Erasmus Mundus Journalism (consortium fee not on UvA table) |
| 602 | Ghent University (UGent) | 0/14 | low | 2026/27 | all are joint/Erasmus Mundus masters; UGent fee PDF defers to joint-master page which has no amounts (fees only on consortium sites) |
| 577 | University of Glasgow | 14/14 | high | 2027/28 | all filled |
| 606 | KU Leuven | 0/13 | low | 2026/27 | Checked in Chrome 11 Dec 2026: KU Leuven's official tuition-fee tool (icts.kuleuven.be/apps/tuitionfees, 2027-28, Turkey, Master) lists only the regular KU Leuven programmes and has no entry for the LUCA arts masters (MA Music, MA Visual Arts, MA Audiovisual Arts), the Erasmus Mundus / joint programmes (RE:ANIMA, DocNomadsPlus, FilmMemory, Response-Able Futures, REPLAY, Sustainable Food Systems) or the joint bache... |
| 560 | University of Lancashire | 4/13 | high | 2027/28 | 2 courses UK-only fee on page; 7 programmes have no current course page (general page only gives range 17,750-19,500) |
| 96 | George Mason University | 12/13 | medium | 2026/27 | MS Digital Forensics: owning college/rate band not confirmed |
| 599 | Vrije Universiteit Amsterdam | 3/12 | medium | 2026/27 | 5 bachelors not in VU fee PDF; 4 sport masters don't match current Human Movement Sciences variants (60 EC vs research fee differ) |
| 146 | Florida Atlantic University | 11/12 | medium | 2026/27 | MBA: format/market-rate pricing not determinable |
| 150 | Brunel University London (EB UK) | 11/11 | high | 2027/28 | all filled |
| 345 | Queen Mary University of London | 5/11 | high | 2027/28 | Human Geography BA/BSc and 4 MSc programmes have no current course page (discontinued/renamed) |
| 66 | University of Victoria | 5/10 | medium | 2026/27 | MADS per-unit (no load), BEST conflicting rates, MCP per-unit, 2 UG programmes faculty band unclear |
| 593 | Erasmus University Rotterdam | 3/10 | medium | 2027/28 | RASL, Genomics in Society, MSc Marketing (ESE vs RSM ambiguous), Urban Governance (IHS, no fee), joint/EM programmes not on EUR fee page |
| 587 | University of Plymouth | 8/10 | high | 2027/28 | BSc Optometry replaced by MOptom; MSc Low Carbon Architectural Engineering has no course page |
| 597 | University of Groningen | 5/9 | medium | 2027/28 | Islands and Sustainability (2) show EU fee only; MSc Health page not found; RELIC has a full tuition waiver (fee 0, not recorded) |
| 637 | IHE Delft Institute for Water Education | 0/9 | low | 2026/27 | joint/EM programmes: fees only on consortium sites; IHE MSc fee EUR 21,210 is a programme total (>12 months), not annualised |
| 158 | Toronto Metropolitan University | 8/8 | medium | 2026/27 | all filled |
| 359 | Manchester Metropolitan University | 0/8 | low | 2027/28 | Second pass: mmu.ac.uk course pages (/study/undergraduate/course/..., /study/postgraduate/course/...) returned Cloudflare 504 / timed out repeatedly from the user's Chrome (home page loads, course pages and sitemap do not respond within 15-45 s), so the 8 remaining programmes (BA Joint Honours History & International Relations, History & Politics, Politics & Philosophy; BSc Environmental Science, Fashion Business ... |
| 569 | Long Island University | 8/8 | medium | 2026/27 | all filled |
| 598 | Utrecht University | 3/6 | medium | 2026/27 | Environmental Sciences, Global Challenges for Sustainability, International Economics and Business not in UU fee PDF |
| 326 | Radboud University | 6/6 | medium | 2027/28 | all filled |
| 655 | Zuyd University of Applied Sciences | 5/6 | high | 2026/27 | Bachelor Circular Cities & Communities is not listed in the Zuyd fee checker (no official rate group found). |
| 58 | Wittenborg University of Applied Sciences | 0/6 | low | 2026/27 | MBA EUR 23,300 / MBM EUR 21,300 are totals for 18-24 month programmes; no annual figure |
| 559 | University of Bath | 6/6 | high | 2026/27 | all filled |
| 583 | Keele University | 6/6 | high | 2027/28 | all filled |
| 584 | Robert Gordon University | 6/6 | high | 2027/28 | all filled |
| 431 | Fisher College | 0/6 | low | 2026/27 | Checked in Chrome 11 Dec 2026 (Graduate Division 2026-27 cost page): MBA tuition is $666 per credit (+ $200 comprehensive fee per course on campus), 42-credit MBA / 44-credit STEM MBA, typical completion 10-24 months, full-time defined as 6 credits per module (two terms combined) but no annual load or programme total in 12 months is stated, so no annual fee is derived. 2027-28 graduate cost page is 'coming soon'. |
| 317 | Alliant International University | 2/6 | low | 2026/27 | BSN, MBA, MS Data Analytics, MS IST priced per unit with no stated annual load (programmes 16-18+ months) |
| 543 | IESA Arts and Culture | 0/5 | low | 2026/27 | no tuition amounts published on iesa.edu (programme and financing pages) |
| 652 | Wageningen University & Research | 0/5 | low | 2026/27 | double/joint-degree programme pages state no fee; WUR fee page covers only standard, Water Technology and GIMA |
| 59 | Fontys University of Applied Science | 3/5 | high | 2026/27 | Applied Quantum Technology charged at HvA rate (not stated); AI Translator joint degree not listed |
| 564 | DePaul University | 5/5 | medium | 2026/27 | all filled |
| 590 | Wilfrid Laurier University | 3/4 | medium | 2026/27 | Computer Science and Psychology: CS band vs other-Science band not stated |
| 305 | Rennes School of Business | 0/4 | low | 2026/27 | MSc fees only as 2-year total; Immersive Design not listed; PGE fee varies by year (16,000/16,500/17,500) |
| 157 | University of Sussex | 1/4 | high | 2027/28 | 2 BEng and MA International Journalism not offered any more (no course page) |
| 343 | University of Exeter | 4/4 | high | 2027/28 | all filled |
| 98 | Pace University | 3/4 | medium | 2026/27 | MS Economic Analysis and Data Science: not named in fee schedule (1,625 vs 1,500 per credit unclear) |
| 429 | Drew University | 0/4 | low | 2026/27 | Checked in Chrome 11 Dec 2026: Caspersen School graduate tuition (all programmes not listed separately) is $1,510 per credit for 2026-27 (plus $500 general fee and $75 international administrative fee per term); the schedule states no full-time annual credit load or programme total, so no annual fee is derived for the four M.S. programmes. |
| 616 | University of Antwerp (UAntwerp) | 0/3 | low | 2026/27 | EM programmes are exceptions with fees only on consortium sites; Oceans & Lakes inter-university enrolment not confirmed |
| 549 | MJM Graphic Design Paris | 0/3 | low | 2026/27 | no fees published (by request); some pages HTTP 403 |
| 302 | Paris School of Business | 0/3 | low | 2025/26 | MSc fees given as 90/120 ECTS programme totals (2025-26), version/duration not determinable |
| 166 | Istituto Marangoni Milano | 0/3 | low | 2027/28 | MA fee not stated as per-year vs total; Fragrances master has no duration stated (non-EU 33,000); Gaming & VR page not found |
| 325 | University of Twente | 1/3 | medium | 2026/27 | GEM and WAVES Erasmus+ double degrees: no fee on UT pages |
| 595 | Maastricht University | 3/3 | high | 2026/27 | all filled |
| 435 | New England College | 0/3 | low | 2026/27 | per-credit 605 and 36-credit programme total 23,427 only; duration 'one to two years', no full-time load stated |
| 445 | University of Massachusetts Amherst | 2/3 | medium | 2026/27 | MS Statistics (Charles River Campus) has no published tuition rate; M.Fin uses lower bound of official 44,814-50,534 range (tuition+mandatory fees) |
| 589 | Western University | 2/2 | high | 2026/27 | all filled |
| 542 | Excelia | 0/2 | low | 2026/27 | Paris tourism MSc are 100% work-study with no published tuition |
| 548 | Maynooth University | 0/2 | low | 2026/27 | both programmes absent from the 2026/27 international UG fee schedule |
| 621 | Amsterdam University of Applied Sciences | 2/2 | high | 2027/28 | all filled |
| 447 | University of Stirling | 0/2 | low | 2026/27 | Applied Mathematics withdrawn; Finance and Investment no longer listed (404) |
| 547 | Loughborough University | 1/2 | high | 2027/28 | MSc Economics not in current master's A-Z (404) |
| 169 | Istituto Marangoni London | 0/2 | low | 2026/27 | neither programme is in the current London course lists |
| 239 | University of Alberta | 1/1 | high | 2026/27 | all filled |
| 546 | LISAA School of Design | 0/1 | low | 2025/26 | Fashion Communication & Image has only the EU rate; not in the non-EU list |
| 304 | KEDGE Business School | 1/1 | medium | 2026/27 | all filled |
| 168 | Istituto Marangoni Paris | 0/1 | low | 2027/28 | Luxury Accessories course only offered/priced in Firenze |
| 640 | KIT (Royal Tropical Institute) | 1/1 | medium | 2027/28 | all filled |
| 643 | NHL Stenden University of Applied Sciences | 1/1 | high | 2026/27 | all filled |
| 596 | Rotterdam University of Applied Sciences | 1/1 | high | 2026/27 | all filled |
| 557 | Swiss Hotel Management School | 0/1 | low | 2027 | International Year One pathway not on 2027 fee table; BA fee is a multi-year total |
| 151 | University of Surrey (EB UK) | 0/1 | low | 2027/28 | BSc Microbiology withdrawn (no fee) |
| 251 | University of Aberdeen | 0/1 | low | 2026/27 | programme not listed in 2026/27 PGT fee schedule (other 'with Professional Skills' LLMs are GBP 26,250; not inferred) |
| 61 | Goldsmiths University of London (EB UK) | 0/1 | low | 2027/28 | MA Migration and Mobility not in 2026-27/2027-28 PG fee schedules, no course page |
| 100 | University of Connecticut | 1/1 | high | 2026/27 | all filled |
| 428 | Colorado State University | 1/1 | medium | 2026/27 | all filled |
