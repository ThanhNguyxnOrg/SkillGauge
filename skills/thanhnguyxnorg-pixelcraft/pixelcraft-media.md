---
name: pixelcraft-media
description: Designs and verifies social cards, Open Graph/Twitter images, YouTube thumbnails, repository banners, SVG posters, video frames, and motion graphics for external platforms. Use for OG/social preview generation, 1200×630 cards, GitHub 1280×640 previews, Bluesky/Discord/WhatsApp/Slack/Telegram embeds, 16:9/9:16/1:1 media, platform safe zones, thumbnail legibility, Satori/@vercel/og/ImageResponse, Takumi, Resvg, Sharp, SVG banners, Remotion, Motion Canvas, Revideo, FFmpeg, dotLottie/Rive export, caching, and truthfulness review.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft media

Media assets are constrained interfaces viewed outside your product. Platform cropping, compression, overlay UI, dark/light contexts, feed scale, caching, and screen density are part of the design. A beautiful full-size export that is illegible as a thumbnail is failed media.

## Surface craft

Design the focal subject and minimum readable message for the smallest real crop, then place secondary text inside a measured safe zone. Inspect platform recompression, dark/light surroundings and the static first frame/poster. Never promise thumbnail legibility from the full-size canvas.

## References

- Read [references/social-cards.md](references/social-cards.md) for OG/platform dimensions (**Zalo**, Slack, iMessage, X, LinkedIn, WhatsApp, Discord, Telegram, Bluesky, YouTube, GitHub), the **`1200×630` universal safe geometry** (`60px` outer + `115px` bottom -> `1080×455` readable canvas + center `630×630` identifying square), Slack `~360px` scale (`>= 56px` headline), WhatsApp first-`300 KB` HTML + `?v=2` cache-busting, Discord metadata, and `1080×1920` (`9:16`) organic + paid-ad safe zones.
- Read [references/og-generation.md](references/og-generation.md) for Satori, `@vercel/og`, Next.js `ImageResponse`, Takumi, `@resvg/resvg-js`, Sharp, `@napi-rs/canvas`/`skia-canvas`, Playwright HTML-to-screenshot OG pipelines, and toggleable `--guides` template overlays.
- Read [references/banners-video.md](references/banners-video.md) for SVG banners/posters, Remotion v4+, Motion Canvas, Revideo, `9:16` TikTok/Shorts/Reels + paid-ad safe zones (and stripping guide overlays before export), `0.0s` legible poster frames, FFmpeg (`-14 LUFS` loudness, `yuv420p`, `+faststart`), `dotLottie`/Rive vector exports, and `SRT`/`VTT` + burned-in captions.

For browser audio/video players and Web Audio DSP (`hls.js`, Shaka, Vidstack, Media Chrome, Video.js, Tone.js), use the `pixelcraft-web` skill.

## Required workflow

1. **Define placement.** Identify exact platforms/unfurlers, card type, feed context (organic vs paid ad), static or animated media, localization, caption requirements, cache/update cadence, and click intent.
2. **Lock frame and pixel safe zones (with toggleable `--guides` overlay).**
   - On **`1200×630` (`1.91:1`) OG cards**: apply a **`60px` outer margin** and an **empty bottom `115px` band** (clears X's bottom-left overlay) leaving a **`1080×455` readable canvas** (`x: 60..1140`, `y: 60..515`), keep the core identifying visual inside the **center `630×630` square (`columns 285..915`)** (surviving LinkedIn organic thumbnails, X summary, and WhatsApp small previews), and hold the primary headline **`>= 56px`** to clear Slack's `~360px` render floor.
   - On **`1080×1920` (`9:16`) vertical video**: compose **TikTok / Shorts** in the **upper-middle & center-left**, **Reels** centrally (protecting the profile-grid cover crop), clear `top >= 150–220 px`, `bottom >= 320–420 px` (**stricter `>= 480–540 px` bottom margin for paid-ad Sponsored/CTA overlays**), and `right >= 120–160 px`. **Strip `--guides` overlays before final export.**
3. **Reduce the message.** Use the minimum truthful content (`<= 6–8` words): product/name, one concrete claim or artifact, and recognizable visual evidence legible at Slack `~360px` and **`150–300 px` mobile thumbnail width** in both light and dark feeds.
4. **Ship unfurler-safe formats, `<head>` tags & `0.0s` video posters.** Serve absolute `https://` **PNG or JPEG** (`< 300 KB` for WhatsApp/Zalo, `< 1 MB` general, fast crawl TTFB) with `?v=2` / content-hash cache-busting; emit WhatsApp **`og:` tags inside the first `300 KB` of HTML** and Discord **`summary_large_image` + `og:image:width`/`height` + `theme-color`**; render a legible **`0.0s` poster frame** and normalize social/web audio to **`-14 LUFS` (`-1.5 dBTP`)**.
5. **Verify in context & attach deliverables.** Inspect `--guides` crop contact sheets, production exports (zero guides left on), **`150–300 px` & Slack `~360px` downscaled crops** on light and dark backgrounds, **live share-debugger preview captures (`Facebook`, `X`, `LinkedIn`, `Zalo`)**, `ffprobe` metadata (`static`), and an explicit **font/photo/music/footage asset license table**.

## Non-negotiable rules

| Concern | Rule |
|---|---|
| truthfulness & asset licensing | No invented user counts, screenshots, awards, logos, testimonials, or benchmarks; deliver a complete **asset license table** (fonts, stock/custom photography, icons, music, SFX, AI provenance) clearing commercial social/paid-ad distribution. |
| universal `1200×630` OG geometry & unfurlers | Enforce **`60px` outer margin + empty `115px` bottom band (`1080×455` readable canvas)**, **center `630×630` identifying square (`columns 285..915`)**, **`>= 56px` primary headline** (Slack `~360px` scale floor), absolute `https://` **PNG/JPEG** `< 300 KB` (WhatsApp/Zalo) / `< 1 MB`, **WhatsApp `og:` tags in first `300 KB` of HTML + `?v=2` cache-busting**, **Discord `summary_large_image` + dimensions + `theme-color`**, and **toggleable `--guides` stripped before export**. |
| `9:16` vertical exclusion zones (organic vs paid) | On `1080×1920`, place **TikTok/Shorts** copy in the **upper-middle & center-left**, **Reels** centrally + cover-crop safe, clear `top >= 150–220 px`, `bottom >= 320–420 px` organic (**stricter `>= 480–540 px` bottom margin for paid-ad Sponsored/CTA overlays**), and `right >= 120–160 px`; **strip guide overlays before export**. |
| `0.0s` poster, captions & `-14 LUFS` | Frame `0` (`0.0s`) must render a legible poster immediately (never `opacity={0}` black frames); pair muted autoplay video with **burned-in safe-zone captions or synced `SRT`/`VTT`**, and normalize web/social audio to **`loudnorm=I=-14:TP=-1.5:LRA=11`** (`-16 LUFS` for podcasts only). |
| anti-slop | Avoid purple-blue gradients, floating browser chrome mockups, generic rocket/sparkle art, unreadable code screenshots, and badge clutter unrelated to the subject. |

## Pre-submit checklist

- [ ] `1200×630` geometry verified via `--guides` (`60px` outer + `115px` bottom -> `1080×455` readable canvas, center `630×630` square `columns 285..915`, headline `>= 56px`) OR `1080×1920` `9:16` safe zones verified (TikTok/Shorts upper-middle & center-left, Reels central + cover crop, stricter paid-ad bottom margin) — **and guide overlays stripped from final export**;
- [ ] `og:image` uses absolute `https://`, **PNG/JPEG** unfurler-safe format, `< 300 KB` (WhatsApp/Zalo) / `< 1 MB`, **`?v=2` / versioned cache-busting URL**, **WhatsApp `og:` tags inside first `300 KB` of HTML**, and **Discord `summary_large_image` + dimensions + `theme-color`**;
- [ ] **`150–300 px` & Slack `~360px` downscaled thumbnail legibility** verified in **both light and dark social feeds**, plus **live share-debugger preview captures (`Facebook`, `X`, `LinkedIn`, `Zalo`)** (or labeled `not-checked` when offline/unhosted) and **asset license table** delivered;
- [ ] video exports render a legible **`0.0s` poster frame**, `yuv420p` + `+faststart`, **`-14 LUFS` (`-1.5 dBTP`)** audio, and **burned-in / `SRT` / `VTT` captions**;
- [ ] **Checklist-Until-Passing Stop-Gate (`<HARD-GATE>`):** walk every checklist item above + run `slop-scan.mjs --fail-on p2`, `check-contrast.mjs`, rendered `150–300 px` / `0.0s` frame inspections, and `check-acceptance.mjs .pixelcraft/acceptance.json` (`pixelcraft-review`) in a `Fix → Re-verify` loop until passing (`0` `fail`/`pending` rows, `rendered` evidence on visual/media legibility per `Rule #0.3`).
