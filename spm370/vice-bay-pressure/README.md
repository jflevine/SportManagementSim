# Vice Bay Pressure Edition review

This is a refinement of the downloaded `Vice_Bay_Pressure_Edition.html`, not a replacement campaign. It retains the embedded artwork, leads, six operations, choices, economics, legal instruction and four investor responses. The original download has SHA-256 `14d208c227a3386bfd5935db193d9110aeb5b89e0b0d79dd90b2361f91a73894` and remains unchanged outside this checkout.

## Review scope

Only this new game directory and its QA workflow are added. The repository homepage, other games, main branch, existing Supabase functions and Canvas are unchanged. Open `index.html` directly for a self-contained preview, or serve this directory locally. Include `text-route.txt` and `canvas-instructions.html` in the eventual Canvas module after review.

Reading pointers use exact headings verified against `Ch12_Gender_Equity_Esports_Clean_2026.docx` from the existing course materials. The full chapter and private course URLs are not committed. Operations briefs retain substantive instruction while reading pointers omit case lists, figures and academic citation strings. Public legal source documentation belongs here, outside the student interface.

## Student data

No account, identifier, reflection field, analytics, tracking request, external asset request or database call. Only choices and the local decision log save under `spm370-vicebay-pressure-v5`. The separate key preserves earlier editions and other games. Reset touches only this key. Canvas Text Entry is the sole assessment destination. Copy exports the recap with an instruction to write the reflection in Canvas; it sends nothing itself.

## Existing Supabase architecture and release boundary

Read-only discovery on November 30, 2026 identified the existing project `havsvkhddvdbzbsmhqbr` (MGT 340 Week 2 Knowledge Check), its API URL, deployed per-game Edge Functions, and no development branches. The repository uses static game directories and separate backend handlers where collection is needed. The existing `signal-leak` handler is a useful precedent for keeping course collection closed.

Database discovery failed with password authentication errors for both the read-only role and postgres. Security, performance and health checks reported unavailable because the project was hibernated, despite project metadata reporting ACTIVE_HEALTHY. No table schema, grants, policies or migration compatibility was verified. No schema, rows, keys, secrets, functions or settings were changed.

The appropriate default for this edition is browser-local progress and Canvas assessment. `backend/handler.mjs` stages a read-only Supabase release diagnostic, matching the repo’s per-game function pattern. It returns release metadata at `/health`, rejects writes, reads no request bodies, uses no credentials and accesses no database. `backend/index.ts` is its Deno entrypoint. The game never calls it. It is not a cloud-save service and has not been deployed. Any deployment must target a separately reviewed preview environment; do not replace an existing function or deploy into this shared project as part of this PR.

Before any future data-collecting integration: restore reliable project access; inspect tables, RLS and grants; agree on a concrete need and retention policy; test an isolated development environment. Do not reuse another game’s student tables or submission endpoints. Do not store reflections or personal information by default.

Supabase also rewrites HTML responses to plain text without a custom domain, so its function URL is not a substitute for the static game host. See [Edge Function limits](https://supabase.com/docs/guides/functions/limits). The existing changelog was checked before preparing this integration; no SDK or CLI upgrade is introduced.

## Verification

Run `node --test spm370/vice-bay-pressure/model.test.cjs` from the repository root. The model suite exhausts 52,488 playable operating combinations, checks round-trip progress at each stage and reaches all four investor responses. It excludes a callback when all six candidates are already confirmed because the UI does not offer that choice. It also checks invalid choices, budget enforcement, payroll conservation, exact reading headings, privacy and the read-only backend contract.

Run `node spm370/vice-bay-pressure/browser-qa.cjs` with Playwright available. CI follows this repository’s pinned Playwright 1.58.2 pattern and uploads a review artifact; it does not deploy. The browser suite exercises four complete paths at 1280, 390 and 320 pixels, focus and keyboard activation, range control, resume, copy, fallback/manual selection, text download, invalid saves, denied storage, callback removal and zero external game requests. Local verification uses installed Chrome. Screenshots and JSON evidence are QA outputs, not gameplay dependencies.

Real mobile Safari/Android devices, assistive technology and an actual Canvas student-account paste/submit remain release checks. The completion-time estimate is not validated by automation. Never merge, enable collection or publish to Canvas automatically.

## Instructor concept map

| Operation | Teaching and evidence | Reading pointer |
| --- | --- | --- |
| Missing Talent | A1–A3 show cumulative loss of access; denominators and withdrawal reasons remain unknown. | The Gendered Participation Pipeline |
| Invitation Only | B1–B2 separate genuine experience from access to the practice network; common drills and assessed reserves affect the later disruption. | Informal Recruitment Networks and Gatekeeping Masked as “Cultural Fit”; The Lack of Formalized Pathways and Occupational Segmentation |
| Power Play | C1–C2 distinguish titles, authority and developmental assignments; delegation changes broadcast approval cost. | The Lack of Formalized Pathways and Occupational Segmentation |
| Prime Time | D1–D3 teach rates versus assignments, coverage, classification, treatment, impact, harm and retaliation; allocation alone does not resolve the producer issue. | Gender-Based Discrimination in Esports and Gaming Workplaces; Industry Features That Amplify Risk; Practice-Based Disparities |
| Marketable Identity | E1–E3 compare equivalent relationship references, the sponsor’s demand, the employer’s decision and a lost paid opportunity. | Gender Identity and LGBTQ+ Experiences |
| Investor’s Ledger | F1 ties earlier decisions to accountable reviews, reserves and preparation; policies and investment outcomes do not certify compliance. | Informal Recruitment Networks and Gatekeeping Masked as “Cultural Fit”; Practice-Based Disparities |

## Legal source checks for instructor review

- [Title VII statute](https://www.eeoc.gov/statutes/title-vii-civil-rights-act-1964): employer definition, employment discrimination and disparate impact. Worker labels alone do not establish employee status; [Faush](https://www2.ca3.uscourts.gov/opinarch/141452p.pdf) discusses common-law control in the staffing context.
- [Bostock opinion](https://www.supremecourt.gov/opinions/19pdf/17-1618_hfci.pdf): firing for being gay or transgender is sex discrimination under Title VII. The game separately applies the statute to a paid assignment; it does not characterize Bostock as deciding every workplace question.
- [Muldrow opinion](https://www.supremecourt.gov/opinions/23pdf/22-193_q86b.pdf): a discriminatory transfer requires some harm to a term or condition, without a significant-harm requirement. Retaliation uses its own materially-adverse standard; it must not be conflated with Muldrow.
- [EEOC January 22, 2026 transcript](https://www.eeoc.gov/meetings/meeting-january-22-2026/transcript): the Commission voted to rescind its 2024 harassment guidance. Rescission is not repeal of Title VII or reversal of Supreme Court precedent.
- [California Civil Rights Department May 16, 2023 announcement](https://calcivilrights.ca.gov/wp-content/uploads/sites/32/2023/05/2023.05.16-Riot-Games-Press-Release.pdf): final approval of the Riot consent decree and independent annual analysis of pay, assignments and promotions for three years. A settlement is not a merits verdict.

Digital harassment and burnout, Title IX and collegiate-program applications remain available for the later class discussion. Instructor sources are intentionally separate from student reading pointers.
