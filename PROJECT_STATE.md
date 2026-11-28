# Project state — 0.6.1
Policy, networking and data integrity iteration. Not a complete replica.
- Saved per-SSID IPv4/DNS/proxy/private address configuration; forget/reset clears records. IPv6 display illustrative only.
- Separate compliance versus app-protection requirements, license check, VPN gate, policy conflict, supervised ADE scenario, managed app assignment, selective wipe for tagged data, supervised-only Managed Lost Mode.
- Training clipboard and work transfer gate, photo Share Sheet and fictional two-device AirDrop transfer, virtual storage checks and local-storage sanitization, camera consent setting, contrast, accessory controls and hardware button mapping.
- Tests: 54 engine assertions passed; 10 shell engine assertions passed; 8 authentication/update assertions passed; 25 network, policy and persistence assertions passed; 25 synthetic DOM assertions passed. JavaScript syntax checked. Synthetic tests are not real browser rendering. Real-browser and physical device validation outstanding.
- Limitations: ADE representative, not Apple Business enrollment UI; data tagging incomplete (legacy/native mail objects may lack work provenance), no actual MDM, IPv6 routing/EAP incomplete, clipboard simulation only, no native VoiceOver. Storage quota checks partial, schema validation not exhaustive, local storage not secure storage. Full release audit remains open.

## 0.5.1 corrective pass
Teams route and work chat restored, separate work/personal mailboxes and draft/sent collections, stable IDs for new and migrated messages, tagged attachments, selective wipe, backup validation and numeric keyboard correction. 54 engine assertions passed; 10 shell engine assertions passed; 8 authentication/update assertions passed; 25 network, policy and persistence assertions passed; 8 mail identity and isolation assertions passed; 31 synthetic DOM assertions passed. Full data provenance, legacy trash migration, native keyboard, actual browser and visual checks remain incomplete.

## 0.5.2 hardening
Work context follows most recent app root, including App Store launches. Selective wipe scrubs tagged work data from current local backup and mail metadata, preserves personal data, and prevents restored work session. Additional network profile and enum sanitization. 54 engine assertions passed; 10 shell engine assertions passed; 8 authentication/update assertions passed; 25 network, policy and persistence assertions passed; 8 mail identity and isolation assertions passed; 7 backup and data lifecycle assertions passed; 36 synthetic DOM assertions passed. Real browser, physical device and complete coverage remain outstanding.

## 0.5.3 device profiles
Four selectable model profiles using Apple published panel resolution, responsive frame ratios, live timer/media Dynamic Island and pending notification badges. 54 engine assertions passed; 10 shell engine assertions passed; 8 authentication/update assertions passed; 25 network, policy and persistence assertions passed; 8 mail identity and isolation assertions passed; 7 backup and data lifecycle assertions passed; 8 device model and activity assertions passed; 40 synthetic DOM assertions passed. Logical scale assumed 3x/2x; frame ratios approximate, no physical screenshot or browser validation. Wi-Fi-only iPad remains the supported virtual radio model. Native Live Activities animation, hardware, per-app badges, full stock app parity and release gates outstanding.

## 0.6.0 guided outcome edition
29 interactive guided sequences with correct/incorrect paths, persisted completion and device restrictions; EAP-TLS fictional trust/identity checks and certificate expiry, IPv6 diagnostic state, virtual external-display window transfer, sample predictive keyboard, persistent call controls, app entry points and separate admin workflow navigation. 351 guided workflow and network/display assertions passed; 45 synthetic DOM assertions passed. Prior tests to be rerun on committed source. Guided screens are educational approximations, not exact screenshots or complete native functionality. Physical-device comparisons, actual browser runs, full native app/settings coverage, security and performance certification remain open.

## 0.6.1 outcome refinement
Temperature warning, charging pause/resume, generated SVG photographic style and crop controls, edit preview and persistent edited photo, category-specific guided illustrations and human-readable workflow titles. 351 guided workflow and network/display assertions passed; 6 photo rendering and thermal assertions passed; 49 synthetic DOM assertions passed. Actual rendering and physical validation remain unverified. Styles and crops are original synthetic image transformations, not Apple's processing.

## 0.6.2 performance foundation
Unchanged status/clock/island values and stable inspector/academy panels avoid redundant DOM rebuilds; original SVG icon data URIs cached. No CSS effect or resolution removed. Opt-in isolated benchmark (no normal storage read/write). 530 deterministic assertions passed, including DOM identity and isolated storage. No real-browser benchmark performed; budgets remain targets. M20-P keyed rendering, animation batching, storage migration and physical GPU measurement pending.

## 0.6.3 rendering increment
56 synthetic DOM assertions passed; 12 rendering scheduler and geometry assertions passed. Frame-coalesced gestures, transform-based window movement, deadline-driven visible status updates, in-place pure preference patching, stable iPad settings sidebar and identical snapshot write suppression. Lazy image decode, no effect/resolution changes. Actual browser performance unmeasured; full regression verification pending.

## 0.6.4 performance refinement
61 synthetic DOM assertions passed; 14 rendering scheduler and geometry assertions passed. Independent window navigation, reduced navigation serialization, cached media background and resource cleanup, timer deadlines across devices, local synthetic storage benchmark and browser regression additions. Full regression rerun and real browser measurements pending. No CSS quality settings removed; production IndexedDB migration not enabled.

## 0.7.0 responsive delivery
63 synthetic DOM assertions passed; 13 responsive navigation and home-cache assertions passed; 14 rendering scheduler and geometry assertions passed. Mobile/tablet responsive host, TV mode, directional focus, bounded Home cache and CI viewport matrix configured. Actual browser and hardware validation pending. No CSS effects removed. Production storage migration remains open.

## 0.7.1 corrective iteration
63 synthetic DOM assertions passed; 13 responsive navigation and home-cache assertions passed; 8 storage migration schema assertions passed. TV focus fixes, exact viewport fixture sizing, stale long-press cancellation and isolated IndexedDB candidate. Native browser and physical measurements remain unconfirmed. No production migration.

## 0.7.2 release-consistency and conflict hardening
65 synthetic DOM assertions passed; 8 storage migration schema assertions passed. Version-coherent offline shell, scope exclusions, cross-tab conflict detection, transactional revision check candidate, keyboard focus and deferred mobile side panels. Browser and physical acceptance pending.

Browser run 46139437852: 13 smoke + 126 viewport assertions passed; screenshot artifacts generated. Storage fixture PENDING, runner replaced with real-time CDP; rerun required. 586 deterministic assertions passed across engine/synthetic and mocked service-worker checks.

## 0.7.3 visual and performance refinement
68 synthetic DOM assertions passed. Actual screenshot audit drives pinned dock, paged Home and Settings icon refinements; exact viewport bounds and real-time performance sampling configured. CI source ZIP artifact added. Browser acceptance required before merge.

## 0.7.3 verified release evidence — 2026-11-28
GitHub PR #2 merged after successful run 46140000550. Tested candidate 804160e647221eed1611390ed117942ee3bdc48b; merge commit f7564499120f257858be7364ca77bf97fffaf16f. 589 deterministic assertions (also rerun using the downloaded root-index ZIP in Node), 13 Chromium smoke assertions, 168 viewport assertions (24 each at all seven exact viewport sizes), 8 isolated storage browser assertions. Total 778 assertions across deterministic and browser suites. Screenshot and complete source packaging passed. Real-time Chromium CI sample: 729x900 iframe, DPR 1, 112 scripted actions; synchronous click handler p50 1.6 ms/p95 2.0 ms/max 8.1 ms; two-rAF proxy p50 33.4 ms/p95 33.6 ms/max 34.6 ms; post-action rAF interval p95 16.8 ms, 0 intervals over 1.5x idle baseline; estimated rAF cadence 59.88 Hz. Not physical FPS, real touch/INP, GPU workload, cross-browser benchmark, or relative speedup. Persistence bypassed in performance fixture. Root-index source ZIP from tested merge fixture passes archive integrity check. Actual Apple device and TV remote testing, authorized reference image matching, full stock app/menu parity, generalized keyed rendering, production IndexedDB migration with quota/upgrade/rollback and normal persistence performance, and GPT Sites import/publish remain open. No forced quality reduction; host-frame geometry transitions removed to prevent overflow. CI proof: https://github.com/Docwiz2/ClickMobile/actions/runs/46140000550 .
