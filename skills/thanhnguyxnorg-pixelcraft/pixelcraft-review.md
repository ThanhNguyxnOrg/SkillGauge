---
name: pixelcraft-review
description: Audits, critiques, and polishes UI with evidence-backed findings. Use for UX/design review, heuristic evaluation, accessibility/state/floor audits, implementation polish, slop detection, pre-handoff inspection, redesign critique, persona walkthroughs, or verification reporting. Produces severity-ranked findings with file:line or screenshot evidence, confidence, concrete fixes, distinctiveness/repetition analysis, and honest not-checked labels.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft review

Review is evidence work, not taste commentary. Never say “looks good” or “accessible” without naming scope and method.

Treat detector hits as leads. Confirm task, content, contrast, clipping and focus defects in the actual state. Decorative gradient text, repeated accent rails, familiar fonts/palettes, card stacks, emoji and eyebrow labels require brief or design-system context, not blanket bans. Compare failing and passing examples before adding a rule. For an approved brand exception use the scanner's `--waivers FILE` with a JSON array of `{rule,file,line,reason}` entries (paths relative to the scan root). Keep unused waivers visible and remove stale ones; the scanner only accepts selected aesthetic IDs, not accessibility/task failures.

For a substantial review, first critique the brief and captures without detector scores, then audit rendered evidence and scanner hits; combine them by user impact. Limit regression claims to the changed scope or verify against the prior baseline; don't hide pre-existing failures or reset baselines to get a pass.

## References

- Read [references/heuristics.md](references/heuristics.md) when translating Nielsen's 10 heuristics into concrete checks.
- Read [references/personas.md](references/personas.md) for structured persona walkthroughs. Treat personas as hypothesis generators.
- Read [references/polish.md](references/polish.md) for the **Comprehensive Studio-Grade Polish & Delivery Gate**: 5-second hierarchy, Invisible Craft (`B1–B6`), non-happy-path/`404`/`500`/`IME`/`+50–100%` short-label resilience, mandatory **`Break UI` Stress-Test pass**, and stack-neutral engineering & license handoff.
- Read [references/critique-protocol.md](references/critique-protocol.md) before structured critique/design decision review; establishes the **3-tier Critique Order (`Structure → Behavior → Visual`)**, the **Final Instant Trust Litmus Question**, and the **Weighted 100-Point Studio Rubric (`25/25/20/15/15` + Hard-Floor lock)**.
- Read [references/audit-report.md](references/audit-report.md) before writing an audit report.
- Run `node scripts/slop-scan.mjs --help` for deterministic fingerprint scanning (`--fail-on P0|P1|P2|P3` for severity exit gates; `--waivers FILE` only for approved brand rules) across 62 UI extensions and all 21 languages. Covers web/DOM defects (`mobile-input-zoom-risk`, `div-as-link-or-button`, `disabled-button-tooltip`, `alert-with-aria-live`, `bfcache-unload-listener`), non-web native guards (`swiftui-fixed-size-font`, `rn-allow-font-scaling-false`, `compose-dp-font-size`, `flutter-text-scaling-locked`, `electron-unsafe-webpreferences`, `tauri-unsafe-security-config`, `android-edge-to-edge-optout`, `android-deprecated-onbackpressed`, `egui-unconditional-repaint`, `streamlit-unsafe-html-interpolation`, `tui-ansi-without-nocolor`, `qt-fixed-pixel-font`), and cross-stack positive-paired anti-slop/anti-boxiness/structural guards (`nested-card-box-soup` across Web/Compose/Flutter/SwiftUI/XAML/Streamlit/Ratatui, `sparkle-ai-cliche`, `eyebrow-label-spam`, `not-this-that-ai-copy`, `glass-blur-overload`, `hairline-border-plus-wide-shadow`, `bounce-elastic-easing`, `decorative-pulsing-dot`, `heading-level-skip`, `justified-or-allcaps-prose`, `em-dash-overuse`). The scanner is evidence input, not a judge of good design.
- Run `node scripts/check-acceptance.mjs --help` to initialize (`--init <platform> --out .pixelcraft/acceptance.json`) and verify (`node scripts/check-acceptance.mjs .pixelcraft/acceptance.json --require-rubric [--json]`) Baseline `A1–A8`, the 12-row Surface Matrix, and all 14 platform profiles, enforcing **Evidence Rule #0.3** (`static`/`model-judgment` rejected on visual/perf/interactive-a11y rows) and computing the **Weighted 100-Point Studio Rubric (`25/25/20/15/15` + Hard-Floor lock)** (`<70` Amateur, `70–89` Good, `>=90` + `0` hard-floor failures = Studio `$10k+`) and 3-tier verdict (`FAIL` exit `1`, `PENDING_RENDERED_ENV` exit `2`, `PASS_STUDIO_10K_20K` / `EXCEEDS_STUDIO` exit `0`).
- Run `pixelcraft verify` (`verify-loop.mjs` in `pixelcraft-visual-qa`, with `--require-rubric` on full reviews/polish) as the unified cross-stack post-build enforcement runner: checks `.pixelcraft/direction.md` & native/CSS token conformance (catching Design Theater), runs `slop-scan --fail-on p2`, dispatches platform `check-*` validators (email, PDF, TUI, contrast), verifies `.pixelcraft/acceptance.json`, runs `finish-gate.mjs`, and tracks `.pixelcraft/.verify-history.json` monotonic regressions.

## Modes

| Mode | Use | Output |
|---|---|---|
| audit | verify floor/state/a11y/copy/engineering/handoff against criteria | severity-ranked findings + Studio-Grade Gate + Weighted 100-point rubric & 3-tier verdict + unverified scope |
| critique | evaluate direction, 5-second hierarchy, distinctiveness, coherence in **`Structure → Behavior → Visual`** order | strengths, risks, alternatives, Final Instant Trust Litmus check, decision recommendation |
| polish | harden an accepted implementation to the Studio-Grade bar (`references/polish.md`) without changing direction | concrete fixes across `B1–B6` micro-craft, `Break UI` stress-test, states, `IME`/i18n, and release hygiene |

Do not silently redesign during polish. Do not treat an audit as complete when only static code was inspected (**Evidence Rule #0.3**).

## Adversarial Defect-Hunt Iron Law & Rationalization Table

**IRON LAW:** Assume defects exist until proven otherwise. Actively hunt unfinished stubs (`// TODO`, ellipsis truncation), dead controls (no-op callbacks, unbound commands, placeholder links), unwired mobile navigation, unguarded `IME` `Enter` submits, missing `404`/`500`/offline/error recovery, lazy DIY substitutes (hand-rolled modals/editors/charts/tables/toasts/drawers/carousels), lazy platform defaults (Tkinter/raw-Flexbox email/`window.print()` PDFs), Design Theater (direction or token commitments omitted in shipped code), box-soup card nesting, client-exposed secrets, unverified font/media licenses, and unapproved 3-item hardcoded mock arrays masquerading as live data.

| Reviewer rationalization | Reality & required action |
|---|---|
| "`slop-scan.mjs` returned 0 findings, so the UI is clean." | Zero static hits proves only absence of scanned patterns. Inspect rendered captures, computed styles, interactive flows, `B1–B6` micro-craft, keyboard focus, and architectural DIY slop (`references/heuristics.md`, `references/polish.md`). |
| "Code looks right, so I'll mark visual/perf/a11y rows `pass` with `static` or `model-judgment`." | **Forbidden (`Rule #0.3`).** `static` and `model-judgment` never count as `pass` for visual appearance, measured performance, or interactive/assistive accessibility—supply `rendered` evidence or mark `not-checked`/`waived` honestly. |
| "I described a distinctive direction in `.pixelcraft/direction.md`, so the UI must be distinctive." | **Design Theater.** Verify declared containment mode, fonts, tokens, and project taboos directly against the built source and rendered captures via `pixelcraft verify`. |
| "The desktop layout looks polished, so mobile is probably fine." | Unwired hamburger toggles, clipped drawers, sticky-chrome focus occlusion (`2.4.11`), and hidden primary actions hide in narrow viewports. Explicitly exercise `320px` reflow and mobile navigation. |
| "Those 3 sample cards and `+24.5%` stats are fine for a demo." | Unapproved mock arrays and invented KPI deltas violate Truthfulness (`P0`) unless explicitly requested by the user and visibly labeled as fixture/demo data. |
| "The custom click-only modal works when I click it." | Non-semantic modals break focus trap, `inert` backdrop, `Escape` dismissal, and focus restoration. Flag as Architectural / DIY Slop (`P1`). |
| "There's a `// TODO` on the secondary action, I'll skip mentioning it." | Dead controls and omitted branches on in-scope UI are delivery defects (`P0`/`P1`). Report every unfinished interactive path with `file:line`. |
| "I fixed the findings, no need to re-run `pixelcraft verify` / scanners / compiler." | **Forbidden.** Fixes frequently introduce specificity, contrast, focus, or syntax regressions. Re-run `pixelcraft verify` and confirm monotonic violation reduction before stopping. |

## Severity taxonomy

| Severity | Meaning | Examples |
|---|---|---|
| P0 | floor violation/blocker/deception | inaccessible primary task, sticky-chrome focus trap/total occlusion, invented proof, leaked client secret, unsafe Electron/Tauri security config, unlicensed commercial font/asset, data loss, unapproved fake live data, `Rule #0.3` static-as-rendered falsification |
| P1 | major UX failure / architectural slop | skipped heading levels (`heading-level-skip`), missing error/`404`/`500`/offline recovery, premature `IME` `Enter` submit, broken back state, unwired mobile nav, dead primary control, DIY broken modal/editor/table, fixed non-scaling native fonts, failing strict language/dependency-audit checks |
| P2 | quality defect affecting comprehension/efficiency/trust | Design Theater drift, box-soup nested cards, ghost-card double framing, bounce/overshoot on utilitarian controls, formulaic AI copy, `>2` unjustified font families, `>75ch` prose wall, muddy `#000000` dark-mode shadows (`B4`), jittering proportional digits (`B6`), clipped `+50–100%` short labels, `Unicode NFC` fallback ransom-note glyphs |
| P3 | polish/craft refinement | eyebrow label density, em-dash overuse, `+1–2` unit optical icon centroid nudge (`B2`), concentric radius tweak, asymmetric exit timing (`B3`), warm-tooltip chain (`B1`), microcopy tightening |

Every finding requires: severity, evidence (`file:line`, screenshot region/device state, tool output), confidence (`high/medium/low`), user impact, concrete positive fix (`"Do X instead of Y"`), and evidence label (`rendered/static/model-judgment/not-checked/waived`). No unlabeled certainty.

## Protocol

1. Establish scope, mode, `.pixelcraft/direction.md` / project system, `.pixelcraft/lessons.md`, commit/build state, target platforms, regulatory/store regime, locales, user tasks, and `.pixelcraft/acceptance.json` (initializing with `node scripts/check-acceptance.mjs --init <platform> --out .pixelcraft/acceptance.json` if absent).
2. Gather deterministic evidence first: run `pixelcraft verify --target <target>` (or `node scripts/slop-scan.mjs <target> --fail-on p2` + applicable surface CLIs `check-contrast.mjs`, `check-email.mjs`, `check-tui.mjs`, `check-pdf.mjs`), strict active-language compiler/type/linter/dependency-audit checks, and tests; inspect rendered captures and computed styles via `pixelcraft-visual-qa` where possible.
3. Follow the **3-tier Critique Order (`Structure → Behavior → Visual`)** (`references/critique-protocol.md`) and walk primary, non-happy-path (`loading`, `empty`, `error`, `offline`, `404`/`500`, `permission-denied`, `IME` composition `Enter`, `+50–100%` short-label expansion), and **`Break UI` Stress-Test** flows (`references/polish.md`) using personas as hypotheses; confirm suspected stubs, dead controls, or DIY widgets through the affected interaction. On final polish, prefer a fresh-context or cross-model critique pass to reduce self-preference bias.
4. Walk **100% of applicable checklist rows** across `polish.md` (**Studio Invisible Craft `B1–B6`**, **5-Second Hierarchy**, **Non-Happy-Path & Input Completeness**, **`Break UI` Stress-Test Pass**, **Commercial Handoff Hygiene**), the active platform skill's `Pre-submit checklist`, and `references/heuristics.md`.
5. Compare built code and captures against `.pixelcraft/direction.md` (Anti-Design-Theater + Containment Strategy + Logo-Swap Proof) and `.pixelcraft/history.json`; apply the **Final Instant Trust Litmus Question** (`references/critique-protocol.md`).
6. Update `.pixelcraft/acceptance.json` with honest evidence labels (**`Rule #0.3`:** `rendered` required on visual/perf/interactive-a11y rows) and populate all 5 weighted rubric pillars for full reviews/polish, then rank findings by user impact. When polishing or verifying an implementation, run **`Scan → Fix → Rescan`** with the **Monotonic Accept Rule** (reject/revert revisions that increase total `P0–P2` violations; invoke **Scrap-and-Restart** if layout fixation persists across two rendered rounds) until `pixelcraft verify --require-rubric` / `node scripts/check-acceptance.mjs .pixelcraft/acceptance.json --require-rubric` (omit `--require-rubric` only on narrowly scoped non-full checks) has **`0` `fail` and `0` `pending` rows**. Record recurring resolved defects in `.pixelcraft/lessons.md` as `"Failure → Positive Rule"`, then report using `references/audit-report.md`.

## Distinctiveness check

Apply the **Logo-Swap Proof**: ask whether swapping the brand name to a competitor or removing the subject would leave a generic boxed template. Verify that `.pixelcraft/direction.md` commitments (containment strategy, palette/type tokens, signature element, positive-paired taboos) actually exist in the built UI, and compare fingerprints with `.pixelcraft/history.json`. Repetition inside one coherent product is expected; repetition across unrelated surfaces or absence of subject-derived commitment is a finding.

## Scan-until-clean & review termination

When verifying or polishing an implementation, **do not stop after a single pass while deterministic scan (`P0–P2`), Design Theater drift, compiler/test, stub, state, floor-checklist, or `.pixelcraft/acceptance.json` (`fail`/`pending`) defects remain**: fix every confirmed defect and re-run `pixelcraft verify --require-rubric` (or `slop-scan.mjs --fail-on p2`, applicable `check-*` scripts, active-language checks, and `node scripts/check-acceptance.mjs .pixelcraft/acceptance.json --require-rubric` on full review/polish) until `0` `fail`/`pending` rows remain with zero monotonic regressions. Stop only once deterministic gates pass and remaining observations become purely speculative taste, require unavailable user/business facts, or depend on unavailable external hardware (`PENDING_RENDERED_ENV`, never reported as `pass`).

## Pre-submit checklist

- [ ] Adversarial defect hunt completed for stubs (`// TODO`, ellipsis), dead controls/links, unwired mobile nav, unguarded `IME` `Enter` handlers, Design Theater drift, box-soup nesting, client secrets, unapproved mock data, and lazy DIY substitutes.
- [ ] **`pixelcraft verify` (`Scan → Fix → Rescan`) completed:** `slop-scan.mjs --fail-on p2`, `.pixelcraft/direction.md` conformance, applicable `check-*` CLIs, strict active-language compiler/type/analyzer/dependency-audit/test suites, and `check-acceptance.mjs .pixelcraft/acceptance.json --require-rubric` (required for full review/polish) re-executed after every edit until `0` `fail` and `0` `pending` rows remain with monotonic violation reduction.
- [ ] **Evidence Rule #0.3 enforced:** zero visual, performance-budget, or interactive/assistive accessibility rows marked `pass` with `static` or `model-judgment` evidence.
- [ ] **3-tier Critique Order (`Structure → Behavior → Visual`)**, **Final Instant Trust Litmus Question**, **Logo-Swap Proof**, and **`Break UI` Stress-Test Pass** (`60`-char strings, `0/1/500` items on dynamic collections, broken/slow images, `3G`, `200%` zoom, `0` console warnings; web: macOS `Show scroll bars: Always` & `iOS Low Power Mode`) completed alongside `polish.md` (`B1–B6`, 5-second hierarchy, `+50–100%`/`NFC` resilience, commercial handoff) and the active platform `Pre-submit checklist`.
- [ ] Every finding includes severity (`P0`–`P3`), exact `file:line` or capture evidence, confidence, user impact, concrete `"Do X instead of Y"` fix, and evidence label, plus the **Weighted 100-Point Studio Rubric (`25/25/20/15/15` + Hard-Floor lock)** and **3-Tier Final Verdict** (`FAIL` / `PENDING_RENDERED_ENV` / `PASS_STUDIO_10K_20K` / `EXCEEDS_STUDIO`).
- [ ] Distinctiveness, `.pixelcraft/history.json`, and `.pixelcraft/lessons.md` updated where applicable; unchecked external devices or regulatory regimes are explicitly listed as `not-checked` with no false "ready to ship" claim.
