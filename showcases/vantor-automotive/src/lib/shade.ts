import * as THREE from "three";

/**
 * Studio lighting inside the car's own materials.
 * Four rectangles of light hang above the car. Every surface reflects them analytically, so the highlights stay razor sharp,
 * can be moved each frame, and cost far less than re-rendering an environment map.
 */
export const STRIPS = 4;
export const light = {
  uStripA: { value: Array.from({ length: STRIPS }, () => new THREE.Vector4(0, 3.6, 0, 0)) }, // x, height, z, intensity
  uStripB: { value: Array.from({ length: STRIPS }, () => new THREE.Vector4(1, 1, 0.1, 0)) }, // half width, half length, softness, coolness
  uCarInv: { value: new THREE.Matrix4() },
  uXray: { value: 0 },
  uTime: { value: 0 },
};

const vertexHead = /* glsl */ `varying vec3 vWp; varying vec3 vCp; uniform mat4 uCarInv;`;
const vertexBody = /* glsl */ `vec4 wp4 = modelMatrix * vec4(transformed, 1.0); vWp = wp4.xyz; vCp = (uCarInv * wp4).xyz;`;
const fragmentHead = /* glsl */ `
varying vec3 vWp; varying vec3 vCp; uniform vec4 uStripA[${STRIPS}]; uniform vec4 uStripB[${STRIPS}]; uniform float uXray; uniform float uTime;
vec3 stripsAt(vec3 p, vec3 r, float blur) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${STRIPS}; i++) {
    vec4 a = uStripA[i], b = uStripB[i];
    float t = (a.y - p.y) / max(r.y, 1e-4);
    if (a.w <= 0.0 || r.y < 0.01) continue;
    vec2 q = abs(p.xz + r.xz * t - a.xz) - b.xy;
    float soft = b.z + blur;
    float m = (1.0 - smoothstep(-soft * 0.5, soft, q.x)) * (1.0 - smoothstep(-soft * 0.5, soft, q.y));
    sum += m * a.w * mix(vec3(1.0, 0.985, 0.96), vec3(0.62, 0.80, 1.0), b.w);
  }
  return sum;
}
float hash13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }`;

type Own = { paint?: { value: THREE.Color }; flake?: { value: THREE.Color }; coat?: number; glass?: boolean; hide?: number };

/** Adds the studio lights, the metal flake and the x-ray look to a standard material. */
export function lit<T extends THREE.MeshStandardMaterial>(mat: T, own: Own = {}): T {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, light, own.paint ? { uPaint: own.paint, uFlake: own.flake } : {});
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${vertexHead}`).replace("#include <project_vertex>", `#include <project_vertex>\n${vertexBody}`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\n${fragmentHead}\n${own.paint ? "uniform vec3 uPaint; uniform vec3 uFlake;" : ""}`)
      .replace("#include <color_fragment>", `#include <color_fragment>\n${own.paint ? /* glsl */ `
        vec3 cell = vCp * 620.0; float near = clamp(1.4 - length(fwidth(cell)) * 0.55, 0.0, 1.0);
        float speck = pow(hash13(floor(cell)), 9.0) * near;
        float face = pow(saturate(dot(normalize(vNormal), normalize(vViewPosition))), 1.3);
        diffuseColor.rgb = mix(uPaint, uFlake, face * 0.42 + speck * 0.6);` : ""}`)
      .replace("#include <opaque_fragment>", /* glsl */ `
        {
          vec3 wN = inverseTransformDirection(normal, viewMatrix); vec3 wV = normalize(cameraPosition - vWp); float ndv = saturate(dot(wN, wV));
          vec3 R = reflect(-wV, wN); float fres = 0.045 + 0.955 * pow(1.0 - ndv, 5.0);
          vec3 sharp = stripsAt(vWp, R, 0.0) * fres * ${(own.coat ?? 1).toFixed(2)};
          vec3 broad = stripsAt(vWp, R, 1.25) * diffuseColor.rgb * ${own.paint ? "0.5" : own.glass ? "0.0" : "0.16"};
          outgoingLight += sharp + broad;
          ${own.glass ? "float spec = max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b); diffuseColor.a = clamp(diffuseColor.a + spec * 0.8 * smoothstep(0.02, 0.5, diffuseColor.a), 0.0, 1.0);" : ""}
          float x = uXray * ${(own.hide ?? 1).toFixed(2)};
          if (x > 0.001) {
            float rim = pow(1.0 - ndv, 2.4); float scan = 0.82 + 0.18 * sin(vCp.y * 260.0 - uTime * 3.0);
            vec3 ghost = vec3(0.13, 0.47, 1.0) * (0.35 + rim * 0.9) * scan;
            outgoingLight = mix(outgoingLight, ghost, x); diffuseColor.a = mix(diffuseColor.a, rim * 0.62 + 0.012, x);
          }
        }
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => `lit-${own.paint ? "p" : ""}${own.glass ? "g" : ""}${own.coat ?? 1}-${own.hide ?? 1}`;
  return mat;
}
