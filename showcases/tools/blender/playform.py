"""Playform Studio renders. usage: playform.py bust|kiosko|moth|odd|radio|export [scale] [spp]"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=0, look='None', view='Khronos PBR Neutral', bounces=6, transparent=shot == 'bust')
W, H_ = 1200, 1200


def head(mat):
    z = np.load(os.path.join(ROOT, 'models/bust.npz'))
    o = mesh_np('bust', z['v'], z['f'], mat, True)
    m = o.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = 6
    return o


def visor(mat, trim):
    """Wraparound shades following the brow."""
    n = 60
    a = np.linspace(-1.18, 1.18, n)
    P = []
    for t in a:
        x = 1.00 * math.sin(t); y = .02 - 1.10 * math.cos(t) - .05
        P.append((x, y))
    top = .335; bot = -.075
    V, F = [], []
    for i, (x, y) in enumerate(P):
        u = abs(a[i]) / 1.18
        b = bot + .10 * max(0, 1 - (abs(a[i]) / .16)) ** 1.5 + .16 * u ** 2.2
        tp = top - .03 * u ** 2
        L = math.hypot(x, y); nx, ny = x / L, y / L
        for off, z in ((0, b), (.07, b + .015), (.085, tp - .015), (.0, tp)):
            V.append((x + nx * off, y + ny * off, z))
    m = 4
    F = [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(n - 1) for j in range(m)]
    F += []
    o = mesh_np('visor', V, F, mat, True)
    b = o.modifiers.new('b', 'BEVEL'); b.width = .018; b.segments = 3; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(35)
    parts = [o]
    for sg in (-1, 1):
        parts.append(cbox((sg * 1.015, -.10, .235), (.05, .62, .10), trim, .02, rot=sg * -3))
    return parts


if shot in ('bust', 'export'):
    pl = pbr('plaster', '#f1efec', .62, sss=.06, bump=(26, .05, .004))
    vm = pbr('violet', '#5a1fe0', .06, coat=1)
    tr = pbr('violet2', '#3d0fb0', .2, coat=.8)
    h = head(pl)
    vs = visor(vm, tr)
    if shot == 'export':
        dg = bpy.context.evaluated_depsgraph_get()
        d = h.modifiers.new('d', 'DECIMATE'); d.ratio = 26000 / len(h.data.polygons)
        for o in list(D.objects):
            o.select_set(True)
        bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT, 'models/bust.glb'), export_format='GLB', export_apply=True, export_materials='NONE', use_selection=True, export_texcoords=False)
        print('EXPORTED'); sys.exit()
    # hair: a crowd of soft solids
    rg = np.random.default_rng(21)
    cols = [pbr('h%d' % i, c, .32, coat=.5) for i, c in enumerate(('#b6ff2e', '#7a3bff', '#ff4fa3', '#f1efec', '#ff5a1f', '#2f5bff'))]
    pts = []
    tries = 0
    while len(pts) < 170 and tries < 40000:
        tries += 1
        u = rg.normal(size=3); u /= np.linalg.norm(u)
        if u[2] < -.05 and not (u[1] > .35 and u[2] > -.45): continue
        if u[1] < -.45 and u[2] < .36: continue
        c = np.array([0, .18, .52]) + u * np.array([.95, 1.1, 1.02])
        r = rg.uniform(.13, .27) if len(pts) < 70 else rg.uniform(.09, .16)
        if all(np.linalg.norm(c - p) > (r + q) * .78 for p, q in pts): pts.append((c, r))
    for i, (c, r) in enumerate(pts):
        m = cols[rg.choice(6, p=[.26, .24, .12, .2, .1, .08])]
        kd = rg.choice(4, p=[.55, .2, .15, .1])
        if kd == 0: sphere(tuple(c), r, m)
        elif kd == 1:
            t = np.linspace(0, 6.283, 40)[:-1]
            o = tube([(r * .75 * math.cos(a), r * .75 * math.sin(a), 0) for a in t], r * .36, m, cyclic=True, res=8); o.location = c; o.rotation_euler = rg.uniform(0, 3, 3)
        elif kd == 2:
            o = cbox((0, 0, 0), (r * 1.5,) * 3, m, r * .3, seg=6); o.location = c; o.rotation_euler = rg.uniform(0, 3, 3)
        else:
            t = np.linspace(0, 1, 70)
            o = tube([(r * .55 * math.cos(a * 18), r * .55 * math.sin(a * 18), (a - .5) * r * 3) for a in t], r * .2, m, res=6); o.location = c; o.rotation_euler = rg.uniform(0, 3, 3)
    world_color('#8a86a8', .55)
    area((-3.6, -4.5, 4.2), (0, 0, .2), 2.6, 330, '#ffffff', size_y=2.6)
    area((4.6, -1.0, 1.0), (0, 0, 0), 2.0, 330, '#8a4dff', size_y=4)
    area((-4.2, 2.4, .2), (0, 0, 0), 2.0, 230, '#b6ff2e', size_y=4)
    camera((-2.35, -7.6, .35), (0, .05, -.22), 62)
    render('playform/bust.png' if k == 1 else 'test/bust.png', int(1200 * k), int(1500 * k), spp or 72)


def bg(col, z=0):
    """Seamless paper: floor curving up into a wall."""
    m = pbr('paper', col, .8, spec=.2)
    a = np.linspace(0, math.pi / 2, 24)
    prof = [(-9, 0)] + [(2.2 + 1.6 * math.sin(t), 1.6 - 1.6 * math.cos(t)) for t in a] + [(3.8, 9)]
    V = [(x, y, z + h) for x in (-12, 12) for y, h in prof]
    n = len(prof)
    return mesh_np('paper', V, [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)], m, True)


def studio(key=430, fill=130, col='#ffffff', fc='#ffffff', w=.45):
    world_color('#ffffff', w)
    area((-3.6, -3.4, 5.4), (0, 0, .8), 1.5, key, col, size_y=1.5)
    area((5, -3, 2.4), (0, 0, .8), 3, fill, fc, size_y=3)


if shot == 'kiosko':
    # frozen pops standing in a grid, one bitten
    bg('#ff3f8e'); studio(470, 130, '#fff4ea', '#ffd1ea', .5)
    cs = [('#b6ff2e', '#eaffb8'), ('#ff7a1a', '#ffd9b0'), ('#fff3d6', '#ff3f8e'), ('#5a2bff', '#b49bff'), ('#00b8a0', '#b5fff1')]
    stick = pbr('stick', '#e8c491', .6)
    pos = [(-1.7, .5, 0), (-.85, -.25, 1), (0, .55, 2), (.85, -.2, 3), (1.7, .5, 4)]
    for x, y, i in pos:
        a_, b_ = cs[i]
        ma = pbr('ice%d' % i, a_, .22, coat=.8, sss=.25); mb = pbr('icb%d' % i, b_, .22, coat=.8, sss=.25)
        z0 = .95
        def body(z0_, z1_, m, r=.34, top=False):
            n = 48; t = np.linspace(0, 2 * np.pi, n, endpoint=False)
            sx = np.sign(np.cos(t)) * np.abs(np.cos(t)) ** .55 * .36; sy = np.sign(np.sin(t)) * np.abs(np.sin(t)) ** .7 * .17
            zs = np.linspace(z0_, z1_, 40); V = []
            for z in zs:
                f = 1.0
                if top and z > z1_ - .36: f = max(.02, math.sqrt(max(0, 1 - ((z - (z1_ - .36)) / .36) ** 2)))
                if not top and z < z0_ + .05: f = .9 + .1 * (z - z0_) / .05
                rib = 1 - .05 * (np.abs(np.sin(t * 1)) > .6) * (np.abs(((np.cos(t) * 3) % 1) - .5) < .14)
                V.append(np.stack([sx * f * rib, sy * (f ** .5), np.full(n, z)], -1))
            V = np.concatenate(V); F = [(j * n + q, j * n + (q + 1) % n, (j + 1) * n + (q + 1) % n, (j + 1) * n + q) for j in range(39) for q in range(n)]
            o = mesh_np('ice', V, F, m, True); o.location = (x, y, 0); o.rotation_euler = (0, math.radians((i - 2) * 3), math.radians((i - 2) * -7)); return o
        body(z0, z0 + .55, mb); body(z0 + .53, z0 + 1.42, ma, top=True)
        o = cbox((0, 0, 0), (.15, .045, 1.1), stick, .022, seg=5); o.location = (x + math.sin(math.radians((i - 2) * 3)) * .5, y, .5); o.rotation_euler = (0, math.radians((i - 2) * 3), 0)
        cyl((x, y, 0), .26, .12, ma, bevel=.03)
    camera((0, -8.4, 2.1), (0, 0, 1.17), 58)
if shot == 'moth':
    # lamp built from half discs
    bg('#15130f'); world_color('#ffb020', .05)
    wing = pbr('wing', '#ffc21a', .55, sss=.1); dark = pbr('dk', '#17140f', .3, .8, .5)
    glow = emission('gl', '#ffd98a', 26)
    for sg in (-1, 1):
        for i, (r, h, tilt) in enumerate(((1.12, 1.95, 16), (.92, 1.55, 31), (.70, 1.2, 48))):
            n = 60; t = np.linspace(-math.pi / 2, math.pi / 2, n)
            pts = [(r * math.cos(a), r * math.sin(a)) for a in t]
            V = [(0, 0, 0)] + [(x, 0, z) for x, z in pts]; F3 = [(0, j + 1, j + 2) for j in range(n - 1)]
            me = D.meshes.new('w'); me.from_pydata(V, [], F3); me.update(); o = link(D.objects.new('w', me), wing); solidify(o, .035)
            o.location = (sg * .1, .02 * i - .05, h); o.rotation_euler = (0, math.radians(-6 * i * sg), math.radians(sg * tilt * .7) + (math.pi if sg < 0 else 0))
    cyl((0, 0, .05), .07, 2.75, dark, bevel=.02); cyl((0, 0, 0), .52, .07, dark, bevel=.02)
    sphere((0, -.32, 1.72), .19, glow); point((0, -.36, 1.72), 90, '#ffd08a', .18)
    for sg in (-1, 1): tube([(0, 0, 2.78), (sg * .16, -.05, 3.08), (sg * .42, -.1, 3.24)], .018, dark, smooth_curve=True); sphere((sg * .42, -.1, 3.24), .04, wing)
    area((-4, -4, 5), (0, 0, 1.5), 2, 130, '#ffe2b0', size_y=2)
    camera((1.0, -8.2, 1.9), (0, 0, 1.55), 54)
if shot == 'odd':
    # toy tools
    bg('#2f5bff'); studio(480, 130, '#ffffff', '#c9d6ff', .5)
    R_ = pbr('r', '#ff4a26', .34, coat=.5); Y_ = pbr('y', '#ffc91f', .34, coat=.5); G_ = pbr('gg', '#b6ff2e', .34, coat=.5); W_ = pbr('ww', '#fbf7ee', .4, coat=.3); K_ = pbr('kk', '#15131c', .34, coat=.5); P_ = pbr('pp', '#ff7ec0', .34, coat=.5)
    def grp(parts, loc, rot):
        e = D.objects.new('g', None); bpy.context.collection.objects.link(e)
        for o in parts: o.parent = e
        e.location = loc; e.rotation_euler = [math.radians(a) for a in rot]
    # hammer
    grp([cyl((0, 0, -1.05), .16, 1.9, Y_, bevel=.07), cyl((-.55, 0, .95), .34, .62, R_, axis='X', bevel=.09), cyl((.05, 0, .95), .22, .55, W_, axis='X', bevel=.08), sphere((.72, 0, .95), .3, R_)], (-1.35, .1, 1.2), (0, -14, 0))
    # saw
    saw = [(-.95, -.3), (.95, -.3), (.95, .28), (-.95, .28)]
    n = 9
    pts = [(-1.0, .42), (-1.0, -.12)] + [q for i in range(n) for q in ((-1.0 + (i + .5) * 2.0 / n, -.36), (-1.0 + (i + 1) * 2.0 / n, -.12))] + [(1.0, .10)]
    V = [(x, -.06, z) for x, z in pts] + [(x, .06, z) for x, z in pts]; m_ = len(pts)
    F_ = [tuple(range(m_))[::-1], tuple(range(m_, 2 * m_))] + [(i, (i + 1) % m_, (i + 1) % m_ + m_, i + m_) for i in range(m_)]
    me = D.meshes.new('saw'); me.from_pydata(V, [], F_); me.update(); so = link(D.objects.new('saw', me), W_)
    b = so.modifiers.new('b', 'BEVEL'); b.width = .03; b.segments = 3; b.angle_limit = math.radians(30)
    t = np.linspace(0, 6.283, 50)[:-1]
    ho = tube([(-1.35 + .36 * math.cos(a), 0, .14 + .36 * math.sin(a)) for a in t], .14, G_, cyclic=True, res=10)
    grp([so, ho], (.75, -.25, .92), (0, 22, 8))
    # screw and nut
    sc = [cyl((0, 0, .62), .38, .2, K_, bevel=.06), cyl((0, 0, -.62), .15, 1.25, P_, bevel=.05)]
    tt = np.linspace(0, 1, 200); sc.append(tube([(.17 * math.cos(a * 34), .17 * math.sin(a * 34), -.56 + a * 1.05) for a in tt], .055, P_))
    grp(sc, (1.62, .5, 2.15), (12, 26, 0))
    a6 = [(.42 * math.cos(math.radians(60 * i)), .42 * math.sin(math.radians(60 * i))) for i in range(6)]
    o = poly(a6, 0, .28, Y_, .06); o.location = (0.15, -.95, 0); cyl((.15, -.95, .02), .19, .275, K_)
    sphere((-.35, -.75, .24), .24, P_)
    camera((.3, -8.8, 2.4), (.08, 0, 1.22), 56)
if shot == 'radio':
    bg('#ffb7d5'); studio(460, 130, '#fff6ea', '#ffe1ef', .5)
    O_ = pbr('o', '#ff5a1f', .36, coat=.5); C_ = pbr('c', '#fff4e0', .42, coat=.3); K_ = pbr('k', '#1b1720', .34, coat=.5); V_ = pbr('v', '#7a3bff', .34, coat=.5); L_ = pbr('l', '#b6ff2e', .34, coat=.5)
    cbox((0, 0, 1.05), (3.3, .85, 1.7), O_, .3, seg=10)
    cbox((0, -.40, 1.05), (3.0, .12, 1.4), C_, .05, seg=6)
    cyl((-.78, -.44, 1.05), .56, .06, K_, axis='Y', bevel=.02).rotation_euler = (math.pi / 2, 0, 0)
    for i in range(5):
        r = .48 - i * .1; t = np.linspace(0, 6.283, 60)[:-1]
        tube([(-.78 + r * math.cos(a), -.515, 1.05 + r * math.sin(a)) for a in t], .022, [L_, C_, V_, C_, L_][i], cyclic=True)
    for i in range(7):
        h = [.35, .7, .5, .95, .6, .8, .4][i]; cbox((.25 + i * .175, -.50, .62 + h / 2), (.10, .08, h), [V_, O_, K_, V_, O_, K_, V_][i], .035, seg=5)
    for x in (.45, 1.2): cyl((x, -.42, .52), .0001, .0001, K_)
    tube([(-1.15, 0, 1.85), (-1.05, 0, 2.55), (1.05, 0, 2.55), (1.15, 0, 1.85)], .085, K_, smooth_curve=True, res=8)
    tube([(1.35, .15, 1.85), (2.15, .15, 3.5)], .03, K_); sphere((2.15, .15, 3.5), .10, L_)
    for x in (-1.1, 1.1): cyl((x, 0, 0), .16, .22, K_, bevel=.04)
    camera((-1.6, -8.6, 2.2), (.06, 0, 1.5), 55)
if shot in ('kiosko', 'moth', 'odd', 'radio'):
    render('playform/%s.png' % shot if k == 1 else 'test/%s.png' % shot, int(W * k), int(H_ * k), spp or 56)
