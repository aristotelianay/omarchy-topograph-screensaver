# Topograph — Omarchy Screensaver

![Topograph — Omarchy Screensaver](docs/preview.gif)


Procedural quintic-Perlin elevation cartography with screen-space `fwidth` contour isolines and a travelling elevation-stratum highlight pulse. Adapts automatically to every Omarchy theme — deep anodized relief in dark themes and directional swisstopo cotton-paper hill-shading in light themes.

## Install & Pick (`Omarchy edge` — Native Idle Screensaver)

- Install & activate immediately: `omarchy screensaver install https://github.com/aristotelianay/omarchy-topograph-screensaver`
- List installed screensavers: `omarchy screensaver list`
- Pick or switch anytime: `omarchy screensaver set topograph` (or Omarchy menu: **Style → Screensaver**)
- Check active screensaver / preview now: `omarchy screensaver current` / `omarchy launch screensaver force`

## Install & Pick (`Omarchy 4.6 stable` — Fullscreen Overlay Plugin)

On Omarchy `4.6` stable (before `Screensaver.qml` lands on stable), install the companion bundle containing **Topograph**, **Monolith**, and **Eclipse** plus a 1:1 59 FPS pure-CPU fallback:

- Install & enable: `omarchy plugin add https://github.com/aristotelianay/omarchy-shader-screensavers --enable`
- Launch / toggle: `omarchy-shell shell toggle aristotelianay.shader-trio "{}"`
- Pick scene while open: `1` Topograph · `2` Monolith · `3` Eclipse · `S` tri-view · `F` 59 FPS CPU fallback · `Esc` dismiss

## Companion Repositories

- [omarchy-monolith-screensaver](https://github.com/aristotelianay/omarchy-monolith-screensaver) — Fluted architectural glass refraction
- [omarchy-eclipse-screensaver](https://github.com/aristotelianay/omarchy-eclipse-screensaver) — Orbital solar corona & Bauhaus light edition
- [omarchy-shader-screensavers](https://github.com/aristotelianay/omarchy-shader-screensavers) — All three bundled for Omarchy `4.6` stable
