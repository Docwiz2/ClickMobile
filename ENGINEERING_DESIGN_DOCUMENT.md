# ClickMobile Engineering Design Document — 0.6.4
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

## M20-P — Quality-preserving rendering performance (2026-11-28)
### Baseline and constraints
Reference baseline 560d95abcc92cacb03f3139a2c1ceba1f63b7941 (0.6.1): no confirmed real-browser FPS, input-to-paint latency, GPU or memory benchmark. 526 deterministic assertions are functional evidence only. Static HTML/CSS/JS/SVG, no compilation, dark-first, retain all simulation features and default visual appearance. Legacy target Intel NUC6i5SYH / i5-6260U / Iris 540 / 32 GB Windows 10; an accelerated supported browser and 60 Hz physical display are prerequisites for 60 FPS. Modern 120 Hz devices are a separate tier. Static screens should not render continuously.
### Prioritized design
- P0: eliminate redundant status/clock/island/timer writes, repeated inspector and Academy rebuilds, repeated static SVG data URI creation. Implement change detection and bounded icon cache. Keep durable synchronous persistence for normal training in this iteration.
- P0: most actions rebuild the whole content pane. Next introduce keyed route components with explicit invalidation; retain scroll, focus and callback correctness. Do not cache mutable application screens blindly.
- P0: iPad drag/resize writes geometry per pointer event. Coalesce to one requestAnimationFrame update, use temporary transform for movement then commit geometry at release; resize at most once/frame; flush final coordinates and handle capture/cancel. No global will-change.
- P1: live backdrop blur, brightness filters, shadows and size transitions can consume GPU resources. Profile first, bound blur regions, avoid animating blur, use equivalent static cached backdrops only if comparison passes. Prefer transform/opacity transitions; preserve glass, shadows, typography, colors, resolution and reduced motion. Review combined brightness/Night Shift behavior separately; no unapproved change to appearance.
- P1: save serializes both devices and writes synchronous localStorage including media. Benchmark full gallery and backup; later use IndexedDB transactional records and blob storage, coalesced writes with explicit durable confirmation for critical actions, tested migration and recovery. No premature durability tradeoff.
- P1: schedule timer updates by deadlines, cache Intl formatters where safe, pause unnecessary presentation while hidden and reconcile timer/alarm state on return. Record canvas media only while requested. Use workers only for measured bottlenecks; no continuous global animation loop.
### Proposed acceptance budgets (not measurements)
Legacy 60 Hz: 16.67 ms refresh interval; script+layout+paint target <=10 ms p95 during steady interactions; >=95% representative animation frame intervals within 1.5 refresh intervals; no repeated >50 ms long frames. Routine physical input-to-next-paint p95 <=50 ms target; complex iPad/media <=100 ms. Modern 120 Hz: 8.33 ms interval and <=5 ms work p95 target. Actual refresh depends on browser and display. Idle: zero repeated DOM replacements on unchanged screen, target <1% browser process CPU above blank-tab baseline over 60 s. Memory: provisional <=150 MB incremental renderer memory for ordinary navigation, <=250 MB for media/multitasking fixture where metrics available; retained heap should plateau after 100 open/close cycles. Startup <=1 s warm, <=2 s cold to interactive on legacy local/LAN fixture; network results separate. Compressed shell <=500 KB excluding optional assets. No artificial VRAM claims.
### Reproducible test plan
1. Compare baseline and candidate on same browser/OS, hardware acceleration, refresh, DPR, zoom, viewport and fictional fixtures. Five runs, discard warm-up, report median and p95 plus raw data. No extrapolation from CI to NUC.
2. tests/performance.html is an opt-in isolated benchmark reporting rAF cadence, synchronous programmatic click cost, two-rAF latency proxy and post-action frame intervals across phone/tablet Home, Settings, Wi-Fi, Back and Camera. No normal persistent data read or written. Two-rAF proxy is not INP, real physical input latency or physical FPS. Port same isolated harness to baseline separately for apples-to-apples comparison. Test normal persistence separately.
3. Chrome/Edge DevTools Performance and Rendering stats: physical input, scrolling long Settings, Control Center, app opening, icon search, overlapping iPad windows, pinch, drag/resize, typing, full photo gallery, recording, external display and idle/background resume. Feature-detect PerformanceObserver event/long-animation-frame where supported. Capture actual frames and traces. Headless CI is not a physical GPU benchmark.
4. Verify visual equivalence at matching viewport/DPR/theme; same geometry, typography, color, effects and dynamic masks. No loss of fidelity or functionality. Check touch, keyboard, accessibility, reduced motion, memory leaks, service worker upgrade, offline, storage migration and error handling. No weaker CSP, no external scripts or unsafe DOM markup; no real credentials.
5. Release gate: P0 work measured against baseline, all regressions passed, no visual regression or data loss, targets met on actual legacy hardware or documented measured exception. No numeric speedup claims without data.
### Architecture decision
Keep DOM/CSS for text, layout, scrolling, focus, accessibility and compositing. Do not rewrite shell in WebGPU, Canvas or WASM; they do not eliminate browser layout and paint. Canvas/OffscreenCanvas for media or specialized drawing only; consider WebGPU, WASM or workers for isolated measured bottlenecks with fallback. No framework/build tool added. Full visual fidelity remains default; any lower-effect accessibility/performance mode is optional only.
### References
- https://web.dev/articles/rendering-performance
- https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing
- https://web.dev/articles/optimize-inp
- https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
- https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/Long_animation_frame_timing
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
- https://developer.chrome.com/docs/devtools/performance/reference
- https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html

## M20-P implementation increment 0.6.3
- In-place patching of whitelisted pure display/accessibility settings; retains DOM and scroll. iPad Settings sidebar cached by device identity and displayed state. Other mutable routes continue full rendering until dependency tracking is proven. Same-route rebuilds preserve outer scroll; focus preservation remains partial.
- Latest-pointer frame batching; one geometry sample per animation frame, translation via transform while dragging and final committed geometry, resize bounds, final flush and pointer cancellation. Pinch/wheel updates share frame batching. No global layer promotion. Pointer physics and real touch still need browser tests.
- Deadline-based presentation wakeups: minute clock, active countdown deadline/seconds, 100 ms visible running stopwatch, visibility-aware painting. Cached locale formatters. Browser throttling prevents guaranteed background alarm delivery. Reconcile on visibility change.
- Identical durable snapshots skip localStorage writes; cross-tab storage events invalidate comparison. No asynchronous storage migration or loss of existing persistence guarantees. Lazy gallery decode only; retain source resolution and CSS effects. Repeated diagnostic calculations reduced. Existing no-dependency architecture retained.
- Targeted synthetic assertions: 56 synthetic DOM assertions passed; 12 rendering scheduler and geometry assertions passed. Full suite and real-browser performance validation required. No measured speedup yet. IndexedDB, deeper keyed rendering, app-module lazy loading, blur optimization and workers require benchmark/prototype and quality validation; not marked complete.
- Security review references: https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html ; https://cheatsheetseries.owasp.org/cheatsheets/JavaScript_and_TypeScript_Security_Cheat_Sheet.html ; https://web.dev/articles/animations-guide ; https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API . No new dependencies or permissions.

## M20-P second increment — 0.6.4
Independent iPad window navigation patches only the target window, retaining sibling DOM and unsubmitted text. Ordinary Settings navigation skips full snapshot serialization unless a recent-app change or failed persistence requires it. Mutable data changes still commit synchronously. Static canvas backdrop reused during explicit recording; capture tracks and timers cleaned on setup failure. Stale frame callbacks invalidated even without cancellation support. Inactive device timer deadlines and active alarms processed without extra continuous frame loops; lock-screen Live Activity updates. Gallery source resolution, typography and all CSS materials retained.
Performance lab includes an isolated 1 Mi-character synthetic storage comparison with temporary keys and database cleanup. IndexedDB transaction elapsed and synchronous localStorage write duration reported separately, not as equivalent metrics. No migration of training data. Real-browser tests added for Settings and independent iPad windows, unexecuted here. 61 synthetic DOM assertions passed; 14 rendering scheduler and geometry assertions passed.
Decision: do not add a worker, WebGPU, full app-module lazy loading or alter blur/resolution solely on speculation. The core code is small; these require measured bottlenecks and actual browser comparison. Production IndexedDB migration, general keyed rendering, full device/GPU validation and pixel equivalence remain open. Existing no-build and security constraints unchanged.

## M21-R — Cross-device delivery and remaining performance closure (0.7.0)
Host phone/tablet/PC/TV is independent of virtual iPhone/iPad model. Maintain model ratios, readable controls, no horizontal host overflow at 320 CSS px and above, portrait/landscape, safe-area padding, page scrolling rather than illegible shrinking. Mobile stacks training panels below device; desktop uses existing three/two-column layout; explicit TV view enlarges host and virtual controls, uses directional focus and OK/Back where browser exposes keys. Native tab order and editable-field behavior retained. No assumption of vendor APIs or automatic TV recognition. TV-browser JavaScript support is a compatibility gate, not guaranteed; PC HDMI is supported as a display path, subject to OS setup. Device-only mode is reversible. No real accounts or vendor remote APIs.
Performance: bounded per-device Home cache keyed by every displayed dependency, no global GPU promotion, existing frame batching and partial rendering retained. Responsive CSS uses native layout. Preserve source assets, gradients, blur and default quality. New browser fixture matrix 320x640, 390x844, 844x390, 768x1024, 1366x768, 1920x1080, 3840x2160; verify actual iframe dimensions (headless minimum window can exceed requested size), no horizontal overflow, device visible, TV focus and navigation, cache reuse. Real iOS Safari, Android Chrome, desktop Edge/Chrome/Firefox and TV browsers require physical verification. TV usability also requires 10-foot legibility and remote-only walkthrough. Record real FPS, latency, memory and comparative screenshots; CI viewport checks are not physical certification.
Targeted tests: 63 synthetic DOM assertions passed; 13 responsive navigation and home-cache assertions passed; 14 rendering scheduler and geometry assertions passed. Actual browser matrix not yet executed. Production IndexedDB migration, generalized keyed rendering, module splitting and worker/GPU optimization are not marked complete; require evidence and safe migration/rollback. The default runtime remains dependency-free and no-build. References: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design ; https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values ; https://developer.samsung.com/smarttv/develop/faq/user-interaction.html ; https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html .
