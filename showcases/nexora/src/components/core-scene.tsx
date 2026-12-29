"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type CoreState = {
  /** 0 closed, 1 modules pushed outward. */
  open: number;
  /** 0 cube, 1 five separate floors. */
  stack: number;
  /** Floor to highlight, -2 (bottom) to 2 (top), or null. */
  floor: number | null;
};

const vertex = /* glsl */ `
  attribute vec3 aCell; attribute vec3 aSize; attribute vec4 aRnd; attribute float aKind;
  uniform float uOpen, uStack, uTime;
  varying vec3 vP, vN, vV, vCube; flat varying vec4 vR; flat varying float vKind, vFloor;
  mat3 rot(vec3 a, float t){ a = normalize(a); float s = sin(t), c = cos(t), o = 1. - c;
    return mat3(o*a.x*a.x+c, o*a.x*a.y-a.z*s, o*a.z*a.x+a.y*s, o*a.x*a.y+a.z*s, o*a.y*a.y+c, o*a.y*a.z-a.x*s, o*a.z*a.x-a.y*s, o*a.y*a.z+a.x*s, o*a.z*a.z+c); }
  void main(){
    vec3 p = position * aSize, c = aCell; vec3 n = normal;
    if (aKind < .5) {
      vec3 dir = normalize(c + (aRnd.xyz - .5) * .6);
      float o = uOpen * (.55 + aRnd.w * 1.25);
      mat3 r = rot(aRnd.xyz - .5, o * 1.1 * (aRnd.x - .3));
      p = r * p; n = r * n;
      c = c * (1. + uOpen * .16) + dir * o;
      c.y += uStack * aCell.y * 1.25;
      c += dir * .035 * sin(uTime * 1.3 + aRnd.w * 40.) * (1. - uStack);
    } else { c.y += .06 * sin(uTime * .8 + aRnd.w * 30.); }
    vP = position; vCube = (aCell + position) / 2.5; vR = aRnd; vKind = aKind; vFloor = aCell.y;
    vec4 w = modelMatrix * vec4(p + c, 1.);
    vN = normalize(mat3(modelMatrix) * n); vV = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;

const fragment = /* glsl */ `
  precision highp float;
  uniform float uTime, uOpen, uStack, uFloor, uLit;
  varying vec3 vP, vN, vV, vCube; flat varying vec4 vR; flat varying float vKind, vFloor;
  float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main(){
    vec3 blue = vec3(.1, .33, 1.), cyan = vec3(.25, .84, 1.), violet = vec3(.52, .28, 1.);
    vec3 a = abs(vP); vec2 uv; float face;
    if (a.x > a.y && a.x > a.z) { uv = vP.zy; face = 1.; } else if (a.y > a.z) { uv = vP.xz; face = 2.; } else { uv = vP.xy; face = 3.; }
    vec2 q = uv + .5;
    float e = max(abs(uv.x), abs(uv.y));
    // plates and traces on each face
    vec2 g = floor(q * 5.), f = fract(q * 5.);
    float id = h2(g + vR.xy * 37. + face * 11.);
    float plate = h2(floor(q * 2.5) + vR.zw * 19. + face);
    float d = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y));
    float trace = smoothstep(.085, .02, d) * step(.52, id);
    float chip = step(.8, id) * smoothstep(.16, .2, d);
    float pulse = pow(.5 + .5 * sin(uTime * (1.1 + vR.w) + (vCube.x + vCube.y * 1.7 + vCube.z) * 5. + id * 5.), 6.);
    // body: dark coated metal under a cold gradient sky
    vec3 r = reflect(-vV, vN);
    float sky = smoothstep(-.2, .9, r.y), strip = smoothstep(.06, .0, abs(r.x * .7 + r.y * .5 - .42)) + .7 * smoothstep(.05, .0, abs(r.x * .8 - r.y * .3 + .5));
    float fres = pow(1. - max(dot(vN, vV), 0.), 3.);
    vec3 col = mix(vec3(.003, .006, .018), vec3(.010, .020, .060), plate);
    col += sky * vec3(.005, .014, .045) + strip * vec3(.03, .08, .24) + fres * mix(blue, violet, vR.x) * .30;
    col += trace * mix(blue, cyan, vR.y) * (.1 + 1.15 * pulse);
    col += chip * mix(cyan, violet, step(.7, vR.z)) * (.1 + .95 * pulse);
    col += smoothstep(.455, .49, e) * blue * .16;
    if (vKind < .5) {
      // the outer edges of the whole cube carry the brightest line
      vec3 s = abs(vCube); float hi = max(s.x, max(s.y, s.z)), lo = min(s.x, min(s.y, s.z)), mid = s.x + s.y + s.z - hi - lo;
      float rim = smoothstep(.945, .988, mid) * (1. - .75 * uOpen) ;
      col += rim * mix(cyan, violet, .5 + .5 * sin(vCube.x * 2. + vCube.y * 2.4 + uTime * .5)) * 1.5;
      // the seams light up while it opens
      col += (smoothstep(.4, .5, e)) * (uOpen + uStack * .55) * mix(cyan, blue, vR.x) * .5;
      float on = 1. - smoothstep(.0, .6, abs(vFloor - uFloor));
      col = mix(col, col * mix(.32, 1.9, on) + on * cyan * .045, uLit);
    } else {
      float fall = exp(-length(vCube.xz) * .62);
      col = col * fall * 1.7 + smoothstep(.455, .5, e) * step(.5, vP.y + .5) * mix(blue, violet, vR.x * .8) * fall * .55;
    }
    gl_FragColor = vec4(col, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

function Modules({ state }: { state: React.RefObject<CoreState> }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { geo, count } = useMemo(() => {
    const cell: number[] = [], size: number[] = [], rnd: number[] = [], kind: number[] = [];
    let seed = 7;
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) {
      if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) < 2) continue;
      cell.push(x, y, z); size.push(0.965, 0.965, 0.965); rnd.push(r(), r(), r(), r()); kind.push(0);
    }
    // the ground the cube stands on: blocks that fall away from the centre
    for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) {
      const d = Math.hypot(i, j) + (r() - 0.5) * 1.6;
      if (d > 7.6 || r() < 0.1) continue;
      const h = d < 1.4 ? 3.1 : Math.max(0.5, 2.4 - d * 0.32 + (r() - 0.4) * 1.9);
      const s = 0.72 + r() * 0.42;
      cell.push(i * 1.28 + (r() - 0.5) * 0.2, -7.5 + h / 2, j * 1.28 + (r() - 0.5) * 0.2); size.push(s, h, s); rnd.push(r(), r(), r(), r()); kind.push(1);
    }
    const base = new RoundedBoxGeometry(1, 1, 1, 2, 0.045);
    const g = new THREE.InstancedBufferGeometry();
    g.index = base.index; g.setAttribute("position", base.attributes.position); g.setAttribute("normal", base.attributes.normal);
    g.setAttribute("aCell", new THREE.InstancedBufferAttribute(new Float32Array(cell), 3));
    g.setAttribute("aSize", new THREE.InstancedBufferAttribute(new Float32Array(size), 3));
    g.setAttribute("aRnd", new THREE.InstancedBufferAttribute(new Float32Array(rnd), 4));
    g.setAttribute("aKind", new THREE.InstancedBufferAttribute(new Float32Array(kind), 1));
    g.instanceCount = kind.length;
    return { geo: g, count: kind.length };
  }, []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uOpen: { value: 0 }, uStack: { value: 0 }, uFloor: { value: 0 }, uLit: { value: 0 } }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((_, dt) => {
    const u = mat.current?.uniforms, s = state.current;
    if (!u || !s) return;
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 3.4);
    u.uTime.value += Math.min(dt, 0.05);
    u.uOpen.value += (s.open - u.uOpen.value) * k;
    u.uStack.value += (s.stack - u.uStack.value) * k;
    u.uLit.value += ((s.floor === null ? 0 : 1) - u.uLit.value) * k;
    if (s.floor !== null) u.uFloor.value += (s.floor - u.uFloor.value) * k * 1.4;
  });
  return <mesh geometry={geo} frustumCulled={false} key={count}><shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></mesh>;
}

const glowFrag = /* glsl */ `
  uniform float uTime; uniform vec3 uA, uB; uniform float uPower; varying vec2 vUv;
  void main(){ vec2 p = vUv * 2. - 1.; float d = length(p); float g = pow(max(0., 1. - d), uPower); vec3 c = mix(uB, uA, g); gl_FragColor = vec4(c * g, g); }`;
const plainVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;

function Glow({ size, a, b, power = 2.4, position }: { size: number; a: string; b: string; power?: number; position?: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPower: { value: power }, uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) } }), [a, b, power]);
  useFrame(({ camera }) => ref.current?.quaternion.copy(camera.quaternion));
  return <mesh ref={ref} position={position} renderOrder={-1}><planeGeometry args={[size, size]} /><shaderMaterial vertexShader={plainVert} fragmentShader={glowFrag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>;
}

const ringFrag = /* glsl */ `
  uniform float uTime, uOff, uSoft; varying vec2 vUv;
  void main(){ float a = fract(vUv.x + uOff); float run = pow(fract(a - uTime * .09), 5.) + .7 * pow(fract(a * 2. + uTime * .05), 14.);
    vec3 c = mix(vec3(.12, .35, 1.), vec3(.55, .3, 1.), .5 + .5 * sin(a * 6.283)); c = mix(c, vec3(.55, .95, 1.), min(1., run));
    float al = (.22 + 1.3 * run) * uSoft; gl_FragColor = vec4(c * al, al); }`;

function Ring({ radius, tilt, off, speed }: { radius: number; tilt: [number, number, number]; off: number; speed: number }) {
  const g = useRef<THREE.Group>(null);
  const m = useRef<THREE.ShaderMaterial[]>([]);
  const u = useMemo(() => [1, 0.16].map((s) => ({ uTime: { value: 0 }, uOff: { value: off }, uSoft: { value: s } })), [off]);
  useFrame((_, dt) => { if (g.current) g.current.rotation.z += Math.min(dt, 0.05) * speed; m.current.forEach((x) => { if (x) x.uniforms.uTime.value += Math.min(dt, 0.05); }); });
  return (
    <group rotation={tilt}><group ref={g}>
      {[0.022, 0.11].map((t, i) => <mesh key={t}><torusGeometry args={[radius, t, 8, 220]} /><shaderMaterial ref={(x) => { if (x) m.current[i] = x; }} vertexShader={plainVert} fragmentShader={ringFrag} uniforms={u[i]} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}
    </group></group>
  );
}

function Dust() {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    let s = 11; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const p = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i++) { const a = r() * 6.283, q = 3 + r() * 9; p[i * 3] = Math.cos(a) * q; p[i * 3 + 1] = -7 + r() * 15; p[i * 3 + 2] = Math.sin(a) * q; }
    return new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(p, 3));
  }, []);
  useFrame((_, dt) => { if (!ref.current) return; ref.current.rotation.y += dt * 0.02; ref.current.position.y = (ref.current.position.y + dt * 0.12) % 1.4; });
  return <points ref={ref} geometry={geo}><pointsMaterial size={0.045} color="#7fb4ff" transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} /></points>;
}

function Rig({ state, drag, distance, spin }: { state: React.RefObject<CoreState>; drag: React.RefObject<{ x: number; y: number }>; distance: number; spin: boolean }) {
  const g = useRef<THREE.Group>(null);
  const t = useRef(0.62);
  const { size } = useThree();
  useFrame(({ camera, pointer }, dt) => {
    const d = Math.min(dt, 0.05), k = 1 - Math.exp(-d * 2.6);
    if (spin) t.current += d * 0.11;
    const narrow = size.width / size.height < 0.95 ? 1.18 : 1;
    const far = distance * narrow * (1 + (state.current?.open ?? 0) * 0.16 + (state.current?.stack ?? 0) * 0.26);
    const yaw = t.current + drag.current!.x + pointer.x * 0.16, pitch = 0.36 + drag.current!.y - pointer.y * 0.09;
    const to = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch) * far, Math.sin(pitch) * far, Math.cos(yaw) * Math.cos(pitch) * far);
    camera.position.lerp(to, k);
    camera.lookAt(0, -1.35 * (1 - (state.current?.stack ?? 0)), 0);
    if (g.current) g.current.position.y = 0.12 * Math.sin(performance.now() / 1700);
  });
  return (
    <>
      <Glow size={26} a="#2a55ff" b="#3b17a8" power={2.7} position={[0, 0.4, 0]} />
      <group ref={g}><Modules state={state} /><Glow size={5.5} a="#d5f6ff" b="#2f6bff" power={2} /></group>
      <Ring radius={4.9} tilt={[1.22, 0.32, 0]} off={0} speed={0.05} />
      <Ring radius={5.5} tilt={[1.9, -0.55, 0]} off={0.4} speed={-0.035} />
      <Ring radius={4.35} tilt={[0.18, 0.95, 0]} off={0.7} speed={0.06} />
      <Dust />
    </>
  );
}

/** Real-time view of the Nexora core. All geometry and light are generated here; nothing is downloaded. */
export default function CoreScene({ state, distance = 17, spin = true, running, onReady }: { state: React.RefObject<CoreState>; distance?: number; spin?: boolean; running: boolean; onReady?: () => void }) {
  const drag = useRef({ x: 0, y: 0 });
  const last = useRef<{ x: number; y: number } | null>(null);
  return (
    <Canvas
      dpr={[1, 1.75]} frameloop={running ? "always" : "never"} camera={{ fov: 34, near: 0.1, far: 90, position: [9, 7, 13] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} style={{ touchAction: "pan-y" }} aria-hidden="true"
      onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.35; requestAnimationFrame(() => onReady?.()); }}
      onPointerDown={(e) => { last.current = { x: e.clientX, y: e.clientY }; (e.target as Element).setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { if (!last.current) return; drag.current.x -= (e.clientX - last.current.x) * 0.006; drag.current.y = Math.min(0.75, Math.max(-0.3, drag.current.y + (e.clientY - last.current.y) * 0.004)); last.current = { x: e.clientX, y: e.clientY }; }}
      onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}
    >
      <Rig state={state} drag={drag} distance={distance} spin={spin} />
    </Canvas>
  );
}
