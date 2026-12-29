"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { loadModel } from "@showcases/shared/model";
import { cuts } from "@/data/cuts";
import { skull as rings } from "@/data/skull";

const KINDS = ["ball", "ring", "box", "cone"] as const;
type Kind = (typeof KINDS)[number];
type Bit = { p: THREE.Vector3; q: THREE.Quaternion; s: number; c: string };
const COUNT = 140;
const UP = new THREE.Vector3(0, 1, 0);
const HEAD = new THREE.Vector3(0, 0.5, -0.17);

function random(seed: number) { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Distance from the middle of the head to the skin in direction u, blended from the measured table. */
function reach(u: THREE.Vector3) {
  const row = Math.min(12.999, (Math.acos(Math.max(-1, Math.min(1, u.y))) / 2.1) * 13), col = (((Math.atan2(u.x, u.z) / 6.28319) * 24) + 24) % 24;
  const i = Math.floor(row), k = Math.floor(col), f = row - i, g = col - k; const at = (r: number, c: number) => rings[r * 24 + (c % 24)];
  return (at(i, k) * (1 - g) + at(i, k + 1) * g) * (1 - f) + (at(i + 1, k) * (1 - g) + at(i + 1, k + 1) * g) * f;
}

/** Works out where every piece of hair sits for one haircut. Positions follow the measured skull. */
function style(id: string, colors: string[]): Record<Kind, Bit[]> {
  const out: Record<Kind, Bit[]> = { ball: [], ring: [], box: [], cone: [] };
  const r = random(id.length * 77 + id.charCodeAt(1));
  const pick = () => colors[Math.floor(r() * colors.length)];
  const spin = () => new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6));
  const face = (n: THREE.Vector3) => new THREE.Quaternion().setFromUnitVectors(UP, n);
  const skull = (u: THREE.Vector3, lift = 1) => u.clone().multiplyScalar(reach(u) + (lift - 1)).add(HEAD);
  const add = (k: Kind, p: THREE.Vector3, q: THREE.Quaternion, s: number, c = pick()) => { if (out[k].length < COUNT) out[k].push({ p, q, s, c }); };
  const hairy = (u: THREE.Vector3) => !(u.y < -0.05 && !(u.z < -0.35 && u.y > -0.45)) && !(u.z > 0.4 && u.y < 0.3);

  if (id === "curls" || id === "bad") {
    const done: [THREE.Vector3, number][] = [];
    for (let i = 0; i < 16000 && done.length < 210; i++) {
      const u = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); if (u.length() > 1 || u.length() < 0.1) continue; u.normalize(); if (!hairy(u)) continue;
      const size = done.length < 74 ? 0.165 + r() * 0.13 : 0.1 + r() * 0.07; const wild = id === "bad" ? 1.12 + r() * 0.75 : 1 + size * 0.2; const p = skull(u, wild);
      if (done.some(([q, s]) => q.distanceTo(p) < (s + size) * (id === "bad" ? 0.95 : 0.76))) continue;
      done.push([p, size]); const k = r(); const kind: Kind = k < 0.5 ? "ball" : k < 0.72 ? "ring" : k < 0.9 ? "box" : "cone";
      add(kind, p, kind === "cone" ? face(u) : spin(), size);
    }
  } else if (id === "mohawk") {
    for (let i = 0; i < 26; i++) for (let k = -1; k <= 1; k++) {
      const a = -0.42 + (i / 25) * 2.8; const u = new THREE.Vector3(k * 0.13, Math.cos(a - 0.55), -Math.sin(a - 0.55)).normalize(); const tall = 0.2 + 0.15 * Math.sin((i / 25) * Math.PI) + (k ? -0.07 : 0.05);
      add("cone", skull(u, 1 + tall * 0.6), face(u), tall, colors[(i + k + 1) % 3]);
    }
    for (let i = 0; i < 30; i++) { const a = -0.5 + (i / 29) * 2.7; for (const s of [-1, 1]) { const u = new THREE.Vector3(s * 0.3, Math.cos(a - 0.5), -Math.sin(a - 0.5)).normalize(); add("ball", skull(u, 1.02), face(u), 0.055, "#f3f0ea"); } }
  } else if (id === "beehive") {
    const rows = 9;
    for (let j = 0; j < rows; j++) { const t = j / (rows - 1); const rad = 1.0 * Math.sqrt(Math.max(0.02, 1 - t * t * 0.93)) * (1 + 0.05 * Math.sin(t * 5)); const n = Math.max(1, Math.round((rad * 6.28) / 0.38)); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + j * 0.4; const p = new THREE.Vector3(Math.sin(a) * rad * 0.97, 0.78 + t * 1.42, -0.2 + Math.cos(a) * rad * 1.05); if (j < 1 && Math.cos(a) > 0.45) continue; add("ball", p, spin(), 0.235 - t * 0.03, colors[j % 3]); } }
    for (let i = 0; i < 30; i++) { const a = (i / 30) * 6.283; add("box", new THREE.Vector3(Math.sin(a) * 1.13, 1.0 + Math.cos(a) * 0.09, -0.16 + Math.cos(a) * 1.2), face(new THREE.Vector3(Math.sin(a), 0, Math.cos(a))), 0.085, "#2f5bff"); }
    add("ball", new THREE.Vector3(0, 2.36, -0.2), spin(), 0.3, "#2f5bff");
  } else if (id === "spikes") {
    const n = 150; for (let i = 0; i < n; i++) { const y = 1 - (i / n) * 1.35; const a = i * 2.39996; const f = Math.sqrt(Math.max(0, 1 - y * y)); const u = new THREE.Vector3(Math.cos(a) * f, y, Math.sin(a) * f); if (!hairy(u)) continue; const s = 0.23 + r() * 0.2; add("cone", skull(u, 1.0 + s * 0.72), face(u), s, colors[i % colors.length]); }
  } else if (id === "bowl") {
    const rows = 9;
    for (let j = 0; j < rows; j++) { const e = (j / (rows - 0.6)) * 1.78; const n = Math.max(1, Math.round(Math.sin(e) * 25)); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + (j % 2) * 0.12; const u = new THREE.Vector3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)); const p = skull(u, 1.05); if (u.z > 0.25 && p.y < 0.9) continue; if (p.y < 0.4) continue; add("box", p, new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(u, new THREE.Vector3(), UP)), 0.18, colors[(j + (i % 9 === 0 ? 3 : 0)) % 4]); } }
  }
  return out;
}

function Hair({ cut }: { cut: number }) {
  const refs = useRef<Record<string, THREE.InstancedMesh | null>>({});
  const geo = useMemo(() => ({ ball: new THREE.SphereGeometry(1, 28, 20), ring: new THREE.TorusGeometry(0.74, 0.34, 14, 28), box: new RoundedBoxGeometry(1.5, 1.5, 1.5, 4, 0.32), cone: new THREE.ConeGeometry(0.42, 2.1, 20) }), []);
  const looks = useMemo(() => cuts.map((c) => style(c.id, c.colors)), []);
  const live = useRef<Record<string, { p: THREE.Vector3; q: THREE.Quaternion; s: number; v: number; vs: number }[]>>({});
  const born = useRef(0);
  const { invalidate } = useThree();
  useEffect(() => {
    for (const k of KINDS) { const m = refs.current[k]; if (!m) continue; looks[cut][k].forEach((b, i) => m.setColorAt(i, new THREE.Color(b.c))); if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    born.current = 0; invalidate();
  }, [cut, looks, invalidate]);
  const m4 = useMemo(() => new THREE.Matrix4(), []), sc = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const step = Math.min(dt, 0.05); born.current += step;
    for (const k of KINDS) {
      const m = refs.current[k]; if (!m) continue;
      const list = (live.current[k] ??= Array.from({ length: COUNT }, (_, i) => ({ p: new THREE.Vector3(((i * 37) % 11) - 5, 4 + (i % 5), ((i * 17) % 7) - 3), q: new THREE.Quaternion(), s: 0, v: 0, vs: 0 })));
      for (let i = 0; i < COUNT; i++) {
        const now = list[i], goal = looks[cut][k][i]; const go = born.current > (i % 26) * 0.018;
        if (go) {
          const e = 1 - Math.exp(-step * 7.5); if (goal) { now.p.lerp(goal.p, e); now.q.slerp(goal.q, e); }
          now.vs += ((goal ? goal.s : 0) - now.s) * 190 * step; now.vs *= Math.exp(-step * 15); now.s = Math.max(0, now.s + now.vs * step);
        }
        m.setMatrixAt(i, m4.compose(now.p, now.q, sc.setScalar(now.s)));
      }
      m.instanceMatrix.needsUpdate = true;
    }
  });
  return <>{KINDS.map((k) => <instancedMesh key={k} ref={(m) => { refs.current[k] = m; }} args={[geo[k], undefined, COUNT]} castShadow receiveShadow frustumCulled={false}><meshPhysicalMaterial roughness={0.34} clearcoat={0.7} clearcoatRoughness={0.25} /></instancedMesh>)}</>;
}

function Head({ onReady }: { onReady?: () => void }) {
  const [parts, setParts] = useState<{ head: THREE.BufferGeometry; rest: { g: THREE.BufferGeometry; m: THREE.Matrix4; arm: boolean }[] } | null>(null);
  useEffect(() => {
    let on = true;
    loadModel("/models/bust.glb").then((buf) => new GLTFLoader().parseAsync(buf, "")).then((g) => {
      if (!on) return; const rest: { g: THREE.BufferGeometry; m: THREE.Matrix4; arm: boolean }[] = []; let head: THREE.BufferGeometry | null = null;
      g.scene.updateMatrixWorld(true);
      g.scene.traverse((o) => { if (!(o instanceof THREE.Mesh)) return; if (o.name === "bust") head = o.geometry; else rest.push({ g: o.geometry, m: o.matrixWorld.clone(), arm: o.name.startsWith("cbox") }); });
      if (head) setParts({ head, rest }); onReady?.();
    }).catch(() => onReady?.());
    return () => { on = false; };
  }, [onReady]);
  if (!parts) return null;
  return (
    <>
      <mesh geometry={parts.head} castShadow receiveShadow><meshStandardMaterial color="#f4f1ec" roughness={0.66} vertexColors /></mesh>
      {parts.rest.map((r, i) => <mesh key={i} geometry={r.g} matrixAutoUpdate={false} matrix={r.m} castShadow><meshPhysicalMaterial color={r.arm ? "#2c0b86" : "#4a16d8"} roughness={0.07} metalness={0.15} clearcoat={1} clearcoatRoughness={0.03} envMapIntensity={1.5} /></mesh>)}
    </>
  );
}

function Rig({ children, turn, tilt }: { children: React.ReactNode; turn: RefObject<{ x: number; v: number; held: boolean }>; tilt: RefObject<{ x: number; y: number }> }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }, dt) => {
    const t = turn.current, k = tilt.current; if (!g.current || !t || !k) return;
    if (!t.held) { t.v *= Math.exp(-dt * 2.2); t.x += t.v * dt; t.x += (Math.round(t.x / 6.2832) * 6.2832 - t.x) * (1 - Math.exp(-dt * 1.1)); }
    const goalY = 0.33 + t.x + k.x * 0.32 + Math.sin(clock.elapsedTime * 0.5) * 0.04, goalX = 0.02 + k.y * 0.13;
    const e = 1 - Math.exp(-dt * 8); g.current.rotation.y += (goalY - g.current.rotation.y) * e; g.current.rotation.x += (goalX - g.current.rotation.x) * e;
    g.current.position.y = -0.4 + Math.sin(clock.elapsedTime * 0.9) * 0.035;
  });
  return <group ref={g} rotation={[0, -2.4, 0]}>{children}</group>;
}

export default function BustScene({ cut, turn, tilt, running, onReady }: { cut: number; turn: RefObject<{ x: number; v: number; held: boolean }>; tilt: RefObject<{ x: number; y: number }>; running: boolean; onReady?: () => void }) {
  return (
    <Canvas shadows dpr={[1, 1.75]} frameloop={running ? "always" : "never"} camera={{ position: [0, 0.18, 8.6], fov: 32 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <ambientLight intensity={0.28} color="#cfc8ff" />
      <directionalLight position={[-3.4, 4.6, 5]} intensity={2.5} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0022} shadow-normalBias={0.045} shadow-camera-left={-2.6} shadow-camera-right={2.6} shadow-camera-top={3.2} shadow-camera-bottom={-3} shadow-radius={5} />
      <directionalLight position={[5, 1.2, 1.2]} intensity={3.4} color="#7a3bff" />
      <directionalLight position={[-4.5, 0.4, -2.4]} intensity={3} color="#b9ff2c" />
      <Rig turn={turn} tilt={tilt}><Head onReady={onReady} /><Hair cut={cut} /></Rig>
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#1b1530"]} />
        <Lightformer form="rect" intensity={3.2} position={[-3, 3, 4]} scale={[3, 2.4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.9} color="#ff9ad0" position={[4, 0.6, 3]} scale={[0.6, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.5} color="#8f5bff" position={[5, 1, -1]} scale={[4, 4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.4} color="#b9ff2c" position={[-5, -1, -1]} scale={[4, 3, 1]} target={[0, 0, 0]} />
      </Environment>
    </Canvas>
  );
}
