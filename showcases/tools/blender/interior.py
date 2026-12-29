"""Atelier Form / interiors: the reading room (Library Apartment) and a concrete stair."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=1.05 if shot == 'reading' else .75, bounces=10)
W, H_ = 1600, 1066

if shot == 'reading':
    world_gradient([(-1, '#8f8a80'), (0, '#e9eef0'), (.4, '#cfe0ea'), (1, '#9fbfd6')], 2.6)
    sun(31, -66, 7.5, '#ffe2ba', .9)
    wall = plaster('wall', '#e6ded1', .08, .93, .3)
    oakf = wood('oakf', '#b79b76', '#927653', .16, 3.4, 'Y', 'X', .42)
    oak = wood('oak', '#a88a66', '#7c6143', .16, 3.0, 'Z', 'X', .5)
    oaks = wood('oaks', '#a88a66', '#7c6143', .5, 3.0, 'X', 'Z', .5, gap=False)
    dark = pbr('dark', '#1f1c19', .45, .5)
    linen = fabric('linen', '#cfc3b0', '#a2937c', bump=.45)
    boucle = fabric('boucle', '#e9e3d7', '#c5baa8', weave=120, bump=.8)
    rug = fabric('rug', '#cabca4', '#a8977c', weave=60, bump=1.0)
    glass = glass_arch('glass')
    lamp = emission('lamp', '#ffdcb0', 7)
    trav = stone('trav', '#d8ccb9', '#b7a68c', .4)
    # room shell 7.2 x 6 x 3.3
    box(-3.6, -4, -.2, 3.9, 3.2, 0, oakf)
    box(-3.6, -4, 3.3, 3.9, 3.2, 3.5, wall)
    box(-3.6, 3.0, 0, 3.9, 3.2, 3.3, wall)
    box(3.7, -4, 0, 3.9, 3.2, 3.3, wall)
    box(-3.6, -4.2, 0, 3.9, -4, 3.3, wall)
    # left wall: three tall windows with deep reveals
    ys = [(-3.3, -2.1), (-1.35, -.15), (.6, 1.8)]
    e = [-4] + [v for p in ys for v in p] + [3.2]
    for a, b in zip(e[::2], e[1::2]):
        box(-4.05, a, 0, -3.6, b, 3.3, wall)
    for a, b in ys:
        box(-4.05, a, 0, -3.6, b, .28, wall)
        box(-4.05, a, 3.0, -3.6, b, 3.3, wall)
        glazing((-3.95, a), (-3.95, b), .28, 3.0, glass, dark, 2, t=.04, d=.05)
    # library wall: oak shelves
    X0, X1, Yb = .35, 3.65, 3.0
    box(X0, Yb - .05, 0, X1, Yb, 3.0, oak)
    for x in np.linspace(X0, X1, 5):
        box(x - .016, Yb - .34, 0, x + .016, Yb, 3.0, oak)
    zs = [0.04, .52, .94, 1.36, 1.78, 2.2, 2.62, 3.0]
    for z in zs:
        box(X0 - .016, Yb - .34, z - .016, X1 + .016, Yb, z + .016, oaks)
    r = random.Random(8)
    cols = ['#e8dfce', '#cbb999', '#8a6a4a', '#33302c', '#a4a08e', '#6d7468', '#b88d6a', '#efe9de', '#57493c', '#c9c3b6', '#7a3f2c']
    bm = [pbr('bk%d' % i, c, .75) for i, c in enumerate(cols)]
    page = pbr('page', '#efe8da', .9)
    sx = np.linspace(X0, X1, 5)
    for zi in range(1, 7):
        for c in range(4):
            x, xe = sx[c] + .03, sx[c + 1] - .03
            if r.random() < .14:
                continue
            stop = xe if r.random() < .6 else x + (xe - x) * r.uniform(.45, .8)
            while x < stop - .06:
                w = r.uniform(.018, .05)
                h = r.uniform(.22, .34)
                d = r.uniform(.17, .23)
                m = r.choice(bm)
                b = box(x, Yb - .05 - d, zs[zi] + .016, x + w, Yb - .06, zs[zi] + .016 + h, m)
                box(x + .003, Yb - .05 - d + .004, zs[zi] + .016 + h - .003, x + w - .003, Yb - .064, zs[zi] + .017 + h, page)
                x += w + .0015
    lathe([(.001, 0), (.05, 0), (.09, .07), (.06, .17), (.03, .2), (.035, .23)], trav, c=(1.0, Yb - .19, 2.216))
    lathe([(.001, 0), (.07, 0), (.12, .05), (.13, .1)], dark, c=(2.7, Yb - .19, 1.376))
    # furniture
    sofa((-1.55, 1.75, 0), 2.7, 1.0, linen, 0)
    cbox((-2.5, 1.7, .62), (.46, .16, .44), boucle, .07, rot=14, tilt=(-14, 0), seg=5)
    cbox((-.62, 1.72, .62), (.46, .16, .44), fabric('acc', '#8b6b4e', '#6d5038'), .07, rot=-10, tilt=(-14, 0), seg=5)
    e1, objs = import_glb(os.path.join(ROOT, 'vendor/khronos/Models/SheenChair/glTF-Binary/SheenChair.glb'), 'chair')
    for o in objs:
        if o.type == 'MESH':
            for i, m in enumerate(o.data.materials):
                if 'fabric' in m.name.lower() or 'mystere' in m.name.lower():
                    o.data.materials[i] = boucle
    e1.location = (1.75, -.35, 0)
    e1.rotation_euler = (0, 0, math.radians(-62))
    lathe([(.001, 0), (.42, 0), (.44, .02), (.44, .3), (.42, .33), (.001, .33)], trav, c=(-.95, .28, 0), smooth=False)
    cyl((-.32, -.1, 0), .24, .42, dark, bevel=.01)
    for i, (w, d, h, a, m) in enumerate(((.3, .22, .03, 12, 0), (.27, .2, .025, -6, 2), (.24, .18, .02, 22, 4))):
        cbox((-1.0, .3, .345 + i * .03 + h / 2 - .015), (w, d, h), bm[m], .003, rot=a)
    lathe([(.001, 0), (.05, 0), (.075, .08), (.055, .16), (.03, .19)], pbr('cer', '#3a342d', .5), c=(-.32, -.1, .42))
    grid(60, 60, lambda u, v: (-2.9 + 4.2 * u, -1.5 + 3.2 * v, .012 + .003 * np.sin(u * 40) * np.sin(v * 37)), rug, 'rug')
    # floor lamp
    cyl((2.95, 1.7, 0), .16, .02, dark)
    tube([(2.95, 1.7, 0), (2.95, 1.7, 1.75), (2.8, 1.62, 1.95), (2.5, 1.45, 1.93)], .009, dark, smooth_curve=True)
    lathe([(.03, .17), (.07, .15), (.17, .02), (.18, 0)], dark, c=(2.46, 1.43, 1.76))
    sphere((2.46, 1.43, 1.8), .05, emission('bulb', '#ffd9a8', 60))
    # large canvas over the sofa
    box(-2.75, 2.955, 1.22, -.35, 2.99, 2.62, oaks)
    m, g, b = new_mat('canvas')
    v = g.coord('World')
    n = g.noise(v, .9, 5, .55, 1.6)
    col = g.ramp(n, [(0, '#e6dccb'), (.44, '#ded1bc'), (.5, '#7a5b41'), (.53, '#3a332c'), (.6, '#b59b7b'), (1, '#e9e1d3')])
    g.ln(col, b.inputs['Base Color']); b.inputs['Roughness'].default_value = .95
    box(-2.72, 2.935, 1.25, -.38, 2.957, 2.59, m)
    level_camera((1.05, -3.75, 1.32), (-.35, 3), 25, horizon=-.02)
    render('atelier/reading.png' if k == 1 else 'test/reading.png', int(W * k), int(H_ * k), spp or 60)

if shot == 'stair':
    world_gradient([(-1, '#8a8680'), (0, '#dfe6ea'), (1, '#a9c2d6')], .55)
    sun(50, -152, 8.5, '#ffeccf', .5)
    bm_ = concrete('bm', '#c9c3b8', '#a8a196', boards=.12)
    conc = concrete('conc', '#c4bdb2', '#a19a8f')
    pl = plaster('pl', '#e9e3d8', .05)
    dark = pbr('dark', '#1f1c19', .4, .6)
    oak = wood('oak', '#b48a5d', '#86603a', .3, 3.4, 'X', 'Z', .4, gap=False)
    # shaft
    box(-2.6, 3.0, -.5, 2.8, 3.3, 7.5, bm_)
    box(2.4, -3, -.5, 2.8, 3.3, 7.5, pl)
    box(-2.9, -3, -.5, -2.6, 3.3, 7.5, pl)
    box(-2.9, -3.4, -.5, 2.8, 3.3, 0, conc)
    # roof with a round oculus: polygon ring
    a = np.linspace(0, 2 * np.pi, 65)[:-1]
    c0 = (-.35, .75); R = 1.15
    V, F = [], []
    N = 64
    sq = []
    for t in a:
        dx, dy = math.cos(t), math.sin(t)
        m_ = max(abs(dx), abs(dy))
        sq.append((c0[0] + dx / m_ * 7, c0[1] + dy / m_ * 7))
    for z in (6.4, 6.9):
        V += [(c0[0] + R * math.cos(t), c0[1] + R * math.sin(t), z) for t in a] + [(x, y, z) for x, y in sq]
    for i in range(N):
        j = (i + 1) % N
        F += [(i, j, N + j, N + i), (2 * N + i, 3 * N + i, 3 * N + j, 2 * N + j), (i, 2 * N + i, 2 * N + j, j)]
    me = D.meshes.new('roof'); me.from_pydata(V, [], F); me.update(); link(D.objects.new('roof', me), pl)
    # stair against the back wall, rising left to right, then a landing
    n = 15; run, rise = .285, .175
    for i in range(n):
        box(-2.0 + i * run, 1.75, i * rise + rise - .06, -2.0 + (i + 1) * run + .02, 3.0, i * rise + rise, conc, .004)
        box(-2.0 + i * run + run - .04, 1.75, i * rise, -2.0 + (i + 1) * run, 3.0, i * rise + rise, conc)
    zl = n * rise
    pts = [(-2.0 + .02, 0), (-2.0 + n * run, zl - .06), (-2.0 + n * run, zl - .34), (-2.0 + .42, 0)]
    for y in (1.75,):
        V = [(x, y, z) for x, z in pts] + [(x, 3.0, z) for x, z in pts]
        F = [(0, 1, 2, 3), (7, 6, 5, 4)] + [(i, i + 4, (i + 1) % 4 + 4, (i + 1) % 4) for i in range(4)]
        me = D.meshes.new('str'); me.from_pydata(V, [], F); me.update(); link(D.objects.new('str', me), conc)
    box(-2.0 + n * run, -3, zl - .3, 2.8, 3.0, zl, conc, .004)
    # blade balustrade
    tube([(-2.0, 1.8, .95), (-2.0 + n * run, 1.8, zl + .95), (2.3, 1.8, zl + .95)], .016, dark)
    for i in range(0, n, 1):
        x = -2.0 + (i + .5) * run
        tube([(x, 1.8, (i + 1) * rise), (x, 1.8, i * rise + rise + .82)], .005, dark)
    box(-2.35, -.1, 0, -1.2, .35, .42, oak, .006)
    lathe([(.001, 0), (.1, 0), (.17, .14), (.18, .28), (.1, .44), (.07, .5), (.085, .55)], pbr('clay', '#8a6f55', .85, bump=(16, .3, .01)), c=(1.75, .5, 0))
    W, H_ = 1200, 1500
    level_camera((.25, -6.2, 1.6), (-.1, 3), 32, horizon=.19)
    render('atelier/stair.png' if k == 1 else 'test/stair.png', int(W * k), int(H_ * k), spp or 60)
