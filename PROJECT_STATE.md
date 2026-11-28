# Project state — 0.4.1
Fourth development slice, not finished. Prior functionality retained.
## New implementation
- On-screen QWERTY keyboard, touch pinch/double click in camera/photos, App Library search, explicit Home Screen ordering/folders/hiding, widget visibility.
- Fixed fictional passcode keypad, face enrollment simulation, failed attempts, recovery/update state machine and training app time limit.
- Safari and prior network/enterprise workflow preserved. Mail virtual attachment transfer/draft editing, FaceTime representative group/share controls, canvas video export (browser support required).
- Stage Manager three named local window groups (approximation), separate virtual admin center with two device cards, policy toggle, session/certificate expiry, update fault, simulated lost mode, retire/wipe and local audit.
- Additional stock-app training subsets including weather/maps/music/podcasts/books/notes-like tools/health/fitness/shortcuts/find/home/translate/tips/compass/measure/magnifier/preview. Some are explicit catalog/metadata-only screens, not complete apps.
## Verification
54 engine assertions passed; 10 shell engine assertions passed; 16 synthetic DOM assertions passed; 8 new engine assertions passed. App, engine, service worker syntax checked. New browser behavior, recording, touch, physical comparison and audit not executed. No measured visual accuracy. Previous browser harness pending.
## Blockers and limitations
No real OS, real Apple assets, Apple cloud, biometric enrollment or real network/payment access. Fixed passcode is intentionally public training-only. Keyboard overlays approximate, not native; physical touch/keyboard and actual Chromium need validation. Home drag behavior is experimental; explicit move/folder controls are supported. Video is ephemeral canvas output; not verified in browser, not persisted in Photos. Admin center representative, not exact Microsoft UI; policy and wipe semantics partial. Apps and Settings inventory still incomplete. No full security/accessibility audit or deployment verified. See REALISM_AUDIT.md for all outstanding work.

## 0.4.1 corrective iteration
Smart Home route collision fixed; independent admin access during managed lost mode; timer, stopwatch, alarms and world clocks; fictional News, TV and Games subsets; video media-src blob permission and stop on navigation; tablet window state cleared on reset. 54 engine assertions passed; 10 shell engine assertions passed; 16 synthetic DOM assertions passed; 8 authentication/update assertions passed. Expanded suite: 26 synthetic DOM assertions passed. Still no actual Chromium result, no physical screenshots, no complete audit. Clock notification timing works only while page is active; background browser timers may be throttled.

## Visual evidence tooling
Added nine-screen Chromium screenshot fixture, CI capture step and artifact upload pinned to verified official release SHA. VISUAL_VERIFICATION.md defines reference metadata, alignment, comparison and acceptance. No run or artifact confirmed; no physical reference measurements. The runtime still has zero external package dependencies; CI uses one pinned upload action.
