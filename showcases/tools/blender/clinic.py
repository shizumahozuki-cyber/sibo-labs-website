"""Novacare Dental: treatment room, reception, instruments, and the tooth models used on service pages.
usage: clinic.py room|reception|tray|tooth|implant|aligner|brace|check [scale] [spp]"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
TR = shot in ('tooth', 'implant', 'aligner', 'brace', 'check', 'clean', 'kids')
s = reset(exposure=.35, bounces=10, transparent=TR, look='AgX - Base Contrast' if not TR else 'None', view='AgX' if not TR else 'Khronos PBR Neutral')
white = pbr('white', '#f4f6f8', .35, coat=.25)
wallm = plaster('wallm', '#eef2f5', .03, .9, .08)
bluew = plaster('bluew', '#cfe0ef', .03, .9, .08)
navy = pbr('navy', '#1c3a66', .45)
sky = pbr('sky', '#7fb2e2', .42)
uph = fabric('uph', '#2f6fb4', '#285f9c', weave=500, rough=.55, bump=.05, sheen=.05)
steel = pbr('steel', '#c9ced3', .22, 1.0)
chrome = pbr('chrome', '#e4e8ec', .08, 1.0)
rubber = pbr('rubber', '#3a4550', .6)
floorm = wood('floorm', '#d8c4a6', '#bfa683', .18, 1.8, 'Y', 'X', .42)
oak = wood('oak', '#d3b48a', '#b8946a', .09, 3.0, 'Z', 'X', .5)
oakh = wood('oakh', '#d3b48a', '#b8946a', .4, 3.0, 'X', 'Z', .5, gap=False)
glass = glass_arch('glass')
frost = sheer('frost', '#f5fafe', .62)
leaf = leaf_mat('leaf', '#3f7a45', '#86b86a', .3, .5)
glow = emission('glow', '#ffffff', 6)
W, H_ = 1560, 1040


def plant(loc, h, n=26, seed=0, pot=white, r=.17, ph=.36):
    lathe([(.001, 0), (r * .8, 0), (r, ph * .5), (r * 1.02, ph), (r * .9, ph), (r * .88, ph - .03), (.001, ph - .04)], pot, c=loc, smooth=False)
    rg = np.random.default_rng(seed)
    V, F = [], []
    b = 0
    for i in range(n):
        az = rg.uniform(0, 6.283); el = rg.uniform(.55, 1.45); L = h * rg.uniform(.55, 1)
        m = 12
        t = np.linspace(0, 1, m)
        th = el - 1.15 * t ** 1.6
        x = np.cumsum(np.cos(th)) * L / m; z = np.cumsum(np.sin(th)) * L / m
        w = .055 * np.sin(np.pi * np.clip(t * .96 + .04, 0, 1)) ** .7 * (1 + .3 * h)
        c = np.stack([x * math.cos(az), x * math.sin(az), z], -1) + np.array([loc[0], loc[1], loc[2] + ph - .05])
        sd = np.array([-math.sin(az), math.cos(az), 0])
        up = np.array([0, 0, .25])
        V += [c - sd * w[:, None] + up * w[:, None], c, c + sd * w[:, None] + up * w[:, None]]
        a = np.arange(m - 1)
        F += [np.stack([b + a, b + a + 1, b + a + 1 + m, b + a + m], -1), np.stack([b + a + m, b + a + 1 + m, b + a + 1 + 2 * m, b + a + 2 * m], -1)]
        b += 3 * m
    return mesh_np('plant', np.concatenate(V), np.concatenate(F), leaf, True)


def dental_chair(loc, rot):
    e = D.objects.new('chair', None); bpy.context.collection.objects.link(e)
    P = []
    A = P.append
    # base and column
    A(cbox((0, .1, .04), (.62, 1.0, .08), white, .035, seg=5))
    A(cbox((0, .15, .28), (.3, .46, .44), white, .1, seg=6))
    # one continuous reclined shell: profile in YZ, foot at -Y, head at +Y
    prof = np.array([(-1.02, .60), (-.62, .545), (-.18, .52), (.10, .53), (.28, .60), (.62, .82), (.94, 1.03)])
    q = np.linspace(0, len(prof) - 1, 60)
    i = np.clip(q.astype(int), 0, len(prof) - 2); f = q - i
    from numpy import interp
    cy = np.interp(q, range(len(prof)), prof[:, 0]); cz = np.interp(q, range(len(prof)), prof[:, 1])
    ker = np.ones(9) / 9
    cy = np.convolve(np.pad(cy, 4, 'edge'), ker, 'valid'); cz = np.convolve(np.pad(cz, 4, 'edge'), ker, 'valid')
    T = np.stack([np.gradient(cy), np.gradient(cz)], -1); T /= np.linalg.norm(T, axis=1)[:, None]
    N_ = np.stack([-T[:, 1], T[:, 0]], -1)
    u = np.linspace(0, 1, 60)
    hw = .29 + .04 * np.sin(np.pi * u) - .07 * np.clip((u - .82) / .18, 0, 1) ** 2 - .06 * np.clip((.16 - u) / .16, 0, 1) ** 2

    def shell(off0, off1, wk, mat, crown):
        m = 28
        ang = np.linspace(0, 2 * np.pi, m, endpoint=False)
        ca, sa = np.cos(ang), np.sin(ang)
        sx = np.sign(ca) * np.abs(ca) ** .35; sy = np.sign(sa) * np.abs(sa) ** .55
        V = []
        for j in range(60):
            endk = min(1, (min(j, 59 - j) / 4 + .25)) ** .6
            x = sx * hw[j] * wk * (.9 + .1 * endk)
            o = (off0 + off1) / 2 + sy * (off1 - off0) / 2 * endk + (sy > 0) * crown * (np.abs(sx) ** 3)
            V.append(np.stack([x, cy[j] + N_[j, 0] * o, cz[j] + N_[j, 1] * o], -1))
        V = np.concatenate(V)
        F = [(j * m + a, j * m + (a + 1) % m, (j + 1) * m + (a + 1) % m, (j + 1) * m + a) for j in range(59) for a in range(m)]
        ob = mesh_np('shell', V, F, mat, True)
        n = len(V)
        cap = mesh_np('cap', V, [(0, 1, 2, 3)], mat)
        D.objects.remove(cap)
        fa = [list(range(m))[::-1], [59 * m + a for a in range(m)]]
        me = D.meshes.new('caps'); me.from_pydata(V.tolist(), [], fa); me.update()
        c2 = link(D.objects.new('caps', me), mat); P.append(c2)
        return ob
    A(shell(-.05, .035, 1.0, white, 0))
    A(shell(.035, .13, .95, uph, .03))
    # headrest
    A(cbox((0, 1.12, 1.17), (.27, .26, .1), uph, .045, tilt=(33, 0), seg=6))
    A(tube([(0, .9, .98), (0, 1.1, 1.12)], .018, steel))
    for sx in (-1, 1):                                     # armrests
        A(tube([(sx * .36, .3, .6), (sx * .39, .24, .78), (sx * .39, -.05, .8)], .02, white, smooth_curve=True))
        A(cbox((sx * .39, .04, .81), (.075, .42, .05), uph, .022, seg=5))
    # delivery arm with instrument tray
    A(tube([(.3, .3, .3), (.62, .3, .34), (.78, .1, .7), (.8, -.1, 1.02)], .028, white, smooth_curve=True))
    A(cbox((.72, -.28, 1.06), (.52, .36, .045), white, .02, seg=5))
    A(cbox((.72, -.27, 1.085), (.42, .24, .01), steel, .004))
    for i in range(5):
        x = .55 + i * .085
        A(tube([(x, -.44, 1.09), (x, -.5, 1.16), (x, -.49, 1.27)], .009, steel, smooth_curve=True))
        A(tube([(x, -.44, 1.08), (x + .01, -.5, .9), (x + .02, -.36, .74), (x + .03, -.16, .92)], .006, rubber, smooth_curve=True))
    # operating light on a jointed arm
    A(cyl((-.5, .55, 0), .035, 1.0, white))
    A(tube([(-.5, .55, .95), (-.5, .55, 1.95), (-.44, .6, 2.05), (.1, .86, 2.12)], .02, white))
    A(tube([(.1, .86, 2.12), (.16, .9, 2.06), (.1, .72, 1.83)], .016, white))
    A(cbox((.08, .66, 1.8), (.36, .19, .07), white, .035, tilt=(-24, 0), seg=6))
    A(cbox((.08, .65, 1.765), (.28, .12, .006), glow, .002, tilt=(-24, 0)))
    # spittoon
    A(cbox((-.46, .3, .45), (.24, .34, .5), white, .07, seg=6))
    A(lathe([(.001, .03), (.09, .035), (.135, .085), (.14, .1), (.12, .1), (.1, .06), (.001, .045)], white, c=(-.46, .3, .72), smooth=False))
    for o in P:
        if o.parent is None:
            o.parent = e
    e.location = loc
    e.rotation_euler = (0, 0, math.radians(rot))
    return e


if shot == 'room':
    world_gradient([(-1, '#dfe8ee'), (0, '#ffffff'), (.4, '#e2effa'), (1, '#b9d7f2')], 2.4)
    sun(38, -58, 2.6, '#fff4e4', 3)
    box(-3.4, -4.6, -.2, 3.6, 3.4, 0, floorm)
    box(-3.4, -4.6, 2.9, 3.6, 3.4, 3.05, wallm)
    box(3.5, -4.6, 0, 3.7, 3.4, 2.9, wallm)
    box(-3.4, -4.8, 0, 3.6, -4.6, 2.9, wallm)
    # back wall: blue panel, oak niche, cabinets
    box(-3.4, 3.2, 0, 3.6, 3.4, 2.9, bluew)
    box(-.2, 2.62, .1, 3.5, 3.2, .86, white, .01)
    box(-.24, 2.58, .86, 3.5, 3.2, .9, oakh, .004)
    for i in range(6):
        x = -.2 + i * .617
        box(x + .004, 2.6, .12, x + .612, 2.625, .84, white, .006)
        box(x + .23, 2.585, .72, x + .39, 2.6, .735, steel)
    box(-.2, 2.84, 1.55, 3.5, 3.2, 2.3, oak)
    for i in range(4):
        x = -.17 + i * .92
        box(x, 2.82, 1.58, x + .88, 2.85, 2.27, white if i != 1 else oak, .006)
    cbox((2.7, 2.86, .95), (.5, .34, .1), white, .03)                                    # basin
    tube([(2.7, 3.1, .9), (2.7, 3.1, 1.2), (2.7, 3.0, 1.27), (2.7, 2.9, 1.22)], .014, chrome, smooth_curve=True)
    # monitor
    cbox((.95, 3.02, 1.24), (.74, .035, .44), pbr('bz', '#10151b', .3), .012)
    cbox((.95, 2.998, 1.24), (.7, .004, .4), emission('scr', '#8fc2f0', 1.2), .002)
    for i in range(5):
        lathe([(.001, 0), (.04, 0), (.042, .12), (.03, .13)], [white, sky, navy][i % 3], c=(1.7 + i * .11, 2.95, .9))
    plant((.18, 2.88, .9), .38, 18, 4, white, .08, .13)
    # window wall, left: frosted band low, sky above
    for a, b in ((-4.6, -4.2), (3.0, 3.4)):
        box(-3.6, a, 0, -3.4, b, 2.9, wallm)
    box(-3.6, -4.2, 0, -3.4, 3.0, .42, wallm)
    box(-3.6, -4.2, 2.62, -3.4, 3.0, 2.9, wallm)
    glazing((-3.5, -4.2), (-3.5, 3.0), .42, 2.62, glass, white, 5, t=.05, d=.08)
    mesh_np('frost', [(-3.47, -4.2, .42), (-3.47, 3.0, .42), (-3.47, 3.0, 1.32), (-3.47, -4.2, 1.32)], [(0, 1, 2, 3)], frost)
    for i, (x, y, h) in enumerate(((-6, 1, 5), (-7, -2.4, 6), (-8.5, 3.2, 7), (-9, -.4, 6.5), (-11, 6, 8))):
        tree(['aspen1', 'ash1'][i % 2], (x, y, -2.6), h, i * 70, tint='#9cbf72')
    dental_chair((-.55, -.35, 0), -28)
    # stool
    cyl((1.15, .75, .44), .2, .08, uph, bevel=.03)
    cyl((1.15, .75, .08), .022, .38, chrome)
    for i in range(5):
        a = i * 1.2566
        tube([(1.15, .75, .1), (1.15 + .27 * math.cos(a), .75 + .27 * math.sin(a), .06)], .014, chrome)
        sphere((1.15 + .27 * math.cos(a), .75 + .27 * math.sin(a), .03), .028, rubber, 16)
    for (x, y) in ((-1.6, -1.8), (.4, -1.8), (2.2, -1.8), (-1.6, .8), (.4, .8), (2.2, .8)):
        cyl((x, y, 2.885), .075, .012, glow)
        area((x, y, 2.87), (x, y, 0), .3, 9, '#fff6ea')
    plant((2.95, 1.55, 0), 1.25, 30, 2, white, .21, .46)
    level_camera((1.95, -3.75, 1.30), (-.62, 1.2), 29, horizon=-.075, shift_x=.0)
    render('novacare/room.png' if k == 1 else 'test/room.png', int(W * k), int(H_ * k), spp or 46)

if shot == 'reception':
    world_gradient([(-1, '#dfe8ee'), (0, '#ffffff'), (.4, '#e2effa'), (1, '#b9d7f2')], 2.2)
    sun(33, 64, 3.0, '#fff1de', 2)
    box(-5, -5, -.2, 5, 4, 0, floorm)
    box(-5, -5, 3.1, 5, 4, 3.2, wallm)
    box(-5.2, -5, 0, -5, 4, 3.1, wallm)
    box(-5, 3.8, 0, 5, 4, 3.1, wallm)
    # slatted oak wall with lit logo field left plain
    for x in np.arange(-3.6, 1.6, .085):
        box(x, 3.72, 0, x + .045, 3.8, 3.1, oak)
    box(-3.65, 3.785, 0, 1.6, 3.8, 3.1, navy)
    # curved desk
    a = np.linspace(math.radians(200), math.radians(340), 50)
    out = [(-1.0 + 2.05 * math.cos(t), 3.35 + 1.5 * math.sin(t)) for t in a]
    inn = [(-1.0 + 1.5 * math.cos(t), 3.35 + 1.0 * math.sin(t)) for t in a[::-1]]
    ins = [(-1.0 + 1.97 * math.cos(t), 3.35 + 1.42 * math.sin(t)) for t in a]
    poly(ins + inn, .1, 1.02, white)
    n_ = len(a)
    for i in range(0, n_ - 1):
        (x0, y0), (x1, y1) = ins[i], ins[i + 1]
        t_ = math.degrees(math.atan2(y1 - y0, x1 - x0))
        cbox(((x0 + x1) / 2, (y0 + y1) / 2, .56), (.055, .03, .9), oak, .006, rot=t_)
    out2 = [(-1.0 + 2.12 * math.cos(t), 3.35 + 1.57 * math.sin(t)) for t in a]
    poly(out2 + inn, 1.02, 1.07, white, .01)
    cbox((-1.5, 2.45, 1.26), (.5, .03, .32), white, .012, rot=-12)
    cbox((-1.5, 2.5, 1.08), (.2, .14, .015), steel, .005)
    plant((.25, 2.5, 1.07), .34, 20, 3, white, .08, .13)
    for x, z in ((-1.9, 2.15), (-1.0, 2.35), (-.1, 2.15)):
        tube([(x, 2.4, 3.1), (x, 2.4, z)], .004, navy)
        lathe([(.02, .2), (.09, .16), (.17, .02), (.175, 0)], sky if x != -1.0 else navy, c=(x, 2.4, z - .2))
        sphere((x, 2.4, z - .15), .05, emission('bulb', '#fff0d8', 24))
    # waiting area: right, by tall windows
    glazing((5, 3.8), (5, -4.6), .15, 2.9, glass, white, 5, t=.05, d=.08)
    box(4.9, -5, 0, 5.1, 4, .15, wallm)
    box(4.9, -5, 2.9, 5.1, 4, 3.1, wallm)
    for i, (x, y, h) in enumerate(((8, 2, 5), (9.5, -1, 6.4), (11, 4, 7), (10, 1.4, 6), (13, -3, 8))):
        tree(['aspen1', 'ash1'][i % 2], (x, y, -1), h, i * 70, tint='#9cbf72')
    seat = fabric('seat', '#5c8fc4', '#4b7db3', bump=.4)
    seat2 = fabric('seat2', '#e7e3da', '#cfc9bd', bump=.5)
    sofa((3.9, 1.6, 0), 2.5, .92, seat, -90, cushions=3)
    sofa((3.2, -1.1, 0), 1.05, .9, seat2, 205, cushions=1)
    cyl((2.65, 1.2, 0), .4, .36, oakh, bevel=.01)
    for i in range(3):
        cbox((2.65, 1.2, .37 + i * .014), (.22, .29, .012), [navy, white, sky][i], .002, rot=i * 14)
    grid(40, 40, lambda u, v: (1.9 + 2.6 * u, -1.9 + 4.7 * v, .012 + .003 * np.sin(u * 60) * np.sin(v * 80)), fabric('rug', '#e6ebf0', '#cdd7e1', weave=60, bump=.8), 'rug')
    plant((4.35, 3.25, 0), 1.5, 34, 6, white, .24, .5)
    plant((-4.4, 3.1, 0), 1.35, 32, 8, white, .23, .5)
    for x in (-3.4, -1, 1.4, 3.6):
        for y in (-3, -.6):
            area((x, y, 3.05), (x, y, 0), .35, 14, '#fff6ea')
    box(-5, -1.6, 1.0, -4.95, 1.8, 2.3, oakh)
    for i, c in enumerate(('#cfe0ef', '#2f6fb4', '#e9d9bd')):
        box(-4.965, -1.5 + i * 1.12, 1.08, -4.94, -.5 + i * 1.12, 2.22, plaster('art%d' % i, c, .3))
    level_camera((-2.75, -3.6, 1.42), (.95, 2.9), 25, horizon=-.075)
    render('novacare/reception.png' if k == 1 else 'test/reception.png', int(W * k), int(H_ * k), spp or 46)

if shot == 'tray':
    world_gradient([(-1, '#c9d9e8'), (0, '#ffffff'), (1, '#dcebf8')], .9)
    area((-1.2, .9, 1.6), (0, 0, 0), 1.3, 46, '#ffffff', size_y=1.0)
    area((1.4, -.6, 1.2), (0, 0, 0), .8, 14, '#cfe3f7')
    box(-3, -3, -.05, 3, 3, 0, pbr('cloth', '#bcd5ec', .8, bump=(90, .15, .002)))
    cbox((0, 0, .012), (.86, .5, .02), steel, .009, rot=-14, seg=5)
    cbox((0, 0, .0235), (.80, .44, .006), pbr('paper', '#eef4f9', .85, bump=(120, .12, .001)), .002, rot=-14)
    R_ = math.radians(-14)
    def pt(x, y, z): return (x * math.cos(R_) - y * math.sin(R_), x * math.sin(R_) + y * math.cos(R_), z)
    def handle(x, y0=-.17, y1=.05):
        for i in range(24):
            y = y0 + (y1 - y0) * i / 24
        tube([pt(x, y0, .036), pt(x, y1, .036)], .0062, chrome)
        for i in range(16):
            y = y0 + .03 + i * .0052
            tube([pt(x - .0063, y, .036), pt(x + .0063, y, .036)], .0035, chrome, res=2)
    handle(-.24); tube([pt(-.24, .05, .036), pt(-.24, .1, .038), pt(-.236, .125, .046)], .0026, chrome)          # mirror
    o = cyl((0, 0, 0), .0165, .003, chrome, 48); o.location = pt(-.233, .142, .05); o.rotation_euler = (math.radians(28), 0, R_)
    handle(-.12); tube([pt(-.12, .05, .036), pt(-.12, .1, .037), pt(-.104, .13, .04), pt(-.118, .152, .04), pt(-.13, .146, .038)], .0018, chrome, smooth_curve=True)
    handle(0.0); tube([pt(0, .05, .036), pt(0, .11, .037), pt(.012, .14, .04), pt(.004, .165, .046)], .0018, chrome, smooth_curve=True)
    for sx in (-1, 1):                                                                                          # tweezers
        tube([pt(.13 + sx * .002, -.17, .036), pt(.13 + sx * .016, -.04, .036), pt(.13 + sx * .012, .07, .036), pt(.13 + sx * .002, .15, .036)], .0042, chrome, smooth_curve=True)
    lathe([(.001, .004), (.036, .004), (.042, .026), (.044, .03), (.04, .03), (.034, .012), (.001, .01)], white, c=pt(.27, .1, .026), smooth=False)
    for i in range(7):
        a = i * .9
        sphere(pt(.27 + .018 * math.cos(a) * (i % 3) / 1.5, .1 + .018 * math.sin(a) * (i % 3) / 1.5, .05), .0105, pbr('cotton%d' % i, '#ffffff', 1, sheen=.6), 16)
    cbox(pt(.27, -.08, .03), (.1, .16, .012), sky, .004, rot=-14)
    camera((.18, -1.02, .62), (.015, .0, .02), 62, fstop=2.2, focus=1.13)
    render('novacare/tray.png' if k == 1 else 'test/tray.png', int(1200 * k), int(900 * k), spp or 46)


# ---------------------------------------------------------------- tooth models
def molar(mat, loc=(0, 0, 0), sc=1.0, crown_only=False, cut=None, seed=0, incisor=False):
    """Tooth built from a radial height field: crown with cusps, narrowing to a neck, then two or three roots."""
    nu, nv = 160, 120
    u = np.linspace(0, 2 * np.pi, nu, endpoint=False)
    v = np.linspace(0, 1, nv)
    U, Vv = np.meshgrid(u, v, indexing='ij')
    th = Vv * np.pi * .5                       # 0 top centre .. pi/2 rim
    # crown: superellipse plan, cusped top
    def plan(a):
        n = 3.0
        rx, ry = (1.0, .92) if not incisor else (.78, .42)
        return (np.abs(np.cos(a) / rx) ** n + np.abs(np.sin(a) / ry) ** n) ** (-1 / n)
    P0 = plan(U)
    prof = np.where(Vv < .5, np.sin(Vv / .5 * np.pi / 2) ** .62, 1 + .07 * np.sin((Vv - .5) / .5 * np.pi) - .20 * ((Vv - .5) / .5) ** 2.2)
    R = P0 * prof
    X, Y = R * np.cos(U), R * np.sin(U)
    if incisor:
        Zt = 1.2 - .12 * np.abs(X) ** 2 - .9 * (np.abs(Y) / .42) ** 2.4 * .35
    else:
        cus = np.zeros_like(X)
        for cx, cy, h in ((.48, .44, .36), (-.46, .46, .33), (.47, -.45, .31), (-.45, -.45, .34)):
            cus += h * np.exp(-(((X - cx) ** 2 + (Y - cy) ** 2) / .12))
        fis = .16 * np.exp(-(X / .09) ** 2) * np.exp(-(Y / .75) ** 4) + .14 * np.exp(-(Y / .09) ** 2) * np.exp(-(X / .75) ** 4)
        Zt = .78 + cus - fis * .55 - .32 * np.clip(np.hypot(X, Y) - .72, 0, 1) ** 1.2 * 2
    Zs = np.where(Vv < .5, Zt, 0)
    zr = Zt[:, nv // 2 - 1][:, None]
    q = np.clip((Vv - .5) / .5, 0, 1)
    Zside = zr * (1 - q) + (-.42) * q - .10 * np.sin(q * np.pi)
    Z = np.where(Vv < .5, Zs, Zside)
    Q = np.stack([X, Y, Z], -1).reshape(-1, 3) * sc + np.array(loc)
    i, j = np.meshgrid(np.arange(nu), np.arange(nv - 1), indexing='ij')
    F = np.stack([i * nv + j, i * nv + j + 1, ((i + 1) % nu) * nv + j + 1, ((i + 1) % nu) * nv + j], -1).reshape(-1, 4)
    o = mesh_np('crown', Q, F, mat, True)
    sm = o.modifiers.new('s', 'SMOOTH'); sm.factor = .5; sm.iterations = 26
    return o


def roots(mat, loc=(0, 0, 0), sc=1.0, incisor=False):
    P = [((-.40, .0), (-.62, .05), 1.75), ((.40, .0), (.60, -.04), 1.65)] if not incisor else [((0, 0), (.06, 0), 2.0)]
    me_v, me_f, b = [], [], 0
    for (x0, y0), (x1, y1), L in P:
        n, m = 40, 48
        t = np.linspace(0, 1, n); a = np.linspace(0, 2 * np.pi, m, endpoint=False)
        T, A = np.meshgrid(t, a, indexing='ij')
        rx = (.50 if not incisor else .60) * (1 - T) ** .62 + .02; ry = (.70 if not incisor else .36) * (1 - T) ** .62 + .02
        cx = x0 + (x1 - x0) * T ** 1.1 + .16 * np.sign(x1) * np.sin(T * np.pi) * (0 if incisor else 1)
        cy = y0 + (y1 - y0) * T
        V = np.stack([cx + rx * np.cos(A), cy + ry * np.sin(A), -.28 - L * T], -1).reshape(-1, 3)
        i, j = np.meshgrid(np.arange(n - 1), np.arange(m), indexing='ij')
        F = np.stack([i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j], -1).reshape(-1, 4)
        me_v.append(V); me_f.append(F + b); b += len(V)
    V = np.concatenate(me_v) * sc + np.array(loc)
    o = mesh_np('roots', V, np.concatenate(me_f), mat, True)
    return o


if TR:
    world_gradient([(-1, '#b8d2ea'), (0, '#ffffff'), (1, '#eef6ff')], .75)
    area((-4, -4, 6), (0, 0, 0), 4, 520, '#ffffff', size_y=3)
    area((5, -2, 2), (0, 0, 0), 2, 160, '#bcd9f7', size_y=4)
    area((0, 5, 3), (0, 0, 0), 5, 260, '#8fc0f2', size_y=2)
    enamel = pbr('enamel', '#f6f8fa', .12, coat=.9, sss=.22)
    enamel.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value = (.25, .22, .18)
    rootm = pbr('rootm', '#efe3c9', .38, coat=.2, sss=.2)
    ti = pbr('ti', '#aeb9c6', .24, 1.0)
    gum = pbr('gum', '#e58f93', .28, coat=.6, sss=.35)
    clear = glass_arch('clear', '#f0f7ff', 1.5)
    blue = pbr('blue', '#2f7de1', .28, coat=.7)
    navyc = pbr('navyc', '#16356b', .35, coat=.4)
    W2, H2 = 1000, 1000
    if shot == 'tooth':
        molar(enamel); roots(rootm)
        camera((2.6, -6.2, 2.3), (0, 0, -.62), 56)
    if shot == 'clean':
        molar(enamel, sc=1.0); roots(rootm)
        tube([(2.6, -.2, 1.9), (1.5, -.1, 1.6)], .16, blue)
        tube([(1.5, -.1, 1.6), (.35, 0, 1.42)], .13, pbr('w2', '#f7fafc', .3, coat=.6))
        rg = np.random.default_rng(2)
        br = pbr('br', '#7db8f0', .4)
        for i in range(9):
            for j in range(5):
                x, y = .28 + i * .085, -.17 + j * .085
                z = 1.32 + (x - .28) * .16
                tube([(x, y, z + .1), (x + rg.normal(0, .01), y + rg.normal(0, .01), z - .24)], .024, br if (i + j) % 2 else enamel, res=2)
        camera((3.0, -6.4, 2.5), (.42, 0, -.28), 48)
    if shot == 'implant':
        molar(enamel, (0, 0, 1.15), .95)
        cyl((0, 0, .15), .36, .6, ti, 64, r2=.30, bevel=.02)
        prof = [(.30, .1)]
        z = .05
        while z > -1.9:
            r0 = .40 - .12 * (.05 - z) / 1.95
            prof += [(r0, z), (r0, z - .035), (r0 - .085, z - .085), (r0 - .085, z - .12)]
            z -= .15
        prof += [(.16, -2.0), (.001, -2.08)]
        lathe(prof, ti, 96, smooth=False)
        o = lathe([(1.5, -.28), (1.5, .0), (1.2, .12), (.62, .12), (.42, .04), (.42, -.28)], gum, 96)
        camera((2.6, -6.9, 1.9), (0, 0, .12), 48)
    if shot == 'aligner':
        n = 12
        for i in range(n):
            a = math.radians(200 + i * 140 / (n - 1))
            x, y = 2.35 * math.cos(a), 3.1 * math.sin(a) + 1.3
            big = abs(i - 5.5) > 2.6
            sc = .37 if big else .33
            w = .33 if big else .30
            o = cbox((x, y, 0), (w * 1.36, .50 if big else .30, .62), enamel, .14, rot=math.degrees(a) + 90, seg=8)
            o2 = cbox((x, y, .012), (w * 1.36 + .10, (.50 if big else .30) + .13, .70), clear, .17, rot=math.degrees(a) + 90, seg=8)
        aa = np.linspace(math.radians(196), math.radians(344), 60)
        tube([(2.35 * math.cos(t), 3.1 * math.sin(t) + 1.3, -.42) for t in aa], .30, gum, res=10)
        camera((0.6, -6.6, 3.9), (0, -.55, -.05), 50)
    if shot == 'brace':
        for i in range(5):
            x = (i - 2) * .98
            y = -.30 + .11 * (i - 2) ** 2
            w = .92 if i in (1, 2, 3) else .86
            o = cbox((x, y, .1), (w * .94, .42, 1.42 - .09 * abs(i - 2)), enamel, .2, rot=(i - 2) * 9, seg=10)
            cbox((x, y - .25, .12), (.3, .1, .28), ti, .03, rot=(i - 2) * 9, seg=4)
            cbox((x, y - .31, .22), (.3, .06, .07), ti, .02, rot=(i - 2) * 9)
            cbox((x, y - .31, .02), (.3, .06, .07), ti, .02, rot=(i - 2) * 9)
            c_ = [navyc, blue, navyc, blue, navyc][i]
            t = np.linspace(0, 2 * np.pi, 40)[:-1]
            tube([(x + .15 * math.cos(q), y - .33, .12 + .15 * math.sin(q)) for q in t], .028, c_, cyclic=True)
        tube([((q - 2) * .98, -.62 + .11 * (q - 2) ** 2, .12) for q in np.linspace(-.45, 4.45, 40)], .032, ti)
        aa = np.linspace(-.5, 4.5, 60)
        tube([((q - 2) * .98, -.24 + .11 * (q - 2) ** 2, -.72 + .10 * math.cos(q * 6.283)) for q in aa], .34, gum, res=10)
        camera((1.5, -7.0, 1.1), (0, 0, -.12), 44)
    if shot == 'check':
        molar(enamel, (0, 0, 0), .92); roots(rootm, (0, 0, 0), .92)
        o = lathe([(.001, 0), (.66, 0), (.72, .05), (.72, .1), (.68, .13)], ti, 96, smooth=False)
        o.location = (1.0, -.9, .75); o.rotation_euler = (math.radians(64), 0, math.radians(26))
        m_ = cyl((0, 0, 0), .66, .02, pbr('mir', '#dfefff', .02, 1.0), 96); m_.location = (1.0 - .03, -.9 - .06, .75 + .06); m_.rotation_euler = (math.radians(64), 0, math.radians(26))
        tube([(1.42, -.8, .22), (2.1, -.7, -.7), (2.9, -.6, -2.0)], .075, ti)
        camera((2.0, -6.6, 1.7), (.55, 0, -.45), 48)
    render('novacare/%s.png' % shot if k == 1 else 'test/%s.png' % shot, int(W2 * k), int(H2 * k), spp or 48)
