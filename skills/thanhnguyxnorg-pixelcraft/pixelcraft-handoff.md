---
name: pixelcraft-handoff
description: Translates approved designs, Figma MCP context, Code Connect bindings, Dev Mode specs, Penpot files, Stitch/hybrid exports, screenshots, AI mockups, wireframes, and motion prototypes into faithful cross-stack implementation without losing existing architecture. Use for design-to-code, image-to-code, screenshot-to-code, mockup-to-code, wireframe-to-code, Mockup-First translation, variable-to-token mapping, brownfield reuse, motif deduplication, interaction inference, and visual-fidelity verification with pixelcraft-visual-qa.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft handoff

Design handoff is translation under uncertainty, not screenshot copying. Visual source material is evidence about intent; it is not automatically correct production architecture. Preserve existing components, tokens, state behavior, accessibility, localization, data contracts, and framework idioms before visual novelty.

**Approved-design rule:** when the user asks to implement an approved design, do not run divergence or change visual direction. Handoff preserves design intent. Divergence applies only to undecided parts such as missing states, missing breakpoints, unspecified behavior, token gaps, accessibility gaps, or regions explicitly labeled inspiration.

## References

- Read [references/design-translation.md](references/design-translation.md) for the translation contract, evidence hierarchy, Hybrid Anti-Rigidity Guard, component reuse, token mapping, stack-specific translation, missing states, `< 10m` clean-clone setup, license/account ownership handoff, **Client Autonomy (`No Black-Box Build`)**, handover training & support boundaries, and the visual-qa fidelity loop.
- Read [references/image-to-code.md](references/image-to-code.md) when translating an approved AI mockup (Mockup-First), screenshot, wireframe, photo, or hybrid multimodal bundle (`PNG + DESIGN.md / JSON / MCP`) into production code on any target stack (Web, Mobile, Desktop, Embedded, Spatial, Game HUD, Email, Document).
- Read [references/motion-handoff.md](references/motion-handoff.md) when a design/prototype includes triggers, timing, easing, stagger, interruption, focus, or reduced-motion behavior.
- Read [references/fidelity-tolerance.md](references/fidelity-tolerance.md) before declaring acceptance tolerance, freezing fixtures, or interpreting visual diffs.

## Required workflow

1. **Establish the contract.** Record provenance/version/frame or asset, approval state, target stack, breakpoint/mode/locale/input, exact scope, deterministic fixture requirements, and region-aware acceptance tolerance.
2. **Inspect implementation first (Brownfield Recovery + Hybrid Anti-Rigidity Guard).** Inventory existing components/tokens/routes/state/data ownership and classify each visual region as `Reused`, `Variant`, or `New`. Reuse is the default; when hybrid inputs combine `PNG` with raw export JSON/HTML/CSS, keep semantic intent and discard raw tool geometry hacks.
3. **Build structured visual state (`.pixelcraft/visual-state.json`).** Prefer semantic variables, component metadata, variants, constraints, comments, and production mappings over pixel guesses; for screenshots, wireframes, or Mockup-First assets, run the 7-stage Image-to-Code protocol in `references/image-to-code.md` to persist `.pixelcraft/visual-state.json` (`H` hierarchy, `A` visual attributes, `L` layout geometry, `I` interaction graph, `sourceBindings`) before coding.
4. **Deduplicate motifs, de-hallucinate assets, and map before generating.** Merge repeated cards/rows/badges into parameterized components before emitting code; match elements to existing components, variables, vector icons, chart data, and real copy (never hallucinate external URLs or copy `Lorem ipsum`). Resolve missing hover/focus/disabled/loading/empty/error/overflow/localization/`IME` states and non-visual engineering contracts (`I_interactions`) or label them assumptions.
5. **Translate idiomatically under a Framework Contract (`FILE` + `FastGate`).** Map design variables into semantic project tokens through `pixelcraft-tokens`; implement in the actual target stack using native layout primitives (never absolute-coordinate soup) with stack-native isolated state previews (`#Preview`, `@Preview`, Widgetbook, QML/TUI fixtures, or component stories) and pass a compile/typecheck `FastGate` before visual diffs.
6. **Verify fidelity, client autonomy & commercial handoff readiness.** Hand off rendered evidence plus `.pixelcraft/visual-state.json` to `pixelcraft-visual-qa` for coupled-regression-safe 5-aspect single-rubric `PATCH` repair and `pixelcraft verify --visual-state .pixelcraft/visual-state.json`; verify `< 10m` clean-clone setup, non-fragile owner-editable architecture (`No Black-Box Build`), practical handover training + owner-vs-engineering responsibility matrix, commercial asset license manifest, owner-level account/key boundaries, lock-in-free warranty/maintenance terms, and post-launch regression baselines.

## Non-negotiable rules

| Concern | Rule |
|---|---|
| evidence hierarchy | existing production behavior + semantic design metadata outrank generated code guesses; screenshots outrank nothing by themselves. |
| hybrid anti-rigidity | when hybrid bundles (`PNG + JSON/HTML/CSS`) carry absolute coordinates, magic numbers, or duplicated tool markup, discard the raw geometry and translate via semantic layout primitives. |
| reuse & deduplication | do not duplicate an existing component or emit copy-pasted sibling markup because a design tool or raster mockup repeated a visual card/row. |
| architecture | preserve framework conventions, state ownership, accessibility semantics, routing, data loading, and localization. |
| ambiguity | unknown interaction/state/token meaning is a question or explicit assumption—not silent invention. |
| fidelity | visual similarity never excuses broken keyboard behavior, contrast, overflow, empty/error/loading states, or content scaling. |
| privacy/security & ownership | zero hardcoded secrets; client/owner holds root billing & admin for DNS, store accounts, analytics/error DSNs, and signing keys; commercial licenses verified for fonts/icons/media. |
| client autonomy & handover | **No Black-Box Build (when content authoring or site/client handover is in scope)**: structure content/config so non-technical owners can safely add pages and update copy/services without breaking layout; include practical handover training (walkthrough/docs), an explicit owner-vs-engineering responsibility matrix, and transparent post-launch warranty/maintenance terms with zero hidden lock-in. On narrow fixes or fixed-copy edits outside content-management scope, confirm with the owner before expanding work. |
| anti-slop | do not flatten design into static absolute-coordinate soup, leak fake OS window chrome into app UI, rasterize text, copy `Lorem ipsum` / AI gibberish, or mimic visual noise without semantic structure. |

## Pre-submit checklist

- [ ] exact frame/component/version (or approved Mockup-First PNG) and target breakpoint/mode are recorded;
- [ ] for screenshot/mockup/hybrid inputs, `.pixelcraft/visual-state.json` (`H`, `A`, `L`, `I`, `sourceBindings`) is saved and verified against source files;
- [ ] existing component/token reuse (`Reused`/`Variant`/`New`), repeated-motif deduplication, and semantic variable/mode mappings are documented;
- [ ] missing hover/focus/disabled/loading/error/empty/overflow/`IME` states and inferred interaction contracts (`I_interactions`) are resolved (with stack-native isolated previews where supported) or labeled assumptions;
- [ ] target stack `FastGate` (compile/typecheck/lint) and reproducible `< 10m` clean-clone setup (lockfile, `.env.example`/config stub, strict active-language checks) verified;
- [ ] **Client Autonomy (`No Black-Box Build`, when content authoring or handover is in scope)**: routine copy, service, media, and page additions live in guardrailed, owner-editable schemas/content models that cannot break layout (marked `not-applicable` on narrow non-content fixes);
- [ ] **Handover training & support boundaries**: recorded walkthrough/playbook, explicit owner-vs-engineering responsibility matrix, and transparent post-launch warranty/maintenance terms without hidden lock-in delivered;
- [ ] commercial license manifest (fonts, icon packs, stock/3D/audio rights) and owner-level account/key transfer boundaries (DNS, Store accounts, DSNs, signing certs) documented;
- [ ] rendered output compared at target sizes via `pixelcraft-visual-qa` (single-rubric `PATCH` loop + `pixelcraft verify --visual-state`) with frozen post-launch regression baseline and declared region tolerances;
- [ ] intentional deviations and residual uncertainty are reported with honest evidence labels.
