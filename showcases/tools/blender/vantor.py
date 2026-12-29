"""Vantor Automotive: studio, pavilion, tunnel, interior, chassis and detail shots.
usage: vantor.py hero|side|rear|cabin|wheel|tunnel|chassis|track|top [scale] [spp]"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=.3, bounces=8, look='AgX - Medium High Contrast')
W, H_ = 1800, 1012
ZG = 0.0                        # the tyres touch the floor at zero


def img(p, cs='sRGB'):
    i = D.images.load(os.path.join(ROOT, 'tex', p))
    i.colorspace_settings.name = cs
    return i


def car(paint='#0d1622', paint2='#07080a', flake='#7fa3c8', rough=.28, trim='#c8ccd2', lights=1.0, tail=1.0, matte=False, caliper='#2f8dff', leather='#23262b', open_doors=0, hood=0, rear=0):
    e, objs = import_glb(os.path.join(ROOT, 'models/CarConcept.glb'), 'car')
    by = {o.name: o for o in objs}
    # redraw everything that carried third-party marks
    for m in D.materials:
        if not m.node_tree:
            continue
        for n in m.node_tree.nodes:
            if n.type == 'TEX_IMAGE' and n.image:
                sz = tuple(n.image.size)
                nm = m.name.split('.')[0]
                if nm == 'License' and sz == (512, 128):
                    n.image = img('v_plate.png')
                if nm == 'Tireside' and sz == (1024, 1024):
                    n.image = img('v_tyre_n.png', 'Non-Color') if n.image.colorspace_settings.name == 'Non-Color' else img('v_tyre.png')
                if nm == 'Dashboard' and sz == (1024, 256):
                    n.image = img('v_dash.png')
    def mk(name, col, r, metal, coat, fl=None, fa=.35):
        m, g, b = new_mat(name)
        I = b.inputs
        c = g.coord('Object', 1)
        if fl:
            vo = g.n('TexVoronoi', i={'Vector': c, 'Scale': 900})
            f = g.n('SeparateColor', i={0: vo.outputs[1]}).outputs[0]
            fr = g.n('LayerWeight', i={0: .35}).outputs[1]
            base = g.mix(g.math('MULTIPLY', g.math('SUBTRACT', 1, fr), fa), col, fl)
            g.ln(g.mix(g.math('MULTIPLY', g.math('POWER', f, 6), .55), base, fl), I['Base Color'])
        else:
            I['Base Color'].default_value = (*lin(col), 1)
        I['Roughness'].default_value = r; I['Metallic'].default_value = metal
        I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .02
        return m
    dm = next((m for m in D.materials if m.name.split('.')[0] == 'Dashboard'), None)
    if dm:
        q = NB(dm.node_tree); b_ = dm.node_tree.nodes.get('Principled BSDF')
        im_ = next(n for n in dm.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image and tuple(n.image.size) == (1024, 256))
        q.ln(q.mix(1.0, im_.outputs[0], '#cfe4ff', 'MULTIPLY'), b_.inputs['Emission Color']); b_.inputs['Emission Strength'].default_value = 5
    P1 = mk('vp1', paint, .55 if matte else rough, .75, 0 if matte else 1, None if matte else flake)
    P2 = mk('vp2', paint2, .22, .4, 1)
    lea = pbr('vlea', leather, .5, bump=(420, .25, .001))
    cal = pbr('vcal', caliper, .3, .2, .8)
    rim = pbr('vrim', trim, .2, 1.0)
    rimd = pbr('vrimd', '#15171a', .32, .8, .6)
    head = emission('vhead', '#dbe9ff', 26 * lights)
    tl = emission('vtail', '#ff1a12', 22 * tail)
    for o in objs:
        if o.type != 'MESH':
            continue
        for i, m in enumerate(o.data.materials):
            n = m.name.split('.')[0] if m else ''
            r = {'Paint 1 Carmine': P1, 'Paint 2 Carmine': P2, 'Interior 3 Carmine': lea, 'Brake': cal, 'Rim2': rim, 'Rim1': rimd, 'Headlight': head, 'Brakelight': tl}.get(n)
            if r:
                o.data.materials[i] = r
            if n == 'Glass':
                b = m.node_tree.nodes.get('Principled BSDF')
                b.inputs['Base Color'].default_value = (.35, .42, .5, 1)
    g = glass_arch('vglass', '#56636f', 1.3)
    for o in objs:
        if o.type == 'MESH':
            for i, m in enumerate(o.data.materials):
                if m and m.name.split('.')[0] == 'Glass':
                    o.data.materials[i] = g
    # one light line joins the tail lamps
    if tail:
        import bpy as _b
        dg = _b.context.evaluated_depsgraph_get(); _b.context.view_layer.update()
        pts = []
        for x in np.linspace(-.63, .63, 41):
            h = _b.context.scene.ray_cast(dg, Vector((x, 4, .955)), Vector((0, -1, 0)))
            pts.append((x, (h[1].y if h[0] else 1.6) + .004, .955))
        ys = np.convolve(np.pad([q[1] for q in pts], 3, 'edge'), np.ones(7) / 7, 'valid')
        o = tube([(q[0], float(y), q[2]) for q, y in zip(pts, ys)], .0065, tl)
        o.parent = e
    if open_doors:
        for nm, sg in (('BodyDoorLColor1', 1), ('BodyDoorRColor1', -1)):
            o = by[nm]; o.rotation_mode = 'XYZ'
            o.rotation_euler.rotate_axis('Z', math.radians(open_doors * sg)) if False else None
            o.matrix_world = Matrix.Translation(o.matrix_world.translation) @ Matrix.Rotation(math.radians(sg * open_doors), 4, 'Z') @ Matrix.Translation(-o.matrix_world.translation) @ o.matrix_world
    return e, by


def light_floor(rough=.12, col='#090b0e', tile=None):
    m, g, b = new_mat('vfloor')
    w = g.coord('World')
    n = g.noise(w, .7, 6, .6)
    n2 = g.noise(w, 30, 4, .7)
    g.ln(g.mix(g.rng(n, .3, .7, 0, 1), col, '#14181d'), b.inputs['Base Color'])
    g.ln(g.rng(n, .35, .7, rough * .55, rough * 1.9), b.inputs['Roughness'])
    g.ln(g.bump(n2, .04, .002), b.inputs['Normal'])
    b.inputs['Specular IOR Level'].default_value = .6
    return m


# Side profiles as (distance behind the car's centre, height). lib/rig.ts in the site draws the same wing.
PLATE = [(1.455, 1.06), (1.50, 1.15), (1.60, 1.19), (1.99, 1.235), (2.04, 1.215), (2.03, 1.07), (1.93, .985), (1.60, .985)]
NOSE = ((0, .3, .5, .6, .7, .8, .9, 1), (2.40, 2.392, 2.375, 2.352, 2.318, 2.262, 2.18, 2.04))   # front edge of the car near the ground, by distance from the middle
STAY = [(1.48, .84), (1.63, .84), (1.80, 1.11), (1.70, 1.11)]


def blade(nose=(1.555, 1.095), chord=.39, thick=.12, pitch=8, n=18):
    """Wing section, camber downwards, as a closed outline."""
    s = (1 - np.cos(np.linspace(0, np.pi, n))) / 2
    h = 5 * thick * (.2969 * np.sqrt(s) - .126 * s - .3516 * s ** 2 + .2843 * s ** 3 - .1036 * s ** 4)
    c = -.10 * s * (1 - s)
    P = np.concatenate([np.stack([s, c + h], 1), np.stack([s, c - h], 1)[1:-1][::-1]]) * chord
    a = math.radians(pitch); R = np.array([[math.cos(a), -math.sin(a)], [math.sin(a), math.cos(a)]])
    return [tuple(q) for q in P @ R.T + np.array(nose)]


def across(pts, x0, x1, mat, bevel=.003):
    """Extrudes a side profile across the car."""
    n = len(pts); V = [(x0, y, z) for y, z in pts] + [(x1, y, z) for y, z in pts]
    F = [tuple(range(n)), tuple(range(n, 2 * n))[::-1]] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    me = D.meshes.new('aero'); me.from_pydata(V, [], F); me.update()
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = link(D.objects.new('aero', me), mat)
    if bevel:
        m = o.modifiers.new('b', 'BEVEL'); m.width = bevel; m.segments = 2; m.limit_method = 'ANGLE'
    return o


def aero(e):
    """Track parts: profiled rear wing between painted end plates, splitter, diffuser blades."""
    cf = pbr('cf', '#15181d', .26, .3, .9)
    w = [across(blade(), -.9, .9, cf, 0)]
    for f in w[0].data.polygons:
        f.use_smooth = len(f.vertices) == 4
    for sx in (-1, 1):
        w.append(across(PLATE, sx * .905 - .01, sx * .905 + .01, D.materials['vp1'], .004))
        w.append(across(STAY, sx * .44 - .013, sx * .44 + .013, cf))
    w.append(poly([(-.92, 1.62), (.92, 1.62), (.74, 1.99), (-.74, 1.99)], .085, .102, cf, .004))
    lip = [(x, -np.interp(abs(x), NOSE[0], NOSE[1]) - .05) for x in np.linspace(-1, 1, 41)]
    w.append(poly(lip + [(.97, -1.94), (-.97, -1.94)], .088, .102, cf, .004))
    for x in np.linspace(-.6, .6, 7):
        w.append(box(x - .008, 1.66, .10, x + .008, 1.96, .20, cf, .003))
    for o in w:
        o.parent = e


if shot in ('hero', 'track'):
    # pavilion of stacked concrete ribbons with recessed light, car on wet stone
    world_gradient([(-1, '#04060a'), (0, '#0a1220'), (.2, '#0a1424'), (1, '#04070d')], .6)
    rib = concrete('rib', '#4a5058', '#2c3138')
    fl = light_floor(.10)
    ground_ = plane(-60, -60, 60, 60, ZG, fl)
    strip = emission('strip', '#a9ccff', 11)
    warmst = emission('warmst', '#ffc58a', 7)
    N = 150
    t = np.linspace(-.35, 1.2, N)
    for i in range(7):
        z0 = 1.5 + i * .62
        off = i * .62
        cx = -9.5 + 25 * t
        cy = 6.0 + off * .8 + 3.4 * np.sin(t * 2.7 + .35 * i + .4) - 5.6 * np.clip(t - .55, 0, 1) ** 1.5 * 3.4
        lift = 1.35 * np.sin(t * 2.2 + i * .28) + 2.6 * np.clip(.35 - t, 0, 1) ** 1.4 * 2
        dx, dy = np.gradient(cx), np.gradient(cy)
        L = np.hypot(dx, dy); nx, ny = -dy / L, dx / L
        w = 2.3
        ring = []
        for (a, h) in ((0, 0), (w, .05), (w, .42), (0, .34)):
            ring.append(np.stack([cx + nx * a, cy + ny * a, z0 + lift + h], -1))
        V = np.stack(ring, 1).reshape(-1, 3)
        F = [(j * 4 + q, j * 4 + (q + 1) % 4, (j + 1) * 4 + (q + 1) % 4, (j + 1) * 4 + q) for j in range(N - 1) for q in range(4)]
        mesh_np('ribbon', V, F, rib, False)
        if i in (0, 2, 4):
            tube([(cx[j] + nx[j] * .22, cy[j] + ny[j] * .22, z0 + lift[j] - .015) for j in range(N)], .022, strip if i else strip)
    # glazed gallery behind, warm inside
    gl = glass_arch('g', '#aab6c4')
    for i in range(12):
        x = -1.5 + i * 1.25
        y = 8.4 - .035 * (x - 4) ** 2
        box(x - .04, y, ZG, x + .04, y + .1, 2.4, pbr('mull', '#0c0e11', .4, .8))
    box(-3, 11.5, ZG, 16, 11.7, 3, pbr('back', '#6f5a45', .8))
    for x in np.arange(-2, 15, 2.6):
        box(x, 11.42, 2.2, x + 1.7, 11.48, 2.26, warmst)
        spot((x + .8, 10.6, 2.8), (x + .8, 11.5, .4), 90, 80, .8, '#ffbf84')
    box(-3, 8.9, ZG, 16, 11.5, ZG + .08, pbr('pl', '#2b2622', .4))
    if shot == 'hero':
        e, by = car('#0a1626', flake='#6d93c4')
    else:
        e, by = car('#8f979f', '#0a0b0d', flake='#e8eef5', caliper='#ff5a1f', trim='#1a1c1f', leather='#1a1b1d', rough=.34)
    area((-2.5, -1, 4.6), (0, -.4, .5), 1.1, 330, '#cfe0ff', size_y=6.5)
    area((-6.5, -2.5, 1.7), (0, -.6, .6), .55, 210, '#dfeaff', size_y=5.2)
    rimlight = area((5.6, 1.6, 2.4), (0, 0, .7), .7, 240, '#8db8ff', size_y=5)
    skip = D.collections.new('floor only'); skip.objects.link(ground_)      # its mirror image would burn out the corner of the floor
    rimlight.light_linking.receiver_collection = skip
    skip.collection_objects[0].light_linking.link_state = 'EXCLUDE'
    area((3.4, -6.5, 1.0), (0, -2, .4), 1.4, 46, '#9fc4ff', size_y=.6)
    for sx in (-.78, .78):
        if shot == 'hero':
            spot((sx, -2.42, .36), (sx * 1.7, -9, ZG), 90, 36, .8, '#d7e6ff', .05)
    if shot == 'hero':
        level_camera((-4.35, -6.35, .62), (.75, .5), 36, horizon=.135, shift_x=-.215)
    else:
        # track edition: fixed rear wing, splitter, side blades
        aero(e)
        e.rotation_euler = (0, 0, math.radians(-168))
        area((-2.2, -5.2, 1.5), (0, -1.4, .5), 2.4, 120, '#dfeaff', size_y=.5)
        level_camera((-4.35, -6.35, .74), (.75, .5), 36, horizon=.115, shift_x=-.215)
    render('vantor/%s.png' % shot if k == 1 else 'test/v-%s.png' % shot, int(W * k), int(H_ * k), spp or 52)

LINE = shot if shot in ('sides', 'sider') else None      # the S and R editions, seen from the side
if LINE: shot = 'side'
if shot in ('side', 'rear', 'top', 'wheel'):
    world_color('#020305', .5)
    plane(-60, -60, 60, 60, ZG, light_floor(.09, '#06080a'))
    if LINE == 'sides': e, by = car('#8f979f', '#0a0b0d', flake='#eef3f8', rough=.32)
    elif LINE == 'sider': e, by = car('#c23a08', '#0a0b0d', flake='#ff9a4a', rough=.3, trim='#1a1c1f', caliper='#e8ecf0', leather='#1a1b1d')
    else: e, by = car('#0a1626', flake='#6d93c4')
    if LINE == 'sider': aero(e)
    if shot == 'side':
        area((0, 0, 3.9), (0, 0, .4), .5, 210, '#e6efff', size_y=7.5)
        area((3.9, 0, 2.7), (0, 0, .8), .35, 120, '#cfe0ff', size_y=7)
        l = area((6.5, .2, .55), (0, 0, .5), 7.5, 26, '#7fb0ff', size_y=.12)
        level_camera((12.5, -.22, .52), (0, -.22), 78, horizon=.045)
        W, H_ = 2000, 860
    if shot == 'rear':
        area((0, 2.6, 3.4), (0, 1.4, .5), 5.5, 300, '#dfeaff', size_y=.5)
        area((0, -.4, 4.2), (0, .2, .5), 1.0, 260, '#dfeaff', size_y=6)
        area((4.6, 4.5, 1.3), (0, 1.4, .5), .4, 190, '#a9c9ff', size_y=5)
        area((-4.6, 4.5, 1.6), (0, 1.4, .6), .4, 170, '#cfe0ff', size_y=5)
        area((0, 6.6, .25), (0, 1.8, .2), 3.4, 16, '#8db8ff', size_y=.1)
        level_camera((1.75, 6.5, .70), (.0, .6), 46, horizon=.075)
    if shot == 'top':
        for sx in (-.42, .42):                          # two long tubes, so the reflections run with the car
            area((sx, 0, 5.2), (sx, 0, 0), .09, 210, '#e6efff', size_y=6.5)
        area((-3.4, 0, 2.2), (0, 0, .5), .3, 60, '#a9c9ff', size_y=7)
        area((3.4, 0, 2.2), (0, 0, .5), .3, 60, '#a9c9ff', size_y=7)
        camera((0, -.24, 11), (0, -.239, 0), 60)
        W, H_ = 1000, 1500
    if shot == 'wheel':
        area((3.4, -2.2, 2.6), (.9, -1.6, .3), .4, 60, '#e6efff', size_y=3.2)
        area((3.2, -.2, .6), (.9, -1.5, .3), .3, 26, '#8db8ff', size_y=2)
        area((2.6, -4.2, 1.2), (.9, -1.7, .3), .3, 34, '#ffffff', size_y=2)
        camera((3.15, -3.05, .50), (.86, -1.60, .27), 66, fstop=3.2, focus=2.65)
        W, H_ = 1200, 1500
    render('vantor/%s.png' % (LINE or shot) if k == 1 else 'test/v-%s.png' % (LINE or shot), int(W * k), int(H_ * k), spp or 52)

if shot in ('tunnel', 'cabin'):
    world_color('#010204', .3)
    m, g, b = new_mat('road')
    n = g.noise(g.coord('World', (1, .05, 1)), 9, 5, .6)
    g.ln(g.mix(g.rng(n, .3, .7, 0, 1), '#0a0c0f', '#171b20'), b.inputs['Base Color'])
    g.ln(g.rng(n, .3, .7, .10, .34), b.inputs['Roughness'])
    plane(-5.5, -60, 5.5, 60, ZG, m)
    wallm = pbr('wallm', '#1a1f26', .28, .2, .4)
    # tunnel shell
    a = np.linspace(0, math.pi, 40)
    V = [(5.4 * math.cos(t), y, ZG + 4.4 * math.sin(t) ** .8) for y in (-60, 60) for t in a]
    F = [(i, i + 1, 40 + i + 1, 40 + i) for i in range(39)]
    mesh_np('shell', V, F, wallm, True)
    white_s = emission('ws', '#e9f2ff', 16); blue_s = emission('bs', '#3f8dff', 12); red_s = emission('rs', '#ff3322', 8)
    rg = np.random.default_rng(7)
    # streaks: long thin emitters read as motion
    for i in range(80):
        t = rg.uniform(.10, .90) * math.pi
        x, z = 5.28 * math.cos(t), ZG + 4.3 * math.sin(t) ** .8
        y0 = rg.uniform(-50, 30); L = rg.uniform(6, 26)
        tube([(x, y0, z), (x, y0 + L, z)], rg.uniform(.004, .016), white_s if rg.random() < .6 else blue_s, res=2)
    for x in (-3.6, 3.6):
        tube([(x, -60, ZG + 3.55), (x, 60, ZG + 3.55)], .03, white_s)
    if shot == 'cabin':
        for y in np.arange(-56, 0, 4.5):
            pts = [(5.2 * math.cos(a_), y, ZG + 4.25 * math.sin(a_) ** .8) for a_ in np.linspace(.12, math.pi - .12, 40)]
            tube(pts, .035, white_s if int(y) % 2 else blue_s, res=2)
        for x in (-1.9, 1.9):
            for y in np.arange(-58, -3, 5.5):
                box(x - .05, y, ZG, x + .05, y + 2.6, ZG + .004, white_s)
    for i in range(16):
        x = rg.choice([-1, 1]) * rg.uniform(1.8, 4.6); y0 = rg.uniform(1, 20)
        tube([(x, y0, ZG + rg.uniform(.02, .5)), (x, y0 + rg.uniform(8, 25), ZG + rg.uniform(.02, .5))], .006, blue_s, res=2)
    for sx in (-.62, -.5, .5, .62):
        tube([(sx, 2.2, .52), (sx * 1.02, 30, .5)], .010, red_s, res=2)
    e, by = car('#0a1626', flake='#6d93c4', leather='#23262b' if shot == 'tunnel' else '#cbbda6')
    for sx in (-.78, .78):
        spot((sx, -2.42, .36), (sx * 1.3, -14, ZG), 420, 30, .8, '#e3edff', .05)
    area((0, -5, 3.2), (0, -1, .4), 1.6, 120, '#dfeaff', size_y=.4)
    level_camera((-1.62, -6.1, .42), (.30, 2), 35, horizon=.075, shift_x=-.075)
    if shot == 'cabin':
        amb = emission('amb', '#58a8ff', 9)
        for sx in (-1, 1):                                # ambient line under the dash sides and along the doors
            tube([(sx * .30, -1.30, .60), (sx * .62, -1.20, .66), (sx * .93, -.95, .70)], .0035, amb, smooth_curve=True)
        area((0, .1, 1.09), (0, -1.0, .4), .9, 9, '#ffe9d2', size_y=.35)
        area((0, -2.6, 2.4), (0, -.9, .6), 2.2, 120, '#dce9ff', size_y=1)
        area((1.9, -.6, 1.3), (0, -1, .6), 1.2, 26, '#bcd4ff', size_y=.8)
        area((-1.9, -.6, 1.3), (0, -1, .6), 1.2, 26, '#bcd4ff', size_y=.8)
        s.view_settings.exposure = .5
        camera((0, -.33, .915), (0, -1.6, .69), 17)
        render('vantor/cabin.png' if k == 1 else 'test/v-cabin.png', int(1600 * k), int(1000 * k), spp or 80)
    else:
        render('vantor/tunnel.png' if k == 1 else 'test/v-tunnel.png', int(W * k), int(H_ * k), spp or 52)
