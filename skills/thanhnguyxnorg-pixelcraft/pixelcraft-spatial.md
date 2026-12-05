---
name: pixelcraft-spatial
description: Designs and verifies embodied spatial, XR, VR, and AR interfaces across visionOS 26, Android XR (Jetpack XR / Compose for XR), Meta Horizon OS / Meta Spatial SDK, WebXR (@react-three/xr, Wonderland Engine, Needle Engine), Unity XR Interaction Toolkit, and Unreal OpenXR. Use for headset, room-scale, windows/volumes/immersive spaces, RealityKit, SceneCore, ornaments/orbiters, gaze-and-pinch/hand/controller input, locomotion comfort, depth/layering, spatial text legibility, frame-rate budgets, privacy, and XR accessibility; ordinary browser 3D scenes use pixelcraft-web.
license: MIT
metadata:
  version: 0.1.0
---

# Pixelcraft spatial

Spatial UI is embodied interface design. Depth, scale, motion, head/body ergonomics, input privacy, frame stability, and real-world safety are product behavior—not decorative polish. Do not place a flat screen in space and call it XR.

## Surface craft

Attach depth to a meaningful relationship such as an object with nearby annotation, not decorative panels scattered around the room. Keep primary controls at a comfortable stable depth; offer seated and low-motion routes, with a non-immersive alternative where practical. Verify occlusion, relocalization and task completion with actual input when hardware is available.

## References

- Read [references/platforms.md](references/platforms.md) when building visionOS 2/26 (HIG spacing, 20pt Ornaments, concentric radii, max 6 tabs), Android XR (`0.868 dp-to-dmm`, `0.75–5.0 m` bounds, `2560×1800dp` max panel, Orbiters, Spatial Elevation Z-Ladder), Meta Horizon OS (`VRC.Quest.Performance.1`, `VRC.PC.Performance.9`), WebXR, Unity XRI, or Unreal OpenXR.
- Read [references/comfort-accessibility.md](references/comfort-accessibility.md) when specifying locomotion comfort, frame-rate discipline, ergonomic distances/FOV cones (`41°`/`60°`), angular sizing, depth/layering, system gaze-privacy wall, Quick Spatial Undo/Reset Gesture, text legibility, and XR accessibility.

For ordinary browser 3D product scenes and graphics runtimes (`<model-viewer>`, Three.js/R3F, Babylon.js, PlayCanvas, Threlte, TresJS, luma.gl), use the `pixelcraft-web` skill.

## Required workflow

1. **Define reality model.** Shared windowed workspace, bounded volume, mixed-reality passthrough, immersive VR, tabletop/room scale, seated/standing/mobile use, and session duration.
2. **Map input truth.** Gaze/pinch, direct touch, indirect ray, controllers, hand tracking, keyboard/voice/gamepad, tracking loss, latency, and privacy permissions.
3. **Establish scale and coordinate systems.** Units (`0.868 dp-to-dmm` on Android XR, `dpt` on visionOS), floor/reference space, user height/seated mode, recentering, Quick Spatial Undo/Reset, collision/boundary behavior, and real-world object persistence.
4. **Design depth hierarchy.** Primary content, interactable objects, ambient context, UI chrome (Ornaments / Orbiters / Spatial Elevation Z-Ladder), passthrough visibility, occlusion, shadows, focus feedback, and layering collisions.
5. **Choose comfort intentionally.** Physical movement, teleport, snap/continuous turn, continuous motion, acceleration, camera motion, vignette, and user comfort settings.
6. **Verify in headset.** Simulator/browser rendering cannot prove comfort, stereo convergence, input fatigue, scale, tracking, or frame stability.

## Non-negotiable rules

| Concern | Rule |
|---|---|
| **Meta Horizon VRC & compositor layers** | Render the first head-tracked interactive frame in **`<= 4 s`**; satisfy **`VRC.Quest.Performance.1`** across **`72 / 80 / 90 / 96 / 100 / 120 Hz`** (**`>= 60 fps` floor**, `0` head-pose stalls, dynamic/eye-tracked foveated rendering `FFR`/`ETFR`); and satisfy **`VRC.PC.Performance.9`** by rendering any head-locked UI/loading HUD on a **dedicated compositor layer** (`OVROverlay` / OpenXR quad layer) to **eliminate SpaceWarp judder**. |
| **visionOS HIG targets, chrome & privacy** | Size interactive spatial targets **`>= 60×60 pt` (`dpt`)** with **`>= 4 pt` HIG minimum spacing** (`12–16 pt` recommended in dense clusters) and **zero geometry/layout shift on eye-gaze hover** (OS `.hoverEffect()` luminance/specular only); center **Ornaments overlapping bottom window edge `20 pt`**; cap window tab bars at **max `6` items**; compute **nested concentric radii (`Inner = Outer - Padding`)**; honor the **system gaze-privacy wall** (zero covert gaze telemetry); and provide a **Quick Spatial Undo/Reset Gesture** for accidental panel/object moves. |
| **Android XR geometry, Orbiters & Z-Ladder** | Scale via **`0.868 dp-to-dmm`**, enforce **`0.75 m–5.0 m` depth bounds**, max **`2560dp × 1800dp`** panel, spawn center at **`1.75 m` & `5°` below eye level**, keep primary content in the **`41°` center FOV** (**`60°` max horizontal cone**), and set type **`>= 14dp` normal+**. Anchor **Orbiters** at **`20dp` offset** and **`15–16dp` Z** (never overlap **`> 50%`** or use absolute X/Y), and follow the **Spatial Elevation Z-Ladder (`Orbiter 16dp` / `SpatialPopup 32dp` / `SpatialDialog 56dp`; never elevate large sheets or scrollers)**. |
| **Spatial ergonomics & postures** | Anchor primary reading/control panels **`1.2–2.0 m`** away (`1.75 m` Android XR spawn default) and **`5–15°` below eye horizon**, support **relaxed lap-level indirect pinch** ("gorilla-arm" prevention), **full one-handed completion**, and **Seated, Standing, Wheelchair, AND Lying-down / Reclined recentering & height calibration**. |
| **No head-locked world blockers & interruption recovery** | **Never lock world-blocking HUD panels rigidly to head rotation** (use world-locked, lazy-follow, or wrist/orbiter anchors; reserve dedicated compositor layers strictly for brief safety/loading overlays); never rotate/move the camera involuntarily; ship **teleport + `30–45°` snap-turn + angular comfort vignette** defaults; and handle **tracking-lost, low-light hand-tracking degradation, small-room/stationary guardian boundary, and headset-removed/donned interruption states** cleanly. |
| **Passthrough, spatial captions & physical comfort QA** | Verify **passthrough UI legibility in both sunlit bright rooms AND dim rooms**, pair 3D audio with **world/lazy-anchored spatial captions AND directional visual edge/radar cues**, provide controller/hand/voice parity, and run **multi-user body/IPD/vision comfort testing on physical headsets** (`rendered`, never inferred from 2D simulator previews per `Rule #0.3`). |

## Pre-submit checklist

- [ ] **Meta Horizon VRC & frame budget**: first head-tracked frame **`<= 4 s`**, **`VRC.Quest.Performance.1`** (`72/80/90/96/100/120 Hz`, `>= 60 fps` floor, `FFR`/`ETFR` profiled), and **`VRC.PC.Performance.9`** (**dedicated compositor layer** for head-locked UI eliminating SpaceWarp judder) verified on physical headset or marked `not-checked`;
- [ ] **visionOS HIG**: **`>= 4 pt` spacing** (`12–16 pt` comfortable) around **`60×60 pt` (`dpt`)** gaze targets with **zero layout shift on gaze hover**, **Ornaments overlapping bottom edge `20 pt`**, **max `6` tab bar items**, **nested concentric radii (`Inner = Outer - Padding`)**, **system gaze-privacy wall**, and **Quick Spatial Undo/Reset Gesture** verified;
- [ ] **Android XR spatial specs**: **`0.868 dp-to-dmm`**, **`0.75 m–5.0 m` depth bounds**, max **`2560dp × 1800dp`** panel, spawn **`1.75 m` & `5°` below eye**, primary content in **`41°` center FOV** (**`60°` max horizontal cone**), **`>= 14dp` normal+** type, **Orbiters** (`20dp` offset, `15–16dp` Z, never overlap `> 50%` or absolute X/Y), and **Spatial Elevation Z-Ladder (`Orbiter 16dp` / `SpatialPopup 32dp` / `SpatialDialog 56dp`; zero elevated large sheets/scrollers)** verified;
- [ ] **Ergonomics, postures & interruptions**: relaxed lap-level indirect pinch, one-handed mode, **Seated + Standing + Wheelchair + Lying-down/Reclined** recentering, zero world-blocking head-locked HUDs, teleport + `30–45°` snap-turn + vignette defaults, **spatial captions & visual cues for spatial audio**, and **tracking-lost / low-light / small-room / headset-removed** states verified;
- [ ] **Real-room passthrough & multi-user headset comfort**: text/glass contrast tested in **sunlit bright + dim rooms**, and **multi-user body/IPD/vision comfort tested on physical headsets** (or labeled `not-checked`);
- [ ] **Checklist-Until-Passing Stop-Gate (`<HARD-GATE>`):** walk every checklist item above + run `slop-scan.mjs --fail-on p2`, `check-contrast.mjs`, XR build/profiler checks, and `check-acceptance.mjs .pixelcraft/acceptance.json` (`pixelcraft-review`) in a `Fix → Re-verify` loop until passing (`0` `fail`/`pending` rows, `rendered` evidence on visual/perf/a11y per `Rule #0.3`).
