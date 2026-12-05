---
name: pixelcraft
description: Orchestrates distinctive, evidence-verified UI work across any frontend stack. Use when designing, building, redesigning, auditing, brainstorming, grilling requirements, or polishing web apps, mobile apps, desktop windows, data apps, terminal UI, game UI, emails, paginated documents/PDFs/slides, social/video media, chat/bot/AI assistant UI, spatial/XR, constrained TV/wearable/voice/embedded surfaces, browser/IDE extensions, dataviz dashboards, brand kits, or Figma design handoffs. Detects the stack and surface mode, runs the Pixelcraft loop with Grill-Me discovery, creative divergence, anti-slop iron laws, and produces an evidence-labeled final report.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft orchestrator

Use this skill first whenever the task creates or changes a user-facing interface. It coordinates other Pixelcraft skills by name; each skill is independently installable and intentionally not imported by path.

## Authority order

Apply constraints in this order and stop at the first conflict:

1. explicit user brief;
2. existing project design system, tokens, components, content, and conventions;
3. platform conventions, legal requirements, and the accessibility floor;
4. Pixelcraft guidance;
5. model taste.

Never override a user or project decision because it resembles a common pattern. Flag conflict instead of silently replacing it.

## Approved-design rule

When the user asks to implement an approved design, do **not** run divergence or change visual direction. Route through `pixelcraft-handoff` to preserve layout, hierarchy, token/color/type decisions, interaction meaning, and accessibility while translating into the actual stack. Divergence applies only to undecided parts: missing states/breakpoints/behavior, token or accessibility gaps, and regions explicitly classified as inspiration rather than specification.

## Request modes

Resolve the **narrowest** mode from the user's verb before acting; a URL, path, or screenshot identifies scope without authorizing edits. Treat shipped code as evidence of what exists, not automatic precedent when it violates the brief or floor.

| Mode | Trigger verbs | Permitted action & hard boundary |
|---|---|---|
| **Shape** | brainstorm, plan, explore, wireframe, spec | Produce `.pixelcraft/plan.md`, directions, wireframes, or specs; **do not** edit production UI files until approved. |
| **Implement** | build, create, add, redesign, migrate | Run the full applicable Pixelcraft loop and deliver code verified through Phase 5. |
| **Review** | audit, critique, review, inspect, score | Inspect code/renders and deliver evidence-labeled findings via `pixelcraft-review`; **do not** edit files unless asked. |
| **Copy** | rewrite, tighten copy, localize, microcopy | Update visible copy/strings/locales only; **do not** redesign layout, tokens, or component architecture. |
| **Harden** | fix, polish, debug, a11y/perf pass, secure | Repair defects, edge cases, contrast, performance, or runtime errors while preserving approved IA and visual direction. |

## Iron laws and rationalization table

| Excuse the agent is tempted to use | Required reality |
|---|---|
| "This is a quick demo / small page, skip Plan & Diverge." | Scale depth proportionally, never skip checkpoints. Only narrow bug fixes, copy tweaks, or approved designs use Direct Execution. |
| "I'll guess requirements and jump straight to code to save a turn." | When scope or direction is open, inspect the repo first, run `pixelcraft-plan` Grill-Me one question at a time, and stop at the pre-code Design Approval gate. |
| "Tkinter / Electron / Streamlit / raw `print()` / DIY modal is faster." | Reject lazy defaults and fragile DIY widgets. Use the Stack & Library Craft Gate in `pixelcraft-plan` to pick native primitives or purpose-built libraries. |
| "I'll leave `// TODO`, `// ...`, empty `onClick`, or 3 mock rows for now." | Zero stubs, zero ellipsis truncation, zero dead handlers, zero unapproved mock data posing as live state. |
| "Playwright/device isn't handy, so `not-checked` or `static` means pass." | Attempt available local tools first (`slop-scan`, `check-*`, `check-acceptance`, runtime/test runner). **Rule #0.3:** `static` or `model-judgment` **never** counts as `pass` for visual appearance, performance budgets, or interactive/assistive a11y; never claim "ready to ship" on `not-checked` scope. |
| "Code is written / I did one quick pass, so I can stop now." | **Forbidden.** Enforce the **Completion & Scan-Until-Clean `<HARD-GATE>`**: walk every applicable checklist (`floor.md`, platform `Pre-submit`, `polish.md`) and run **`pixelcraft verify`** (`verify-loop.mjs`) in a repair loop until it exits `0` (`PASS`; or honest `exit 2` `PENDING_RENDERED_ENV` strictly when external hardware is unavailable—never stop on `exit 1` `BLOCKED_FIX_AND_RERUN`). Install `pixelcraft init-hook --agent <host|all|git>` for automatic host/Git verification enforcement. |

## References

- Read [references/stack-detection.md](references/stack-detection.md) when identifying the frontend stack, rendering surface, input modality, or existing design system.
- Read [references/design-brief.md](references/design-brief.md) during framing whenever the work changes a user-facing surface.
- Read [references/workflow-checkpoints.md](references/workflow-checkpoints.md) before planning; it selects Grill-Me vs Fast Confirm vs Direct Execution and defines hard phase exit gates.
- Read [references/surface-acceptance.md](references/surface-acceptance.md) before choosing platform-specific acceptance evidence.
- Read [references/floor.md](references/floor.md) before implementation and again before reporting; every rule is mandatory unless the user explicitly waives it.
- Read [references/report-template.md](references/report-template.md) before the final response or handoff.

## Frame before designing

Inspect available context first (repository, tokens, manifests, existing screens, and `.pixelcraft/lessons.md` when present). Then select the planning mode in `pixelcraft-plan`:
- **Grill-Me / Deep Shaping:** greenfield products, vague briefs, major redesigns, or when the user asks to brainstorm/grill — walk unresolved branches **one question per turn** with 2–4 options leading with **(Recommended)**.
- **Fast Confirm:** clear feature with a few open direction/library choices.
- **Direct Execution:** narrow bug fix, copy edit, or already-approved design.

Classify the surface using evidence in the repository rather than assumptions:

| Mode | User success | Expression budget | Typical surfaces |
|---|---|---|---|
| Persuade | understand or choose an offering | highest | landing pages, campaigns, portfolios |
| Operate | complete a task efficiently | restrained, earned familiarity | dashboards, settings, forms, admin/product UI |
| Read | comprehend content | typography and measure first | docs, editorial, reports |
| Experience | inhabit a memorable artifact | high but controlled | exhibitions, interactive stories, launches |
| Play | play, explore, or compete | high within legibility/HUD constraints | games, toys, playful education |
| Communicate | receive a clear message across clients/locales | constrained by medium | email, notifications, documents |

Hybrid surfaces pick one primary mode per screen or region. Do not let a persuasive visual system leak into high-frequency operational UI.

## The Pixelcraft loop

0. **Plan** — use the `pixelcraft-plan` skill first. Read **`.pixelcraft/lessons.md`** when present so prior `"Failure -> Positive Rule"` lessons constrain architecture and UI choices from Stage 1. In brownfield work, map the repository systematically and write `.pixelcraft/plan.md`; in greenfield or ambiguous work, run Grill-Me / Discovery one question at a time, select the **Workflow Track (`Code-First` vs `Mockup-First`, honoring the 14-surface suitability matrix and 3-tier multi-agent image capability check)**, reject lazy tech-stack defaults, resolve purpose-built sub-stack libraries, justify stack selection with evidence, **initialize `.pixelcraft/acceptance.json` (`check-acceptance.mjs --init <platform> --out .pixelcraft/acceptance.json` in `pixelcraft-review`) with agreed numeric/device thresholds upfront**, and **lock in the Mandatory Completion Gate & `pixelcraft verify` Contract** inside `.pixelcraft/plan.md` before visual direction. Note `pixelcraft init-hook --agent <host|all|git>` to enforce `pixelcraft verify` automatically across supported coding agents (Claude Code, Cursor, Gemini CLI, GitHub Copilot, Codex, Droid, Kiro, Windsurf, Cline) or via universal Git pre-commit fallback. If `pixelcraft-plan` is not installed, meet the Plan checkpoint inline and record missing evidence as `not-checked`.
1. **Frame** — detect stack/surface/input modality; load `.pixelcraft/lessons.md` (when present) alongside `.pixelcraft/history.json`; identify audience, job-to-be-done, functional tension, real material inventory, local/cultural copy voice, constraints, locale scope, and existing design system. Update the design brief using `references/design-brief.md`; classify facts as user-provided, repo-observed, artifact-observed, research/analytics, assumption, or unknown.
2. **Diverge** — only for undecided visual/IA scope. Use `pixelcraft-direction` (plus `pixelcraft-ux` for competing IA/workflow shapes) to run the Productive Friction Pause and Verbalized Tail Sampling (3–4+ far-apart directions reaching into low-probability tail options across distinct Containment Modes 1–5, each with an ASCII structural skeleton and real-copy draft). When **Workflow Track = `Mockup-First`** on a visual-suitable surface, also generate 2–3 flat orthographic UI mockup images (or export structured prompt contracts under Tier 2 when no image tool is connected) via `pixelcraft-direction` (`mockup-first-generation.md`). Enforce the **Pre-Code Design Approval `<HARD-GATE>`**: present top contrasting options (ASCII or visual mockups) + `(Recommended)` pick and confirm before coding on greenfield/redesign scope unless the user explicitly asks to decide and build directly. Allow a feedback loop back to `pixelcraft-plan` if the winning concept requires upgrading the stack. For brand-kit/logo image generation, route through `pixelcraft-brandkit`.
3. **Specify** — commit **`.pixelcraft/direction.md`** (Containment Strategy Modes 1–5, Signature Element, 3-point Logo-Swap Proof, Rhythm & Pacing Map, Positive-Paired Taboos `"Do X instead of Y"`, ASCII skeleton, real-copy draft); use `pixelcraft-tokens` for DTCG 2025.10 `.pixelcraft/tokens.json`; route approved designs, Figma/Penpot/Stitch specs, screenshots, or approved Mockup-First images through `pixelcraft-handoff` (persisting stack-agnostic **`.pixelcraft/visual-state.json`** via the 7-stage `image-to-code` engine whenever raster mockups/screenshots drive implementation); use `pixelcraft-ux` for flows + complete state matrix, `pixelcraft-patterns` for named product patterns (escalating complex widgets to vetted libraries), and `pixelcraft-dataviz` for quantitative dashboards, maps, or graphs.
4. **Build** — use the matching platform skill by name (`pixelcraft-web`, `pixelcraft-mobile`, `pixelcraft-data-apps`, `pixelcraft-desktop`, `pixelcraft-tui`, `pixelcraft-email`, `pixelcraft-document`, `pixelcraft-media`, `pixelcraft-chat-ui`, `pixelcraft-constrained`, `pixelcraft-spatial`, `pixelcraft-game-ui`, or `pixelcraft-extensions`). Translate idiomatically without importing web assumptions. Deliver complete in-scope behavior: zero `// TODO`, zero ellipsis truncation, zero empty handlers, zero unapproved mocks. Verify version-sensitive APIs against versioned official docs/registries and commit reproducible locks (never floating `@latest`).
5. **Verify (`Completion & pixelcraft verify <HARD-GATE>`)** — **never stop after Build.** Execute the verification contract across `pixelcraft-review` and `pixelcraft-visual-qa`: (a) walk every applicable row of `references/floor.md`, the active platform skill's `Pre-submit checklist`, and `pixelcraft-review`'s `polish.md`; (b) capture rendered screenshots + computed styles (`shoot.mjs`, `style-inventory.mjs`, simulator/device/CLI capture, and `finish-gate.mjs` where applicable) rather than polishing source code blind (using single-rubric localized repair against `.pixelcraft/visual-state.json` on Mockup-First/Image-to-Code runs); (c) update `.pixelcraft/acceptance.json` and run **`pixelcraft verify`** (`verify-loop.mjs` in `pixelcraft-visual-qa`), which enforces Anti-Design-Theater Conformance (`.pixelcraft/direction.md`, `.pixelcraft/tokens.json`, and `.pixelcraft/visual-state.json` vs built code), `slop-scan.mjs --fail-on p2`, applicable surface CLIs (`check-contrast.mjs`, `check-email.mjs`, `check-tui.mjs`, `check-pdf.mjs`), strict compiler/type/linter/test suites, `check-acceptance.mjs .pixelcraft/acceptance.json` (**Evidence Rule #0.3**), and **Monotonic Accept** tracking (`.pixelcraft/.verify-history.json`). **On `BLOCKED_FIX_AND_RERUN` (`exit 1`), repair root causes (reverting regressive edits; invoking the Scrap-and-Restart Escape Hatch if structural fixation or box-soup persists across `>= 2` rendered rounds) and re-run `pixelcraft verify` until `PASS` (`exit 0`)—or honest `PENDING_RENDERED_ENV` (`exit 2`) strictly when external hardware is unavailable—before advancing to Report.**
6. **Report** — only after passing Phase 5 (`pixelcraft verify` exit `0`, or honest exit `2` `PENDING_RENDERED_ENV`—never exit `1`), append any newly resolved recurring UI defects to **`.pixelcraft/lessons.md`** as concise `"Failure -> Positive Rule"` entries, and report the 3-tier Studio verdict (`PASS_STUDIO_10K_20K` / `EXCEEDS_STUDIO` / `PENDING_RENDERED_ENV`, never `FAIL`), decisions, executed `pixelcraft verify` / scan commands + exit codes, checklist sign-off, verification evidence by label, unresolved risks, and waived items using `references/report-template.md`.

Deterministic scan, conformance, compiler/test, stub, state, and floor-checklist failures have **zero repair-round shortcut**: keep fixing and re-running `pixelcraft verify` until clean (never suppress errors, delete essential content, or invent waivers; enforce Monotonic Accept via `.pixelcraft/.verify-history.json`). For rendered layout/pixel loops under `finish-gate.mjs`, use at most three documented rendered repair rounds (triggering Scrap-and-Restart after `>= 2` rounds of persistent structural fixation or box-soup) before escalating a genuinely blocked visual conflict as `OPEN` alongside unchecked scope. Recommend fresh-context or cross-model review on final critique to counter self-preference bias. A command with a suppressed failure is a probe, not evidence of a passing check.

## Scoped work and stopping

- Before editing, name the affected route/interaction, preserved behavior, and the smallest check that can disprove success. For narrow changes, reuse the current plan and approved direction; read only the relevant reference sections. New or materially changed flows still require the applicable finish gate.
- Reuse recorded repository and version evidence unless scope, inputs, or dependencies change. Run the affected check first; expand coverage for shared behavior or demonstrated risk.
- If the tool/time/context budget runs low, preserve revision, changed scope, evidence paths, unchecked checks, and the next discriminating command in the handoff. Never trade outcome evidence for a completion claim.

## Platform routing

After detecting the stack, use the matching platform skill by name and read only the relevant framework reference inside it:

| Platform skill | Framework and surface references |
|---|---|
| `pixelcraft-web` | Frameworks: `html-css`, `react-next`, `vue-nuxt`, `svelte`, `solid`, `angular`, `astro`, `qwik`, `preact-fresh-hono`, `htmx-alpine`, `lit-web-components`, `server-rendered`, `leptos-yew`, `kotlin-web`, `elm`, `clojurescript`, `fsharp-fable`, `scala-laminar`, `java-web`; Engineering: `tailwind`, `styling-ecosystem`, `component-systems`, `interaction-and-search-primitives`, `state-architecture`, `forms-validation`, `enterprise-data-ui`, `rich-text-and-code-editors`, `canvas-and-node-editors`, `local-first-sync`, `auth-and-checkout-ui`, `file-upload-media-ui`, `i18n-engineering`, `build-and-architecture`, `component-testing`, `adaptive-layout`, `pwa`; Motion/3D/Media: `gsap`, `motion-react`, `smooth-scroll`, `motion-recipes`, `rive-lottie`, `scene-architecture`, `r3f-integration`, `web-3d-engines`, `assets-pipeline`, `rendering-choice`, `rendering-performance`, `shader-workflow`, `creative-effects`, `creative-runtime`, `media-players`, `video-media`, `audio-reactive`, `accessibility-performance` |
| `pixelcraft-mobile` | `swiftui`, `uikit`, `jetpack-compose`, `flutter`, `react-native-expo`, `lynxjs`, `kotlin-multiplatform`, `nativescript-and-skip`, `harmonyos-and-emerging-mobile`, `ionic-capacitor`, `dotnet-maui`, `flet`, `kivy`, `tactile-interactions`, `task-state-composition` |
| `pixelcraft-data-apps` | `streamlit`, `gradio`, `reactive-data-apps`, `ai-and-internal-data-apps`, `reflex`, `nicegui`, `dash`, `panel`, `shiny`, `jupyter-widgets`, `r-shiny`, `julia-genie`, `observable-framework`, `evidence` |
| `pixelcraft-desktop` | `tauri`, `electron`, `qt-pyside-qml`, `winui-wpf`, `appkit`, `gtk`, `avalonia`, `rust-gui`, `javafx-swing`, `cpp-gui`, `go-gui`, `uno-platform`, `working-context` |
| `pixelcraft-tui` | `textual`, `rich`, `ink`, `bubbletea-lipgloss`, `ratatui`, `extended-tui-toolkits`, `terminal-protocols` |
| `pixelcraft-email` | `html-tables`, `mjml`, `react-email`, `maizzle`, `client-quirks` |
| `pixelcraft-document` | `print-css`, `pdf-tools`, `pdfjs-and-pptx`, `archetypes`, `slides` |
| `pixelcraft-media` | `social-cards`, `og-generation`, `banners-video` |
| `pixelcraft-chat-ui` | `slack-discord`, `mobile-business-platforms`, `conversation-design`, `agentic-workspace`, `ai-ui-libraries` |
| `pixelcraft-constrained` | `tv-wearables`, `specialized-hardware`, `voice-ui` |
| `pixelcraft-handoff` | `design-translation`, `image-to-code`, `fidelity-tolerance`, `motion-handoff` |
| `pixelcraft-spatial` | `platforms`, `comfort-accessibility` |
| `pixelcraft-game-ui` | `unity-ui-toolkit`, `unity-ugui`, `godot`, `unreal-umg`, `hud-principles`, `love2d`, `bevy`, `monogame`, `web-and-middleware-game-ui` |
| `pixelcraft-extensions` | `browser-extensions`, `vscode-webviews`, `raycast`, `figma-office`, `ide-and-saas-plugins` |

References are named here for routing only. Do not construct relative paths across skill folders; read the file inside the installed platform skill.

Use `pixelcraft-craft` for motion design intent; `pixelcraft-web` for browser implementation including GSAP/Motion, scroll controllers, Canvas/PixiJS, shaders, Three.js/R3F/Babylon/PlayCanvas/Threlte/TresJS/`<model-viewer>`/Theatre.js/Spline, WebGPU/TSL fallbacks, and browser audio/video players. `pixelcraft-spatial` remains responsible for embodied XR/VR/AR interaction; ordinary browser 3D scenes route through `pixelcraft-web`.

## Domain and brand routing

- **Dataviz:** Use `pixelcraft-dataviz` alongside the platform skill whenever the deliverable depends on charts, analytical tables, metrics dashboards, streaming visualization, node graphs, maps, or BI plugins.
- **Brand identity:** Use `pixelcraft-brandkit` alongside `pixelcraft-direction` for brand kits, identity boards, logo systems, moodboards, or visual-world boards, and `pixelcraft-tokens` to export DTCG tokens.

## Mandatory floor summary

The full floor in `references/floor.md` is normative. At minimum:

- truthfulness, trust & completeness: above-the-fold `What · Who · Why` clarity with zero "DIY energy"; anti-dark-pattern floor (symmetric accept/reject, same-channel cancellation, zero confirmshaming/false urgency/pre-checked add-ons per EU DSA Art. 25 / US ROSCA / ARL); no invented facts, metrics, logos, or testimonials; zero `// TODO`, zero ellipsis truncation, zero no-op handlers/commands/links, zero unapproved mock arrays posing as live data;
- accessibility: native semantic controls, persistent names/labels, visible & unobscured keyboard/focus path (`WCAG 2.4.11`), contrast floor, reduced-motion & reduced-transparency paths, text scaling/reflow, no color-only meaning, plus `EAA`/`EN 301 549` statement readiness where applicable;
- interaction & invisible craft: frequency-calibrated timing, origin-aware overlays, optical alignment, forgiving hit-slop, tabular numerals, cancellation/undo/escape, no conflicting gestures, complete states;
- adaptation: restructure across sizes, orientations, input modalities, and platform idioms;
- localization: `+30–40%` prose and `+50–100%` short-label expansion, logical directionality, `Unicode NFC` diacritic & font-glyph integrity, active `IME` `Enter`-commit safety, locale formatting;
- performance: instant orientation, stable layout, asset budgets, nonblocking interaction;
- robustness: zero/one/many/long/missing/error/offline/permission/interruption/concurrency/AI-streaming states (`Break UI` edge-case coverage);
- coherence: semantic tokens and consistent hierarchy, affordances, motion, iconography, and copy;
- distinctiveness: at least one deliberate subject-specific commitment when mode permits;
- engineering & handoff hygiene: strict compiler/type/analyzer checks, zero runtime console/log warnings or errors, unused dependency/dead-code cleanup, clean vulnerability audit alongside lockfiles, staging separated from production, `< 10m` clean-clone setup, isolated state previews where supported, zero client-exposed secrets, **Client Autonomy (`No Black-Box Build`)** & handover training boundaries, verified commercial licenses, owner-level account/key handoff, and 30–90 day defect-warranty triage handoff note;
- verifiability: no claim without an evidence label (`references/surface-acceptance.md` covers the 12-row Surface Matrix and 3-tier Studio verdict).

The floor never mandates a hero, card, palette, typeface, border radius, shadow, layout shape, or visual movement.

## Evidence labels

| Label | Meaning |
|---|---|
| `rendered` | inspected actual rendered output, screenshot, device, simulator, terminal buffer, or runtime profiler |
| `static` | inferred from source, schema, configuration, or deterministic static analysis |
| `model-judgment` | heuristic/model evaluation; useful hypothesis, not proof |
| `not-checked` | relevant but not inspected; state concrete environment reason and next command when material |
| `waived` | user/brief explicitly overrides the rule; record client sign-off, scope, and consequence |

**Golden Evidence Rule (`Rule #0.3`):** **`static` or `model-judgment` NEVER counts as `pass` / accepted for visual appearance, measured performance budgets, or interactive/assistive accessibility requirements.** Those rows require `rendered` evidence—or must be recorded honestly as `not-checked` (with concrete reason) or `waived` (with explicit user authorization, scope, and consequence).

## Pre-submit checklist

- [ ] narrowest **Request Mode** (`Shape` / `Implement` / `Review` / `Copy` / `Harden`) and planning mode (`Grill-Me` / `Fast Confirm` / `Direct Execution`) selected honestly, repo and `.pixelcraft/lessons.md` (when present) inspected first, and `.pixelcraft/acceptance.json` initialized (`check-acceptance.mjs --init <platform>`) with agreed numeric/device thresholds;
- [ ] lazy stack defaults rejected and complex UI capabilities routed to native primitives or purpose-built libraries;
- [ ] pre-code Design Approval gate met and `.pixelcraft/direction.md` committed (Containment Mode 1–5, Signature Element, 3-point Logo-Swap Proof, Rhythm & Pacing Map, Positive-Paired Taboos) for greenfield/redesign/undecided scope (or approved design preserved via `pixelcraft-handoff`);
- [ ] zero `// TODO`, zero ellipsis stubs, zero dead controls/handlers, zero unwired mobile navigation, zero client secrets, zero unapproved fake proof/mocks, zero runtime console/log errors;
- [ ] mandatory floor (`A1–A8`: trust & anti-dark-pattern floor, a11y, `<=100ms`/`>1s`/`>10s` latency ladder, `Break UI` states, adaptation, `+50–100%` short-label i18n & `IME`/`NFC` safety, invisible craft, tokens, strict language/unused-dep/vulnerability checks, staging separation, Client Autonomy, license & 30–90d warranty handoff) applied natively;
- [ ] **Completion & `pixelcraft verify` `<HARD-GATE>` passed:** every applicable checklist (`floor.md`, active platform `Pre-submit checklist`, and `pixelcraft-review` `polish.md`) walked item-by-item, rendered screenshots + computed styles inspected, and **`pixelcraft verify`** (`verify-loop.mjs` — Anti-Design-Theater Conformance, `slop-scan.mjs --fail-on p2`, `check-*` CLIs, compiler/tests, `finish-gate.mjs`, `check-acceptance.mjs .pixelcraft/acceptance.json`, and `.pixelcraft/.verify-history.json` Monotonic Accept) passed with `exit 0` (`PASS`) or honest `exit 2` (`PENDING_RENDERED_ENV`, never `exit 1`; `pixelcraft init-hook --agent <host|all|git>` noted for automated hook enforcement);
- [ ] newly resolved recurring UI defects appended to `.pixelcraft/lessons.md` (`"Failure -> Positive Rule"`), and final response reports the 3-tier Studio verdict (`PASS_STUDIO_10K_20K` / `EXCEEDS_STUDIO` / `PENDING_RENDERED_ENV`, never `FAIL`), selected direction, executed `pixelcraft verify` / scan commands + exit codes, 12-row Surface Matrix, `not-checked`/`waived` items, and open risks.
