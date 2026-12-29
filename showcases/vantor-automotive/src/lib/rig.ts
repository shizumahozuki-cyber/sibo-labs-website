import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { loadModel } from "@showcases/shared/model";
import { cabins, paints, wheels, type Build } from "@/data/cars";
import { lit, light } from "./shade";

export const GROUND = 0;
const FRONT = 1.485, REAR = -1.314, AXLE = 0.384;

export type Rig = {
  root: THREE.Group; doors: THREE.Group[]; spin: THREE.Group[]; steer: { g: THREE.Group; rest: number }[]; wing: THREE.Group; power: THREE.Group; cells: THREE.InstancedMesh;
  body: THREE.Material[]; tail: THREE.ShaderMaterial; head: THREE.MeshBasicMaterial; brake: THREE.MeshBasicMaterial; halo: THREE.SpriteMaterial[];
  paint: { value: THREE.Color }; flake: { value: THREE.Color }; cabin: THREE.Color[]; rims: THREE.Color[]; caliper: THREE.Color; boost: { m: THREE.MeshStandardMaterial; k: number }[]; glass: THREE.MeshStandardMaterial | null; lamp: THREE.PointLight; dress(b: Build, wing: boolean, now?: boolean): void; ease(dt: number): void;
};

let waiting: Promise<Rig> | null = null;
/** Loads the car once per visit. Later canvases reuse the same rig. */
export function getRig(onProgress?: (n: number) => void): Promise<Rig> {
  if (!waiting) { waiting = make(onProgress); waiting.catch(() => { waiting = null; }); }
  return waiting;
}

function soft(size = 128, power = 2.2) {
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d"); if (!g) return new THREE.Texture();
  const d = g.createImageData(size, size); for (let i = 0; i < size * size; i++) { const x = ((i % size) + 0.5) / size * 2 - 1, y = (Math.floor(i / size) + 0.5) / size * 2 - 1; const v = Math.max(0, 1 - Math.hypot(x, y)) ** power; d.data.set([255, 255, 255, v * 255], i * 4); }
  g.putImageData(d, 0, 0); return new THREE.CanvasTexture(c);
}

/** Wing section as a closed outline, camber downwards: [distance behind the car's centre, height]. */
function blade(chord = 0.39, thick = 0.12, pitch = 0.14, n = 18) {
  const top: number[][] = [], under: number[][] = [];
  for (let i = 0; i < n; i++) { const s = (1 - Math.cos((i / (n - 1)) * Math.PI)) / 2, h = 5 * thick * (0.2969 * Math.sqrt(s) - 0.126 * s - 0.3516 * s ** 2 + 0.2843 * s ** 3 - 0.1036 * s ** 4), c = -0.1 * s * (1 - s); top.push([s, c + h]); if (i && i < n - 1) under.unshift([s, c - h]); }
  return [...top, ...under].map(([b, y]) => [1.555 + chord * (b * Math.cos(pitch) - y * Math.sin(pitch)), 1.095 + chord * (b * Math.sin(pitch) + y * Math.cos(pitch))]);
}

async function make(onProgress?: (n: number) => void): Promise<Rig> {
  const buf = await loadModel("/models/vantor.glb", onProgress);
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const scene = (await loader.parseAsync(buf, "")).scene;
  const root = new THREE.Group(); root.add(scene); root.updateMatrixWorld(true);
  const at = (n: string) => scene.getObjectByName(n) as THREE.Object3D;

  const paint = { value: new THREE.Color(paints[0].base) }, flake = { value: new THREE.Color(paints[0].flake) };
  const body: THREE.Material[] = []; const cabin: THREE.Color[] = []; const rims: THREE.Color[] = []; const caliper = new THREE.Color(wheels[0].caliper);
  const made = new Map<string, THREE.Material>(); const boost: Rig["boost"] = [];
  const head = new THREE.MeshBasicMaterial({ color: "#eaf3ff", toneMapped: false }), brake = new THREE.MeshBasicMaterial({ color: "#ff2415", toneMapped: false });
  const dress1 = (o: THREE.MeshStandardMaterial): THREE.Material => {
    const old = made.get(o.name || "trim"); if (old) return old;
    const name = o.name; let m: THREE.Material = o;
    const shell = <T extends THREE.MeshStandardMaterial>(x: T) => { body.push(x); return x; };
    if (name.startsWith("Paint 1")) m = shell(lit(new THREE.MeshPhysicalMaterial({ metalness: 0.72, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.03, aoMap: o.aoMap, envMapIntensity: 1.35 }), { paint, flake, coat: 2.6 }));
    else if (name.startsWith("Paint 2")) m = shell(lit(new THREE.MeshPhysicalMaterial({ color: "#050607", metalness: 0.1, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.04, aoMap: o.aoMap }), { coat: 2.2 }));
    else if (name === "Glass") m = shell(lit(new THREE.MeshStandardMaterial({ color: "#04070a", metalness: 0, roughness: 0.02, transparent: true, opacity: 0.55, depthWrite: false, envMapIntensity: 1.3 }), { glass: true, coat: 2.4 }));
    else if (name === "" || name === "Mechanical") { o.color.setScalar(0.006); m = shell(lit(o, { coat: 0.5, hide: 1 })); }
    else if (name === "Mirror") m = shell(lit(o, { coat: 2 }));
    else if (name === "Headlight") m = head;
    else if (name === "Brakelight") m = brake;
    else if (name === "Rim2") { o.color = new THREE.Color(wheels[0].rim); o.roughness = 0.24; o.metalness = 1; boost.push({ m: o, k: 2.4 }); o.emissive.set(0); rims.push(o.color); m = lit(o, { coat: 1.6, hide: 0.72 }); }
    else if (name === "Rim1") { o.color.set("#15181c"); o.metalness = 0.8; o.roughness = 0.34; boost.push({ m: o, k: 2.2 }); o.emissive.set(0); m = lit(o, { coat: 1.5, hide: 0.72 }); }
    else if (name === "Brake") { o.color = caliper; o.emissive.set(0); o.metalness = 0.2; m = lit(o, { coat: 1, hide: 0.4 }); }
    else if (name.startsWith("Interior 3")) { o.color = new THREE.Color(cabins[0].color); o.roughness = 0.55; cabin.push(o.color); m = shell(lit(o, { coat: 0.5 })); }
    else if (name === "Signallight") { o.emissive.set("#140800"); o.emissiveIntensity = 1; m = lit(o, { coat: 1 }); }
    else if (name === "Dashboard") { o.emissive.set("#cfe6ff"); o.emissiveIntensity = 2.6; }
    else { if (name.startsWith("Interior")) o.color.setScalar(0.012); m = name.startsWith("Tire") || name === "Disc" ? lit(o, { coat: 0.6, hide: 0.7 }) : shell(lit(o, { coat: 0.6 })); }
    if (m instanceof THREE.MeshStandardMaterial) m.aoMapIntensity = 1;
    made.set(name || "trim", m); return m;
  };
  scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.material = dress1(o.material as THREE.MeshStandardMaterial); o.frustumCulled = false; } });

  // Doors swing up around a hinge at their front lower edge
  const doors = ([["BodyDoorLColor1", 1], ["BodyDoorRColor1", -1]] as const).map(([n, side]) => { const g = new THREE.Group(); g.position.set(side * 1.02, 0.6, 0.98); g.userData.side = side; root.add(g); g.updateMatrixWorld(true); g.attach(at(n)); return g; });

  // Wheels: one group steers, one spins. The model stands with its front wheels turned, so measure that first.
  const axle = new THREE.Vector3(); const spin: THREE.Group[] = []; const steer: Rig["steer"] = []; const q = new THREE.Quaternion(), q2 = new THREE.Quaternion();
  for (const [n, side, z] of [["WheelFrontL", 1, FRONT], ["WheelFrontR", -1, FRONT], ["WheelRearL", 1, REAR], ["WheelRearR", -1, REAR]] as const) {
    const wheel = at(n); const parts = [...wheel.children]; const rim = parts.find((p) => p.name.includes("Rim")); const twin = at(n.replace("Front", "Rear") + "Rim");
    let rest = 0; if (rim && twin && z === FRONT) { twin.getWorldQuaternion(q); axle.set(1, 0, 0).applyQuaternion(q.invert()); rim.getWorldQuaternion(q2); axle.applyQuaternion(q2); rest = Math.atan2(-axle.z, axle.x); }
    const turn = new THREE.Group(), roll = new THREE.Group(); turn.position.set(side * 0.978, AXLE, z); turn.rotation.y = rest; turn.add(roll); root.add(turn); turn.updateMatrixWorld(true);
    parts.forEach((p) => (p.name.includes("Pad") ? turn : roll).attach(p)); spin.push(roll); if (z === FRONT) steer.push({ g: turn, rest });
  }

  // The rear light: one line from side to side, drawn from the middle outwards
  const tailZ = [-1.59, -1.588, -1.587, -1.587, -1.588, -1.597, -1.605, -1.607, -1.623, -1.638, -1.653, -1.667, -1.681, -1.694, -1.71, -1.711, -1.711, -1.712, -1.712, -1.712, -1.713, -1.712, -1.712, -1.712, -1.711, -1.711, -1.71, -1.694, -1.681, -1.667, -1.653, -1.638, -1.623, -1.607, -1.605, -1.597, -1.588, -1.587, -1.587, -1.588, -1.59];
  const tail = new THREE.ShaderMaterial({ uniforms: { uDraw: { value: 1 }, uOn: { value: 1 } }, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }", fragmentShader: "varying vec2 vUv; uniform float uDraw, uOn; void main(){ float d = abs(vUv.x - .5) * 2.; if (d > uDraw) discard; float tip = smoothstep(.12, 0., uDraw - d) * step(uDraw, .995); gl_FragColor = vec4(mix(vec3(.05,.0,.0), mix(vec3(1.,.10,.05), vec3(1.,.8,.7), tip), uOn), 1.); }" });
  root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailZ.map((z, i) => new THREE.Vector3(-0.63 + (i * 1.26) / 40, 0.955, z - 0.004))), 80, 0.0068, 6), tail));

  // Halos stand in for lens bloom
  const glow = soft(); const halo: THREE.SpriteMaterial[] = [];
  const flare = (x: number, y: number, z: number, w: number, h: number, c: string) => { const m = new THREE.SpriteMaterial({ map: glow, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false, depthTest: false }); const s = new THREE.Sprite(m); s.renderOrder = 9; s.position.set(x, y, z); s.scale.set(w, h, 1); root.add(s); halo.push(m); return s; };
  for (const x of [-0.62, 0.62]) { flare(x, 0.655, 2.3, 1.5, 0.42, "#8fc1ff"); flare(x, 0.655, 2.31, 0.62, 0.17, "#ffffff"); }
  flare(0, 0.955, -1.8, 2.5, 0.42, "#ff2a14"); flare(-0.56, 0.955, -1.68, 0.6, 0.24, "#ff3a20"); flare(0.56, 0.955, -1.68, 0.6, 0.24, "#ff3a20");

  // Track parts for the R edition: a profiled wing between painted end plates. tools/blender/vantor.py renders the same shapes.
  const wing = new THREE.Group(); wing.visible = false; root.add(wing);
  const carbon = lit(new THREE.MeshPhysicalMaterial({ color: "#0d1014", roughness: 0.3, metalness: 0.2, clearcoat: 1 }), { coat: 2 }); const plates = lit(new THREE.MeshPhysicalMaterial({ metalness: 0.72, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.35 }), { paint, flake, coat: 2.6 }); body.push(carbon, plates);
  const across = (pts: number[][], x: number, w: number, m: THREE.Material, r = 0.003) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([b, y]) => new THREE.Vector2(b, y))), { depth: w - 2 * r, steps: 1, curveSegments: 1, bevelEnabled: r > 0, bevelSize: r, bevelThickness: r, bevelSegments: 2 }); g.translate(0, 0, r - w / 2); g.rotateY(Math.PI / 2); g.translate(x, 0, 0); wing.add(new THREE.Mesh(toCreasedNormals(g, 0.7), m)); };
  const slab = (w: number, h: number, d: number, x: number, y: number, z: number, r = 0.004) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), carbon); m.position.set(x, y, z); wing.add(m); };
  across(blade(), 0, 1.8, carbon, 0);
  for (const s of [-1, 1]) { across([[1.455, 1.06], [1.5, 1.15], [1.6, 1.19], [1.99, 1.235], [2.04, 1.215], [2.03, 1.07], [1.93, 0.985], [1.6, 0.985]], s * 0.905, 0.02, plates); across([[1.48, 0.84], [1.63, 0.84], [1.8, 1.11], [1.7, 1.11]], s * 0.44, 0.026, carbon); }
  // The splitter follows the front edge of the car: [distance from the middle, how far forward]
  const nose = [[0, 2.4], [0.3, 2.392], [0.5, 2.375], [0.6, 2.352], [0.7, 2.318], [0.8, 2.262], [0.9, 2.18], [1, 2.04]].map(([x, z]) => new THREE.Vector2(x, z + 0.05));
  const lip = new THREE.ExtrudeGeometry(new THREE.Shape([...nose, new THREE.Vector2(0.97, 1.94), new THREE.Vector2(-0.97, 1.94), ...nose.slice(1).reverse().map((v) => new THREE.Vector2(-v.x, v.y))]), { depth: 0.014, steps: 1, bevelEnabled: false }); lip.rotateX(Math.PI / 2); lip.translate(0, 0.102, 0); wing.add(new THREE.Mesh(toCreasedNormals(lip, 0.7), carbon));
  for (let i = 0; i < 7; i++) slab(0.016, 0.1, 0.3, -0.6 + i * 0.2, 0.14, -1.81);

  // What the x-ray shows: battery, motors, cables
  const lamp = new THREE.PointLight("#ffe6cc", 0, 2.6, 1.6); lamp.position.set(0, 1.02, -0.15); root.add(lamp);
  const power = new THREE.Group(); const N = 32; const cellMat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, toneMapped: false }); const cells = new THREE.InstancedMesh(new RoundedBoxGeometry(0.236, 0.075, 0.19, 2, 0.02), cellMat, N);
  const m4 = new THREE.Matrix4(); for (let i = 0; i < N; i++) { m4.makeTranslation(-0.43 + (i % 4) * 0.287, 0.15, 0.95 - Math.floor(i / 4) * 0.24); cells.setMatrixAt(i, m4); cells.setColorAt(i, new THREE.Color("#0b2c55")); } power.add(cells);
  const shellMat = new THREE.MeshBasicMaterial({ color: "#4fa8ff", wireframe: false, transparent: true, opacity: 0, toneMapped: false }); const motorMat = new THREE.MeshBasicMaterial({ color: "#ff9d4d", transparent: true, opacity: 0, toneMapped: false });
  const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.24, 0.15, 2.05)), new THREE.LineBasicMaterial({ color: "#7cc0ff", transparent: true, opacity: 0, toneMapped: false })); frame.position.set(0, 0.15, 0.11); power.add(frame);
  const motor = (x: number, z: number, r: number, l: number) => { for (let i = 0; i < 7; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 40), motorMat); t.rotation.y = Math.PI / 2; t.position.set(x - l / 2 + (i * l) / 6, AXLE, z); power.add(t); } };
  motor(0, FRONT, 0.14, 0.42); motor(-0.27, REAR, 0.17, 0.3); motor(0.27, REAR, 0.17, 0.3);
  const cable = (p: [number, number, number][]) => power.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((v) => new THREE.Vector3(...v))), 40, 0.013, 6), shellMat));
  cable([[0.2, 0.17, 1.1], [0.2, 0.2, 1.24], [0.1, 0.3, 1.36], [0.1, 0.3, 1.46]]); for (const s of [-1, 1]) cable([[s * 0.25, 0.17, -0.9], [s * 0.25, 0.19, -1.02], [s * 0.27, 0.28, -1.14], [s * 0.27, 0.3, -1.28]]);
  power.traverse((o) => { o.renderOrder = 3; }); power.visible = false; root.add(power);

  // Paint and trim ease towards the chosen build
  const goal = { paint: paint.value.clone(), flake: flake.value.clone(), cabin: new THREE.Color(cabins[0].color), rim: new THREE.Color(wheels[0].rim), caliper: caliper.clone() };
  const ease = (dt: number) => { const k = 1 - Math.exp(-dt * 5); paint.value.lerp(goal.paint, k); flake.value.lerp(goal.flake, k); cabin.forEach((c) => c.lerp(goal.cabin, k)); rims.forEach((c) => c.lerp(goal.rim, k)); caliper.lerp(goal.caliper, k); };
  const dress = (b: Build, hasWing: boolean, now = false) => { const p = paints.find((x) => x.id === b.paint) ?? paints[0], w = wheels.find((x) => x.id === b.wheel) ?? wheels[0], c = cabins.find((x) => x.id === b.cabin) ?? cabins[0]; goal.paint.set(p.base); goal.flake.set(p.flake); goal.rim.set(w.rim); goal.caliper.set(w.caliper); goal.cabin.set(c.color); wing.visible = hasWing; if (now) ease(99); };
  return { root, doors, spin, steer, wing, power, cells, body, tail, head, brake, halo, paint, flake, cabin, rims, caliper, boost, glass: (made.get("Glass") as THREE.MeshStandardMaterial) ?? null, lamp, dress, ease };
}

const headOn = new THREE.Color("#eaf3ff"), headOff = new THREE.Color("#0c0f13"), tailOn = new THREE.Color("#ff2415"), tailOff = new THREE.Color("#160302"), cellLow = new THREE.Color("#0d3a70"), cellHigh = new THREE.Color("#b9e4ff"), tint = new THREE.Color();

/** Poses the car. All values run from 0 to 1 except spin (radians) and steer (radians). */
export function pose(r: Rig, p: { doors: number; head: number; tail: number; draw: number; xray: number; spin: number; steer: number; t: number; view: number; glass: number }) {
  if (r.glass) r.glass.opacity = 0.07 + 0.48 * p.glass; r.lamp.intensity = (p.doors * 0.7 + (1 - p.glass) * 1.5) * (1 - p.xray);
  r.doors.forEach((d) => { const s = d.userData.side as number; d.rotation.set(p.doors * 0.98, 0, -s * p.doors * 0.2, "ZXY"); });
  r.spin.forEach((s) => { s.rotation.x = p.spin; }); r.steer.forEach((s) => { s.g.rotation.y = p.steer; });
  r.head.color.lerpColors(headOff, headOn, p.head); r.brake.color.lerpColors(tailOff, tailOn, p.tail); r.tail.uniforms.uDraw.value = p.draw; r.tail.uniforms.uOn.value = p.tail;
  const front = Math.max(0, p.view), back = Math.max(0, -p.view), gone = 1 - p.xray * 0.8;
  r.halo.forEach((h, i) => { h.opacity = i < 4 ? p.head * front * (i % 2 ? 0.85 : 0.55) * gone : p.tail * back * (i === 4 ? 0.5 * p.draw : 0.6) * gone; });
  const ghost = p.xray > 0.003; r.power.visible = ghost;
  light.uXray.value = p.xray; light.uTime.value = p.t;
  r.body.forEach((m) => { const glass = (m as THREE.MeshStandardMaterial).userData.glass ??= m.transparent; m.transparent = glass || ghost; m.depthWrite = !glass && !ghost; });
  if (ghost) {
    r.power.children.forEach((c) => { const m = (c as THREE.Mesh).material as THREE.Material; m.opacity = p.xray * (c === r.cells ? 0.9 : 0.85); });
    for (let i = 0; i < r.cells.count; i++) { const row = Math.floor(i / 4), w = Math.max(0, Math.sin(p.t * 2.6 - Math.abs(row - 3.5) * 0.75 + (i % 4) * 0.12)) ** 3; r.cells.setColorAt(i, tint.lerpColors(cellLow, cellHigh, 0.12 + w * 0.88)); }
    if (r.cells.instanceColor) r.cells.instanceColor.needsUpdate = true;
  }
}
