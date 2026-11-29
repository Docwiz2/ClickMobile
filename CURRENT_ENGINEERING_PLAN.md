# ClickMobile — Current Engineering Plan
Version 0.7.7 | 2026-11-28 | Supersedes historical milestone order in EDD. Historic evidence remains intact.

## Fixed constraints
Independent fictional training simulator; dark-first, no actual Apple/Microsoft authentication or payments, no real personal credentials. HTML/CSS/JavaScript/SVG, zero runtime dependencies, no compilation, static root index delivery. Keep mobile, tablet, PC and TV layouts and mouse/keyboard/pointer handling; physical TV/remote/touchscreen tests waived. No pixel-identical or complete Apple parity claim. Performance changes must preserve visual fidelity and data integrity. No real AI services required.

## Immediate work disposition
| Requirement | Current disposition |
|---|---|
| P0 atomic sync, calendar date, revision overflow | Implemented, tested |
| P0 legacy note duplication | Pre-record migration fixed by text/occurrence identity; old migrated random IDs and ambiguous independent identical legacy content need explicit reconciliation |
| P0 storage failure recovery | Real localStorage quota, missing DB detection, explicit backup restore, no overwrite, transactional revisions and aborts tested; actual IndexedDB quota rejection and natural eviction not verified; default remains legacy |
| P0 versioned Settings registry | Runtime top-level menu/search registry implemented; full control metadata/defaults/dependencies/reference/test mapping pending |
| P0 Mail account isolation | One fictional account per provider, work/personal groups, scoped mailbox/draft/Sent views; multiple same-provider account IDs, archive/thread/outbox and deeper policy still pending |
| P1 native component foundation and immersive view | Improved grouped Settings and status glyphs, immersive host controls; native sheets, app transition/gesture/keyboard system and font metrics pending |
| P1 expanded application workflows | Photos paged library, favorites, search and recoverable deletion; broad other stock-app workflows still partial |
| P1 heavy workloads | 10k engine-only mail, 200 photo browser library, 5 iPad windows, transaction timing; actual 10k/1k supported UI storage and eight-hour stability pending |
| P1 visual regression | Nine same-size simulator captures and change-detection heatmaps produced externally; aligned authorized Apple references and automated normalized visual thresholds pending |
| P1 consolidated EDD | This current plan supersedes old pending order; retain all historical evidence |

## Next implementation sequence
1. Finish reliability: nested schema validation, actual IndexedDB quota/eviction recovery, conservative legacy reconciliation, storage limits and explicit import/export safety. Default migration only after verified rollback, no silent replacement. 
2. Native visual foundation: canonical navigation/sheets, account/search layout, safe-area boundaries, app icons, keyboard editing, gestures and retained screens. Expand control-level registry and per-model capability metadata. Each route must get a verified reference and functional evidence; 141 source route labels are not a native coverage denominator.
3. Communications: true account IDs even within same provider, Mail threads/archive/outbox, Messages conversation records, Phone and FaceTime call histories, Safari fictional pages and download lifecycle. Enterprise data boundaries and simulated policy outcomes tested.
4. Productivity: structured Files hierarchy, richer Calendar/Contacts, Photos and Notes/Reminders, remaining stock apps. Scale via transactional indexed data, paging and lazy rendering, no arbitrary deletion or real service dependency.
5. iPad lifecycle: independent retained per-window views, suspend/resume/restore, keyboard/mouse and simulated external display. Test across seven responsive viewports. No physical TV or touchscreen testing required.
6. Enterprise edition: coherent fictional organization, Entra/Intune/Exchange/Apple enrollment, independently realistic portals, conditional access and help desk scenarios with diagnosis and scoring.
7. Release: aligned reference comparisons, cross-browser and stress tests, full workflow evidence, security audit, real static-host import/publish verification. GPT Sites deployment remains user-controlled/unverified. Do not require the user to perform physical TV/touch tests.

## Acceptance evidence

## 0.7.7 verified release — 2026-11-28
PR #6 merged at 2ff83a2a5cdaf66e0fbcf76381661b1ca21a335f after successful verification run 46144199067, tested head f70516887875c517d34c9847a0e78b7cccb5ec62. 720 deterministic assertions (independently rerun in Node from the extracted source ZIP), 14 Chromium smoke, 168 responsive, 13 storage, 17 transactional profile, 19 deep application, 7 offline, 8 localStorage quota and missing-profile recovery, 16 heavy browser = 982 passing assertions. Controlled localStorage quota exhaustion and recovery from deliberately missing IndexedDB tested. CDP quota override was not enforced; genuine IndexedDB quota and natural eviction remain open. Five iPad windows and 200-photo library verified, 12 rendered cards per page. 10,000-message engine filter p95 3.73 ms on CI (fixture exceeds production 200-record cap); 200-photo repeated navigation handler p95 26.8 ms (ten scripted samples, normal storage). Six actual IndexedDB transaction completion intervals 3.9,6.9,3.1,3.5,3.1,3.3 ms (not full input latency). Routine scripted click p50 1.4 ms, p95 2.1 ms, max 4.1 ms; rAF cadence 59.88 Hz, 112 actions, zero delayed post-action intervals above 1.5x baseline; p95 two-rAF proxy 33.5 ms. Single runner, not physical FPS or statistical speedup. Source ZIP integrity checked; index.html at root. Compared nine matching 1440x1100 simulator screenshots using unmasked absolute RGB change metrics; host geometry and live clock changed, so raw differences are not native Apple fidelity scores. Visual review confirms grouped Settings/account card and graphical status symbols; remaining discrepancy includes search overlay and home indicator, native typography and gestures. See CURRENT_ENGINEERING_PLAN.md for authoritative remaining order. CI https://github.com/Docwiz2/ClickMobile/actions/runs/46144199067 .


## 0.8.0 candidate — storage revision integrity (not released)
Isolated development branch from verified 0.7.7. Validate stored schema and positive safe-integer revisions on read/write; zero reserved for empty databases. Reject orphaned records without metadata instead of overwriting, reject unsafe revision rollover while retaining export access, and reject invalid expected revisions or write schemas. Normal initialized writes add no database requests; first initialization checks store emptiness. New real IndexedDB fixture cases cover seven malformed metadata variants, orphaned records, exhausted revisions, invalid write inputs and a subsequent normal commit. Browser and deterministic regression gates pending; genuine quota, natural eviction, nested data validation and migration reconciliation remain open. Legacy remains default. Current verification plan: retain every previous gate; do not merge before CI passes. Security references: https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html and https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/abort_event . No dependencies added.
