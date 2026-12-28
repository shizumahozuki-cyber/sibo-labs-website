"""Shared Blender helpers: materials, lighting, primitives, rendering."""
import bpy, math, numpy as np
from mathutils import Vector, Matrix

SVG_GREEN = [("M",700,62),("L",450,72),("C",300,85,205,160,175,260),("C",150,345,165,420,230,470),("C",265,497,300,510,345,508),("C",400,500,440,475,465,450),("L",400,425),("C",370,415,345,412,320,435),("C",310,440,300,435,302,400),("C",308,340,330,300,375,270),("L",600,240),("C",660,190,695,130,700,62)]
SVG_BLUE = [("M",355,370),("C",365,325,400,305,450,303),("C",600,305,700,400,702,510),("C",702,640,600,745,440,745),("L",95,745),("C",75,730,60,700,62,665),("C",75,590,150,545,250,543),("L",345,562),("C",320,575,300,600,280,640),("C",400,650,550,600,555,500),("C",555,430,460,395,355,370)]

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'
    s.render.film_transparent = True
    s.view_settings.view_transform = 'Khronos PBR Neutral'
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 6; s.cycles.transparent_max_bounces = 6
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); s.world = w
    try: w.use_nodes = True
    except Exception: pass
    w.node_tree.nodes['Background'].inputs[0].default_value = (.10, .17, .32, 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = .55
    return s

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c)

_m = {}
def mat(name, color, rough=.3, coat=0., metal=0., emit=0., sss=0., alpha=1., trans=0.):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    b = m.node_tree.nodes['Principled BSDF']; c = (*lin(color), 1)
    I = b.inputs
    I['Base Color'].default_value = c; I['Roughness'].default_value = rough; I['Metallic'].default_value = metal
    I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .08
    if emit: I['Emission Color'].default_value = c; I['Emission Strength'].default_value = emit
    if sss: I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = (.1, .2, .05)
    if trans: I['Transmission Weight'].default_value = trans
    I['Alpha'].default_value = alpha
    return m

def M(k):
    return {
        'white': lambda: mat('white', '#F7FAFF', .3, .45),
        'navy': lambda: mat('navy', '#0B1B33', .38, .3),
        'ink': lambda: mat('ink', '#030711', .07, 1.),
        'blue': lambda: mat('blue', '#2878E5', .28, .6),
        'sky': lambda: mat('sky', '#42A5FF', .25, .6),
        'green': lambda: mat('green', '#74EA4C', .34, .4, sss=.1),
        'rib': lambda: mat('rib', '#3DB52A', .45, .2),
        'cyan': lambda: mat('cyan', '#6FE0FF', .4, 0, emit=3.2),
        'glow': lambda: mat('glow', '#42A5FF', .4, 0, emit=2.0),
        'lime': lambda: mat('lime', '#79E65A', .4, 0, emit=1.3),
        'steel': lambda: mat('steel', '#C9D8EE', .22, .4, metal=.35),
        'glass': lambda: mat('glass', '#5AA9FF', .12, 1., alpha=.42),
        'soil': lambda: mat('soil', '#14294A', .6, .1),
    }[k]()

def obj(name, me, m=None, parent=None, loc=(0,0,0), rot=(0,0,0), smooth=True):
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(M(m) if isinstance(m, str) else m)
    if smooth and hasattr(me, 'polygons'):
        me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    o.parent = parent; o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    return o

def empty(name, parent=None, loc=(0,0,0), rot=(0,0,0)):
    o = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(o)
    o.parent = parent; o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; return o

def grid_mesh(name, P, wrap_u=False, flip=False):
    nu, nv, _ = P.shape; V = P.reshape(-1, 3); F = []
    for i in range(nu if wrap_u else nu-1):
        for j in range(nv-1):
            a, b = i*nv+j, ((i+1) % nu)*nv+j
            f = (a, b, b+1, a+1); F.append(f[::-1] if flip else f)
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V], [], F); me.update(); return me

def superellipsoid(name, r, n=2.6, seg=96, **k):
    u = np.linspace(0, 2*np.pi, seg, endpoint=False); v = np.linspace(0.0005, np.pi-.0005, seg//2)
    U, W = np.meshgrid(u, v, indexing='ij')
    d = np.stack([np.sin(W)*np.cos(U), np.sin(W)*np.sin(U), np.cos(W)], -1)
    t = (np.abs(d/np.array(r))**n).sum(-1)**(-1/n)
    return obj(name, grid_mesh(name, d*t[..., None], True, True), **k)

def box(name, size, m, bevel=.08, seg=6, **k):
    x, y, z = [s/2 for s in size]
    V = [(a, b, c) for a in (-x, x) for b in (-y, y) for c in (-z, z)]
    F = [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    o = obj(name, me, m, **k)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = min(bevel, min(size)/2*.98); b.segments = seg; b.limit_method = 'NONE'
    return o

def rrect(name, w, h, d, r, m, bevel=.03, **k):
    """Rounded rectangle slab facing -Y."""
    pts = []
    for cx, cz, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)):
        for i in range(13):
            a = math.radians(a0+i*7.5); pts.append((cx+r*math.cos(a), cz+r*math.sin(a)))
    return extrude(name, pts, d, m, bevel, **k)

def extrude(name, pts, d, m, bevel=.03, **k):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    sp = cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p, q in zip(sp.points, pts): p.co = (q[0], q[1], 0, 1)
    sp.use_cyclic_u = True
    cu.bevel_depth = bevel; cu.bevel_resolution = 4; cu.offset = -bevel; cu.extrude = max(d/2-bevel, .001)
    o = obj(name, cu, m, **k)
    o.rotation_mode = 'QUATERNION'
    from mathutils import Euler
    r = k.get('rot', (0,0,0))
    o.rotation_quaternion = (Euler([math.radians(a) for a in r]).to_matrix() @ Matrix.Rotation(math.pi/2, 3, 'X')).to_quaternion()
    return o

def tube(name, pts, r, m, cyclic=False, **k):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 6; cu.use_fill_caps = True
    sp = cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p, q in zip(sp.points, pts): p.co = (*q, 1)
    sp.use_cyclic_u = cyclic
    o = obj(name, cu, m, **k)
    if not cyclic:
        for e in (pts[0], pts[-1]):
            superellipsoid(name+'cap', (r*.995,)*3, 2, 24, m=m, loc=e, parent=o)
    return o

def capsule_points(a, b, ra, rb, n=20):
    a, b = Vector(a), Vector(b); ax = (b-a); L = ax.length or 1e-6; ax.normalize()
    t = ax.orthogonal().normalized(); s = ax.cross(t)
    prof = [(-ra*math.cos(th), ra*math.sin(th)) for th in np.linspace(.001, math.pi/2, 10)] + [(L+rb*math.sin(th), rb*math.cos(th)) for th in np.linspace(0, math.pi/2-.001, 10)]
    P = np.zeros((n*2, len(prof), 3))
    for i in range(n*2):
        c, d = math.cos(math.pi*i/n), math.sin(math.pi*i/n)
        for j, (h, r) in enumerate(prof): P[i, j] = a+ax*h+(t*c+s*d)*r
    return P

def capsule(name, a, b, ra, rb, m, **k):
    return obj(name, grid_mesh(name, capsule_points(a, b, ra, rb), True), m, **k)

def blob(name, caps, m, voxel=.02, it=10, **k):
    """Union capsules into one soft-filleted skin."""
    V, F = [], []
    for c in caps:
        me = grid_mesh('t', capsule_points(*c), True); o = len(V)
        V += [tuple(v.co) for v in me.vertices]; F += [tuple(i+o for i in p.vertices) for p in me.polygons]
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    o = obj(name, me, m, **k)
    r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; r.use_smooth_shade = True
    s = o.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = it
    return o

def cyl(name, r, h, m, bevel=.04, axis='Y', seg=64, **k):
    pts = [(r*math.cos(2*math.pi*i/seg), r*math.sin(2*math.pi*i/seg)) for i in range(seg)]
    return extrude(name, pts, h, m, bevel, **k)

def path_pts(cmds, n=14):
    P, cur = [], None
    for c in cmds:
        if c[0] in 'ML': cur = np.array(c[1:3], float); P.append(cur)
        else:
            a, b, e = [np.array(c[i:i+2], float) for i in (1, 3, 5)]; s = cur
            for t in np.linspace(0, 1, n)[1:]:
                P.append((1-t)**3*s+3*(1-t)**2*t*a+3*(1-t)*t*t*b+t**3*e)
            cur = e
    return P[:-1]

def emblem(size, d, parent=None, loc=(0,0,0), rot=(0,0,0), mats=('green','blue')):
    e = empty('emblem', parent, loc, rot)
    for nm, cm, m in (('eg', SVG_GREEN, mats[0]), ('eb', SVG_BLUE, mats[1])):
        extrude(nm, [((p[0]-385)/700*size, -(p[1]-403)/700*size) for p in path_pts(cm)], d, m, d*.28, parent=e)
    return e

def area(loc, target, size, power, color):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'DISK'; l.size = size; l.energy = power; l.color = lin(color)
    o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o

def camera(loc, target, lens=70):
    c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(target)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = o; return o

def render(path, w, h, spp):
    s = bpy.context.scene; s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = 100
    s.cycles.samples = spp; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .02
    s.render.filepath = path; bpy.ops.render.render(write_still=True)
