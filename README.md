# ClickMobile
Independent browser-based iPhone and iPad training lab. **0.8.3-rc1 development build**, not a complete device emulator.

No installation or compilation required. Serve the repository as static files with index.html as entry point. For GitHub Pages: Settings > Pages > Deploy from a branch > main > / (root). For ChatGPT Sites: use the ZIP of this repository as source reference, preserve static files and test the preview before publishing; import support and publishing are not verified here.

See [Engineering Design Document](ENGINEERING_DESIGN_DOCUMENT.md), [Project state](PROJECT_STATE.md), and [engineering rules](AGENTS.md). Test engine: `node tests/engine.test.cjs` (optional developer/CI only). No real credentials or personal information. MIT original code; independent project, not affiliated with Apple or Microsoft.

Touch or drag from the home indicator, upper corners or left edge. Alt+H/S/C/N and Escape provide keyboard navigation. Choose Windowed Apps on iPad for the window workspace. See PROJECT_STATE.md for limits.

See REALISM_AUDIT.md for the release gates and outstanding requirements.

Open Advanced training workflows for guided hardware and service outcomes.

Performance: serve tests/performance.html to run an isolated browser benchmark; see M20-P in the engineering document. Actual FPS and input latency remain unmeasured.

Responsive host supports phone/tablet/desktop layouts and an explicit TV view with arrow/OK/Back navigation where keys are exposed by the browser. Physical TV/browser verification pending.

Optional transactional storage: select Try transactional storage. Copies legacy data on first use and maintains a separate profile. Export training backups before changing storage. Physical TV and touchscreen tests are out of the current release gate; responsive layouts retained.

Restore backup validates a local JSON training snapshot and requires confirmation before replacing both virtual devices in the active profile. Export first; original and transactional profiles are independent.

Notes and Reminders use stable training record IDs with recoverable Notes deletion, local schedules and explicit same-account sync. Legacy duplicate copies may need manual cleanup; no live iCloud services.

Current engineering priorities and verified limits: [CURRENT_ENGINEERING_PLAN.md](CURRENT_ENGINEERING_PLAN.md).
