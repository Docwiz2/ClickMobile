# ClickMobile Engineering Design Document — 0.4.0
Date: 2026-11-28. Owner: Docwiz2. Status: foundation, not full release.

## Mission and scope
Browser-only, dark-first, independent iPhone/iPad training simulation targeting iOS/iPadOS 27. Goal: every applicable built-in app, menu and control, realistic hardware and interdependent services, enterprise Microsoft 365/Intune/Entra and Apple device administration, guided training and break/fix. Actual versions, hardware eligibility, menu order and behavior must be checked against dated sources. No claims of pixel-perfect fidelity before measurement.

## Architecture
Static HTML/CSS/vanilla JavaScript; no transpilation, local tools, libraries, paid APIs or real backend. Engine owns virtual state and pure transition rules. UI consumes engine, uses safe text DOM construction. Per-device synthetic state persists locally; storage is origin scoped and may be unavailable in hosted previews. Service worker caches only app shell on HTTPS. Later: versioned schema, IndexedDB media, device profiles, event bus, settings registry, shared virtual services and distinct iPad window manager. Use Web Workers or WebGPU only with measured need.

## Boundaries
No real credentials, payments, emergency calls, network configuration, MDM, VPN tunnels, hardware access or authentic Apple assets. All services fictional. No collection or upload of user training data. MIT applies to original code, not third-party trademarks/assets. Use original icons and wallpaper; system font fallback. OWASP DOM-XSS guidance: textContent, no eval or external scripts, CSP; never store secrets.

## Milestones
M00 verified reference inventory and device capabilities; M01 state + app shell; M02 iPhone appearance and gesture engine; M03 iPad sidebar, windows and multitasking; M04 deep settings; M05 hardware/network; M06 Apple Account/iCloud/setup; M07 Mail, Messages, Phone, Contacts, Calendar; M08 FaceTime/Safari; M09 Camera/Photos/Files; M10 remaining stock apps; M11 Store/Wallet; M12 accessories; M13 Microsoft 365; M14 managed-device portals; M15 backups/updates/recovery; M16 cross-device services and ClickMac compatibility review; M17 academy; M18 break/fix; M19 reference screenshot comparisons; M20 performance/accessibility/security; M21 independent coverage audit. No milestone may pass until its requirements are tested; no scope removal without approval.

## Acceptance
Trace each setting and app to source, version, device, default, valid values, dependencies, error states, test and screenshot. All controls must have real simulated effects or explicitly be labeled incomplete. Measure geometry, typography, color, screenshots at matching device sizes; mask changing data. Test keyboard/touch, portrait/landscape, older Windows hardware, persistence, storage failure, offline, browser support, security. Never claim complete or pixel-verified without evidence.

## Initial sources
Apple iPhone guide https://support.apple.com/guide/iphone/welcome/27/ios/27
Apple iPad guide https://support.apple.com/guide/ipad/welcome/ipados
Apple email setup https://support.apple.com/en-euro/guide/iphone/ipha0d932e96/27/ios/27
Apple deployment https://support.apple.com/guide/deployment/welcome/web
Microsoft Intune https://learn.microsoft.com/en-us/intune/
OWASP https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html
Reference inventory and device screenshot capture are outstanding.

## 0.2.0 implementation decisions
Deterministic network routing, Wi-Fi precedence with cellular fallback when disconnected. App-based personal enrollment is one scenario, not universal. No real accounts or radio access. Full visual and browser testing mandatory.

## 0.3.0 interaction and fidelity decisions
Use Pointer Events with native scrolling plus explicit edge hit zones, keyboard alternative, no host-device changes. Gesture classifier thresholds are preliminary. Full-screen iPad is default; optional window manager with independent window navigation stacks, focus and drag/resize. CSS and original SVG approximation of glass and icons only; all model fidelity measured against authorized references later. Virtual photo is SVG export; no actual media capture. Local backup and sync are training models. Versioned source reference and regression tests required.

## 0.4.0 release gate
Use REALISM_AUDIT.md as an independent backlog and release checklist. Fixed fictional passcode only; no biometric data. Canvas video feature-detects APIs. All stock app entries clearly distinguish representative functions from completed features. Admin portal simulation only. Do not claim completion without actual reference comparisons.

## 0.5.0 policy decisions
Separate compliant-device and protected-app grant requirements. Supervised-only Managed Lost Mode. ADE is a training profile, not a real enrollment. Per-SSID config, data validation, virtual data transfer and storage quotas are partial. No release gate waived.

## 0.6.0 guided fallback architecture
Provide a separate authored workflow registry with screen title, action options, rejection feedback, completion condition and outcome. Keep native functional state separate from guided demonstration state, mark approximations explicitly, and restrict device-specific tasks. No claim of native fidelity from workflow completion. Preserve original release gates.
