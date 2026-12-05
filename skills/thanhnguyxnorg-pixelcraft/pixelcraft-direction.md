---
name: pixelcraft-direction
description: Generates distinctive visual direction without template collapse. Use when starting a new UI, redesigning a surface, choosing an aesthetic direction, fighting generic AI-looking design, creating a design concept, or checking repetition against prior builds. Extracts the brief and real material, samples several far-apart directions, scores and commits to one, defines a signature element, maintains .pixelcraft/history.json, and scans for slop fingerprints.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft direction

Divergence is a procedure, not a mood. Never ask for “the best design” in one shot; generate a small distribution of materially different directions, score them against evidence, then commit.

## References

- Read [references/creative-brainstorming.md](references/creative-brainstorming.md) before pitching directions on any greenfield, redesign, or undecided surface (Productive Friction Pause, Verbalized Tail Sampling, 3-Tier Ambition Pitch, Ideation Operators including Ordinary Domain-Native Persona, ASCII structural proof, Design Approval `<HARD-GATE>`, and feedback loop to `pixelcraft-plan`).
- Read [references/mockup-first-generation.md](references/mockup-first-generation.md) when `.pixelcraft/plan.md` selects the **Mockup-First** workflow track (14-surface suitability & orthographic framing matrix, 3-tier multi-agent capability detection, 6-part anti-slop prompt contract, multi-screen style locking, 1-edit preservation audit, and visual approval `<HARD-GATE>` before `pixelcraft-handoff` `image-to-code`).
- Read [references/movements.md](references/movements.md) when selecting or translating a design movement/aesthetic.
- Read [references/composition-library.md](references/composition-library.md) when choosing the Mandatory 5-Mode Containment Strategy, Cross-Platform Anti-Boxiness Matrix, or structural composition/grid so hero-plus-cards never becomes the default answer.
- Read [references/slop-fingerprints.md](references/slop-fingerprints.md) before proposing directions and again before finalizing one.
- Read [references/direction-card.md](references/direction-card.md) whenever writing the committed `.pixelcraft/direction.md` contract (Containment Strategy, Signature Element, Logo-Swap Proof, Rhythm & Pacing Map, Positive-Paired Taboos).
- Read [references/direction-scoring.md](references/direction-scoring.md) before comparing or selecting directions.
- Read [references/repetition-history.md](references/repetition-history.md) before generating candidates (`.pixelcraft/history.json` + Reflexion `.pixelcraft/lessons.md`) and when writing the final repetition check.
- Read [references/motion-identity.md](references/motion-identity.md) when defining a consistent motion language.
- Read [references/reference-analysis.md](references/reference-analysis.md) when researching visual examples and transferring patterns with provenance and evidence labels.
- Read [references/wildcards.md](references/wildcards.md) when catalog directions feel repetitive, insufficiently subject-derived, or too safe.

## 1. Extract brief, real material, and Productive Friction Pause

Before ideation, run a **Productive Friction Pause** on greenfield or redesign work: read `.pixelcraft/lessons.md` when present so prior `"Failure -> Positive Rule"` lessons constrain the session from Stage 1, anchor real domain materials, local/cultural copy voice, and the core functional tension of the product, and **never fixate on a single reference screenshot**. Record:

| Field | Required content |
|---|---|
| subject | what the thing actually is, in domain vocabulary |
| audience | who uses/reads it, expertise, locale/language scope, accessibility needs |
| job | primary job-to-be-done, core functional tension, and success signal |
| mode | Persuade, Operate, Read, Experience, Play, Communicate, or hybrid |
| material | real copy, local/cultural voice, data, images, products, brand assets, screenshots, terminology |
| constraints | platform, input modality, viewport/window, performance, legal, existing tokens/components, user anti-goals/hate-list, active `.pixelcraft/lessons.md` rules |
| absence | what is unknown or missing; mark it instead of inventing proof |

Use real material as a constraint. If the subject is absent from the visual concept, the direction is decoration.

## 2. Verbalized Tail Sampling & 3-tier creative brainstorming

When visual direction is undecided, use [references/creative-brainstorming.md](references/creative-brainstorming.md) to run **Verbalized Tail Sampling**: verbalize **3–4 genuinely divergent candidates** (up to 5 on open flagship briefs) deliberately reaching into **low-probability tail directions** before committing, rather than picking the highest-probability modal default. Tag each candidate with its rough conventional-model probability (forcing at least two candidates into the low-probability tail, `p < 0.15`, with high brief fit). Apply at least two Ideation Operators, including the **Ordinary Domain-Native Persona Operator** (judging through an ordinary daily domain practitioner—such as a precision machinist logging tolerances or an independent bookshop archivist—rather than celebrity designer clichés).

Every candidate must commit to ONE primary separation method from the **Mandatory 5-Mode Containment Strategy** (`references/composition-library.md`) to prevent box-soup and square-card sameness without hardcoding one aesthetic:

1. **Mode 1 — Open Canvas & Whitespace Proximity:** zero boxes; separate regions with scale contrast, negative space, and alignment grid.
2. **Mode 2 — Typographic Hairlines & Index Rules:** `1px` rules, metadata rails, aligned columns, and tabular numerals; zero floating cards.
3. **Mode 3 — Full-Bleed Tonal & Material Field Shifts:** edge-to-edge surface tones and full-bleed real media/specimens.
4. **Mode 4 — Asymmetric Split / Sticky Specimen / Object-Led:** dominant domain artifact anchored beside quiet narrative or control tracks.
5. **Mode 5 — Selective Bounded Containers:** strict—ONLY for discrete clickable, draggable, or side-by-side comparable items; hard-ban card-in-card nesting and boxed wrappers around static prose or KPIs.

Every pair of candidates must differ on Containment Mode plus at least three axes: composition/grid & IA structure, typography/voice, color posture, material/texture/depth, motion behavior, imagery/iconography, or density & craft ambition. Do not create false diversity by swapping only hue or font. Reject near-duplicates and regenerate. Every pitched direction MUST include a compact **ASCII structural skeleton**, its **Containment Mode**, and a **real-copy headline/primary action draft**.

## 3. Score before choosing

Score each direction 0–4 across all 12 criteria defined in `references/direction-scoring.md`. Require concrete evidence notes for **high scores (3–4)** as well as low/uncertain scores (0–2)—never rubber-stamp a favorite template with unsubstantiated 4s.

| Criterion | Question |
|---|---|
| subject fit | does it arise from the actual domain/material? |
| task/mode fit | does expression match user success and frequency of use? |
| prototypicality | does it preserve learned platform/domain recognition where helpful? |
| hierarchy clarity | is the next decision obvious without reading every pixel? |
| visual complexity | does element count, grouping, and density match the mode? |
| accessibility risk | can contrast, text scaling, focus, motion safety, and cognitive load be preserved? |
| localization risk | does the layout/type system survive expansion, RTL, and script shaping? |
| platform transfer | can it be idiomatic in the target stack and input modality? |
| implementation cost | can it be built honestly within project constraints and timeline? |
| distinctiveness | is it meaningfully apart from slop fingerprints and prior project history? |
| content truth | is every claim, metric, copy block, and visual backed by real provenance? |
| coherence | can one system sustain all required states, modes, and screens? |

Apply mode weights from `references/direction-scoring.md`. Hard floor/legal/truth failures are disqualifying regardless of total. Log why every losing direction lost using criterion names; “less pretty” is not a reason.

## 4. Design Approval `<HARD-GATE>` & commit to `.pixelcraft/direction.md`

On **greenfield products, new multi-screen features, or undecided redesigns**, present the top 2–3 contrasting directions—each with its ambition tier, tail-probability class, Containment Mode, ASCII structural skeleton, real-copy lead draft, signature element, and stack/library impact (plus **flat orthographic UI mockup images**—or Tier-2 prompt contracts—when `.pixelcraft/plan.md` selects `Mockup-First` on a visual-suitable surface via `references/mockup-first-generation.md`), leading with your `(Recommended)` choice—and **wait for explicit user approval before entering Build**. Only bypass this `<HARD-GATE>` when the user explicitly tells you to decide and build directly, or when an already-approved design fixes the direction. When a visual mockup is approved, route straight into `pixelcraft-handoff` (`image-to-code.md`).

If the approved direction requires upgrading the renderer, runtime, or library (e.g., Rive, WebGPU, Typst, Tauri, or native desktop/mobile), reopen and update `.pixelcraft/plan.md` via `pixelcraft-plan` before coding.

Write the committed direction card to **`.pixelcraft/direction.md`** (`references/direction-card.md`, or inline in the plan/report if unwritable). The contract MUST include: concept, **Containment Strategy (Modes 1–5)**, ASCII structural skeleton, real-copy lead draft, composition/grid, **Rhythm & Pacing Map** (proving no two adjacent sections or screens share the same container archetype), typography/color/material/motion/imagery specs, one subject-derived **Signature Element**, **Logo-Swap Proof** (3 concrete brand-unique invariants that break if the logo is swapped to a competitor), **Positive-Paired Project Taboos (`"Do X instead of Y"`)**, and floor validation plan. `pixelcraft verify` (`verify-loop.mjs`) checks built code against `.pixelcraft/direction.md` and `.pixelcraft/tokens.json` during Phase 5.

## 5. Signature element

Define exactly one memorable element unless the brief is explicitly maximalist. It must be derived from subject or material, repeatable without decoration spam, implementable in the target surface, legible/accessible without relying on motion or color alone, and quiet/removable in dense Operate contexts. Valid: measurement-scale nav for a precision instrument; botanical plate index for a seed archive. Invalid: random gradient blob, generic 3D shape, oversized italic word, glass card, animated grid background.

## 6. Repetition history & Reflexion failure memory

Maintain two lightweight project memory files under `.pixelcraft/` when writable (never commit them unless the user asks):

- **`.pixelcraft/history.json`** (`references/repetition-history.md`): inspect prior entries before proposing directions and penalize repeats of the same movement, containment mode, composition family, color posture, type pairing, signature shape, or copy formula across unrelated surfaces.
- **`.pixelcraft/lessons.md`** (`references/repetition-history.md`): concise Reflexion log of resolved recurring UI defects formatted strictly as `"Failure -> Positive Rule"`. Read it at Stage 1 of subsequent tasks and append verified new lessons on completion so resolved mistakes never recur.

## 7. Slop scan & positive-paired refusals

Reject or explicitly redesign any direction whose identity depends on a fingerprint in `references/slop-fingerprints.md`—including cream+serif+terracotta neo-slop, box-soup card-in-card nesting, hairline border + wide soft shadow ghost cards, Inter/Geist-only defaults, indigo-purple-pink mesh gradients, border-beam cards, centered eyebrow+H1+2-CTA hero + 3 tinted-`40×40`-icon cards, eyebrow label spam (`>40%` of sections), sparkle AI icon clichés, pulsing `animate-ping` status pills, bounce/elastic overshoot on utilitarian controls, `backdrop-blur` overload (`>= 4` glass panels/view), fake sparklines/`+24.5%` KPI deltas, emoji-as-icons, default shadcn zinc skins, `"Stop X. Start Y."` / `"Not X. Y."` antithesis copy, heavy em-dash chains, generic AI clichés (`next-gen`, `effortless`, `empower`, `streamline`, `reimagine`, `unleash`, `supercharge`), or implementation stubs. Always express project taboos as **`"Do X instead of Y"` positive pairs** so banning one cliché never rebounds into neo-slop. A fingerprint may be used only when the user/project already owns it or the brief makes it semantically necessary; record the waiver.

## Iron Laws & Rationalization Table

- **IRON LAW 1:** Never pitch 3 color/font swaps of the same wireframe; every option must differ on Containment Mode, IA/structure, visual posture, and craft ambition—proven by an ASCII skeleton and real-copy lead draft.
- **IRON LAW 2:** Never enter Build on undecided greenfield or redesign scope without passing the **Productive Friction Pause** and **Design Approval `<HARD-GATE>`** (unless explicitly instructed to decide and build directly).
- **IRON LAW 3:** Never assign a 3 or 4 score without citing concrete structural/material evidence.
- **IRON LAW 4:** Never write bare negative taboos ("no cards", "no SaaS blue") without a positive replacement (`"Do X instead of Y"`) and a **Logo-Swap Proof** of 3 brand-unique invariants.

| Agent rationalization | Reality & required action |
|---|---|
| "I'll pick one strong direction myself and start coding to save time." | Unapproved guesses collapse to modal defaults. Run the Productive Friction Pause, verbalize 3–4 tail candidates with ASCII skeletons, and get sign-off first. |
| "I described the layout in prose; an ASCII skeleton and Containment Mode are overkill." | Prose quietly reverts to hero+3-cards during Build. Lock Containment Mode (1–5), ASCII skeleton, and Rhythm & Pacing Map in `.pixelcraft/direction.md`. |
| "I banned generic blue SaaS, so cream+serif+terracotta is safe." | Unpaired negative bans rebound straight into neo-slop. Write positive-paired taboos (`"Do X instead of Y"`) derived from real domain material and verify with the 3-point Logo-Swap Proof. |
| "All three directions use the same layout, just light/dark/accent swaps." | Color swaps are not divergence. Apply Verbalized Tail Sampling + Ordinary Domain-Native Persona, Domain-Object Transfer, Constraint Inversion, and Anti-Reference Extraction to change structure. |
| "This direction fits best, so I'll give it straight 4s." | Unsubstantiated 4s mask bias and floor risks. Cite concrete evidence for every 3–4 score and every 0–2 risk. |

## Pre-submit checklist

- [ ] **Productive Friction Pause** completed: `.pixelcraft/lessons.md` read (when present), real brief material, local/cultural copy voice, functional tension, anti-goals, and missing provenance inventoried with zero single-screenshot fixation.
- [ ] **Verbalized Tail Sampling** generated 3–4+ genuinely divergent directions (at least two in the low-probability tail) across distinct Containment Modes using at least two Ideation Operators (including Ordinary Domain-Native Persona where helpful).
- [ ] Every pitched direction includes its **Containment Mode (1–5)**, compact **ASCII structural skeleton**, and **real-copy headline/primary action draft**.
- [ ] All 12 criteria scored with concrete evidence notes for **high scores (3–4)** as well as low/uncertain scores (0–2); losing directions logged by criterion name.
- [ ] `.pixelcraft/history.json` checked and `references/slop-fingerprints.md` cleared (or user brand waiver recorded).
- [ ] **Design Approval `<HARD-GATE>`** satisfied (or explicit user bypass recorded) and `.pixelcraft/plan.md` updated if the winning concept upgrades the stack/renderer.
- [ ] Committed **`.pixelcraft/direction.md`** complete with **Containment Strategy (Modes 1–5)**, one subject-derived **Signature Element**, **3-point Logo-Swap Proof**, **Rhythm & Pacing Map** (no adjacent repeated container archetypes), and **Positive-Paired Project Taboos (`"Do X instead of Y"`)**.
