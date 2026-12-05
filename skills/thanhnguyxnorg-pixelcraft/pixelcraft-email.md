---
name: pixelcraft-email
description: Translates Pixelcraft direction, tokens, UX, and floor requirements into email that survives real clients. Use for HTML email, table-based email, MJML, React Email, Maizzle, Vue Email, Resend, Loops, AMP for Email, BIMI, transactional messages, newsletters, onboarding email, Outlook, Gmail clipping, dark mode, image blocking, plaintext parity, accessibility, localization, responsive behavior, client quirks, and deliverability-conscious design.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft email

Use this skill when the rendering surface is an email client. Email is not the modern web: CSS support is fragmented, images may be blocked, dark mode may mutate colors, and forwarding/clipping/rendering are outside your control.

## Surface craft

Make the subject and opening live text state who sent the message, why it matters and what to do next; use image-led moments only if the same path survives images off. Inspect a sent message in representative clients, with dark mode, narrow width and plain-text fallback. An attractive browser preview does not prove that email clients preserve contrast or links.

## Detection signals

`.mjml`, React Email / Vue Email / Svelte Email packages, `maizzle.config.*`, table-heavy HTML email, inline CSS tooling, ESP templates (Resend, Loops, Postmark, Stripo), plaintext templates, MIME generation, email screenshots/previews, localization catalogs.

## Translate direction with constrained fidelity

1. Preserve concept through hierarchy, typography fallback, spacing, real copy, restrained color, and signature structure—not fragile pixel precision.
2. Map tokens manually into inline/table-compatible values or generator constants. CSS variables are unreliable across clients.
3. Choose implementation: hand-written tables for maximum control, MJML for responsive abstraction, React Email (or Vue/Svelte Email) for component workflow, or Maizzle for Tailwind CSS inlining and purging. Do not pretend they produce identical client support automatically.
4. Design image-off and plaintext as first-class variants, not fallbacks written afterward.
5. Use progressive enhancement: modern clients may receive polish; baseline must remain readable/actionable everywhere.

## Platform-wide rules

- **Zero external dependency for core meaning**: primary message and CTA must work without images, custom fonts, CSS backgrounds, animation, JavaScript, forms, or exact viewport control.
- **Pre-ESP HTML & `<style>` byte budgets + `GANGA` inline survival**: keep pre-ESP compiled HTML **`< 85–90 KB` target** (`< 80 KB` ideal headroom before ESP click-tracking link wrapping hits Gmail's **`102 KB`** hard clip); keep `<style>` **`<= 8–16 KB`** with **zero modern CSS (`@layer`, `@property`, CSS nesting)** inside `<style>` (any unsupported syntax causes Gmail to strip the **entire** `<style>` block!); and ensure **Gmail Non-Google Account (`GANGA` IMAP/POP)** survival where `<style>` is stripped completely so layout and `>= 4.5:1` contrast hold on inline CSS alone.
- **Merge-tag fallbacks, descriptive links & Dual-Engine CTAs**: define **explicit personalization merge-tag fallbacks** (e.g., `{{ first_name | default: "there" }}`—never rendering raw `{{name}}` or blank awkward gaps); ban bare **`"click here"` / `"read more"` / `"learn more"`** link text and prefer visible or visually-hidden text inside `<a>` over `aria-label` (stripped by multiple webmail engines); never use `<button>` (Classic Outlook Word renders it as plain text); pair `<!--[if mso]><v:roundrect>` with `<!--[if !mso]><!--><table role="presentation"><tr><td bgcolor="..." style="border-radius:..."><a>` for Classic + New Outlook; and pad hidden preheaders with 50–90 repeats (`~140+` chars) of `&#847;&zwnj;&nbsp;`.
- **12-Client Asset & 4-Engine Outlook Survival**: treat **"Outlook" as 4 distinct engines** (**Classic Outlook Windows** Word engine, **New Outlook Windows** WebView2, **Outlook Web** OWA, and **Outlook Mobile** iOS/Android); export transparent logos/UI marks as **PNG** (not WebP/AVIF—**Gmail Web turns transparent WebP solid black** and Classic Outlook breaks WebP/AVIF); never ship inline `<svg>` without a raster **PNG** fallback (most clients strip `<svg>`); and never rely on bare `<video>` fallback markup (Outlook Web drops it).
- **3-Regime Dark Mode survival**: design simultaneously for (1) **No change**, (2) **Partial inversion / CSS opt-in** (`Apple Mail`, `Outlook.com` / `New Outlook`, `Gmail iOS`, `Outlook Mobile` which darkens saturated greens e.g. `#00a651 -> #005a09`), and (3) **Full forced inversion** (`Gmail Android`, `Classic Outlook Windows`). Declare `color-scheme: light dark`, add **explicit borders on subtle light-gray panels** (`#f2f4f7` inverts to `#222426` on `#121212` in Gmail Android and vanishes without a border; saturated reds like `#d50000` shift to `#ff562d`), wire `.light-img`/`.dark-img` swaps where supported, and add a **subtle light keyline/halo (`1–2px`) or translucent pill** around dark logos/icons so forced `#121212` backgrounds never swallow brand marks.
- **2025–2026 Bulk Sender Mandate (Gmail, Yahoo, Outlook.com) & BIMI**:
  - Authenticate with aligned **`SPF` + `DKIM` (`>= 2048-bit`) + `DMARC` (`p=quarantine` or `p=reject`)**. For **`BIMI`** (`SVG Tiny PS`), note 2026 provider splits: **Gmail** accepts **CMC** (`12mo` logo use, avatar **without** blue checkmark) or **VMC**; **Apple Mail rejects CMC** and requires a **VMC** from a qualified CA (e.g., `Sectigo`, `397-day` cert cap); **Outlook** uses proprietary **Brand Cards**.
  - Include **`List-Unsubscribe` + `List-Unsubscribe-Post: List-Unsubscribe=One-Click` (`RFC 8058`)** honored within **`<= 48h` with zero login wall** on all promotional/bulk mail, and keep transactional mail (receipts, OTPs, security alerts) strictly free of marketing upsells.
  - Hold Postmaster spam complaint rates **`< 0.10%` target** (**`0.30%` hard block**).
  - Account for **Apple Mail Privacy Protection (MPP)** proxy pre-fetches: never treat open pixels as human reads or gate workflows on opens; measure clicks, replies, and conversions.
- **Body-level accessibility & plaintext parity**: wrap body content directly in `<div role="article" aria-roledescription="email" lang="en" dir="ltr">` repeating **`lang` and `dir`** inside `<body>` because email clients strip `<html>` attributes; suppress decorative VML with explicit `alt=""` / `aria-hidden="true"`; set `<title>`, semantic `<h1>`–`<h3>`/`<p>`, meaningful `alt` text, and `role="presentation"` on every layout `<table>`; ship a complete `text/plain` MIME companion matching HTML order, URLs, dates, and unsubscribe/legal text.

## Anti-lazy-default & anti-slop guard

- **Never paste modern-CSS web layouts into email**: raw `display: flex`, CSS Grid, `position: fixed`, CSS custom properties, `@layer`/`@property`/nesting inside `<style>`, inline `<svg>`, `<button>`, and uninlined utility sheets shatter in Classic Outlook, strip Gmail `<style>` blocks, fail `GANGA` IMAP/POP clients, and bloat past Gmail's `102 KB` clip threshold.
- **Pick an explicit email pipeline first**: commit to **MJML**, **React Email**, **Maizzle**, or hand-authored **HTML tables** (with MSO conditional comments) before writing markup.
- **Reject image-only hero blasts and bare `<a>` buttons**: never hide headlines, dates, prices, or CTAs inside a raster banner, never write vague `"click here"` / `"read more"` / `"learn more"` links, never use transparent WebP for logos, and never ship a bare `<a style="padding:...">` or `<button>` CTA whose hit area and fill collapse in Classic Outlook.

## Common email failures

- beautiful hero image containing all essential copy, or bare `"click here"` / `"read more"` / `"learn more"` link text (or relying on stripped `aria-label` instead of visible/visually-hidden anchor text);
- `lang` and `dir` placed only on `<html>` (stripped by webmail) instead of repeated on `<div role="article" aria-roledescription="email" lang="..." dir="...">` inside `<body>`, or decorative VML leaking into screen readers;
- raw `{{name}}` merge tags leaking when recipient profile fields are null/empty;
- transparent **WebP** logos turning solid black in Gmail Web (or WebP/AVIF breaking in Classic Outlook), inline `<svg>` disappearing, `<button>` rendering as plain text in Classic Outlook, or `<video>` fallbacks dropped in Outlook Web;
- `@layer`, `@property`, or CSS nesting inside `<style>` causing Gmail to strip the entire `<style>` block, or uninlined styles collapsing in `GANGA` (IMAP/POP);
- bare `<a>` or VML-only CTA breaking across the 4 Outlook engines (Classic, New Outlook Windows, Outlook Web, Outlook Mobile);
- dark logo/icon vanishing on forced `#121212` dark-mode backgrounds (`Gmail Android` / `Outlook Windows`), borderless `#f2f4f7` panels vanishing on `#121212` (`#222426` inversion), or saturated brand greens/reds shifting contrast in Outlook Mobile / Gmail Android;
- short 3-repeat preheader spacer leaking `"View in browser"` into 120-char inbox snippets;
- promotional mail missing `RFC 8058` one-click unsubscribe headers, gating unsubscribe behind a login wall, or assuming CMC works in Apple Mail (Apple Mail requires VMC);
- HTML exceeding `< 85–90 KB` pre-ESP (`102 KB` post-ESP) and clipping legal/unsubscribe footers, or missing `text/plain` parity.

## Verification options

Run `check-email.mjs` (`pixelcraft-visual-qa`) on compiled HTML + `text/plain` (`static`), then render across representative real clients or preview rigs covering the **4 Outlook engines** (Classic Windows, New Windows, Web, Mobile), **Gmail** (Web, iOS, Android dark mode, `<style>`-stripped `GANGA`), **Apple Mail**, narrow mobile width, null-merge-tag fixture, and images-off mode (`rendered`; **Rule #0.3** forbids counting browser-tab or `static` checks as client-rendered `pass`). Label untested clients `not-checked`.

## Pre-submit checklist

- [ ] zero `TODO`s, placeholder copy, raw `{{merge}}` leaks (**merge-tag fallbacks tested with null/empty data**), bare `"click here"`/`"read more"`/`"learn more"` links, `<button>` elements, or dead CTA/unsubscribe URLs;
- [ ] explicit email pipeline used (MJML, React Email, Maizzle, or tested HTML tables)—no Flexbox/Grid/`var(--)` web markup, no inline `<svg>` without PNG fallback, and **PNG** (never transparent WebP/AVIF) for transparent logos/UI marks;
- [ ] pre-ESP HTML **`< 85–90 KB` target** (`< 102 KB` post-ESP hard cap), `<style>` **`<= 8–16 KB`** with **zero `@layer` / `@property` / CSS nesting**, **`GANGA` (`<style>`-stripped) inline survival**, and `~140+`-char padded preheader (`50–90` `&#847;&zwnj;&nbsp;` repeats);
- [ ] Bulletproof Dual-Engine CTA (`<!--[if mso]><v:roundrect>` + `<td bgcolor>` HTML `<a>`) survives all **4 Outlook engines** (Classic, New Windows, Web, Mobile);
- [ ] primary message, logos (with light halo/pill or `.dark-img` swap), explicit-border surface panels (surviving Gmail Android `#f2f4f7 -> #222426` on `#121212`), color-shift-checked greens/reds, descriptive links (visible/visually-hidden anchor text over `aria-label`), and CTA survive images off and all 3 dark-mode regimes;
- [ ] bulk/promotional headers (`SPF`/`DKIM >= 2048-bit`/`DMARC`, `RFC 8058` one-click unsubscribe `<= 48h` no-login, `< 0.10%` complaint design, MPP-safe analytics, and 2026 BIMI CMC/VMC/Brand Cards requirements) addressed;
- [ ] full `text/plain` MIME parity, body-level `<div role="article" aria-roledescription="email" lang="..." dir="...">`, `<title>`, decorative VML suppression, and `role="presentation"` on every layout `<table>`;
- [ ] **Checklist-Until-Passing Stop-Gate (`<HARD-GATE>`):** walk every checklist item above + run `slop-scan.mjs --fail-on p2`, `check-email.mjs --plaintext --headers`, and `check-acceptance.mjs .pixelcraft/acceptance.json` (`pixelcraft-review`) in a `Fix → Re-verify` loop until passing (`0` `fail`/`pending` rows, `rendered` evidence on visual/client/a11y per `Rule #0.3`).

## Framework routing

- Read [references/html-tables.md](references/html-tables.md) for hand-authored table-based HTML email, body-level `<div role="article">` accessibility skeleton, Bulletproof Dual-Engine CTAs, and `< 80 KB` byte discipline.
- Read [references/mjml.md](references/mjml.md) for MJML.
- Read [references/react-email.md](references/react-email.md) for React Email.
- Read [references/maizzle.md](references/maizzle.md) for Maizzle (Tailwind CSS email build pipeline, inlining, purging, and Outlook parity).
- Read [references/client-quirks.md](references/client-quirks.md) whenever targeting the 12-client quirk matrix, the 4 Outlook engines, Gmail Web/Android dark mode & asset traps, 2026 BIMI (CMC vs VMC vs Brand Cards), bulk-sender mandates, image blocking, clipping, or body-level accessibility.
