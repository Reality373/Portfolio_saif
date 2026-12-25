import { BackSide, Color, ShaderMaterial } from 'three';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';

/** Hex colours in the order of `TONE`. */
interface Theme {
  tones: string[];
  ink: string;
  shade: string;
  windowInk: string;
  signBg: string;
  signText: string;
}

// The town is deliberately monochrome: colour is reserved for the project pins.
const LIGHT: Theme = {
  tones: ['#fcfcfa', '#efefec', '#e1e1dd', '#d0d0cc', '#77777a', '#dfe0df', '#d5dcdf', '#f6f6f3', '#e8e9e4', '#8fb0ff', '#b4b4b0'],
  ink: '#3a3a3d',
  shade: '#8d8d92',
  windowInk: '#56565a',
  signBg: '#6f6f73',
  signText: '#ffffff',
};

const DARK: Theme = {
  tones: ['#2b3950', '#1a2537', '#222f46', '#3b4b68', '#0e1624', '#51668a', '#121b2b', '#222f45', '#1e2c3d', '#4d7cff', '#5b6f91'],
  ink: '#a7b8d3',
  shade: '#0b1220',
  windowInk: '#aebfda',
  signBg: '#51668a',
  signText: '#eef3ff',
};

export const themeColors = () => (document.documentElement.classList.contains('dark') ? DARK : LIGHT);

const vertexShader = /* glsl */ `
  attribute float tone;
  attribute vec4 face;
  attribute vec3 win;
  varying vec3 vNormal;
  varying vec4 vFace;
  varying vec3 vWin;
  varying float vTone;

  void main() {
    vec4 local = vec4(position, 1.0);
    vec3 facing = normal;
    #ifdef USE_INSTANCING
      local = instanceMatrix * local;
      facing = mat3(instanceMatrix) * facing;
    #endif
    vNormal = normalize(mat3(modelMatrix) * facing);
    vFace = face;
    vWin = win;
    vTone = tone;
    gl_Position = projectionMatrix * modelViewMatrix * local;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 tones[11];
  uniform vec3 shade;
  uniform vec3 windowInk;
  uniform float dotSize;
  varying vec3 vNormal;
  varying vec4 vFace;
  varying vec3 vWin;
  varying float vTone;

  void main() {
    vec3 color = tones[int(vTone + 0.5)];
    vec3 n = normalize(vNormal);
    float up = step(0.55, n.y);
    // Fixed light: one wall direction is lit, the other falls into halftone.
    float side = abs(n.x) - abs(n.z);
    float shaded = (1.0 - up) * step(0.0, side + n.x * 0.05);
    float lit = (1.0 - up) * (1.0 - shaded);

    if (vWin.z > 0.5) {
      float cw = vWin.x;
      float ch = vWin.y;
      float columns = floor((vFace.z - 0.3) / cw);
      float rows = floor((vFace.w - 0.25) / ch);
      vec2 cell = vec2((vFace.x - (vFace.z - columns * cw) * 0.5) / cw, (vFace.y - 0.12) / ch);
      if (cell.x > 0.0 && cell.x < columns && cell.y > 0.0 && cell.y < rows) {
        vec2 f = fract(cell);
        bool ribbon = vWin.z > 1.5;
        vec2 half_ = ribbon ? vec2(0.5, 0.27) : vec2(0.2, 0.26);
        vec2 d = (abs(f - vec2(0.5, 0.52)) - half_) * vec2(cw, ch);
        float dist = max(d.x, d.y);
        if (ribbon) dist = max(d.y, -(0.5 - abs(f.x - 0.5)) * cw + 0.018);
        float px = fwidth(vFace.x) + fwidth(vFace.y);
        float fill = 1.0 - smoothstep(-px, 0.0, dist);
        float border = 1.0 - smoothstep(0.0, px, abs(dist) - px * 0.35);
        // Fade detail out when it would be smaller than a few pixels.
        float legible = 1.0 - smoothstep(0.09, 0.2, px);
        color = mix(color, tones[5], fill);
        color = mix(color, windowInk, border * mix(0.35, 0.9, legible));
      }
    }

    color = mix(color, shade, lit * 0.1 + shaded * 0.24);
    vec2 pixel = floor(gl_FragCoord.xy / dotSize);
    float dots = mod(pixel.x + pixel.y, 2.0);
    color = mix(color, shade, shaded * dots * 0.3);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

export const faceMaterial = new ShaderMaterial({
  uniforms: {
    tones: { value: LIGHT.tones.map((hex) => new Color(hex)) },
    shade: { value: new Color(LIGHT.shade) },
    windowInk: { value: new Color(LIGHT.windowInk) },
    dotSize: { value: 2 },
  },
  vertexShader,
  fragmentShader,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 2,
});

export const hullMaterial = new ShaderMaterial({
  uniforms: { ink: { value: new Color(LIGHT.ink) }, thickness: { value: 0.05 } },
  vertexShader: /* glsl */ `
    uniform float thickness;
    void main() {
      vec4 local = vec4(position + normal * thickness, 1.0);
      #ifdef USE_INSTANCING
        local = instanceMatrix * local;
      #endif
      gl_Position = projectionMatrix * modelViewMatrix * local;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 ink;
    void main() {
      gl_FragColor = vec4(ink, 1.0);
      #include <colorspace_fragment>
    }
  `,
  side: BackSide,
});

export const lineMaterial = new LineMaterial({ color: new Color(LIGHT.ink).getHex(), linewidth: 1.2 });

export const faintLineMaterial = new LineMaterial({
  color: new Color(LIGHT.ink).getHex(),
  linewidth: 0.8,
  transparent: true,
  opacity: 0.35,
});

export function applyTheme() {
  const theme = themeColors();
  faceMaterial.uniforms.tones.value.forEach((color: Color, i: number) => color.set(theme.tones[i]));
  faceMaterial.uniforms.shade.value.set(theme.shade);
  faceMaterial.uniforms.windowInk.value.set(theme.windowInk);
  hullMaterial.uniforms.ink.value.set(theme.ink);
  lineMaterial.color.set(theme.ink);
  faintLineMaterial.color.set(theme.ink);
  return theme;
}
