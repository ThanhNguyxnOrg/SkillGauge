---
name: pixelcraft-data-apps
description: Translates Pixelcraft direction, tokens, UX, and floor requirements into data applications, AI/ML demos, dashboards, notebooks, BI reports, and internal tools in any language. Use for Streamlit, Gradio, Reflex, NiceGUI, Dash, Panel, Shiny for Python or R, Julia Genie/Stipple, marimo, Solara, Mesop, Taipy, Chainlit, FastHTML, Preswald, Jupyter ipywidgets, AnyWidget, Voila, Observable Framework, Evidence, and low-code internal tools (Retool, Appsmith, ToolJet, Budibase) including state/rerun behavior, theming limits, SQL freshness, and honest verification.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft data apps

Use this skill when the workload is a data app, AI/ML demo, dashboard, notebook surface, BI/reporting product, or internal operational tool—regardless of implementation language. The scope is the workload, not Python. Flet and Kivy are cross-platform application frameworks and route through `pixelcraft-mobile`; Qt/PySide belongs to `pixelcraft-desktop`; Textual/Rich belongs to `pixelcraft-tui`; Django/Jinja belongs to `pixelcraft-web`.

## Surface craft

Keep active filters, data freshness, and the selected result visibly linked. Put stable summaries near the controls that change them; defer heavier details without replacing the working context. Test a slow query, an empty result, a changed filter, and a stale result. Do not copy a dashboard layout without its data provenance or rerun behavior.

## Detection signals

Python imports/entry points (`st.*`, `gr.*`, `rx.*`, NiceGUI `ui.*`, Dash callbacks, Panel/HoloViz objects, Shiny UI/server, `marimo` `@app.cell`, `solara`, `mesop`, `taipy`, `chainlit` `@cl.*`, `fasthtml`, `preswald`, `anywidget`/`ipywidgets`, `voila`), `.streamlit/config.toml`, `.chainlit/config.toml`, `preswald.toml`, notebooks, R `DESCRIPTION`/`app.R` with Shiny/`bslib`, Julia `Project.toml` with Genie/Stipple, Observable `observablehq.config.*`/data loaders, Evidence `evidence.config.yaml`/`theme.yaml`/`pages`/`sources`, low-code exports/configs (Retool, Appsmith, ToolJet, Budibase), SQL/warehouse configs, and cache/data-loader definitions.

## Translate direction with honest constraints

1. Preserve the direction concept even when exact visual control is limited: hierarchy, real content, color posture, composition, copy, states, and data design still apply.
2. Map tokens through the framework's supported theme layer first; use custom CSS/components only as scoped escape hatches.
3. Understand rerun/session/callback/build semantics before designing interaction. Do not lose form state because a widget key, query lifecycle, or callback owner was careless.
4. Prioritize data legibility, task flow, feedback, empty/error states, reproducibility, and trust over cosmetic pixel matching.
5. Escape hatch order: native theme/config -> semantic component props/layout containers -> documented custom CSS/classes -> custom component/extension. Avoid brittle selectors where internals change across releases.

## Platform-wide rules

- **Chart shell & interaction latency budgets**: render the **primary chart/dashboard shell in `< 1–2 s`** and keep **filter, hover, cross-filter, and brush responses within `100–200 ms`**; verify **concurrent multi-user session load** and **explicit query timeout + cancellation recovery** so slow warehouse queries never hang worker pools.
- **Freshness, Owner & Lineage badge + metric definitions**: every query/view exposes progress, **explicit display timezone (`UTC` vs local)**, a **Freshness, Owner & Lineage badge** showing **named dataset owner**, **freshness SLA vs actual last refresh timestamp** (escalating visibly on staleness), and **`dbt` / `OpenLineage` provenance**, plus **inline/popover metric definitions** (formula, denominator, exclusions).
- **Query row-limit, cross-filter & schema-drift guardrails**: **never silently truncate rows**—surface exact truncation counts with an export path (**`"Showing 10,000 of 1.4M rows — export full CSV"`**); default to **single-direction cross-filtering** paired with a persistent **"Clear All Filters"** escape hatch; and emit visible **schema-drift alerts** (instead of silent empty charts or raw tracebacks) when upstream warehouse columns rename or change type.
- **Honest numeric, time-series & accessible chart fallbacks**: enforce right-aligned `tabular-nums`, **True Minus `U+2212` (`−`)**, explicit unit headers (`$ USD`, `ms`, `%`), **strict visual separation between `0` (measured zero) and `null / — / N/A` (missing)**, **`LTTB` / `Min-Max` envelope downsampling** on `10k–1M+` time-series, and a **screen-reader accessible data-table / text summary fallback + keyboard data-point navigation** for every chart.
- **Enterprise grid & URL-serialized state**: drive large tables via **server-side indexed cursor/keyset pagination** (`WHERE (ts, id) < (:c_ts, :c_id)` rather than slow high-offset `OFFSET`) and serialize active filters, sorts, date windows, and views into **shareable URL query parameters**.
- **Full-width OWASP CSV/XLSX security & PII masking/redaction**: neutralize **CSV/XLSX Formula Injection** by escaping/prefixing string cells starting with ASCII `=`, `+`, `-`, `@`, `0x09` (`\t`), `0x0D`/`0x0A` (`\r`/`\n`) **AND full-width locale variants (`＝`, `＋`, `－`, `＠`)**; **mask/redact PII by role on UI views, QA screenshots, and CSV/XLSX exports**; and stream large exports asynchronously rather than blocking worker RAM.
- **Safe internal-tool mutations & session isolation**: enforce **RBAC + database Row-Level Security (RLS)**, require a **`Diff / Confirm` impact modal** (`Before -> After` field preview + affected row count) before bulk updates/deletes, append every write to an immutable **Audit Log** (`actor`, `timestamp_utc`, `target`, `before -> after`), and isolate session caches/uploads strictly across concurrent users.

## Anti-lazy-default & anti-slop guard

- **Do not reflexively default every Python/data workload to Streamlit or Gradio**: Streamlit's top-to-bottom script rerun model and Gradio's single-model demo layout excel at quick prototypes and ML inference demos, but **escalate** when the workload outgrows them:
  - **Reactive notebooks & zero-hidden-state DAGs / WASM**: choose **marimo** (`@app.cell`, DuckDB `mo.sql`).
  - **Concurrent multi-user reactive apps & long-running tasks**: choose **Shiny** (`ExtendedTask`), **Panel** (HoloViz / Datashader million-point streaming), or **Dash** (enterprise AG Grid + clientside/background callbacks).
  - **Custom stateful web UI / full layout & auth control in Python**: choose **Reflex** or **NiceGUI**.
  - **Fast read-heavy BI reports & scheduled SQL publications**: choose **Observable Framework** or **Evidence** (static/pre-built SQL snapshots with instant loads).
- **Dashboard anti-boxiness & anti-slop**: prefer **editorial inline KPI strips with sparklines**, **annotated focal charts**, and **dense sortable detail tables** over **4 identical rounded KPI tiles + rainbow donut**. Reject untouched sidebar-filter dumps, unattributed KPI numbers without owner/lineage/SLA freshness badges, silent `LIMIT` truncation, tangled bidirectional cross-filters without `"Clear All Filters"`, naive `every-Nth` slicing, unredacted PII exports, unescaped ASCII/full-width CSVs, or unguarded bulk-delete buttons.

## Common data-app failures

- uncontrolled reruns wiping input, primary chart shell stalling `> 2 s`, or concurrent multi-user load / slow queries exhausting workers without query timeouts;
- hidden state keys or SQL parameters colliding across pages/users;
- KPIs/charts missing **dataset owner**, **freshness SLA vs actual refresh timestamp**, **`dbt`/`OpenLineage` provenance**, metric definitions, or timezone, or coercing `null` to `0`;
- silent SQL `LIMIT` truncation (hiding 1.4M rows behind 10,000 displayed rows), circular cross-filter traps with no **"Clear All Filters"** control, or upstream schema drift crashing panels silently;
- 4 identical rounded KPI tiles + rainbow donut layouts burying real operational signal;
- canvas/SVG charts lacking screen-reader data-table/summary fallbacks or keyboard data-point traversal;
- naive `every-Nth` downsampling hiding incident spikes, or `OFFSET 100000` pagination timing out;
- CSV/XLSX exports leaking unmasked PII or vulnerable to ASCII (`=`, `+`, `-`, `@`, `\t`, `\r`, `\n`) or **full-width (`＝`, `＋`, `－`, `＠`)** formula injection;
- internal admin tools executing bulk SQL mutations without RBAC, `Diff / Confirm` preview, or Audit Log writes.

## Verification options

Unit tests (`AppTest`, `nicegui.testing.User`, `testthat`, `pytest`) validate callbacks, SQL, ASCII + full-width CSV escaping, row-limit banners, schema-drift handlers, PII masking, or RBAC (`static`) without proving visual or latency budgets (**Rule #0.3**: launch the app in a browser/runtime to measure `< 1–2 s` shell load, `100–200 ms` filter/brush response, keyboard/screen-reader table fallback, and concurrent/timeout behavior as `rendered` evidence). Label unavailable warehouse/load environments `not-checked`.

## Pre-submit checklist

- [ ] zero `TODO`s, placeholder stubs, fabricated KPIs, or dead widget callbacks;
- [ ] framework choice matches **concurrent multi-user load**, rerun/DAG, and publishing needs, with **`< 1–2 s` primary chart shell**, **`100–200 ms` filter/hover/brush response**, and **query timeout/cancel recovery** verified;
- [ ] loading, empty, error, **schema-drift alert**, explicit timezone (`UTC`/local), **Freshness, Owner & Lineage badge** (named owner, SLA vs last refresh timestamp, `dbt`/`OpenLineage` provenance), and **metric definitions** wired;
- [ ] **no silent row truncation** (`"Showing 10,000 of 1.4M rows — export full CSV"`), **single-direction cross-filtering + `"Clear All Filters"`**, and **editorial inline KPI strip + annotated focal chart + dense sortable table** composition (no 4-identical-tile + rainbow-donut slop);
- [ ] heavy filtering/downsampling runs lazily (`LTTB` / `Min-Max`) with **indexed keyset/cursor pagination**, **URL-serialized filters**, right-aligned `tabular-nums`, **True Minus `U+2212` (`−`)**, unit headers, and strict **`0` vs `null / — / N/A`** separation;
- [ ] every chart provides a **screen-reader accessible data-table / text summary fallback + keyboard data-point navigation**;
- [ ] **PII masking/redaction** verified on UI, QA screenshots, and exports; CSV/XLSX exports neutralize ASCII (`=`, `+`, `-`, `@`, `0x09`, `0x0D`/`0x0A`) **and full-width (`＝`, `＋`, `－`, `＠`)** formula injection; internal writes enforce **RBAC/RLS**, **`Diff / Confirm` modal**, and immutable **Audit Log**;
- [ ] **Checklist-Until-Passing Stop-Gate (`<HARD-GATE>`):** walk every checklist item above + run `slop-scan.mjs --fail-on p2`, `check-contrast.mjs`, runtime/query tests, and `check-acceptance.mjs .pixelcraft/acceptance.json` (`pixelcraft-review`) in a `Fix → Re-verify` loop until passing (`0` `fail`/`pending` rows, `rendered` evidence on visual/perf/a11y per `Rule #0.3`).

## Framework routing

- Read [references/streamlit.md](references/streamlit.md) when building or auditing Streamlit apps (`.streamlit/config.toml`, `@st.fragment`, `st.navigation`, `AppTest`).
- Read [references/gradio.md](references/gradio.md) when building or auditing Gradio 5/6 demos, chat UIs, `@gr.render`, or MCP-exposed ML interfaces.
- Read [references/reflex.md](references/reflex.md) when building or auditing Reflex apps (`@rx.event`, background tasks, `rx.ComponentState`).
- Read [references/nicegui.md](references/nicegui.md) when building or auditing NiceGUI apps (`@ui.page`, `app.storage.*`, `run.io_bound`, `nicegui.testing`).
- Read [references/dash.md](references/dash.md) when building or auditing Plotly Dash 3 apps (`Patch`, clientside/background callbacks, Dash Pages, Mantine/AG Grid).
- Read [references/panel.md](references/panel.md) when building or auditing Panel/HoloViz apps (`pn.rx`, `panel-material-ui`, `ChatInterface`, Pyodide export).
- Read [references/shiny.md](references/shiny.md) when building or auditing Shiny for Python apps (`ui.Theme`, Express vs Core, `ExtendedTask`, `ui.Chat`, Shinylive).
- Read [references/reactive-data-apps.md](references/reactive-data-apps.md) when building or auditing reactive Python data apps and notebooks (`marimo`, `Solara`, `Mesop`, `Taipy`) or lazy **Polars / Narwhals** dataframe pipelines.
- Read [references/jupyter-widgets.md](references/jupyter-widgets.md) when building or auditing `ipywidgets`, `AnyWidget` ESM widgets, or `Voilá` standalone dashboards.
- Read [references/r-shiny.md](references/r-shiny.md) when building or auditing R Shiny apps (`bslib`, `ExtendedTask`+`mirai`, `bindCache`, `shinychat`/`ellmer`, modules).
- Read [references/julia-genie.md](references/julia-genie.md) when building or auditing Julia Genie/Stipple reactive data apps (`@app`, `@in`/`@out`/`@onchange`).
- Read [references/observable-framework.md](references/observable-framework.md) when building or auditing Observable Framework data documents (polyglot loaders, DuckDB-Wasm, `resize()`).
- Read [references/evidence.md](references/evidence.md) when building or auditing Evidence SQL/Markdown BI reports (Universal SQL, Svelte components, `npm run sources`).
- Read [references/ai-and-internal-data-apps.md](references/ai-and-internal-data-apps.md) when building or auditing Chainlit, FastHTML, Preswald, low-code internal tools (Retool, Appsmith, ToolJet, Budibase), freshness/owner/lineage badges, row-limit & cross-filter guardrails, full-width CSV injection defense, or anti-boxiness dashboards.
