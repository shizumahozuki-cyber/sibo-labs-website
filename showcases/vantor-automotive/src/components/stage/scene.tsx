"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { asset } from "@showcases/shared/asset";
import type { Build } from "@/data/cars";
import { getRig, GROUND, pose, type Rig } from "@/lib/rig";
import { light } from "@/lib/shade";
import { Hall, Streaks, Surroundings } from "./hall";
import type { Stage } from "./state";

type Props = { state: RefObject<Stage>; build: Build; wing: boolean; lean?: boolean; running: boolean; onProgress?: (n: number) => void; onReady?: () => void; onError?: () => void; onPace?: (ms: number) => void };

function Car({ state, build, wing, onProgress, onReady, onError }: Omit<Props, "running" | "lean" | "onPace">) {
  const [rig, setRig] = useState<Rig | null>(null);
  const turn = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const first = useRef(true);
  const { camera, scene } = useThree();
  const calls = useRef({ onProgress, onReady, onError });
  useEffect(() => { calls.current = { onProgress, onReady, onError }; });
  useEffect(() => { let on = true; getRig((n) => on && calls.current.onProgress?.(n)).then((r) => { if (on) setRig(r); }, () => { if (on) calls.current.onError?.(); }); return () => { on = false; }; }, []);
  useEffect(() => { if (!rig) return; rig.dress(build, wing, first.current); first.current = false; }, [rig, build, wing]);
  useEffect(() => { if (rig) { const id = setTimeout(() => calls.current.onReady?.(), 60); return () => clearTimeout(id); } }, [rig]);
  const dir = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }, delta) => {
    const s = state.current, g = turn.current; if (!s || !g || !rig) return; const dt = Math.min(delta, 0.05);
    if (!s.drag.held) { s.drag.v *= Math.exp(-dt * 2.4); s.drag.x += s.drag.v * dt; if (s.drag.on) s.drag.x += s.idle * dt; else { const home = Math.round(s.drag.x / 6.28319) * 6.28319; s.drag.x += (home - s.drag.x) * (1 - Math.exp(-dt * 5)); } }
    g.rotation.y = s.yaw + s.drag.x; g.position.y = s.speed ? Math.sin(clock.elapsedTime * 31) * 0.0011 * s.speed : 0; g.updateMatrixWorld();
    spin.current += dt * s.speed * 46; dir.copy(camera.position).normalize(); const f = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion);
    pose(rig, { doors: s.doors, head: s.head * s.gain.head, tail: s.tail * s.gain.head, draw: s.draw, xray: s.xray, spin: spin.current, steer: s.steer, t: clock.elapsedTime, view: dir.dot(f) * 1.15, glass: s.glass }); rig.ease(dt);
    rig.boost.forEach(({ m, k }) => { m.envMap = scene.environment; m.envMapIntensity = k * scene.environmentIntensity; });
    light.uCarInv.value.copy(g.matrixWorld).invert();
    const A = light.uStripA.value, B = light.uStripB.value, k = s.studio;
    A[0].set(0, 3.7, -0.1, 1.5 * k); B[0].set(0.22, 3.2, 0.16, 0.05); A[1].set(-4.1, 2.5, 0, 0.95 * k); B[1].set(0.12, 3.6, 0.12, 0.5); A[2].set(4.1, 2.5, 0, 0.95 * k); B[2].set(0.12, 3.6, 0.12, 0.5);
    A[3].set(0, 2.9, s.sweep, 3.2 * s.sweepOn); B[3].set(3.4, 0.16, 0.26, 0.25);
    if (s.speed > 0.01) { const z = ((clock.elapsedTime * 21) % 14) - 7; A[3].set(0, 3.4, -z, 1.7 * s.speed); B[3].set(3, 0.1, 0.3, 0.5); }
  });
  return <group ref={turn}>{rig && <primitive object={rig.root} />}<Shadow /><Contact /></group>;
}

function Shadow() {
  const map = useLoader(THREE.TextureLoader, asset("/images/ground.webp"));
  return <mesh rotation={[-Math.PI / 2, 0, Math.PI]} position={[0, GROUND + 0.004, 0.24]} renderOrder={1}><planeGeometry args={[3.36, 6]} /><meshBasicMaterial map={map} transparent depthWrite={false} color="#000" opacity={0.92} /></mesh>;
}

/** Darkest where rubber meets the floor. */
function Contact() {
  const mat = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }", fragmentShader: "varying vec2 v; void main(){ float a = smoothstep(1., .15, length(v * vec2(1., 1.))); gl_FragColor = vec4(0., 0., 0., a); }" }), []);
  return <>{[[0.98, 1.485], [-0.98, 1.485], [0.98, -1.314], [-0.98, -1.314]].map(([x, z], i) => <mesh key={i} material={mat} rotation={[-Math.PI / 2, 0, 0]} position={[x, GROUND + 0.006, z]} renderOrder={2}><planeGeometry args={[0.52, 0.72]} /></mesh>)}</>;
}

/**
 * Wet stone. The scene is drawn once more from below, then this shader smears that picture downwards,
 * more where the stone is rough and less where water stands. Studio light and headlight beams are painted on top.
 */
function Floor({ lean, state }: { lean?: boolean; state: RefObject<Stage> }) {
  const { size } = useThree();
  const u = useMemo(() => ({ uK: { value: 0 }, uH: { value: 0 }, uY: { value: 0 }, uWarm: { value: 0 }, uFlow: { value: 0 } }), []);
  const floor = useMemo(() => {
    const shader = {
      name: "WetFloor", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
      vertexShader: "uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv = textureMatrix * vec4(position, 1.); vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: /* glsl */ `uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vW; uniform float uK, uH, uY, uWarm, uFlow;
        float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1,0)), f.x), mix(h2(i + vec2(0,1)), h2(i + vec2(1,1)), f.x), f.y); }
        float beam(vec2 p, float x0){ float d = p.y - 2.3; if (d < 0.) return 0.; float w = .16 + d * .20; float x = (p.x - x0 - d * .10 * sign(x0)) / w; return exp(-x * x) * smoothstep(0., .7, d) * exp(-d * .36); }
        void main(){
          vec2 uv = vUv.xy / vUv.w; vec3 V = cameraPosition - vW; float dist = length(V); V /= dist;
          vec2 ground = vW.xz + vec2(0., uFlow);
          float wet = smoothstep(.34, .72, vn(ground * vec2(.55, .4)) * .62 + vn(ground * 2.3) * .26 + vn(ground * 7.) * .12);
          float grain = vn(ground * 26.) * .5 + vn(ground * 61.) * .5;
          float smear = mix(.030, .0065, wet) * (.45 + 2.6 / (1.5 + dist * .35));
          float lod = mix(3.4, 1.1, wet); float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.283; vec3 sum = vec3(0.); float all = 0.;
          for (int i = 0; i < ${lean ? 6 : 14}; i++) { float f = (float(i) + .5) / ${lean ? "6." : "14."}; float a = turn + float(i) * 2.39996; vec2 o = vec2(cos(a) * .55, sin(a) * 1.7) * sqrt(f) * smear; vec3 c = textureLod(tDiffuse, uv + o + (grain - .5) * .003, lod).rgb; c = min(c, vec3(3.)); float w = 1. - f * .55; sum += c * w; all += w; }
          float fres = .055 + .80 * pow(1. - clamp(V.y, 0., 1.), 4.2); vec3 c = sum / all * fres * mix(.62, 1.05, wet);
          vec3 stone = vec3(.0042, .005, .0064) * (.55 + grain * .8); float r = length(vW.xz * vec2(1., .74));
          c += stone * (uWarm * 1.3 + uK * 5.2 * exp(-r * r * .075));
          float s = sin(uY), k = cos(uY); vec2 p = vec2(vW.x * k - vW.z * s, vW.x * s + vW.z * k);
          c += vec3(.72, .86, 1.) * (beam(p, .62) + beam(p, -.62)) * uH * (.05 + grain * .09);
          c *= smoothstep(30., 9., length(vW.xz)); gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    };
    const r = new Reflector(new THREE.PlaneGeometry(70, 70), { textureWidth: 512, textureHeight: 512, multisample: lean ? 0 : 4, clipBias: 0.001, shader }); const tex = r.getRenderTarget().texture; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; r.rotation.x = -Math.PI / 2; r.position.y = GROUND; Object.assign((r.material as THREE.ShaderMaterial).uniforms, u); return r;
  }, [lean, u]);
  useEffect(() => { const k = (lean ? 0.5 : 0.8) * Math.min(1.5, window.devicePixelRatio || 1); floor.getRenderTarget().setSize(Math.round(size.width * k), Math.round(size.height * k)); }, [floor, size, lean]);
  useEffect(() => () => floor.dispose(), [floor]);
  useFrame((_, dt) => { const s = state.current; if (!s) return; u.uK.value = s.studio * s.env; u.uWarm.value = s.hall * s.gain.hall; u.uH.value = s.head * s.gain.head * Math.max(s.hall, s.speed, s.studio * 0.5) * (1 - s.xray); u.uY.value = s.yaw + s.drag.x; u.uFlow.value = (u.uFlow.value - Math.min(dt, 0.05) * s.speed * 24) % 400; });
  return <primitive object={floor} />;
}

function Camera({ state }: { state: RefObject<Stage> }) {
  const { camera, size } = useThree();
  const now = useRef<number[] | null>(null);
  useFrame((_, delta) => {
    const s = state.current; if (!s || !(camera instanceof THREE.PerspectiveCamera)) return; const c = s.cam; const goal = [c.x, c.y, c.z, c.tx, c.ty, c.tz, c.fov, s.shift.x, s.shift.y];
    const e = now.current ? 1 - Math.exp(-Math.min(delta, 0.05) * 9) : 1; now.current = goal.map((g, i) => (now.current?.[i] ?? g) + (g - (now.current?.[i] ?? g)) * e); const n = now.current;
    const aspect = size.width / size.height, tall = aspect < 1; const slim = Math.max(1, ((tall ? 0.58 : 0.74) * 1.7778) / aspect);
    camera.position.set(n[0], n[1], n[2]); camera.fov = (Math.atan(Math.tan((n[6] * Math.PI) / 360) * slim) * 360) / Math.PI; camera.lookAt(n[3], n[4], n[5]);
    // On a phone the car moves to the middle, and up when words sit below it
    const sx = tall ? n[7] * 0.12 : n[7], sy = tall ? n[8] * 0.3 - s.lift : n[8]; camera.setViewOffset(size.width, size.height, -sx * size.width, -sy * size.height, size.width, size.height); camera.updateProjectionMatrix();
  });
  return null;
}

/** Reports the average time per frame once, after the shaders have settled. */
function Pace({ onPace }: { onPace: (ms: number) => void }) {
  const log = useRef({ n: 0, sum: 0, last: 0, told: false });
  useFrame(() => {
    const l = log.current, now = performance.now(), d = now - l.last; l.last = now; l.n++; if (l.told || l.n < 9) return;
    if (d > 2500) { l.n = 4; l.sum = 0; return; } // the tab was away
    l.sum += d; const count = l.n - 8; if (count >= 40 || (count >= 4 && l.sum > 2400)) { l.told = true; onPace(l.sum / count); }
  });
  return null;
}

export default function Scene(p: Props) {
  return (
    <Canvas dpr={p.lean ? [1, 1.5] : [1, 1.75]} frameloop={p.running ? "always" : "never"} camera={{ position: [-4.35, 0.62, 6.35], fov: 31, near: 0.1, far: 90 }} gl={{ antialias: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }} onCreated={({ gl }) => gl.setClearColor("#000000", 1)}>
      <Camera state={p.state} />
      <Surroundings state={p.state} />
      <Hall state={p.state} />
      <Streaks state={p.state} count={p.lean ? 130 : 260} />
      <Suspense fallback={null}><Car state={p.state} build={p.build} wing={p.wing} onProgress={p.onProgress} onReady={p.onReady} onError={p.onError} /></Suspense>
      <Floor lean={p.lean} state={p.state} />
      {p.onPace && <Pace key={String(p.lean)} onPace={p.onPace} />}
    </Canvas>
  );
}
