#version 440

layout(location = 0) in vec2 qt_TexCoord0;
layout(location = 0) out vec4 fragColor;

layout(std140, binding = 0) uniform buf {
    mat4 qt_Matrix;
    float qt_Opacity;
    vec4 uBg;
    vec4 uFg;
    vec4 uAccent;
    vec4 uWarm;
    float uTime;
    float uAspect;
};

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

vec2 grad2(vec2 i) {
    float a = 6.2831853 * hash21(i);
    return vec2(cos(a), sin(a));
}

float gnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = dot(grad2(i), f);
    float b = dot(grad2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
    float c = dot(grad2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
    float d = dot(grad2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.85 + 0.5;
}

float fbm3(vec2 p) {
    float val = 0.0;
    float amp = 0.54;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
        val += amp * gnoise(p);
        p = rot * p * 2.02 + vec2(3.1, 7.4);
        amp *= 0.48;
    }
    return val / 0.924;
}

float elevation(vec2 p, float t) {
    vec2 warp = vec2(
        fbm3(p * 1.06 + vec2(t * 0.65, -t * 0.45)),
        fbm3(p * 1.06 + vec2(5.2 - t * 0.40, 2.7 + t * 0.55))
    );
    vec2 q = p * vec2(0.75, 1.05);
    float dome = 0.12 * exp(-dot(q, q) * 1.5) + 0.075 * sin(uTime * 0.65 - length(p) * 3.0);
    return fbm3(p * 1.42 + (warp - 0.5) * 1.08 + vec2(t * 0.32, t * 0.20)) + dome;
}

void main() {
    vec2 uv = qt_TexCoord0;
    float aspect = max(uAspect, 0.25);
    vec2 p = vec2((uv.x - 0.5) * aspect, 0.5 - uv.y);
    float t = uTime * 0.30;

    float eps = 0.004;
    float h = elevation(p, t);
    vec2 gradH = vec2(elevation(p + vec2(eps, 0.0), t) - h, elevation(p + vec2(0.0, eps), t) - h) / eps;
    float slope = clamp(0.5 + dot(gradH, vec2(-0.707, 0.707)) * 0.42, 0.0, 1.0);

    // Combine smooth analytic gradient with screen-space fwidth scale for kink-free isolines across 13 strata.
    float strata = (h - 0.15) * 17.5;
    float pxWorld = max(fwidth(p.y), 4e-4);
    float fw = max(length(gradH) * 17.5 * pxWorld, 2.4 * pxWorld);
    float minorDist = abs(fract(strata - 0.5) - 0.5) / fw;
    float minorLine = 1.0 - smoothstep(0.25, 1.30, minorDist);

    float strata4 = strata * 0.25;
    float fw4 = fw * 0.25;
    float majorDist = abs(fract(strata4 - 0.5) - 0.5) / fw4;
    float majorLine = 1.0 - smoothstep(0.50, 1.65, majorDist);

    float hNorm = clamp((h - 0.16) * 1.35, 0.0, 1.0);
    float terrace = clamp((floor(strata) + smoothstep(0.0, 0.30, fract(strata))) / 13.0, 0.0, 1.0);
    float relief = mix(hNorm, terrace, 0.36);

    float activeStrata = fract(uTime * 0.18) * 13.0;
    float strataMod = activeStrata + (mod(strata - activeStrata + 6.5, 13.0) - 6.5);
    float lineBoost = exp(-pow(abs(strataMod - activeStrata), 2.0) * 0.45);
    float strataPulse = lineBoost;
    float edgeCalm = mix(0.54, 1.0, smoothstep(0.04, 0.28, length(vec2(uv.x, 1.0 - uv.y))));

    float bgLum = dot(uBg.rgb, vec3(0.299, 0.587, 0.114));
    float isLight = smoothstep(0.45, 0.65, bgLum);

    vec3 darkBase = uBg.rgb * mix(0.42, 0.72, mix(relief, slope, 0.24));
    vec3 activeHue = mix(uAccent.rgb, mix(uWarm.rgb, uFg.rgb, 0.72), 0.55);
    vec3 darkMinor = mix(uAccent.rgb * 0.82, mix(activeHue, uFg.rgb, 0.48), strataPulse);
    vec3 darkMajor = mix(mix(uAccent.rgb, uFg.rgb, 0.16), mix(activeHue, uFg.rgb, 0.68), strataPulse);
    vec3 darkCol = mix(darkBase, darkMinor, minorLine * (0.22 + 0.68 * strataPulse) * edgeCalm);
    darkCol += activeHue * (exp(-majorDist * 0.95) * strataPulse * 0.16 * edgeCalm);
    darkCol = mix(darkCol, darkMajor, majorLine * (0.60 + 0.40 * strataPulse) * edgeCalm);

    float nwSlope = dot(gradH, vec2(-0.7071, 0.7071));
    float sunSlope = clamp(nwSlope * 0.46, 0.0, 1.0);
    float shadeSlope = clamp(-nwSlope * 0.48, 0.0, 1.0);
    vec3 lightBase = mix(uBg.rgb * mix(0.974, 0.996, relief), min(uBg.rgb * 1.012, vec3(1.0)), sunSlope * 0.55);
    lightBase = mix(lightBase, mix(uBg.rgb, uFg.rgb, 0.135), shadeSlope * 0.72);
    vec3 lightMinor = mix(uFg.rgb, uAccent.rgb, 0.26 * strataPulse);
    vec3 lightMajor = mix(uAccent.rgb, uFg.rgb, 0.08 + 0.52 * strataPulse);
    vec3 lightCol = mix(lightBase, lightMinor, minorLine * (0.24 + 0.36 * strataPulse) * edgeCalm);
    lightCol = mix(lightCol, lightMajor, majorLine * (0.84 + 0.15 * strataPulse) * edgeCalm);

    vec3 col = mix(darkCol, lightCol, isLight);
    float vig = smoothstep(1.38, 0.22, length(p * vec2(0.82, 1.06)));
    col = mix(mix(uBg.rgb * 0.38, uBg.rgb * 0.962, isLight), col, mix(0.56, 1.0, vig));
    col = clamp(col + (hash21(gl_FragCoord.xy + fract(uTime) * 37.0) - 0.5) * (1.5 / 255.0), 0.0, 1.0);
    fragColor = vec4(col, 1.0) * qt_Opacity;
}
