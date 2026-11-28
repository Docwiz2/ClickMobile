# Realism and completeness audit — 0.6.4
Status values: implemented subset, representative, planned, reference needed. No entry is pixel-verified. No full completion claim.
| Priority | Requirement | Evidence / remaining gap |
|---|---|---|
| P0 | Physical reference and screenshot matching | Missing authorized captures, exact hardware profiles, OS build and per-screen image metrics |
| P0 | Real-browser / input | GitHub browser harness exists; execution not confirmed; touch, keyboard, pen, multi-pointer and mobile browser tests needed |
| P0 | Menu completeness | Partial inventory; enumerate entire Apple iPhone/iPad guide and all conditional device/region/management branches |
| P0 | Visual | Native app layouts, wallpaper rights, font metrics, icon sizes, device aspect ratios, animations, scroll physics, native sheets, keyboards, selection/caret, haptics |
| P0 | iPad | Windows + three Stage Manager groups partial; external display, drag/drop, window persistence, app snapshots, keyboard shortcuts and native menus pending |
| P0 | Security | Fictional fixed-code authentication, no real credentials; test persistence validation, CSP, import validation, private data separation, storage quotas, recovery, network isolation, security review |
| P1 | Camera | SVG photos, limited canvas video; no actual camera, optics, HDR, RAW, editing, codecs, metadata or hardware capture |
| P1 | Mail | Attachments and drafts partial; unique IDs, accounts/folders, threading, search, offline queue, junk, IMAP/Exchange sync |
| P1 | FaceTime | Group and share indicators; actual virtual peer session, invitations, handoff, link joining, SharePlay, permissions and media effects pending |
| P1 | Enterprise | Representative admin center; full Intune/Entra/Apple Business layouts, ADE, BYOD/account-driven enrollment, licensing, RBAC, policy conflicts, MAM, selective wipe, app assignment and audit pending |
| P1 | Stock apps | Additional partial screens; TV, News, Games, Watch, Photo Booth, Passwords, Voice Memos and others incomplete |
| P1 | Updates/recovery | Synthetic state transitions; signed packages, restore integrity, real migration, boot modes, activation lock and backups not exact |
| P1 | Accessibility | Text/keyboard/AssistiveTouch partial; VoiceOver, Switch Control, Dynamic Type, contrast, focus, hearing and motor testing needed |
| P1 | Networking | IPv6, per-network settings, EAP, certificates, roaming, DHCPv6, carrier plans, hotspot clients, VPN routes, MDM management, reconnection timing |
| P1 | Data model | Stable IDs, per-app/device profile isolation, account sync/deletes, offline conflicts, quotas, migrations, error recovery |
| P1 | Hardware | Accurate model-specific sensors, power/sleep/charging, buttons, cameras, accessibility hardware, Apple Pencil and accessories |
| P1 | Training | Assessments by action sequence, blind tests, hints, scoring, repeatable fixtures, guided labs and accessibility curriculum |
| P1 | Distribution | ZIP root, actual Sites preview, PWA install/offline, cache update, browser performance on target PC |
## Release gates
Never advertise complete or indistinguishable until independent reference inventory is exhausted, all supported controls have effect tests, actual browser screenshots are compared with authorized physical captures, touch and keyboard tested, all critical failures resolved, and limitations communicated. Future Apple versions require separate version profile.

Corrective pass: Smart Home, clock and admin lock access improved; full reference and browser validation still pending.

## 0.5.0 progress
Per-SSID settings, supervised-only Lost Mode, separate CA modes, license/policy/VPN gate, ADE and selective wipe subsets, share sheet, virtual clipboard, partial storage sanitization, camera permission and contrast subsets added. No release gate closed solely by these implementations. Still outstanding: pixel/physical checks, full menu coverage, native app completeness, enterprise UI and data provenance, EAP/IPv6, lifecycle, external displays, keyboard/gesture fidelity and hardware tests.

Mail identity and work/personal separation improved. Real-browser verification and full policy enforcement remain outstanding.

Backup work-data cleanup and app-launch context corrected. Full native and external backup behavior not modeled.

Four model profiles and initial live activity states added. Visual accuracy remains unmeasured.

## Guided fallback decision
User authorized representative interactive outcome screens for non-emulatable features. Guided sequences do not close native fidelity gates. EAP-TLS and external-display state added; no physical networking or monitor. See workflow inventory in engine.js. Real browser and reference validation still outstanding.

Thermal charging and synthetic photo editing have functional subsets. No real hardware or optical processing. App suspension and external display state retention are not completed.

Performance foundation: change-detected status/side panels, icon cache and opt-in benchmark. No measured FPS or visual equivalence. M20-P remains open.

0.6.3 gesture/presentation scheduling and partial render optimizations implemented; full M20-P and physical/browser measurements remain open.

0.6.4 further incremental rendering and storage benchmark implemented; browser/physical performance and quality gate remain open.

0.7.0 M21-R cross-device layout and remote interaction implemented; physical/browser and performance acceptance remain open.

0.7.1 TV focus and storage candidate; production IndexedDB and visual/performance acceptance remain open.

0.7.2 storage conflict, cache coherence and browser validation workflow hardened. No claim of actual browser certification or complete Apple fidelity.

0.7.2 real Chromium and seven viewport checks passed, captures obtained. 0.7.3 corrects clipped dock and adds Home pages. Physical comparison and actual GPU timings still open.

## 0.7.3 verified release evidence — 2026-11-28
GitHub PR #2 merged after successful run 46140000550. Tested candidate 804160e647221eed1611390ed117942ee3bdc48b; merge commit f7564499120f257858be7364ca77bf97fffaf16f. 589 deterministic assertions (also rerun using the downloaded root-index ZIP in Node), 13 Chromium smoke assertions, 168 viewport assertions (24 each at all seven exact viewport sizes), 8 isolated storage browser assertions. Total 778 assertions across deterministic and browser suites. Screenshot and complete source packaging passed. Real-time Chromium CI sample: 729x900 iframe, DPR 1, 112 scripted actions; synchronous click handler p50 1.6 ms/p95 2.0 ms/max 8.1 ms; two-rAF proxy p50 33.4 ms/p95 33.6 ms/max 34.6 ms; post-action rAF interval p95 16.8 ms, 0 intervals over 1.5x idle baseline; estimated rAF cadence 59.88 Hz. Not physical FPS, real touch/INP, GPU workload, cross-browser benchmark, or relative speedup. Persistence bypassed in performance fixture. Root-index source ZIP from tested merge fixture passes archive integrity check. Actual Apple device and TV remote testing, authorized reference image matching, full stock app/menu parity, generalized keyed rendering, production IndexedDB migration with quota/upgrade/rollback and normal persistence performance, and GPT Sites import/publish remain open. No forced quality reduction; host-frame geometry transitions removed to prevent overflow. CI proof: https://github.com/Docwiz2/ClickMobile/actions/runs/46140000550 .

## 0.7.4 scope revision and next engineering increment — 2026-11-28
User decision: physical TV/remote and physical touchscreen testing removed from current release acceptance requirements. Retain responsive TV mode, touch/pointer implementation, keyboard and mouse support; automated viewport and input logic tests remain. No user-owned TV or touchscreen tests requested. Historic physical requirements above are superseded for this release. Physical Apple screenshot matching and hardware performance remain optional evidence, not falsely certified.
P0 storage: opt-in transactional profile at ?storage=idb, scoped DB name, atomic first-open copy from validated original snapshot, revision-guarded serialized async writes and visible saved/pending/error status. Legacy remains unchanged, returning to original does not copy changes back. Export current fictional training snapshot; no sensitive data, private tabs excluded. Separate profile is intentional rollout choice; default remains legacy until quota/version/conflict/recovery and migration tests are sufficiently broad. Browser eviction remains possible; export backups. No new dependency or build. Production integration test covers first copy, new note write and reopen, legacy isolation. No automatic destructive migration. See https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction and https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html .
P1 application depth: Notes adds search/edit/confirmed deletion; Reminders adds completion, reopen, flags, filtered views and title/tag search, no full Apple list/subtask/date/notification parity. Title-based identity (new duplicates rejected); existing sync transfers titles only. Source route inventory generated; no Apple completeness claim. Apple reference https://support.apple.com/guide/iphone/edit-and-organize-a-list-iph82596cb20/27/ios/27 . Next prioritize validated backup restore, independent app records and sync/deletion semantics, detailed Settings reference inventory, Mail/FaceTime and iPad window lifecycle. Further performance architecture changes require measured bottlenecks; current browser benchmark remains standard. GPT Sites publish is user-controlled; root index ZIP preserved. 74 synthetic DOM assertions passed; CI integration gate pending.

Recovery increment: validated JSON restore (size cap, schema/safeState validation, explicit confirmation, replace both devices only after successful storage transaction), profile-local recovery and private-data exclusion; test exercises the actual file-input path in Chromium. Existing legacy profile is not modified by transactional restore. On storage error, live data remains available for export. Browser storage is not a secure credential vault. Physical TV/touch acceptance explicitly waived by user.

## 0.7.4 verified release — 2026-11-28
GitHub PR #3 merged into main at 8ab7b168da17122abec2dee0d20e14444c92a43c after successful run 46140743955 (tested source 2fd5b8e1789cd58e5ae808cadb60aa6cf54cdbaf). Verified 595 deterministic assertions, 13 browser smoke, 168 responsive browser, 8 isolated storage, 8 transactional profile integration = 792 total. Root-index source artifact extracted, ZIP integrity confirmed, all 595 deterministic assertions independently rerun successfully with Node 22. Profile integration verifies legacy copy, new note persistence and restore with legacy isolation; not real storage quota exhaustion, browser eviction, all multi-tab races, version upgrades or exhaustive import validation. Benchmark 112 scripted interactions: 59.88 Hz rAF cadence, handler p50 1.6 ms, p95 1.9 ms, max 3.8 ms, two-rAF proxy p95 33.5 ms, zero post-action intervals >1.5x baseline. No physical FPS claim; storage bypassed. No statistically established speedup. 131 source-derived route labels, not complete Apple Settings inventory. Physical TV/remote/touchscreen tests are waived for this release per user decision; keep implemented support and automated viewport regression tests. CI: https://github.com/Docwiz2/ClickMobile/actions/runs/46140743955 .

## 0.7.5 — P0 isolation, P1 communication and storage integrity
Personal Mail combines configured personal providers; Exchange is isolated in Outlook, not full provider-specific mailboxes. Account-group counts, unread/flagged filters, search subject/sender/body, trash recovery, generic work notifications, work attachment separation, contextual per-device/window compose state and denied-context cleanup. Virtual peer FaceTime invitation, accept/decline, audio/video, disconnect, explicit end for both devices. Files adds personal search, rename, duplicate and confirmed deletion; OneDrive shows work attachment subset. Layout-only window changes preserve ordinary non-mail input values in surviving Notes/Safari/Reminders windows; compose state retained independently. IndexedDB version 2 retains snapshot store and adds schema metadata; import rejects wrong known field types and oversized top-level collections. Default remains legacy until broader tests; physical TV/touch tests waived. Zero runtime dependencies. References: https://support.apple.com/guide/iphone/search-for-email-iphb2eab8035/ios ; https://support.apple.com/en-euro/guide/iphone/iphb02be90ba/ios ; https://support.apple.com/guide/ipad/modify-files-and-folders-ipad49b77901/ipados ; https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB ; https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html . Targeted tests: 74 synthetic DOM assertions passed; 25 mail, call, import and ownership assertions passed; 8 storage migration schema assertions passed. Full browser validation pending. Individual provider IDs, full Apple UI and pixel comparisons still open. No physical TV/touch tests required.
