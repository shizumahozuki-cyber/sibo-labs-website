"""Maison Solene / interiors. usage: solene_int.py suite|dining|spa|still [scale] [spp]"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=.4, bounces=10)
lime = plaster('lime', '#e9dfce', .08, .9, .2)
stonew = stone('stonew', '#cdbb9d', '#ab946f', .7, dist=.8)
trav = stone('trav', '#d9ccb5', '#bba78a', .36, (1.2, .8), vary=.18)
teak = wood('teak', '#a87c50', '#75502f', .11, 3.2, 'X', 'Y', .45)
teaky = wood('teaky', '#a87c50', '#75502f', .11, 3.2, 'Y', 'X', .45)
teakz = wood('teakz', '#a87c50', '#75502f', .09, 3.2, 'Z', 'X', .45)
metal = pbr('bronze', '#4c3826', .32, .9)
brass = pbr('brass', '#b48a4e', .24, 1.0)
dark = pbr('dark', '#2a211a', .5)
glass = glass_arch('glass')
linen = fabric('linen', '#f3ece0', '#d5c9b6', fold=3.2)
sand = fabric('sand', '#cdb792', '#a68e68')
clay = pbr('clay', '#a47c58', .85, bump=(16, .35, .012))
sh = sheer('sheer', '#fbf4e8', .42)
trunk = pbr('trunk', '#7a6650', .9, bump=(16, .6, .02))
palmleaf = leaf_mat('palmleaf', '#3d5c25', '#7f9a44', .35, .45)
W, H_ = 1500, 1000


def seaside(sky, strength, seac, zsea=-14, y=14, haze='#d9e4e6'):
    world_gradient(sky, strength)
    sea = water('sea', seac[0], seac[1], .5, .16, .06, .7, .97, (1, 2.4, 1))
    plane(-2500, y, 2500, 4000, zsea, sea)
    capem = ground('cape', '#5f6a4d', '#46523c', '#8a8262', scale=.05)

    def cape(x, y_):
        d = np.sqrt(((x - 330) / 230) ** 2 + ((y_ - 900) / 140) ** 2)
        return zsea - 1 + 84 * np.clip(1 - d, 0, 1) ** .85 * (1 + .16 * np.sin(x * .04) * np.cos(y_ * .05))
    grid(110, 70, lambda u, v: (80 + u * 520, 740 + v * 320, cape(80 + u * 520, 740 + v * 320)), capem, 'cape')
    haze_all(haze, 200, 1500, .9, skip=('glass', 'water', 'sea', 'sheer'))


if shot == 'suite':
    # bed on the left wall facing the sea, doors wide open to a terrace with a plunge pool
    box(-4.2, -4, -.2, 4.4, 4.0, 0, trav)
    box(-4.4, -4, 0, -4.2, 4.0, 3.3, lime)
    box(4.4, -4, 0, 4.6, 4.0, 3.3, lime)
    box(-4.4, -4.2, 0, 4.6, -4.0, 3.3, lime)
    box(-4.4, -4.2, 3.3, 4.6, 6.4, 3.5, lime)
    box(-4.2, -4, 3.26, 4.4, 6.3, 3.3, teak)
    for x in np.arange(-3.6, 4.4, 1.3):
        box(x, -4, 3.06, x + .1, 6.3, 3.27, teaky)
    # sea side: slim frames, two leaves slid open
    for a, b in ((-4.2, -3.3), (2.9, 4.4)):
        glazing((a, 4.0), (b, 4.0), 0, 3.0, glass, metal, 1, t=.05, d=.07)
    box(-4.2, 3.95, 3.0, 4.4, 4.05, 3.06, metal)
    curtain((-4.0, 3.72), (-2.75, 3.72), .01, 3.02, sh, seed=3, amp=.075, waves=11)
    curtain((2.7, 3.72), (4.2, 3.72), .01, 3.02, sh, seed=9, amp=.075, waves=13)
    # headboard wall and bed (head against -X wall, foot to +X)
    box(-4.2, -2.35, 0, -4.12, 2.0, 1.35, sand, .02)
    for y in np.arange(-2.35, 2.0, .545):
        box(-4.13, y, .02, -4.06, y + .53, 1.33, sand, .03, seg=4)
    box(-4.05, -1.25, .0, -1.75, 1.0, .26, teak, .02)
    cbox((-2.92, -.12, .42), (2.18, 2.1, .3), linen, .09, seg=5)
    drape((-2.62, -.12, .585), (1.7, 2.34, .34), linen, 4, .02, 80)
    drape((-2.02, -.12, .63), (.62, 2.42, .36), sand, 9, .018, 60)
    for y in (-.62, .4):
        cbox((-3.76, y, .82), (.2, .82, .56), linen, .1, tilt=(0, -20), seg=6)
        cbox((-3.52, y + .02, .74), (.18, .74, .46), linen, .1, tilt=(0, -28), seg=6)
    cbox((-3.3, -.1, .7), (.14, .62, .32), clay if False else fabric('acc', '#a97d55', '#875f3d'), .07, tilt=(0, -34), seg=6)
    for y in (-1.75, 1.5):
        box(-4.1, y - .28, .28, -3.62, y + .28, .34, teak, .01)
        lathe([(.001, 0), (.07, 0), (.1, .1), (.05, .22), (.02, .25)], clay, c=(-3.86, y, .34))
        lathe([(.1, .24), (.17, 0)], emission('shade%d' % int(y), '#ffd9a8', 2.6), c=(-3.86, y, .58))
    # chaise and side table near the opening
    cbox((2.1, 1.9, .24), (.95, 1.9, .3), linen, .1, rot=-14, seg=5)
    cbox((2.38, 2.72, .6), (.95, .22, .62), linen, .09, rot=-14, tilt=(-14, 0), seg=5)
    cyl((1.15, 2.35, 0), .2, .46, stonew, bevel=.01)
    lathe([(.001, 0), (.035, .005), (.04, .07), (.034, .11)], glass_arch('gl2', '#f4f7f4'), c=(1.12, 2.35, .46))
    grid(50, 50, lambda u, v: (-3.2 + 4.6 * u, -2.2 + 4.4 * v, .012 + .003 * np.sin(u * 60) * np.sin(v * 57)), fabric('rug', '#dccdb4', '#bfa988', weave=60, bump=.9), 'rug')
    # terrace, plunge pool, low wall, palm
    box(-7, 4.0, -.2, 7, 8.4, -.02, trav)
    box(-3.4, 8.4, -1.4, 5, 12.4, -1.3, pbr('pt', '#2f7f86', .4))
    plane(-3.4, 8.4, 5, 12.4, -.06, water('pool', '#1f7f88', '#7ccbc7', .09, 1.1, .0, .05, .35))
    box(-7, 8.4, -1, -3.4, 12.4, -.02, trav)
    box(5, 8.4, -1, 7, 12.4, -.02, trav)
    palm((-4.9, 11.4, -.5), 5.2, (.6, .3), 22, 2.7, 3, (trunk, palmleaf))
    palm((6.4, 13.6, -2), 7.4, (-.5, .2), 22, 2.8, 8, (trunk, palmleaf))
    seaside([(-1, '#9fb0ae'), (-.01, '#f3efe6'), (.08, '#dbe8ec'), (.35, '#9cc3dc'), (1, '#5f9ccb')], 1.5, ('#1f7286', '#3f9fae'))
    sun(34, 48, 5.2, '#ffe6c4', .8)
    s.view_settings.exposure = .95
    area((2.2, -3.6, 2.6), (-1, 1, .4), 3.4, 150, '#fff1dc', size_y=1.6)
    area((3.9, 0, 2.2), (-2, 0, .5), 2.6, 90, '#fff1dc', size_y=1.6)
    level_camera((3.7, -3.55, 1.42), (-2.35, 3.0), 22, horizon=-.03)
    render('solene/suite.png' if k == 1 else 'test/suite.png', int(W * k), int(H_ * k), spp or 52)

if shot == 'dining':
    # a table at the edge of the terrace after sunset, woven pendants under a pergola
    box(-8, -6, -.2, 8, 5.0, 0, trav)
    box(-8, 4.6, 0, 8, 5.0, .42, stonew, .01)
    for x in (-3.4, 3.6):
        for y in (-3.2, 4.2):
            box(x - .11, y - .11, 0, x + .11, y + .11, 3.1, teakz)
    for y in (-3.2, 4.2):
        box(-4.2, y - .08, 3.1, 4.4, y + .08, 3.34, teak)
    for x in np.arange(-4, 4.3, .42):
        box(x, -4.0, 3.34, x + .07, 5.0, 3.52, teaky)
    box(-1.6, .1, .72, 1.75, 1.3, .77, teak, .012)
    for x in (-1.2, 1.35):
        box(x - .07, .3, 0, x + .07, 1.1, .72, teakz)
    ch = wood('chw', '#8a6440', '#5b3d24', .3, 2, 'Z', 'X', .45, gap=False)
    def chair(x, y, r):
        e = D.objects.new('chair', None); bpy.context.collection.objects.link(e); e.location = (x, y, 0); e.rotation_euler = (0, 0, math.radians(r))
        P = [cbox((0, 0, .45), (.54, .52, .09), linen, .04), cbox((0, .25, .74), (.54, .05, .42), sand, .025, tilt=(-9, 0))]
        for dx in (-.24, .24):
            for dy in (-.22, .24):
                P.append(tube([(dx * 1.06, dy * 1.08, 0), (dx, dy, .44 if dy < 0 else .95)], .016, ch))
        P.append(tube([(-.26, .26, .95), (.26, .26, .95)], .015, ch))
        for o in P: o.parent = e
    for x in (-.95, .08, 1.1):
        chair(x, 1.72, 0); chair(x, -.32, 180)
    plate = pbr('plate', '#efe6d6', .25, coat=.4)
    gl = glass_arch('gl', '#fbfdfc')
    wine = pbr('wine', '#4a0d18', .05, trans=0, coat=1)
    flame = emission('flame', '#ffab55', 60)
    for x in (-.95, .08, 1.1):
        for y in (.98, .42):
            lathe([(.001, 0), (.09, .002), (.135, .016), (.14, .02)], plate, c=(x, y, .772))
            lathe([(.001, 0), (.05, .002), (.1, .012), (.105, .016)], pbr('plate2', '#c9b28c', .35), c=(x, y, .786))
            d = .17 if y > .7 else -.17
            lathe([(.03, 0), (.004, .006), (.004, .1), (.034, .13), (.042, .175), (.034, .22)], gl, c=(x + d, y + (-.16 if y > .7 else .16), .772))
            cbox((x - d, y, .776), (.05, .2, .008), linen, .002)
    for x, h in ((-.44, .2), (-.36, .13), (.6, .22), (.68, .14), (.52, .1)):
        cyl((x, .7, .772), .02, h, pbr('wax', '#f6ead4', .5, sss=.25), seg=20)
        sphere((x, .7, .772 + h + .022), .009, flame, 12, (1, 1, 2.2))
        point((x, .7, .772 + h + .05), 5, '#ffb063', .012)
    lathe([(.001, 0), (.06, 0), (.11, .06), (.09, .12), (.1, .14)], clay, c=(.1, .7, .772))
    rr = np.random.default_rng(1)
    sg = leaf_mat('sprig', '#5b6b3a', '#94a05c', .3, .6)
    grass(lambda r, _: np.stack([.1 + r.normal(0, .035, 160), .7 + r.normal(0, .035, 160), np.full(160, .88)], -1), 0, sg, (.12, .34), .007, 2, bend=.9)
    # woven pendants: a shell of bands
    band = pbr('band', '#c49a62', .7)
    for x, y, z, r in ((-1.0, .7, 1.82, .3), (.1, .7, 2.05, .38), (1.15, .7, 1.78, .28)):
        tube([(x, y, 3.34), (x, y, z + r * .7)], .005, dark)
        sphere((x, y, z), .055, emission('bulb', '#ffc27a', 55))
        point((x, y, z), 26, '#ffb868', .05)
        for i in range(26):
            a = math.pi * i / 26
            pts = [(x + r * math.sin(t) * math.cos(a), y + r * math.sin(t) * math.sin(a), z + r * .78 * math.cos(t)) for t in np.linspace(0, 2 * math.pi, 40)[:-1]]
            tube(pts, .0042, band, cyclic=True, res=2)
        for zf in np.linspace(-.8, .8, 9):
            q = r * math.sqrt(1 - zf * zf)
            tube([(x + q * math.cos(t), y + q * math.sin(t), z + r * .78 * zf) for t in np.linspace(0, 2 * math.pi, 40)[:-1]], .004, band, cyclic=True, res=2)
    for x in (-3.0, -2.2, 2.6, 3.3):
        cyl((x, 4.8, .42), .035, .12, pbr('wx', '#f6ead4', .5, sss=.25), seg=20)
        sphere((x, 4.8, .57), .012, flame, 12, (1, 1, 2))
        point((x, 4.8, .6), 4, '#ffb063', .015)
    palm((-6.4, 6.6, -3), 7.2, (.7, .1), 22, 2.8, 2, (trunk, palmleaf))
    palm((6.0, 7.2, -3), 8.4, (-.5, .1), 22, 2.9, 5, (trunk, palmleaf))
    seaside([(-1, '#101119'), (-.01, '#e98a58'), (.03, '#c0665c'), (.09, '#7c4a68'), (.22, '#3a3a66'), (.5, '#17213f'), (1, '#0c1530')], .5, ('#152c3f', '#2b495c'), y=9, haze='#a8645f')
    sun(2, -20, .3, '#ff9a5e', 4).visible_glossy = False
    s.view_settings.exposure = .75
    cam = camera((2.95, -3.35, 1.62), (-.15, 1.1, 1.02), 32, fstop=3.2, focus=4.7)
    if os.environ.get('DBG'):
        bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
        u, v = map(float, os.environ['DBG'].split(','))
        d = (cam.matrix_world.to_3x3() @ Vector(((u - .5) * 36, (.5 - v) * 24, -32))).normalized()
        o = cam.matrix_world.translation.copy()
        for _ in range(6):
            h = bpy.context.scene.ray_cast(dg, o, d)
            if not h[0]: break
            print('HIT', h[4].name, [round(c, 2) for c in h[1]], [m.name for m in h[4].data.materials]); o = h[1] + d * .002
        sys.exit()
    render('solene/dining.png' if k == 1 else 'test/dining.png', int(W * k), int(H_ * k), spp or 52)

if shot == 'spa':
    # vaulted stone bath with a round pool and a slot of daylight
    travd = stone('travd', '#cbb998', '#a38b65', .6, dist=1.2)
    mos = stone('mos', '#2c6f74', '#1b4c54', .2, (.06, .06), vary=.4, grout='#17383c')
    R = 3.0
    N = 60
    a = np.linspace(0, math.pi, N)
    V, F = [], []
    for y in (-6, 5.2):
        V += [(R * 1.25 * math.cos(t), y, 1.9 + R * .9 * math.sin(t)) for t in a]
    F = [(i, i + 1, N + i + 1, N + i) for i in range(N - 1)]
    o = mesh_np('vault', V, F, lime, True); solidify(o, .1)
    for x in (-R * 1.25, R * 1.25):
        box(x - .1, -6, -.4, x + .1, 5.2, 1.92, travd)
    # end wall with a tall arch opening onto light
    pts = [(-4.2, 0), (-1.0, 0), (-1.0, 1.7)] + [(-1.0 * math.cos(t), 1.7 + math.sin(t)) for t in np.linspace(0, math.pi, 25)[1:-1]] + [(1.0, 1.7), (1.0, 0), (4.2, 0), (4.2, 5.4), (-4.2, 5.4)]
    m_ = len(pts)
    V = [(x, 5.0, z) for x, z in pts] + [(x, 5.7, z) for x, z in pts]
    F = [tuple(range(m_)), tuple(range(m_, 2 * m_))[::-1]] + [(i + m_, (i + 1) % m_ + m_, (i + 1) % m_, i) for i in range(m_)]
    me = D.meshes.new('end'); me.from_pydata(V, [], F); me.update(); link(D.objects.new('end', me), travd)
    # floor ring and pool
    Rp = 2.15; cy = 1.2; seg = 96
    t = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    sq = []
    for q in t:
        m1 = max(abs(math.cos(q)) / 3.75, abs(math.sin(q)) / 7.5)
        sq.append((math.cos(q) / m1, cy + math.sin(q) / m1))
    V = [(Rp * math.cos(q), cy + Rp * math.sin(q), 0) for q in t] + [(x, y, 0) for x, y in sq] + [(Rp * math.cos(q), cy + Rp * math.sin(q), -1.2) for q in t]
    F = [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i)[::-1] for i in range(seg)]
    mesh_np('floor', V, F, trav)
    mesh_np('pool', V, [(i, (i + 1) % seg, 2 * seg + (i + 1) % seg, 2 * seg + i) for i in range(seg)], mos, True)
    cyl((0, cy, -1.25), Rp, .05, mos, 96)
    cyl((0, cy, -.075), Rp, .001, water('bath', '#1c5a5f', '#6fb9b5', .05, 1.5, .0, .03, .3), 96)
    lathe([(Rp - .0, -.02), (Rp + .02, .05), (Rp + .22, .05), (Rp + .24, 0)], travd, 128, (0, cy, 0), smooth=False)
    for i in range(6):
        an = math.radians(18 + i * 9)
    # niches with candles along the right wall, bench on the left
    box(-3.65, -3, 0, -3.05, 4.4, .46, travd, .015)
    cbox((-3.34, 2.9, .5), (.42, .62, .07), linen, .03)
    cbox((-3.34, 2.9, .57), (.4, .58, .06), linen, .03)
    flame = emission('flame', '#ffab55', 70)
    wax = pbr('wax', '#f6ead4', .5, sss=.25)
    for (x, y, h) in ((3.1, 3.7, .3), (3.3, 3.4, .18), (2.95, 3.35, .12), (3.2, -.4, .24), (3.35, -.7, .14), (-2.8, 4.1, .2), (-2.6, 4.4, .32), (1.25, 4.4, .22), (1.45, 4.2, .12)):
        cyl((x, y, 0), .045, h, wax, seg=24)
        sphere((x, y, h + .03), .013, flame, 12, (1, 1, 2.2))
        point((x, y, h + .07), 6, '#ffb063', .015)
    lathe([(.001, 0), (.16, 0), (.27, .2), (.28, .42), (.15, .66), (.1, .74), (.13, .8)], clay, c=(3.05, 1.2, 0))
    world_gradient([(-1, '#c9b48e'), (0, '#fff3dc'), (.3, '#ffe9c6'), (1, '#e8d3ad')], 3.2)
    box(-9, 9, -1, 9, 9.2, 9, lime)
    box(-9, 5.7, -.3, 9, 9, -.02, trav)
    palm((.5, 7.6, 0), 2.6, (.2, 0), 18, 1.9, 4, (trunk, palmleaf))
    sun(38, 14, 9, '#ffe4b8', .6)
    # slot skylight near the end wall
    for y in np.arange(3.2, 4.6, .7):
        area((0, y, 4.5), (0, y, 0), .5, 45, '#ffe6be', size_y=2.6)
    s.view_settings.exposure = .05
    level_camera((-.35, -5.2, 1.25), (0, 5), 25, horizon=.045)
    render('solene/spa.png' if k == 1 else 'test/spa.png', int(1200 * k), int(1500 * k), spp or 52)

if shot == 'still':
    # breakfast: linen, carafe, citrus, palm shadow on warm plaster
    wallp = plaster('wallp', '#e3cda8', .12, .95, .35)
    box(-4, 1.1, -1, 4, 1.3, 4, wallp)
    box(-3.2, -3.2, -.05, 3.2, 1.1, 0, trav)
    gl = pbr('realglass', '#ffffff', .0, trans=1.0, ior=1.45)
    glt = glass_arch('gt', '#eef4ee')
    lathe([(.001, .004), (.055, .004), (.062, .02), (.06, .13), (.03, .19), (.028, .24), (.04, .262)], glt, c=(-.30, .42, 0))
    lathe([(.001, .006), (.05, .008), (.056, .02), (.054, .11), (.001, .111)], pbr('juice', '#e58a1f', .15, trans=.35, sss=.4), c=(-.30, .42, 0))
    for x, y in ((.02, .30), (-.52, .22)):
        lathe([(.001, .003), (.03, .003), (.034, .012), (.037, .10)], glt, c=(x, y, 0))
        lathe([(.001, .006), (.03, .008), (.034, .06), (.001, .061)], pbr('juice2', '#e58a1f', .15, trans=.35, sss=.4), c=(x, y, 0))
    bowl = pbr('bowl', '#8a6a4c', .7, bump=(20, .3, .008))
    lathe([(.001, 0), (.06, 0), (.13, .035), (.175, .085), (.17, .09), (.125, .045), (.001, .02)], bowl, c=(.36, .44, 0))
    m, g, b = new_mat('orange')
    n = g.noise(g.coord('Object'), 60, 3, .5)
    b.inputs['Base Color'].default_value = (*lin('#ec8a1c'), 1); b.inputs['Roughness'].default_value = .38; b.inputs['Subsurface Weight'].default_value = .12
    g.ln(g.bump(n, .35, .003), b.inputs['Normal'])
    for x, y, z, r in ((.30, .42, .085, .046), (.40, .40, .085, .044), (.36, .50, .088, .047), (.35, .43, .155, .045), (.12, .12, .045, .046), (.62, .30, .044, .044)):
        sphere((x, y, z), r, m, 40, (1, 1, .93))
    cbox((-.12, .06, .006), (.46, .30, .012), fabric('nap', '#efe5d3', '#cfc0a6'), .005, rot=-9)
    cbox((-.10, .05, .017), (.30, .27, .010), fabric('nap2', '#e4d6bd', '#c2b08f'), .004, rot=-5)
    cbox((.95, .55, .02), (.34, .24, .035), pbr('book', '#6d4d35', .7), .004, rot=16)
    cbox((.95, .55, .052), (.3, .21, .028), pbr('book2', '#d9c6a4', .8), .004, rot=9)
    # palm fronds off camera cast the shadow
    palm((-3.3, -2.6, -2.1), 3.4, (.9, .5), 20, 2.5, 6, (trunk, palmleaf))
    world_gradient([(-1, '#9b8a70'), (0, '#ffe7c4'), (1, '#a9c4dc')], .55)
    sun(30, -132, 6.5, '#ffd8a2', .5)
    s.view_settings.exposure = .3
    camera((.08, -2.35, .74), (.08, .5, .27), 50, fstop=4, focus=2.85)
    render('solene/still.png' if k == 1 else 'test/still.png', int(1200 * k), int(1500 * k), spp or 52)
