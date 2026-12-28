# Topograph — Omarchy Screensaver

Procedural quintic-Perlin elevation cartography with screen-space `fwidth` contour isolines and a travelling elevation-stratum highlight pulse.

Install: `omarchy screensaver install https://github.com/aristotelianay/omarchy-topograph-screensaver`

## Theme & Light/Dark Adaptation

Reads Omarchy's live `colors` palette (`background`, `foreground`, `accent`, `yellow`/`orange`) directly in a single-pass Qt 6 GLSL fragment shader (`30 FPS`, `blending: false`, zero offscreen FBO layers). Automatically renders deep anodized matte relief in dark themes and directional swisstopo cotton-paper hill-shading in light themes.
