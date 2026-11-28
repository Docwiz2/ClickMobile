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
