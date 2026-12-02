# FitWork Progress

Deadline: 19 November 2026

## Target timeline
| Dates | Work |
|---|---|
| 28 Oct - 6 Nov | Prompts 1-4: auth, profile, jobs ingestion, matching + dashboard |
| 7 Nov - 12 Nov | Prompts 5-7: proposals, agency mode, skill gap |
| 13 Nov - 16 Nov | Prompts 8-9: testing/security, deployment |
| 17 Nov - 19 Nov | SRS update (Prompt 10), viva prep, buffer |

## Done
- [x] Prompt 0: CLAUDE.md created with audited decisions (fastembed, cookie/proxy auth, freshness rules, score calibration)

## Environment setup (28 Oct)
- [x] Installed: Node.js v24.22.1 (npm 11.19.1), Git 2.56.0, Python 3.11.9 (3.14 kept), Docker 29.9.2, WSL 3.0.3
- [x] Git identity: Muhammad Zain <zainatif90@gmail.com>
- [x] PC restarted, Docker engine running

## Next
- [x] Prompt 1: project skeleton + authentication (15 tests passing; proxy + cookie flow smoke-tested)
- [x] Prompt 2: profile wizard (fastembed embeddings, 300+ seeded skills, 34 tests passing)
- [x] Prompt 3: job ingestion (Freelancer.com API + 494 real seed jobs + manual paste; 1,486 active jobs embedded; 49 tests)
- [x] Prompt 4: matching engine + dashboard (69 tests; /matches p50 64 ms uncached / 4.7 ms cached on 1,486 real jobs; cosine calibration evidence via app.scripts.cosine_distribution)
- [x] Prompt 5: AI proposals (Gemini/OpenAI via env, template fallback, 20/day limit; 75 tests). NEEDS USER: LLM_API_KEY in .env
- [x] Prompt 6: agency mode (invites, routing via matching service, decline re-route, role checks, win-rate chart; 84 tests)
- [x] Prompt 7: skill gap radar (re-embed per candidate skill, vectorised re-scoring; ~220 ms on 1,486 jobs; 90 tests)
- [x] Prompt 8: testing, security, real results (131 tests, Locust 50 users 0 failures, E2E 11/11, TEST_RESULTS.md)
- [x] Prompt 9: deployment - LIVE 24/7 for $0: website https://fitwork-zain2026.web.app (Firebase Hosting), API https://fitwork-api-zain2026.onrender.com (Render free, keep-awake ping, private GHCR image built by GitHub Actions), Neon DB. Live E2E 11/11. Real emails live via Google Apps Script mailer (SMTP blocked on Render free). Real AI proposals live (Gemini 3.5 Flash). Job sources: Freelancer.com + Himalayas + Remotive + Jobicy (1,786 active jobs on 30 Oct). NEXT: Prompt 10 (SRS update, needs the SRS text) and viva practice.
- [x] 1 Nov: Skill Gap now only suggests skills from the user's own field (200 most similar jobs that share one of
  their skills; reposts counted once; QA spellings merged). Before/after on live data in TEST_RESULTS.md 5d; 177 tests.
- [x] 1 Nov: fixed all 34 bugs from the full review (security limits, sessions, agency, matching, UI); 208 tests, E2E 11/11.
- [x] 1 Nov: UI/UX redesign: landing page, gradient design system, score rings, dashboard banner, new auth panel; E2E 11/11.
- [x] 1 Nov: tasteful animations on every page (page/section stagger, score rings, count-up, skeletons, drawer/dialog motion); E2E 11/11.
- [x] 1 Nov: bold motion v2: drifting aurora glows, rotating headline word, animated gradient text, button shine, rainbow border on best match, scroll reveals, 3D tilt, source marquee.
- [x] 1 Nov: vivid theme + 3D: dark animated sidebar, gradient canvas, glass cards, banner headers on every page, 3D gyroscope orbs, 3D card deck, 3D press buttons, tilt glare.
- [x] 1 Nov: smoother motion (frame-based tilt, no glass blur, lighter glows) and a 3D Skill Gap radar (pillars on a turning holographic floor).
- [x] 1 Nov: Skill Gap 3D chart redesigned as a 'skill skyline': 3D towers in two zones (have / missing), numbered with a key, turns with the mouse.
- [x] 1 Nov: profile editing made visible: sidebar 'My Profile & Skills', buttons on Settings, Matches and Skill Gap.
- [x] 1 Nov: skill spelling variants merged automatically (E-commerce = eCommerce); example job per Skill Gap skill; phone layout fixes (3D chart fits, dashboard tiles, agency team cards, text truncation).
- [x] 1 Nov: fully responsive: audited 13 page states x 7 widths (320-1920 px), 0 issues after fixing grids, score row and button wrapping.
- 2 Nov 2026: Agency page lets a freelancer start their own agency (POST /api/agency/start); 2 tests.
- 2 Nov 2026: Agency Mode redesign: owner hero stats, setup checklist, tabs (Routing with teammate comparison, Pipeline board, Team with inline invites/resend/remove, Performance), member queue with progress steps and confirmations.
- 2 Nov 2026: Team Chat (extra feature): agency channel, job threads, direct messages, unread badge, Jitsi 'Meet now' calls; migration 0009; 8 tests.
- 2 Nov 2026: Agency SQA audit: 17 findings reproduced and fixed (H1-H2, M1-M6, L1-L9); migration 0010; 16 tests in test_agency_audit.py; 245 tests pass; results table in TEST_RESULTS.md section 7b.
- 18 Nov 2026: Code report for submission: CODE_REPORT.md (+ FitWork_Code_Report.docx / .pdf, 8 pages). Test suite re-run: 245 passed.
- 18 Nov 2026: Final SRS v2.0 (IEEE 830 structure): SRS.md + FitWork_SRS.docx / .pdf (14 pages): 10 use cases, 66 FRs, NFRs with measured results, TC-1..TC-8, traceability matrix. Repo made public for evaluators.
- 18 Nov 2026: A1 project poster: poster/poster.html -> FitWork_Poster.png (4490x6358) + FitWork_Poster.pdf (A1); QR code to the live site.
- 19 Nov 2026: Unit / integration / TDD testing (TESTING.md): tests auto-marked unit (97, run without Docker in 1.8 s) or integration (177); 2 TDD cycles fixed real bugs ('1 minutes ago' in scoring.py, '$1000'/'$1.0k' in format.ts); 18 LLM/email unit tests (65% -> 100%); Vitest added (10 frontend tests); 274 backend + 10 frontend pass, 89% coverage.
- 19 Nov 2026: FIXED Skill Gap crashing the live server (out of memory on 512 MB): lean loader in skill_gap.py (columns only, float32 embeddings, batches of 100). 8,000 jobs: peak 569 MB -> 315 MB. Regression test added; 275 tests pass. TEST_RESULTS.md bug #18.
- 19 Nov 2026: Review fixes: daily purge of old jobs, one Skill Gap at a time + 12,000-job cap, no duplicate matches, delete account (API + Settings), common-password block, site-wide AI limit, Skill Gap progress/retry, profile strength hint, cache sweep, /api/health/deep + 3-hourly GitHub check, CI runs all tests before building. 299 backend + 14 frontend tests pass (also in CI).
- 19 Nov 2026: Website smoothness: 'calm motion' (no non-stop animations, no blur filters, Skill Gap chart loop stops when settled). Live, measured with e2e/perf_probe.py: dashboard 25 -> 58 fps idle, Skill Gap 29 -> 60, Agency/Settings ~40 -> 60. TEST_RESULTS.md 5e.
- 19 Nov 2026: Frankfurter API (ECB exchange rates, no key): EUR/GBP/INR job-board salaries converted to USD (cached 12 h; API down = budget left empty, never guessed). Also fixed 'per month' salaries read as yearly. 8 new tests.
- 19 Nov 2026: 'Import skills from GitHub' (GitHub REST API): GET /api/profile/github-skills maps public repo languages/topics to the skill dictionary with evidence (repo names); forks and owned skills skipped; cached 1 h; 10 lookups/hour per user. Wizard step 1 box. 15 new tests.
- 19 Nov 2026: Snappier navigation: visited pages open at once with remembered data (refreshed in the background; cleared on any change or user switch), chart pages preloaded when idle, entrances 0.25 s instead of ~1 s, Skill Gap pre-calculated in the background after a profile save. 329 backend + 14 frontend tests pass.
- 19 Nov 2026: Smoothness round 2 (live, measured): Skill Gap first open 26 s -> 0.9 s (pre-calculated), return visits 0.15-0.22 s, 0-2 animations on idle pages (fixed overrides that had not applied), 60 fps. TEST_RESULTS 5e.
- 19 Nov 2026: Decorative orb redesigned as a 3D atom (nucleus of protons/neutrons, 3 orbiting electrons with comet tails, twinkling glitter). Transform/opacity-only animation, paused off screen; live check 60 fps.
- 19 Nov 2026: Glitter removed from the atom. New click effect: clicked buttons glow while three electrons fly in and orbit their outline (src/lib/electronClick.ts, transform-only, follows the button, 5 Vitest tests; 19 frontend tests pass).
- 19 Nov 2026: Background of the app pages: faint scrolling columns of FitWork's own code with a scan sweep (CodeBackdrop, transform-only); cards made near-solid for readability. Atom nucleus is now one shiny rotating, sparkling ball. Sidebar and Agency tabs are 3D (flip-in, hover tilt, raised active key, spinning icon). Local check 60 fps; deployed to Firebase.
- 19 Nov 2026: App background is now a dark terminal with glowing green FitWork code (fast version: no mask/blur over moving layers, see-through panels made solid); sidebar has shooting stars; blur removed next to animations; atom lighter (no sway/blend). Measured locally at 4x slower CPU: 60 fps, worst frame 17 ms, tab switch 0.2-0.36 s.
- 19 Nov 2026: New site-wide colour scheme "Royal Sunset": royal purple -> rose brand, deep plum dark parts with gold glow, warm pearl page background with plum/rose/gold code, golden shooting stars, gold/rose/lilac atom and click electrons.
- 19 Nov 2026: New "How it works" tab (/app/how-it-works) and public page (/how-it-works): a 9-scene animated 3D story (professional avatar badges, auto-play, progress per scene, pause/back/next, keyboard), lazy-loaded (9 kB gzip), 60 fps at 4x slower CPU. New logo: F inside a gold match-score ring on a purple-rose-gold tile; matching favicon.
- 19 Nov 2026: Narrator voice for the How it works story (browser Web Speech API, best natural English voice, sentence by sentence; scenes wait for the voice; pause/resume; voice on/off remembered; start screen because browsers need a click before speech). 3 new Vitest tests (22 pass); timing checked with a fake voice in Playwright.
- 19 Nov 2026: How it works story v2: 12 scenes (new opening: Sara's problem + she finds FitWork; job-magnet finale "This is FitWork"), Sara drawn as an editorial portrait with changing expressions, human narrator (Microsoft neural voices Andrew / Asad, MP3s made by frontend/scripts/make_narration.py), English or Urdu (Nastaliq RTL subtitles), original live background music (Web Audio, ducked under the voice). Checked in a browser: scenes follow the voice length, pause/resume, Urdu switch; 60 fps at 4x slower CPU.
- 19 Nov 2026: How it works v3: realistic portraits for all people (Sara, Ayesha in hijab, Bilal with beard, owner, client) with smile/worry/confusion mechanics; richer English narration; natural spoken Urdu script (English terms kept in English); full-screen mode (button or F). Urdu voices compared with Whisper (all ~0.27 char error) - samples saved on the Desktop for the user to choose by ear.
- 20 Nov 2026: Live API froze (Render: health check timed out). Fix: DB connect timeout + TCP keepalive + pool timeout; /api/health is async and DB-free with a 3 s worker check (503 busy -> Render restarts). 333 backend tests pass. TEST_RESULTS bug #20.
- 20 Nov 2026: Root cause of the outage: Neon free plan compute quota exceeded (Render log: 'Your account or project has exceeded the quota'). Moving production DB to Supabase free (no compute-hour limit); pool capped at 10 connections.
- 20 Nov 2026: Production database moved to Supabase free (Frankfurt) via its Management API; Render DATABASE_URL updated and redeployed; live check OK (register, profile, matches 1.9 s, Skill Gap 2.2 s, temp account deleted). Old Neon accounts not copied (Neon locked).
- 20 Nov 2026: Removed the electron click effect on buttons/tabs at the user's request (normal press/hover feedback only). 14 frontend tests pass.
- 20 Nov 2026: A user saw 'invite link is invalid' (invite from the old Neon database / a replaced link). Message now explains why and asks to request a new invite; the invite page offers 'Go to my FitWork'. New test; 35 agency tests pass.
- 20 Nov 2026: Dead invite links no longer trap visitors: clear reason + 'Go to my FitWork' + automatic move into the app after 5 s (an evaluator was stuck on that page). Checked in a browser.
- 21 Nov 2026: Skill Gap loading message now sits in a solid white card (bigger heading, progress bar, '30 seconds' highlighted) so the moving code background no longer shows through the text.
- 28 Nov 2026: Made the viva presentation pack in C:\Users\PSBA\Desktop\FitWork Presentation (17-slide deck with speaker notes + PDF, presentation guide with the 3-way speech, and the 'Under the Hood' technology story with viva Q&A). Slide screenshots are real captures of the live site (temporary account, deleted).
- 1 Dec 2026: Full audit. Backend 334 tests pass (126 unit + 208 integration), 14 Vitest pass, tsc and build OK, alembic check: no drift, pip-audit and npm audit: 0 vulnerabilities, no secrets tracked in git. Live: 42 of 50 routes return 401 without a token (the other 8 are public by design), security headers and CORS correct, login rate limit triggers on the 6th attempt, 7,254 active jobs with all four sources fresh, memory 344 MB. OPEN ISSUE: live AI proposals always time out after 30 s and return the template (is_fallback = true); the cause needs the Render logs/env (LLM_API_KEY, LLM_MODEL). Untracked frontend/tsconfig.tsbuildinfo (build cache).

## 2 Dec 2026: How it works voice fix
- Problem: the music played but the narrator's voice stalled or stayed silent on a slow connection (the voice MP3 was streamed, the music is made in the browser). Measured: on a slow link the voice stopped every ~5 s.
- Fix: StoryPlayer now downloads each narration file completely (blob) before playing it, pre-downloads the whole story in the background while the language screen is shown, holds the scene with a 'Loading the narrator's voice' note, and falls back to streaming after 20 s. firebase.json: story audio is cached for 7 days and the CSP allows media from blob:.
- Checked: tsc clean, 14 Vitest pass, local browser test plays from the blob with no stalls. Deployed to Firebase.

## 2 Dec 2026 (evening): slow narrator/visuals fixed at the root
- Cause (measured on the presentation laptop): Firebase Hosting (199.36.158.100) ran at ~1 KB/s (TLS handshake 3 s, a 333 KB script took over a minute), while Render and jsDelivr were fast. So a cold load of the site and every narration file was slow; the voice stalled while the music (made in the browser) kept playing.
- Fix: the built JS/CSS now load from the jsDelivr CDN (`site/` folder of the public repo, `VITE_ASSET_BASE`), and the narrator MP3s load from jsDelivr too (same-origin copy is the fallback). The story player downloads all 12 voices in the background (3 at a time) and plays from the downloaded copy; scenes hold at most 8 s for a voice. The start screen shows "Preparing the narration n of 12". CSP in firebase.json allows cdn.jsdelivr.net. Procedure and rollback written in DEPLOYMENT.md.
- Result on the live site from the same laptop: page ready in ~3 s (was 60+ s), all voices downloaded in under 1 s, the voice plays from the first second, scenes advance at the narrator's pace.
