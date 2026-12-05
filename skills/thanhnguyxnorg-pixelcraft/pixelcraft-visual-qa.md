---
name: pixelcraft-visual-qa
description: Verifies interfaces through rendered evidence using a render → screenshot → self-critique → fix loop and finish gate. Use for visual QA, Playwright screenshot/video/trace capture, Core Web Vitals (LCP, INP, CLS), responsive/light/dark/reduced-motion inspection, browser or device verification, WebGL/WebGPU profiling, horizontal overflow, clipping, contrast, PDF/document raster checks, and honest rendered-vs-static evidence reporting across web, mobile, desktop, terminal, email, document, and game surfaces.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft visual QA

Render the actual surface, inspect representative captures, execute the primary task, and gate completion on the evidence. A missing check is not a pass.

## References

- Read [references/critique-rubric.md](references/critique-rubric.md) before judging captures; it prevents generic taste commentary.
- Read [references/task-verification.md](references/task-verification.md) when behavior or task completion matters more than static appearance.
- Read [references/finish-gate.md](references/finish-gate.md) before verifying a new or materially changed UI flow; it defines required evidence and the repair limit.
- Read [references/baseline-governance.md](references/baseline-governance.md) before updating, trusting, masking, or retaining screenshot baselines.
- Read [references/motion-capture.md](references/motion-capture.md) when timing, scrub, drag, route transitions, or animated states need video/trace evidence.
- Read [references/realtime-graphics.md](references/realtime-graphics.md) for canvas/WebGL/WebGPU runtime states, context loss, GPU/asset budgets, and actual-device evidence.
- Read [references/performance-budgets.md](references/performance-budgets.md) when setting or evaluating web vitals, interaction latency, frame budgets, and asset budgets.
- Read [references/measured-craft.md](references/measured-craft.md) when comparing an expressive treatment, measuring before/after, or choosing non-browser evidence.
- Run `node scripts/style-inventory.mjs <url-or-html-file>` when a rendered style/payload inventory would make critique measurable; it emits JSON rather than proof of quality.
- Read [references/capture-mobile.md](references/capture-mobile.md) for iOS simulator, Android emulator/device, responsive viewport, gesture, and safe-area capture.
- Read [references/capture-terminal.md](references/capture-terminal.md) for tmux, VHS, asciinema, snapshot backends, color fallback, resize, and scrollback evidence.
- Read [references/capture-email.md](references/capture-email.md) for email-client matrix, 102 KB Gmail clipping, image blocking, dark mode, plaintext, and local SMTP capture.
- Read [references/capture-document.md](references/capture-document.md) when verifying final PDFs, print layouts, PDF/UA tags, embedded fonts, or Slidev/Marp slide exports.
- Read [references/capture-desktop-game.md](references/capture-desktop-game.md) for native windows, Wayland/X11/macOS/Windows capture, Electron/Tauri drivers, high-DPI, frame capture, HUD legibility, and game-safe-area checks.
- Run `node scripts/verify-loop.mjs --help` (or `pixelcraft verify`) for unified cross-stack one-command verification across all 21 languages & 14 surfaces: checks `.pixelcraft/direction.md`, `.pixelcraft/tokens.json`, and `.pixelcraft/visual-state.json` (`--visual-state`, validating `Shared Visual State` structure and `sourceBindings` file targets) conformance (preventing Design Theater), runs `slop-scan --fail-on p2`, auto-dispatches platform `check-*` scripts (`check-email` with `--email-plaintext`/`--email-headers`, `check-pdf` with `--pdf-prepress`, `check-tui` with `--tui-cmd`/`--tui-input`/`--expect-json`, `check-contrast`), evaluates `.pixelcraft/acceptance.json`, runs `finish-gate.mjs`, and tracks `.pixelcraft/.verify-history.json` monotonic progress (`exit 1` `BLOCKED_FIX_AND_RERUN`, `exit 2` `PENDING_RENDERED_ENV`, `exit 0` `PASS`).
- Run `node scripts/shoot.mjs --help` for optional browser capture/audit. The script has no required dependencies; it uses Playwright only when already installed or installable by the user.
- Run `node scripts/check-contrast.mjs --help` for zero-dependency WCAG 2.2 / APCA contrast verification across tokens and stylesheets.
- Run `node scripts/check-email.mjs --help` for zero-dependency email HTML auditing (102 KB Gmail clipping, Outlook/Flexbox hazards, body-wrapper `lang`/`dir`, descriptive links, WebP/AVIF & inline-SVG traps, image-only CTA/alt checks, preheader spacer padding, plaintext parity, and `--headers` RFC 8058 One-Click unsubscribe checks).
- Run `node scripts/check-tui.mjs --help` for zero-dependency terminal output auditing (UAX #29 grapheme-cluster width/wrapping for CJK & ZWJ emoji, `NO_COLOR` resilience, `--expect-json` JSON/NDJSON stdout validation, and 6-step terminal mode teardown checks).
- Run `node scripts/check-pdf.mjs --help` for zero-dependency PDF verification (page geometry, embedded fonts, `/ToUnicode` CMap copy/ATS extractability, `/DisplayDocTitle`, PDF/UA-2 & WTPDF/`/Artifact` markers, and `--prepress` PDF/X `/TrimBox`, `/BleedBox`, `/OutputIntents` gates).

## Required loop

1. **Render** — build/run the real product surface. A typecheck, bundle, DOM snapshot, or successful server start is not visual evidence. For behavior that matters, execute a defined user task rather than only loading a page.
2. **Capture** — use the plan's applicable device/layout classes, including landscape and short height for responsive web. Observe the task, available controls, focus and state after resize or rotation, not just the fit of static screenshots. On other surfaces use supported devices, sizes, clients or output formats. Include applicable appearance and reduced-motion settings; capture meaningful states, task feedback, failures and end states. Inspect high-resolution region crops alongside full-frame captures whenever diagnosing localized alignment, clipping, or typography defects.
3. **Inspect** — evaluate rendered screenshots and computed styles (prioritized over blind code-only tweaks) against the committed `.pixelcraft/direction.md`, `.pixelcraft/visual-state.json` (when Mockup-First/Image-to-Code is active), tokens, platform conventions, floor requirements, rubric, and task. Check for Design Theater (claims in `.pixelcraft/direction.md` or `sourceBindings` in `.pixelcraft/visual-state.json` missing in built code), box-soup, edges, clipping, overlap, empty space, contrast, hierarchy, alignment, text truncation, input modality, and state communication. On final polish, prefer a fresh-context or cross-model review pass to counter self-preference bias.
4. **Fix and retest (`Scan → Fix → Rescan` + Single-Rubric Monotonic Accept)** — deterministic static/CLI/build failures (`pixelcraft verify` / `verify-loop.mjs`, `slop-scan --fail-on p2`, `check-contrast`, `check-email`, `check-tui`, `check-pdf`, compiler/linter/test errors, dead controls, missing states) have **no early-exit cap**: fix the root cause and re-run until exit `0`. For rendered layout/visual alignment (including Mockup-First/Image-to-Code rounds), prevent **visual repair coupling** by selecting **one highest-priority relational rubric per round** across 5 aspects (`completeness → layout_geometry → spacing_density → typography_text → styling_visual`), patching only the implicated component/branch via `sourceBindings`, maintaining an append-only avoid list of failed edits, and applying **Monotonic Accept** (keep a revision only when pairwise before-vs-after inspection improves alignment with zero new `P0–P2` violations; revert regressive edits immediately). Cap rendered layout/pixel critique at three documented rounds—if structural fixation or box-soup persists across two rounds, invoke **Scrap-and-Restart** to re-compose the section cleanly rather than layering band-aid padding/shadow tweaks.
5. **Gate and report** — run `verify-loop.mjs` (`pixelcraft verify`) and `finish-gate.mjs` for new or materially changed flows, confirm all applicable deterministic checks exited `0`, log any recurring resolved defect in `.pixelcraft/lessons.md` (`"Failure -> Positive Rule"`), and report status, repair rounds, and any remaining `OPEN` or `not-checked` items. List captures inspected and use `rendered` only for actual runtime or capture evidence.

## Capture matrix

Choose rows relevant to the surface; do not claim rows skipped without saying so.

| Dimension | Minimum evidence |
|---|---|
| geometry | smallest supported size, typical size, large/resize behavior |
| appearance | light, dark, high contrast/forced colors where platform supports it |
| motion/input | reduced motion, keyboard/controller/touch focus, pointer size or D-pad where applicable |
| state | loading, empty, error, long content, offline/permission when relevant |
| locale | expansion/contraction, RTL, non-Latin scripts when in scope |
| capability | zoom/text scaling (`200%`), magnification, image blocking, reduced data/`3G`, degraded color/unicode |
| stress (`Break UI`) | `60`-char unbroken strings/emails, `0`/`1`/`500` items, broken/slow media, `0` runtime console warnings; *(Web)* macOS `Show scroll bars: Always`, `iOS Low Power Mode` video poster fallback, Chrome DevTools `bfcache` (`Application → Back/forward cache`) |

## Browser quick path

```bash
node scripts/shoot.mjs http://localhost:3000 --out visual-qa --keyboard
node scripts/shoot.mjs dist/index.html --breakpoints 390x844,768x1024,1440x900 --keyboard
```

The script writes PNGs plus `report.json`; highlights overflow, clipping, contrast, broken images, essential content hidden after settling, and visible text possibly covered by opaque elements. Use `data-pixelcraft-essential` on task-critical content outside the built-in main/heading targets. Opt in with `--keyboard` on a safe fixture to probe up to eight Tab stops and likely missing visual indicators. Treat findings as leads: inspect the relevant state manually. A probe or clean report is not proof of task completion, contrast compliance, or correct focus order.

For local files, the built-in server defaults to the file's own directory. Pass `--root` only when shared parent assets are required: it exposes every non-dotfile beneath that root to page scripts for the duration of the capture. Dot-segments such as `.env` and `.git/` are refused. HTTP error pages are still captured and recorded; runs exit non-zero for 4xx/5xx unless `--allow-http-error` is intentionally used for error-page design review.

## Iron Law against abusing `not-checked`

**IRON LAW:** `not-checked` is an honest fallback for genuinely unavailable tooling—never an excuse to skip running available checks. Before marking *any* verification item `not-checked`:

1. Actively check and attempt every available local runtime/tool first (local dev server + Playwright/`shoot.mjs`, zero-dep `check-contrast.mjs` / `check-email.mjs` / `check-tui.mjs` / `check-pdf.mjs`, simulator/emulator, CLI capture, or build/test runner) and record the exact attempted command or missing binary.
2. **Never declare a UI "done", "verified", "clean", or "production-ready" while rendered checks remain `not-checked`.** Report the work as *implemented / statically checked only, pending rendered verification* and name the exact next command to verify it.

## Hard rules

- Disable all browser extensions (use a clean incognito/guest profile or clean headless run) before Lighthouse, Core Web Vitals, or performance profiling—extensions inject DOM/JS and distort scores.
- Do not use browser emulation as proof of physical-device behavior; label it emulation.
- Do not hide overflow-x globally to silence a capture finding.
- Do not lower text contrast, shrink type below platform norms, or truncate essential content to fit a screenshot.
- Do not crop away defects or capture only flattering states.
- Do not update screenshot baselines merely to make a check pass; classify intentional change, regression, environment drift, fixture nondeterminism, or platform difference first.
- Do not claim task completion from pixels alone; execute the task or label behavioral uncertainty.
- Do not claim accessibility from pixels alone; pair captures with semantic/keyboard inspection.
- Preserve user data and secrets: redact private content in saved artifacts.

## Pre-submit checklist

- [ ] actual surface rendered in the target runtime or the closest explicitly labeled emulation;
- [ ] required breakpoints/orientations/safe areas captured;
- [ ] light/dark and reduced-motion behavior inspected where applicable;
- [ ] primary empty/loading/error/long-content states and **`Break UI` stress-test** (`60`-char unbroken strings, `0/1/500` items, broken/slow images, `3G`, `200%` zoom, `0` runtime console warnings; *(Web)* macOS `Show scroll bars: Always` & `iOS Low Power Mode`) inspected or labeled `not-checked`;
- [ ] primary task/recovery path executed with expected end state evidence where feasible;
- [ ] no unintended horizontal overflow, clipped essential text, overlap, or off-viewport controls;
- [ ] contrast/legibility checked in context, including disabled and focus states;
- [ ] performance budget measured **with all browser extensions disabled** plus *(Web)* **Chrome DevTools `Application → Back/forward cache` (`bfcache`)** eligibility verified, or explicitly marked `not-checked`;
- [ ] reproducible failures were repaired and rerun, or explicitly remain open;
- [ ] report distinguishes `rendered`, `static`, `model-judgment`, `not-checked`, and `waived`.
