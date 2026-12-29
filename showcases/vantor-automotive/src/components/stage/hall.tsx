"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GROUND } from "@/lib/rig";
import type { Stage } from "./state";

/** The pavilion: seven concrete ribbons with light let into them, and a warm gallery behind. Same shape as in the rendered stills. */
function ribbons() {
  const N = 150, pos: number[] = [], uv: number[] = [], kind: number[] = [], idx: number[] = []; const strips: THREE.Vector3[][] = [];
  const clip = (v: number) => Math.min(1, Math.max(0, v));
  for (let i = 0; i < 7; i++) {
    const z0 = 1.5 + i * 0.62; const at = (t: number) => ({ x: -9.5 + 25 * t, y: 6 + i * 0.62 * 0.8 + 3.4 * Math.sin(t * 2.7 + 0.35 * i + 0.4) - 19.04 * clip(t - 0.55) ** 1.5, l: 1.35 * Math.sin(t * 2.2 + i * 0.28) + 5.2 * clip(0.35 - t) ** 1.4 });
    const line: THREE.Vector3[] = []; const base = pos.length / 3;
    for (let j = 0; j < N; j++) {
      const t = -0.35 + (1.55 * j) / (N - 1), p = at(t), a = at(t + 0.004), b = at(t - 0.004); const dx = a.x - b.x, dy = a.y - b.y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
      // bottom face (2 points), front lip (2 points)
      for (const [w, h, v, k] of [[0, 0, 0, 0], [2.3, 0.05, 1, 0], [0, 0.34, 1, 1], [0, 0, 0, 1]]) { pos.push(p.x + nx * w, z0 + p.l + h, -(p.y + ny * w)); uv.push(t * 25, v); kind.push(k + i * 10); }
      if (i % 2 === 0) line.push(new THREE.Vector3(p.x + nx * 0.2, z0 + p.l - 0.015, -(p.y + ny * 0.2)));
      if (j) { const q = base + (j - 1) * 4, r = base + j * 4; idx.push(q, r, q + 1, r, r + 1, q + 1, q + 2, r + 2, q + 3, r + 2, r + 3, q + 3); }
    }
    if (line.length) strips.push(line);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("kind", new THREE.Float32BufferAttribute(kind, 1)); g.setIndex(idx);
  return { g, strips };
}

const noise = /* glsl */ `float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1,0)), f.x), mix(h2(i + vec2(0,1)), h2(i + vec2(1,1)), f.x), f.y); }`;

export function Hall({ state }: { state: RefObject<Stage> }) {
  const group = useRef<THREE.Group>(null);
  const { g, strips } = useMemo(() => ribbons(), []);
  const on = useMemo(() => ({ value: 0 }), []);
  const concrete = useMemo(() => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uOn: on }, vertexShader: "attribute float kind; varying vec2 vUv; varying float vK; varying vec3 vW; void main(){ vUv = uv; vK = kind; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `varying vec2 vUv; varying float vK; varying vec3 vW; uniform float uOn; ${noise}
    void main(){ float ring = floor(vK / 10. + .01); float lip = step(.5, mod(vK + .25, 10.) - .25); float lamp = 1. - step(.5, mod(ring, 2.));
      float n = vn(vUv * vec2(.9, 3.)) * .5 + vn(vUv * vec2(5., 11.)) * .3 + vn(vUv * vec2(24., 40.)) * .2; vec3 stone = mix(vec3(.020,.024,.031), vec3(.062,.071,.085), n);
      float fall = exp(-abs(vUv.y - .087) * 5.5); vec3 under = stone * (.55 + lamp * fall * 15.) * mix(vec3(.62,.80,1.), vec3(1.), .35); vec3 front = stone * (1.05 + (1. - lamp) * .9 + (1. - vUv.y) * lamp * 1.8) * vec3(.80,.90,1.);
      vec3 c = mix(under, front, lip); float far = smoothstep(30., 9., length(vW - vec3(0., 1., 0.))); gl_FragColor = vec4(c * far * uOn, 1.);
      #include <colorspace_fragment>
    }` }), [on]);
  const lamp = useMemo(() => new THREE.ShaderMaterial({ uniforms: { uOn: on }, vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }", fragmentShader: "varying vec3 vW; uniform float uOn; void main(){ float far = smoothstep(34., 8., length(vW)); gl_FragColor = vec4(vec3(.72,.87,1.) * (far * 1.15 + .1) * uOn, 1.); }" }), [on]);
  const gallery = useMemo(() => new THREE.ShaderMaterial({ uniforms: { uOn: on }, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }", fragmentShader: `varying vec2 vUv; uniform float uOn; ${noise} void main(){ float x = vUv.x * 7.3; float f = fract(x); float bar = smoothstep(.12,.16,f) * smoothstep(.80,.76,f); float lamp = bar * smoothstep(.012,.004,abs(vUv.y - .76)); float wash = exp(-abs(vUv.y - .70) * 3.4) * (.35 + bar * .65) * smoothstep(1., .55, vUv.y); vec3 wall = vec3(.36,.20,.095) * (.75 + .4 * vn(vUv * vec2(60., 9.))); float mull = 1. - smoothstep(.0, .012, abs(fract(vUv.x * 15.) - .5) - .012) ; vec3 c = wall * wash * .95 + vec3(1.,.72,.40) * lamp * 1.7; c *= mix(.12, 1., 1. - mull); c *= smoothstep(0., .12, vUv.x) * smoothstep(1., .82, vUv.x); gl_FragColor = vec4(c * uOn, 1.);
      #include <colorspace_fragment>
    }` }), [on]);
  useEffect(() => () => { g.dispose(); concrete.dispose(); lamp.dispose(); gallery.dispose(); }, [g, concrete, lamp, gallery]);
  useFrame(() => { const v = (state.current?.hall ?? 0) * (state.current?.gain.hall ?? 1); on.value = v; if (group.current) group.current.visible = v > 0.004; });
  return (
    <group ref={group}>
      <mesh geometry={g} material={concrete} frustumCulled={false} />
      {strips.map((p, i) => <mesh key={i} material={lamp} frustumCulled={false}><tubeGeometry args={[new THREE.CatmullRomCurve3(p), 220, 0.021, 5]} /></mesh>)}
      <mesh material={gallery} position={[6.4, GROUND + 1.55, -9.6]}><planeGeometry args={[19, 3.1]} /></mesh>
    </group>
  );
}

/** Reflections: one map taken from inside the pavilion, one from a dark studio. They swap while the lights are down. */
export function Surroundings({ state }: { state: RefObject<Stage> }) {
  const { gl, scene } = useThree();
  const maps = useRef<{ hall: THREE.Texture; studio: THREE.Texture } | null>(null);
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl); const box = (s: THREE.Scene, c: string, k: number, p: [number, number, number], d: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); s.add(m); };
    const sky = (top: string, mid: string, low: string) => { const s = new THREE.Scene(); const geo = new THREE.SphereGeometry(40, 32, 24); const col: number[] = []; const a = new THREE.Color(top), b = new THREE.Color(mid), c = new THREE.Color(low), q = new THREE.Color(); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 40; q.copy(b).lerp(y > 0 ? a : c, Math.min(1, Math.abs(y) * 2.4)); col.push(q.r, q.g, q.b); } geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); s.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }))); return s; };
    const hall = sky("#05080d", "#10192a", "#020305"); const r = ribbons(); hall.add(new THREE.Mesh(r.g, new THREE.MeshBasicMaterial({ color: "#1b222c", side: THREE.DoubleSide }))); r.strips.forEach((p) => hall.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 160, 0.09, 5), new THREE.MeshBasicMaterial({ color: new THREE.Color("#bcdcff").multiplyScalar(9) }))));
    box(hall, "#ffb066", 1.5, [6.4, 1.3, -9.6], [19, 1.6, 0.1]); box(hall, "#cfe0ff", 5, [-2.4, 4.8, 1], [1.2, 0.1, 6.4]); box(hall, "#a8c8ff", 3, [5.8, 2.6, -1.4], [0.1, 1, 5]); box(hall, "#dfeaff", 4.4, [-7, 2.0, 3], [0.1, 1.1, 5.5]); box(hall, "#b9d2ff", 2.2, [-2, 1.6, 9], [6, 0.5, 0.1]);
    const studio = sky("#06080b", "#141a22", "#020304"); box(studio, "#ffffff", 5, [0, 5, 0.2], [1.4, 0.1, 7.5]); box(studio, "#cfe2ff", 2.6, [6.5, 2.2, 0], [0.1, 0.8, 8]); box(studio, "#cfe2ff", 2.6, [-6.5, 2.2, 0], [0.1, 0.8, 8]); box(studio, "#9cc4ff", 1.7, [0, 1.3, 8], [6, 0.5, 0.1]); box(studio, "#9cc4ff", 1.4, [0, 1.5, -8], [6, 0.5, 0.1]);
    const a = pm.fromScene(hall, 0.004, 0.1, 100), b = pm.fromScene(studio, 0.004, 0.1, 100); maps.current = { hall: a.texture, studio: b.texture };
    pm.dispose(); r.g.dispose(); return () => { scene.environment = null; a.dispose(); b.dispose(); };
  }, [gl, scene]);
  useFrame(() => { const s = state.current; if (!s || !maps.current) return; const h = s.hall > s.studio; scene.environment = h ? maps.current.hall : maps.current.studio; scene.environmentIntensity = s.env * (h ? s.hall * s.gain.hall * 1.5 : s.studio * 1.7); });
  return null;
}

/** Lines of light rushing past. Density and length follow the speed. */
export function Streaks({ state, count = 240 }: { state: RefObject<Stage>; count?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const u = useMemo(() => ({ uT: { value: 0 }, uS: { value: 0 } }), []);
  const geo = useMemo(() => { const g = new THREE.InstancedBufferGeometry(); const b = new THREE.BoxGeometry(1, 1, 1); g.index = b.index; g.setAttribute("position", b.attributes.position); const a = new Float32Array(count * 4); const c = new Float32Array(count); let r = 7; const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; };
    for (let i = 0; i < count; i++) { const wall = rnd() < 0.72; const t = 0.06 + rnd() * 0.88, ang = t * Math.PI; if (wall) { a[i * 4] = Math.cos(ang) * 5.4; a[i * 4 + 1] = GROUND + 0.1 + Math.sin(ang) ** 0.8 * 4.4; } else { a[i * 4] = (rnd() < 0.5 ? -1 : 1) * (1.7 + rnd() * 3.4); a[i * 4 + 1] = GROUND + 0.012 + rnd() * 0.02; } a[i * 4 + 2] = rnd(); a[i * 4 + 3] = 0.5 + rnd(); c[i] = rnd(); }
    g.setAttribute("a", new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute("c", new THREE.InstancedBufferAttribute(c, 1)); g.instanceCount = count; return g; }, [count]);
  const mat = useMemo(() => new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: "attribute vec4 a; attribute float c; uniform float uT, uS; varying vec3 vC; varying float vZ; void main(){ float L = 90.; float z = mod(a.z * L - uT * (.7 + a.w * .6), L) - 52.; float len = mix(.2, 13. * a.w, uS); vec3 p = position * vec3(.012 + .010 * a.w, .012 + .010 * a.w, len); p += vec3(a.xy, z); vC = c < .55 ? vec3(.85,.93,1.) : c < .92 ? vec3(.22,.52,1.) : vec3(1.,.2,.1); vZ = z; gl_Position = projectionMatrix * viewMatrix * vec4(p,1.); }", fragmentShader: "varying vec3 vC; varying float vZ; uniform float uS; void main(){ float f = smoothstep(-50., -24., vZ) * smoothstep(34., 12., vZ); gl_FragColor = vec4(vC * f * uS * 1.25, 1.); }" }), [u]);
  useFrame((_, dt) => { const s = state.current?.speed ?? 0; u.uS.value = s; u.uT.value += Math.min(dt, 0.05) * s * 62; if (mesh.current) mesh.current.visible = s > 0.005; });
  return <mesh ref={mesh} geometry={geo} material={mat} frustumCulled={false} />;
}
