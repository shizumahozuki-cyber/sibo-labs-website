"""Bakes ambient occlusion of the plaster head into vertex colours of models/bust.glb."""
import json, struct, sys, os, numpy as np
import bpy  # makes mathutils available
from mathutils.bvhtree import BVHTree
from mathutils import Vector
src, dst = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + n]); blob = bytearray(b[20 + n + 8:])
def read(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    dt = {5126: '<f4', 5123: '<u2', 5125: '<u4'}[a['componentType']]; k = {'SCALAR': 1, 'VEC3': 3}[a['type']]
    return np.frombuffer(bytes(blob), dt, a['count'] * k, o).reshape(-1, k)
pr = j['meshes'][0]['primitives'][0]
P, N, F = read(pr['attributes']['POSITION']), read(pr['attributes']['NORMAL']), read(pr['indices']).reshape(-1, 3)
# the sculpted head came out wound inwards: turn faces and normals outwards if so
fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); c0 = P.mean(0)
flip_f = (np.einsum('ij,ij->i', fn, P[F[:, 0]] - c0) > 0).mean() < .5; flip_n = (np.einsum('ij,ij->i', N, P - c0) > 0).mean() < .5
print('flip faces', flip_f, 'normals', flip_n)
def put(i, arr):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); d = arr.tobytes(); blob[o:o + len(d)] = d
if flip_f: F = F[:, ::-1].copy(); put(pr['indices'], F)
if flip_n: N = -N; put(pr['attributes']['NORMAL'], N.astype('<f4'))
tree = BVHTree.FromPolygons([tuple(p) for p in P.tolist()], F.tolist())
rg = np.random.default_rng(3); R = 72; out = np.zeros(len(P))
g = np.pi * (3 - 5 ** .5); k = np.arange(R); r = np.sqrt((k + .5) / R); base = np.stack([r * np.cos(g * k), r * np.sin(g * k), np.sqrt(1 - r * r)], 1)
for i, (p, nn) in enumerate(zip(P, N)):
    nn = nn / (np.linalg.norm(nn) + 1e-9); t = np.cross(nn, [0, 1, 0] if abs(nn[1]) < .9 else [1, 0, 0]); t /= np.linalg.norm(t); bt = np.cross(nn, t)
    a = rg.uniform(0, 6.28); c, s_ = np.cos(a), np.sin(a); d = base[:, :1] * (t * c + bt * s_) + base[:, 1:2] * (bt * c - t * s_) + base[:, 2:] * nn
    o = Vector(p + nn * .004); hit = 0.
    for q in d:
        h = tree.ray_cast(o, Vector(q), 1.1)
        if h[3] is not None: hit += 1 - (h[3] / 1.1) ** .8
    out[i] = 1 - hit / R
for _ in range(2):  # smooth over neighbours
    s = out.copy(); c = np.ones(len(P))
    for a, bb in ((0, 1), (1, 2), (2, 0)):
        np.add.at(s, F[:, a], out[F[:, bb]]); np.add.at(c, F[:, a], 1); np.add.at(s, F[:, bb], out[F[:, a]]); np.add.at(c, F[:, bb], 1)
    out = s / c
print('ao', out.min(), out.mean(), out.max())
v = np.clip(out, 0, 1) ** 1.25; col = np.full((len(P), 4), 255, 'u1'); col[:, :3] = (v * 255).astype('u1')[:, None]
while len(blob) % 4: blob.append(0)
j['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': col.nbytes, 'target': 34962}); blob += col.tobytes()
j['accessors'].append({'bufferView': len(j['bufferViews']) - 1, 'componentType': 5121, 'normalized': True, 'count': len(P), 'type': 'VEC4'})
pr['attributes']['COLOR_0'] = len(j['accessors']) - 1; j['buffers'][0]['byteLength'] = len(blob)
t = json.dumps(j, separators=(',', ':')).encode(); t += b' ' * (-len(t) % 4)
open(dst, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(t) + len(blob)) + struct.pack('<I4s', len(t), b'JSON') + t + struct.pack('<I4s', len(blob), b'BIN\0') + bytes(blob))
print(os.path.getsize(dst))
