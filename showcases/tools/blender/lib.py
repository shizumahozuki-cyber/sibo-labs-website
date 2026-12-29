"""Shared Blender helpers for the showcase renders: scene setup, materials, geometry, planting, output.

Units are metres, Z is up. Every scene script imports this and calls render().
"""
import bpy, math, os, sys, random
import numpy as np
from mathutils import Vector, Matrix, Euler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'out')
D = bpy.data


# ---------------------------------------------------------------- scene
def reset(look='AgX - Medium High Contrast', exposure=0.0, view='AgX', bounces=8, transparent=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    c = s.cycles
    c.device = 'CPU'
    c.use_adaptive_sampling = True
    c.adaptive_threshold = 0.05
    c.use_denoising = True
    c.denoiser = 'OPENIMAGEDENOISE'
    c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    c.max_bounces = bounces
    c.diffuse_bounces = min(4, bounces)
    c.glossy_bounces = 4
    c.transmission_bounces = 8
    c.transparent_max_bounces = 16
    c.caustics_reflective = False
    c.caustics_refractive = False
    c.sample_clamp_indirect = 6
    c.blur_glossy = 0.6
    s.render.film_transparent = transparent
    s.render.use_persistent_data = True
    s.render.threads_mode = 'AUTO'
    s.view_settings.view_transform = view
    try:
        s.view_settings.look = look
    except TypeError:
        pass
    s.view_settings.exposure = exposure
    s.world = D.worlds.new('world')
    return s


def world_color(c, strength=1.0):
    nt = _nt(bpy.context.scene.world)
    nt.nodes.clear()
    bg = nt.nodes.new('ShaderNodeBackground')
    bg.inputs[0].default_value = (*lin(c), 1)
    bg.inputs[1].default_value = strength
    o = nt.nodes.new('ShaderNodeOutputWorld')
    nt.links.new(bg.outputs[0], o.inputs[0])
    return nt, bg


def world_gradient(stops, strength=1.0, cam_stops=None, cam_strength=None):
    """Vertical gradient sky. stops: [(elevation -1..1, hex)]. cam_stops: what the camera sees."""
    nt = _nt(bpy.context.scene.world)
    nt.nodes.clear()
    N, L = nt.nodes, nt.links
    tc = N.new('ShaderNodeTexCoord')
    sep = N.new('ShaderNodeSeparateXYZ')
    L.new(tc.outputs['Generated'], sep.inputs[0])

    def ramp(st, strg):
        mr = N.new('ShaderNodeMapRange')
        mr.inputs[1].default_value = -1
        mr.inputs[2].default_value = 1
        L.new(sep.outputs[2], mr.inputs[0])
        r = N.new('ShaderNodeValToRGB')
        r.color_ramp.interpolation = 'EASE'
        els = r.color_ramp.elements
        while len(els) > 1:
            els.remove(els[-1])
        for i, (p, h) in enumerate(st):
            e = els[0] if i == 0 else els.new((p + 1) / 2)
            e.position = (p + 1) / 2
            e.color = (*lin(h), 1)
        L.new(mr.outputs[0], r.inputs[0])
        bg = N.new('ShaderNodeBackground')
        bg.inputs[1].default_value = strg
        L.new(r.outputs[0], bg.inputs[0])
        return bg
    a = ramp(stops, strength)
    o = N.new('ShaderNodeOutputWorld')
    if cam_stops:
        b = ramp(cam_stops, cam_strength if cam_strength is not None else strength)
        lp = N.new('ShaderNodeLightPath')
        mx = N.new('ShaderNodeMixShader')
        L.new(lp.outputs['Is Camera Ray'], mx.inputs[0])
        L.new(a.outputs[0], mx.inputs[1])
        L.new(b.outputs[0], mx.inputs[2])
        L.new(mx.outputs[0], o.inputs[0])
    else:
        L.new(a.outputs[0], o.inputs[0])
    return nt


def world_sky(sun_elev=30, sun_rot=0, strength=0.12, turbidity=None, sun_size=0.8, sun=True, altitude=0, air=1.0, dust=1.0, ozone=1.0):
    nt = _nt(bpy.context.scene.world)
    nt.nodes.clear()
    N, L = nt.nodes, nt.links
    sk = N.new('ShaderNodeTexSky')
    for t in ('MULTIPLE_SCATTERING', 'NISHITA', 'SINGLE_SCATTERING'):
        try:
            sk.sky_type = t
            break
        except TypeError:
            continue
    sk.sun_elevation = math.radians(sun_elev)
    sk.sun_rotation = math.radians(sun_rot)
    sk.sun_disc = sun
    sk.sun_size = math.radians(sun_size)
    for k, v in (('altitude', altitude), ('air_density', air), ('dust_density', dust), ('aerosol_density', dust), ('ozone_density', ozone)):
        if hasattr(sk, k):
            setattr(sk, k, v)
    bg = N.new('ShaderNodeBackground')
    bg.inputs[1].default_value = strength
    L.new(sk.outputs[0], bg.inputs[0])
    o = N.new('ShaderNodeOutputWorld')
    L.new(bg.outputs[0], o.inputs[0])
    return nt, sk, bg


def _nt(idblock):
    try:
        idblock.use_nodes = True
    except Exception:
        pass
    return idblock.node_tree


def lin(h):
    if not isinstance(h, str):
        return tuple(h[:3])
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)


def camera(loc, target, lens=35, shift=(0, 0), fstop=None, focus=None, sensor=36, name='cam', roll=0):
    c = D.cameras.new(name)
    c.lens = lens
    c.sensor_width = sensor
    c.shift_x, c.shift_y = shift
    c.clip_end = 5000
    o = D.objects.new(name, c)
    bpy.context.collection.objects.link(o)
    o.location = loc
    q = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y')
    o.rotation_euler = q.to_euler()
    if roll:
        o.rotation_euler.rotate_axis('Z', math.radians(roll))
    if fstop:
        c.dof.use_dof = True
        c.dof.aperture_fstop = fstop
        c.dof.focus_distance = focus if focus else (Vector(target) - Vector(loc)).length
    bpy.context.scene.camera = o
    return o


def level_camera(loc, look_xy, lens=28, horizon=0.0, **k):
    """Architectural camera: perfectly level so verticals stay vertical; shift_y moves the horizon."""
    t = Vector((look_xy[0], look_xy[1], loc[2]))
    return camera(loc, t, lens, shift=(k.pop('shift_x', 0), horizon), **k)


def render(path, w, h, spp=96, thr=None, fmt='PNG', quality=95):
    s = bpy.context.scene
    s.render.resolution_x, s.render.resolution_y = w, h
    s.render.resolution_percentage = 100
    s.cycles.samples = spp
    s.cycles.use_adaptive_sampling = True
    if thr:
        s.cycles.adaptive_threshold = thr
    s.render.image_settings.file_format = fmt
    if fmt == 'PNG':
        s.render.image_settings.color_mode = 'RGBA' if s.render.film_transparent else 'RGB'
        s.render.image_settings.color_depth = '8'
        s.render.image_settings.compression = 15
    if not os.path.isabs(path):
        path = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    part = os.environ.get('PART')               # PART=x0,y0,x1,y1 in pixels redraws one area; the rest of the file is black
    s.render.use_border = bool(part)
    if part:
        x0, y0, x1, y1 = map(int, part.split(','))
        s.render.border_min_x, s.render.border_max_x, s.render.border_min_y, s.render.border_max_y = x0 / w, x1 / w, 1 - y1 / h, 1 - y0 / h
        path = path.replace('.png', '-part.png')
    s.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print('RENDERED', path, flush=True)


# ---------------------------------------------------------------- lights
def area(loc, target, size, power, color='#ffffff', size_y=None, cam=False, glossy=True, spread=180, shape=None):
    l = D.lights.new('area', 'AREA')
    l.shape = shape or ('RECTANGLE' if size_y else 'DISK')
    l.size = size
    if size_y:
        l.size_y = size_y
    l.energy = power
    l.color = lin(color)
    l.spread = math.radians(spread)
    o = D.objects.new('area', l)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    o.visible_camera = cam
    o.visible_glossy = glossy
    return o


def sun(elev, rot, power, color='#fff2df', angle=0.6):
    l = D.lights.new('sun', 'SUN')
    l.energy = power
    l.color = lin(color)
    l.angle = math.radians(angle)
    o = D.objects.new('sun', l)
    bpy.context.collection.objects.link(o)
    e, r = math.radians(elev), math.radians(rot)
    d = Vector((math.cos(e) * math.sin(r), math.cos(e) * math.cos(r), math.sin(e)))
    o.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
    return o


def point(loc, power, color='#ffd2a0', r=0.05):
    l = D.lights.new('pt', 'POINT')
    l.energy = power
    l.color = lin(color)
    l.shadow_soft_size = r
    o = D.objects.new('pt', l)
    bpy.context.collection.objects.link(o)
    o.location = loc
    return o


def spot(loc, target, power, angle=45, blend=.6, color='#ffd2a0', r=0.05):
    l = D.lights.new('spot', 'SPOT')
    l.energy = power
    l.color = lin(color)
    l.spot_size = math.radians(angle)
    l.spot_blend = blend
    l.shadow_soft_size = r
    o = D.objects.new('spot', l)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o


# ---------------------------------------------------------------- node helpers
class NB:
    """Tiny node-graph builder."""

    def __init__(self, nt):
        self.nt, self.N, self.L = nt, nt.nodes, nt.links

    def n(self, kind, **kw):
        nd = self.N.new('ShaderNode' + kind)
        inp = kw.pop('i', {})
        for k, v in kw.items():
            setattr(nd, k, v)
        for k, v in inp.items():
            sock = nd.inputs[k]
            if hasattr(v, 'links') or hasattr(v, 'is_output'):
                self.L.new(v, sock)
            else:
                sock.default_value = v
        return nd

    def ln(self, a, b):
        self.L.new(a, b)

    def coord(self, kind='Object', scale=1.0, rot=(0, 0, 0), loc=(0, 0, 0)):
        if kind == 'World':
            tc = self.n('NewGeometry').outputs['Position']
        else:
            tc = self.n('TexCoord').outputs[kind]
        sc = (scale,) * 3 if not hasattr(scale, '__len__') else scale
        return self.n('Mapping', i={'Vector': tc, 'Scale': sc, 'Rotation': [math.radians(a) for a in rot], 'Location': loc}).outputs[0]

    def noise(self, vec, scale=5, detail=4, rough=.55, dist=0, out=0):
        return self.n('TexNoise', i={'Vector': vec, 'Scale': scale, 'Detail': detail, 'Roughness': rough, 'Distortion': dist}).outputs[out]

    def ramp(self, fac, stops, interp='LINEAR'):
        r = self.n('ValToRGB')
        r.color_ramp.interpolation = interp
        els = r.color_ramp.elements
        while len(els) > 1:
            els.remove(els[-1])
        for i, (p, c) in enumerate(stops):
            e = els[0] if i == 0 else els.new(p)
            e.position = p
            e.color = (*lin(c), 1) if not isinstance(c, (int, float)) else (c, c, c, 1)
        self.L.new(fac, r.inputs[0])
        return r.outputs[0]

    def rng(self, v, a, b, c, d):
        return self.n('MapRange', i={0: v, 1: a, 2: b, 3: c, 4: d}).outputs[0]

    def math(self, op, a, b=None, c=None):
        i = {0: a}
        if b is not None:
            i[1] = b
        if c is not None:
            i[2] = c
        return self.n('Math', operation=op, i=i).outputs[0]

    def mix(self, f, a, b, mode='MIX'):
        m = self.n('Mix', data_type='RGBA', blend_type=mode)
        for idx, v in ((0, f), (6, a), (7, b)):
            s = m.inputs[idx]
            if hasattr(v, 'is_output'):
                self.L.new(v, s)
            else:
                s.default_value = (*lin(v), 1) if isinstance(v, str) else v
        return m.outputs[2]

    def bump(self, h, strength=.3, dist=.02, normal=None):
        i = {'Height': h, 'Strength': strength, 'Distance': dist}
        if normal is not None:
            i['Normal'] = normal
        return self.n('Bump', i=i).outputs[0]


_cache = {}


def new_mat(name):
    m = D.materials.new(name)
    nt = _nt(m)
    b = nt.nodes.get('Principled BSDF')
    if b is None:
        nt.nodes.clear()
        b = nt.nodes.new('ShaderNodeBsdfPrincipled')
        o = nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(b.outputs[0], o.inputs[0])
    return m, NB(nt), b


def pbr(name, color='#808080', rough=.5, metal=0., coat=0., coat_rough=.03, emit=0., emit_color=None, trans=0., ior=1.45, alpha=1., sheen=0., sss=0., spec=.5, bump=None):
    m, g, b = new_mat(name)
    I = b.inputs
    I['Base Color'].default_value = (*lin(color), 1)
    I['Roughness'].default_value = rough
    I['Metallic'].default_value = metal
    I['Coat Weight'].default_value = coat
    I['Coat Roughness'].default_value = coat_rough
    I['IOR'].default_value = ior
    I['Alpha'].default_value = alpha
    I['Transmission Weight'].default_value = trans
    I['Sheen Weight'].default_value = sheen
    I['Subsurface Weight'].default_value = sss
    I['Specular IOR Level'].default_value = spec
    if emit:
        I['Emission Color'].default_value = (*lin(emit_color or color), 1)
        I['Emission Strength'].default_value = emit
    if bump:
        sc, st, ds = bump
        v = g.coord('World')
        g.ln(g.bump(g.noise(v, sc, 6, .6), st, ds), I['Normal'])
    return m


def emission(name, color, strength):
    m = D.materials.new(name)
    nt = _nt(m)
    nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission')
    e.inputs[0].default_value = (*lin(color), 1)
    e.inputs[1].default_value = strength
    o = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(e.outputs[0], o.inputs[0])
    return m


def concrete(name='concrete', base='#b9b4ab', dark='#8f8a82', boards=None, joints=None, rough=.78, scale=1.0, board_axis='Z'):
    """Cast concrete. boards: board width in m for board-marked faces. joints: (w,h) panel joints with tie holes."""
    m, g, b = new_mat(name)
    w = g.coord('World', scale)
    big = g.noise(w, .35, 5, .6)
    mid = g.noise(w, 2.2, 6, .62)
    fine = g.noise(w, 38, 5, .7)
    col = g.mix(g.rng(big, .35, .68, 0, 1), base, dark)
    col = g.mix(g.rng(mid, .3, .7, 0, .35), col, '#d4cfc6')
    col = g.mix(g.rng(fine, .55, .8, 0, .25), col, '#6d6963')
    # vertical weathering streaks
    st = g.noise(g.coord('World', (3.2, 3.2, .16)), 1.6, 4, .6)
    col = g.mix(g.rng(st, .55, .82, 0, .3), col, '#77726a')
    h = g.math('ADD', g.math('MULTIPLY', fine, .35), g.math('MULTIPLY', mid, .5))
    pos = g.n('SeparateXYZ', i={0: g.n('NewGeometry').outputs['Position']})
    if boards:
        ax = pos.outputs[board_axis]
        t = g.math('DIVIDE', ax, boards)
        idx = g.math('FLOOR', t)
        fr = g.math('FRACT', t)
        rnd = g.n('TexWhiteNoise', noise_dimensions='1D', i={'W': idx}).outputs[0]
        col = g.mix(g.math('MULTIPLY', rnd, .28), col, '#7d776d')
        edge = g.math('LESS_THAN', fr, .05)
        grain = g.noise(g.coord('World', (.8, .8, 22) if board_axis == 'Z' else (22, 22, .8)), 3, 6, .7)
        h = g.math('ADD', h, g.math('ADD', g.math('MULTIPLY', rnd, 1.6), g.math('MULTIPLY', grain, .7)))
        h = g.math('SUBTRACT', h, g.math('MULTIPLY', edge, 1.2))
    if joints:
        jw, jh = joints
        hx = g.math('ADD', pos.outputs[0], pos.outputs[1])
        fx = g.math('FRACT', g.math('DIVIDE', hx, jw))
        fz = g.math('FRACT', g.math('DIVIDE', pos.outputs[2], jh))
        jl = g.math('MAXIMUM', g.math('LESS_THAN', fx, .012 / jw), g.math('LESS_THAN', fz, .012 / jh))
        col = g.mix(g.math('MULTIPLY', jl, .75), col, '#4a4640')
        h = g.math('SUBTRACT', h, g.math('MULTIPLY', jl, 3))
        # tie holes
        dx = g.math('SUBTRACT', g.math('ABSOLUTE', g.math('SUBTRACT', fx, .5)), .28)
        dz = g.math('SUBTRACT', g.math('ABSOLUTE', g.math('SUBTRACT', fz, .5)), .26)
        dd = g.math('SQRT', g.math('ADD', g.math('POWER', g.math('MULTIPLY', dx, jw), 2), g.math('POWER', g.math('MULTIPLY', dz, jh), 2)))
        hole = g.math('LESS_THAN', dd, .022)
        col = g.mix(g.math('MULTIPLY', hole, .85), col, '#2f2c28')
    g.ln(col, b.inputs['Base Color'])
    g.ln(g.rng(mid, .3, .7, rough - .1, rough + .08), b.inputs['Roughness'])
    g.ln(g.bump(h, .45, .012), b.inputs['Normal'])
    b.inputs['Specular IOR Level'].default_value = .35
    return m


def plaster(name, color='#e9e4da', var=.12, rough=.9, bump=.18):
    m, g, b = new_mat(name)
    w = g.coord('World')
    n1 = g.noise(w, .8, 6, .6)
    n2 = g.noise(w, 14, 6, .65)
    col = g.mix(g.rng(n1, .3, .7, 0, var), color, '#8a7f70')
    g.ln(col, b.inputs['Base Color'])
    g.ln(g.bump(g.math('ADD', n2, g.math('MULTIPLY', n1, 2)), bump, .01), b.inputs['Normal'])
    b.inputs['Roughness'].default_value = rough
    b.inputs['Specular IOR Level'].default_value = .25
    return m


def stone(name, base='#d9cdb9', vein='#b9a789', rough=.45, tile=None, coat=0., grout='#8d8474', vary=.18, dist=2.2, scale=1.0):
    """Travertine / limestone / marble depending on colours. tile: (w,d) metres."""
    m, g, b = new_mat(name)
    w = g.coord('World', (scale, scale, scale))
    band = g.noise(g.coord('World', (.5 * scale, .5 * scale, 3.2 * scale)), 2.0, 6, .62, dist)
    cloud = g.noise(w, 1.1, 5, .55)
    pore = g.noise(w, 46, 4, .75)
    col = g.mix(g.rng(band, .38, .66, 0, .8), base, vein)
    col = g.mix(g.rng(cloud, .3, .7, 0, .3), col, '#efe7da')
    col = g.mix(g.rng(pore, .62, .78, 0, .5), col, '#7e705c')
    h = g.math('MULTIPLY', g.rng(pore, .6, .8, 0, -1), 1.0)
    if tile:
        p = g.n('SeparateXYZ', i={0: g.n('NewGeometry').outputs['Position']})
        a = g.math('DIVIDE', p.outputs[0], tile[0])
        c = g.math('DIVIDE', p.outputs[1], tile[1])
        fa, fc = g.math('FRACT', a), g.math('FRACT', c)
        j = g.math('MAXIMUM', g.math('LESS_THAN', fa, .006 / tile[0]), g.math('LESS_THAN', fc, .006 / tile[1]))
        rnd = g.n('TexWhiteNoise', noise_dimensions='2D', i={'Vector': g.n('CombineXYZ', i={0: g.math('FLOOR', a), 1: g.math('FLOOR', c)}).outputs[0]}).outputs[0]
        col = g.mix(g.math('MULTIPLY', rnd, vary), col, '#9b8c76')
        col = g.mix(j, col, grout)
        h = g.math('SUBTRACT', h, g.math('MULTIPLY', j, 2))
    g.ln(col, b.inputs['Base Color'])
    g.ln(g.rng(cloud, .3, .7, max(.02, rough - .08), rough + .1), b.inputs['Roughness'])
    g.ln(g.bump(h, .25, .006), b.inputs['Normal'])
    b.inputs['Coat Weight'].default_value = coat
    return m


def wood(name, light='#b98d5e', dark='#7a5230', plank=.12, length=2.4, axis='X', across='Y', rough=.45, gap=True, scale=1.0, coat=0.):
    """Planked timber. axis: grain direction; across: direction the planks step in."""
    m, g, b = new_mat(name)
    p = g.n('SeparateXYZ', i={0: g.n('NewGeometry').outputs['Position']})
    al, ac = p.outputs[axis], p.outputs[across]
    t = g.math('DIVIDE', ac, plank)
    idx = g.math('FLOOR', t)
    fr = g.math('FRACT', t)
    r1 = g.n('TexWhiteNoise', noise_dimensions='1D', i={'W': idx}).outputs[0]
    lt = g.math('ADD', g.math('DIVIDE', al, length), g.math('MULTIPLY', r1, 7.3))
    lidx = g.math('FLOOR', lt)
    lfr = g.math('FRACT', lt)
    r2 = g.n('TexWhiteNoise', noise_dimensions='2D', i={'Vector': g.n('CombineXYZ', i={0: idx, 1: lidx}).outputs[0]}).outputs[0]
    # grain space
    v = g.n('CombineXYZ', i={0: g.math('ADD', g.math('MULTIPLY', al, .55 * scale), g.math('MULTIPLY', r2, 31)), 1: g.math('ADD', g.math('MULTIPLY', ac, 9 * scale), g.math('MULTIPLY', r2, 17)), 2: g.math('MULTIPLY', p.outputs[({'X', 'Y', 'Z'} - {axis, across}).pop()], 9 * scale)}).outputs[0]
    gr = g.noise(v, 2.4, 7, .62, .8)
    fine = g.noise(v, 11, 5, .7)
    col = g.mix(g.rng(gr, .32, .7, 0, 1), light, dark)
    col = g.mix(g.math('MULTIPLY', r2, .45), col, dark)
    col = g.mix(g.rng(fine, .55, .8, 0, .3), col, '#4b3220')
    h = g.math('ADD', g.math('MULTIPLY', gr, .5), g.math('MULTIPLY', fine, .4))
    if gap:
        e = g.math('MAXIMUM', g.math('LESS_THAN', fr, .004 / plank * 1.2), g.math('LESS_THAN', lfr, .003 / length))
        col = g.mix(g.math('MULTIPLY', e, .85), col, '#1d130b')
        h = g.math('SUBTRACT', h, g.math('MULTIPLY', e, 3))
    g.ln(col, b.inputs['Base Color'])
    g.ln(g.rng(gr, .3, .7, rough - .06, rough + .1), b.inputs['Roughness'])
    g.ln(g.bump(h, .22, .006), b.inputs['Normal'])
    b.inputs['Coat Weight'].default_value = coat
    b.inputs['Coat Roughness'].default_value = .15
    return m


def glass_arch(name='glass', tint='#eef4f2', refl=1.0):
    """Window glass: straight-through transparency with Fresnel reflection, so interiors light properly."""
    m = D.materials.new(name)
    nt = _nt(m)
    nt.nodes.clear()
    g = NB(nt)
    tr = g.n('BsdfTransparent', i={0: (*lin(tint), 1)})
    gl = g.n('BsdfGlossy', i={0: (1, 1, 1, 1), 'Roughness': 0.0})
    bf = g.n('NewGeometry').outputs['Backfacing']
    fr = g.n('Fresnel', i={'IOR': g.rng(bf, 0, 1, 1.5, 1 / 1.5)}).outputs[0]
    f = g.math('MULTIPLY', fr, refl)
    lp = g.n('LightPath')
    f = g.math('MULTIPLY', f, g.math('SUBTRACT', 1, lp.outputs['Is Shadow Ray']))
    mx = g.n('MixShader')
    g.ln(f, mx.inputs[0])
    g.ln(tr.outputs[0], mx.inputs[1])
    g.ln(gl.outputs[0], mx.inputs[2])
    o = g.n('OutputMaterial')
    g.ln(mx.outputs[0], o.inputs[0])
    return m


def water(name='water', deep='#0d3b46', shallow='#2f8f98', wave=.35, scale=1.2, rough=.02, dist=.05, opacity=.75, stretch=(1, 1, 1)):
    """Pool or sea surface: Fresnel mirror over a tinted see-through body."""
    m = D.materials.new(name)
    nt = _nt(m)
    nt.nodes.clear()
    g = NB(nt)
    w = g.coord('World', stretch)
    n1 = g.noise(w, scale, 3, .5, .4)
    n2 = g.noise(w, scale * 4.3, 3, .5, .2)
    h = g.math('ADD', n1, g.math('MULTIPLY', n2, .22))
    nrm = g.bump(h, wave, dist)
    fr = g.n('Fresnel', i={'IOR': 1.33, 'Normal': nrm}).outputs[0]
    gl = g.n('BsdfGlossy', i={0: (1, 1, 1, 1), 'Roughness': rough, 'Normal': nrm})
    tr = g.n('BsdfTransparent', i={0: (*lin(shallow), 1)})
    df = g.n('BsdfDiffuse', i={0: (*lin(deep), 1)})
    body = g.n('MixShader', i={0: opacity})
    g.ln(tr.outputs[0], body.inputs[1])
    g.ln(df.outputs[0], body.inputs[2])
    mx = g.n('MixShader')
    g.ln(fr, mx.inputs[0])
    g.ln(body.outputs[0], mx.inputs[1])
    g.ln(gl.outputs[0], mx.inputs[2])
    o = g.n('OutputMaterial')
    g.ln(mx.outputs[0], o.inputs[0])
    return m


def fabric(name, color='#d8cfc0', color2=None, weave=260, rough=.95, bump=.35, sheen=.25, fold=0):
    m, g, b = new_mat(name)
    w = g.coord('World')
    n = g.noise(w, 3.2, 5, .6)
    a = g.n('TexWave', wave_type='BANDS', bands_direction='X', i={'Vector': w, 'Scale': weave / 6.28, 'Distortion': .6}).outputs[1]
    c = g.n('TexWave', wave_type='BANDS', bands_direction='Y', i={'Vector': w, 'Scale': weave / 6.28, 'Distortion': .6}).outputs[1]
    f = g.noise(w, 160, 2, .5)
    col = g.mix(g.rng(n, .3, .7, 0, .35), color, color2 or '#a99c88')
    g.ln(col, b.inputs['Base Color'])
    h = g.math('ADD', g.math('MULTIPLY', g.math('ADD', a, c), .3), f)
    if fold:
        h = g.math('ADD', h, g.math('MULTIPLY', g.noise(w, fold, 4, .5, 1.4), 9))
    g.ln(g.bump(h, bump, .004), b.inputs['Normal'])
    b.inputs['Roughness'].default_value = rough
    b.inputs['Sheen Weight'].default_value = sheen
    return m


def ground(name, a='#7d8a55', b_='#55623a', c='#8f8260', rough=1.0, scale=1.0, bump=.6):
    m, g, b = new_mat(name)
    w = g.coord('World', scale)
    n1 = g.noise(w, .25, 6, .6)
    n2 = g.noise(w, 6, 6, .7)
    col = g.mix(g.rng(n1, .35, .65, 0, 1), a, b_)
    col = g.mix(g.rng(n2, .5, .75, 0, .6), col, c)
    g.ln(col, b.inputs['Base Color'])
    g.ln(g.bump(n2, bump, .05), b.inputs['Normal'])
    b.inputs['Roughness'].default_value = rough
    b.inputs['Specular IOR Level'].default_value = .1
    return m


# ---------------------------------------------------------------- geometry
def link(o, mat=None, smooth=False, coll=None):
    (coll or bpy.context.collection).objects.link(o)
    if mat:
        for m in (mat if isinstance(mat, (list, tuple)) else [mat]):
            o.data.materials.append(m)
    if smooth and hasattr(o.data, 'polygons'):
        o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
    return o


def mesh_np(name, V, F, mat=None, smooth=False, uv=None, mats=None, coll=None):
    """Fast mesh from numpy arrays. F: (n,3) or (n,4)."""
    V = np.asarray(V, dtype=np.float32)
    F = np.asarray(F, dtype=np.int32)
    me = D.meshes.new(name)
    me.vertices.add(len(V))
    me.vertices.foreach_set('co', V.ravel())
    k = F.shape[1]
    me.loops.add(F.size)
    me.loops.foreach_set('vertex_index', F.ravel())
    me.polygons.add(len(F))
    me.polygons.foreach_set('loop_start', np.arange(0, F.size, k, dtype=np.int32))
    if uv is not None:
        l = me.uv_layers.new(name='UVMap')
        l.data.foreach_set('uv', np.asarray(uv, dtype=np.float32).ravel())
    if mats is not None:
        me.polygons.foreach_set('material_index', np.asarray(mats, dtype=np.int32))
    if smooth:
        me.polygons.foreach_set('use_smooth', np.ones(len(F), dtype=bool))
    me.update(calc_edges=True)
    me.validate()
    o = D.objects.new(name, me)
    return link(o, mat, coll=coll)


def box(x0, y0, z0, x1, y1, z1, mat, bevel=0.0, name='box', seg=2):
    """Axis-aligned box from two corners."""
    x0, x1 = sorted((x0, x1))
    y0, y1 = sorted((y0, y1))
    z0, z1 = sorted((z0, z1))
    V = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]
    F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = D.meshes.new(name)
    me.from_pydata(V, [], F)
    me.update()
    o = link(D.objects.new(name, me), mat)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL')
        b.width = min(bevel, min(x1 - x0, y1 - y0, z1 - z0) * .45)
        b.segments = seg
        b.limit_method = 'NONE'
        o.data.polygons.foreach_set('use_smooth', [True] * 6)
        w = o.modifiers.new('w', 'WEIGHTED_NORMAL')
        w.keep_sharp = False
    return o


def cbox(c, s, mat, bevel=0.0, rot=0, name='cbox', seg=3, soft=0, tilt=(0, 0)):
    """Box from centre and size, rotation about Z in degrees. soft>0 inflates it like a cushion."""
    x, y, z = [v / 2 for v in s]
    o = box(-x, -y, -z, x, y, z, mat, bevel, name, seg)
    o.location = c
    o.rotation_euler = (math.radians(tilt[0]), math.radians(tilt[1]), math.radians(rot))
    if soft:
        o.modifiers.clear()
        me = o.data
        sub = o.modifiers.new('s0', 'SUBSURF')
        sub.subdivision_type = 'SIMPLE'
        sub.levels = sub.render_levels = 3
        b = o.modifiers.new('b', 'BEVEL')
        cast = o.modifiers.new('c', 'CAST')
        cast.factor = soft
        cast.cast_type = 'SPHERE'
        o.modifiers.remove(b)
        s2 = o.modifiers.new('s1', 'SUBSURF')
        s2.levels = s2.render_levels = 2
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return o


def plane(x0, y0, x1, y1, z, mat, name='plane'):
    return mesh_np(name, [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], [(0, 1, 2, 3)], mat)


def poly(pts, z0, z1, mat, bevel=0.0, name='poly'):
    """Vertical extrusion of a 2D outline."""
    n = len(pts)
    a = sum(pts[i][0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * pts[i][1] for i in range(n))
    if a < 0:
        pts = pts[::-1]
    V = [(x, y, z0) for x, y in pts] + [(x, y, z1) for x, y in pts]
    F = [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
    me = D.meshes.new(name)
    me.from_pydata(V, [], F)
    me.update()
    o = link(D.objects.new(name, me), mat)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL')
        b.width = bevel
        b.segments = 2
        b.limit_method = 'ANGLE'
    return o


def cyl(c, r, h, mat, seg=48, axis='Z', r2=None, name='cyl', bevel=0.0, smooth=True):
    r2 = r if r2 is None else r2
    a = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    V = [(r * math.cos(t), r * math.sin(t), 0) for t in a] + [(r2 * math.cos(t), r2 * math.sin(t), h) for t in a]
    F = [tuple(range(seg))[::-1], tuple(range(seg, 2 * seg))] + [(i, (i + 1) % seg, (i + 1) % seg + seg, i + seg) for i in range(seg)]
    me = D.meshes.new(name)
    me.from_pydata(V, [], F)
    me.update()
    if smooth:
        me.polygons.foreach_set('use_smooth', [False, False] + [True] * seg)
    o = link(D.objects.new(name, me), mat)
    o.location = c
    if axis == 'X':
        o.rotation_euler = (0, math.pi / 2, 0)
    if axis == 'Y':
        o.rotation_euler = (-math.pi / 2, 0, 0)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL')
        b.width = bevel
        b.segments = 3
        b.limit_method = 'ANGLE'
        b.angle_limit = math.radians(50)
    return o


def sphere(c, r, mat, seg=48, scale=(1, 1, 1), name='sph'):
    u = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    v = np.linspace(0, np.pi, seg // 2 + 1)
    P = np.stack([np.outer(np.sin(v), np.cos(u)), np.outer(np.sin(v), np.sin(u)), np.outer(np.cos(v), np.ones_like(u))], -1).reshape(-1, 3) * r * np.array(scale)
    F = []
    for i in range(seg // 2):
        for j in range(seg):
            F.append((i * seg + j, (i + 1) * seg + j, (i + 1) * seg + (j + 1) % seg, i * seg + (j + 1) % seg))
    o = mesh_np(name, P, F, mat, True)
    o.location = c
    return o


def lathe(profile, mat, seg=72, c=(0, 0, 0), name='lathe', smooth=True):
    """Revolve [(r,z)] around Z. The profile is smoothed with a Catmull-Rom spline."""
    if smooth and len(profile) > 3:
        q = [np.array(a, float) for a in profile]
        q = [2 * q[0] - q[1]] + q + [2 * q[-1] - q[-2]]
        out = []
        for i in range(1, len(q) - 2):
            for u in np.linspace(0, 1, 9)[:-1]:
                a, b_, c_, d_ = q[i - 1:i + 3]
                out.append(.5 * ((2 * b_) + (c_ - a) * u + (2 * a - 5 * b_ + 4 * c_ - d_) * u * u + (3 * b_ - a - 3 * c_ + d_) * u ** 3))
        out.append(q[-2])
        profile = [(max(.0005, float(a[0])), float(a[1])) for a in out]
    n = len(profile)
    a = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    V = [(r * math.cos(t), r * math.sin(t), z) for r, z in profile for t in a]
    F = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(n - 1) for j in range(seg)]
    o = mesh_np(name, V, F, mat, smooth)
    o.location = c
    return o


def tube(pts, r, mat, name='tube', res=6, cyclic=False, radii=None, smooth_curve=False):
    cu = D.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = r
    cu.bevel_resolution = res
    cu.use_fill_caps = True
    if smooth_curve:
        sp = cu.splines.new('NURBS')
        sp.points.add(len(pts) - 1)
        sp.order_u = 4
        sp.use_endpoint_u = not cyclic
        cu.resolution_u = 10
    else:
        sp = cu.splines.new('POLY')
        sp.points.add(len(pts) - 1)
    for i, (p, q) in enumerate(zip(sp.points, pts)):
        p.co = (*q, 1)
        if radii is not None:
            p.radius = radii[i]
    sp.use_cyclic_u = cyclic
    return link(D.objects.new(name, cu), mat)


def grid(nx, ny, fn, mat, name='grid', smooth=True):
    """Surface from fn(u,v) -> (x,y,z) with u,v in 0..1 (vectorised)."""
    u, v = np.meshgrid(np.linspace(0, 1, nx), np.linspace(0, 1, ny), indexing='ij')
    P = np.stack(fn(u, v), -1).reshape(-1, 3)
    i, j = np.meshgrid(np.arange(nx - 1), np.arange(ny - 1), indexing='ij')
    a = (i * ny + j).ravel()
    F = np.stack([a, a + ny, a + ny + 1, a + 1], -1)
    return mesh_np(name, P, F, mat, smooth)


def solidify(o, t):
    m = o.modifiers.new('sol', 'SOLIDIFY')
    m.thickness = t
    m.offset = 0
    return o


def import_glb(path, name=None):
    before = set(D.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    objs = [o for o in D.objects if o not in before]
    roots = [o for o in objs if o.parent is None]
    e = D.objects.new(name or os.path.basename(path), None)
    bpy.context.collection.objects.link(e)
    for r in roots:
        r.parent = e
    return e, objs


def instance(src_objs, loc, rot=0, scale=1.0, tilt=(0, 0)):
    """Linked duplicates of a list of mesh objects that share a local origin."""
    M = Matrix.Translation(loc) @ Euler((math.radians(tilt[0]), math.radians(tilt[1]), math.radians(rot))).to_matrix().to_4x4() @ Matrix.Scale(scale, 4)
    out = []
    for s in src_objs:
        o = D.objects.new(s.name + '_i', s.data)
        bpy.context.collection.objects.link(o)
        o.matrix_world = M @ s.matrix_world
        for m in s.modifiers:
            pass
        out.append(o)
    return out


# ---------------------------------------------------------------- planting
def leaf_mat(name, a='#4d6b2c', b_='#7c9440', trans=.35, rough=.55):
    m = D.materials.new(name)
    nt = _nt(m)
    nt.nodes.clear()
    g = NB(nt)
    rnd = g.noise(g.coord('World'), 1.6, 3, .6)
    col = g.mix(g.rng(rnd, .3, .7, 0, 1), a, b_)
    p = g.n('BsdfPrincipled', i={'Roughness': rough})
    p.inputs['Specular IOR Level'].default_value = .35
    g.ln(col, p.inputs['Base Color'])
    t = g.n('BsdfTranslucent')
    g.ln(col, t.inputs[0])
    mx = g.n('MixShader', i={0: trans})
    g.ln(p.outputs[0], mx.inputs[1])
    g.ln(t.outputs[0], mx.inputs[2])
    o = g.n('OutputMaterial')
    g.ln(mx.outputs[0], o.inputs[0])
    return m


def grass(area_fn, n, mat, h=(.05, .14), w=.006, seed=1, z=0.0, bend=.5, name='grass'):
    """n blades. area_fn(rng, n) -> (n,2 or 3) positions."""
    r = np.random.default_rng(seed)
    P = area_fn(r, n)
    n = len(P)
    if P.shape[1] == 2:
        P = np.concatenate([P, np.full((n, 1), z)], 1)
    a = r.uniform(0, 2 * np.pi, n)
    H = r.uniform(*h, n)
    d = np.stack([np.cos(a), np.sin(a), np.zeros(n)], -1)
    s = np.stack([-np.sin(a), np.cos(a), np.zeros(n)], -1) * (w * r.uniform(.6, 1.4, n))[:, None]
    b = r.uniform(.1, bend, n)[:, None] * H[:, None]
    up = np.array([0, 0, 1.0])
    v0, v1 = P - s, P + s
    mid = P + up * H[:, None] * .55 + d * b * .35
    v2, v3 = mid + s * .75, mid - s * .75
    v4 = P + up * H[:, None] + d * b
    V = np.stack([v0, v1, v2, v3, v4], 1).reshape(-1, 3)
    i = np.arange(n) * 5
    F = np.concatenate([np.stack([i, i + 1, i + 2], -1), np.stack([i, i + 2, i + 3], -1), np.stack([i + 3, i + 2, i + 4], -1)])
    return mesh_np(name, V, F, mat, True)


def palm(loc, h=7.0, lean=(.6, .2), fronds=22, length=2.6, seed=0, mats=None, droop=1.0, trunk_r=.13):
    """Coconut palm with modelled leaflets."""
    r = np.random.default_rng(seed)
    trunk, leaf = mats
    # trunk
    n = 60
    t = np.linspace(0, 1, n)
    cx = loc[0] + lean[0] * t ** 1.7 * h * .25
    cy = loc[1] + lean[1] * t ** 1.7 * h * .25
    cz = loc[2] + t * h
    seg = 14
    ang = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    R = trunk_r * (1.35 - .65 * t ** .5) * (1 + .055 * np.sin(t * h * 2 * np.pi / .16))
    R[:4] *= [1.7, 1.45, 1.2, 1.08]
    V = np.stack([cx[:, None] + R[:, None] * np.cos(ang), cy[:, None] + R[:, None] * np.sin(ang), np.repeat(cz[:, None], seg, 1)], -1).reshape(-1, 3)
    i, j = np.meshgrid(np.arange(n - 1), np.arange(seg), indexing='ij')
    F = np.stack([i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j], -1).reshape(-1, 4)
    mesh_np('palm_trunk', V, F, trunk, True)
    top = np.array([cx[-1], cy[-1], cz[-1]])
    VV, FF = [], []
    base = 0
    for k in range(fronds):
        az = k * 2.39996 + r.uniform(-.25, .25)
        age = k / fronds                       # 0 new (upright) .. 1 old (hanging)
        el = math.radians(78 - 108 * age ** .85 + r.uniform(-7, 7))
        L = length * r.uniform(.85, 1.12) * (0.75 + .35 * math.sin(math.pi * min(1, age + .2)))
        m = 26
        s = np.linspace(0, 1, m)
        # rachis: start at angle el, curve down with gravity
        th = el - droop * (1.15 + .5 * age) * s ** 1.45
        dx = np.cumsum(np.cos(th)) * L / m
        dz = np.cumsum(np.sin(th)) * L / m
        tw = r.uniform(-.25, .25)
        azs = az + tw * s
        dirh = np.stack([np.cos(azs), np.sin(azs)], -1)
        C = np.stack([dirh[:, 0] * dx, dirh[:, 1] * dx, dz], -1) + top
        T = np.gradient(C, axis=0)
        T /= np.linalg.norm(T, axis=1)[:, None]
        side = np.cross(T, [0, 0, 1])
        side /= np.linalg.norm(side, axis=1)[:, None] + 1e-6
        upv = np.cross(side, T)
        # rachis ribbon
        wv = .022 * (1 - s * .8)[:, None]
        RV = np.concatenate([C - side * wv, C + side * wv])
        a = np.arange(m - 1)
        VV.append(RV)
        FF.append(np.stack([a, a + 1, a + 1 + m, a + m], -1) + base)
        base += len(RV)
        # leaflets
        q = 62
        ss = np.linspace(.12, .99, q)
        idx = ss * (m - 1)
        i0 = np.clip(idx.astype(int), 0, m - 2)
        f = (idx - i0)[:, None]
        cc = C[i0] * (1 - f) + C[i0 + 1] * f
        tt, sd, uu = T[i0], side[i0], upv[i0]
        ll = .62 * L / 2.6 * np.sin(np.pi * (ss * .86 + .1)) ** .7 * r.uniform(.85, 1.12, q)
        for sg in (-1, 1):
            out = sd * sg * .82 + tt * (.35 + .5 * ss[:, None]) + uu * r.uniform(-.05, .3, (q, 1))
            out /= np.linalg.norm(out, axis=1)[:, None]
            wd = np.cross(out, uu)
            wd /= np.linalg.norm(wd, axis=1)[:, None] + 1e-6
            hw = (.021 * r.uniform(.8, 1.25, q))[:, None] * L / 2.6
            p1 = cc + out * ll[:, None] * .5 - np.array([0, 0, 1]) * (ll[:, None] * (.05 + .1 * age))
            p2 = cc + out * ll[:, None] * .93 - np.array([0, 0, 1]) * (ll[:, None] * (.26 + .42 * age) * droop)
            LV = np.stack([cc - wd * hw * .5, cc + wd * hw * .5, p1 + wd * hw, p1 - wd * hw, p2], 1).reshape(-1, 3)
            b0 = np.arange(q) * 5 + base
            VV.append(LV)
            FF.append(np.stack([b0, b0 + 1, b0 + 2, b0 + 3], -1))
            FF.append(np.stack([b0 + 3, b0 + 2, b0 + 4, b0 + 4], -1))
            base += len(LV)
    V = np.concatenate(VV)
    F = np.concatenate(FF)
    me = D.meshes.new('palm_leaf')
    faces = [tuple(dict.fromkeys(f)) for f in F.tolist()]
    me.from_pydata(V.tolist(), [], faces)
    me.update()
    o = link(D.objects.new('palm_leaf', me), leaf, True)
    return o


def save_blend(name):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, name), compress=True)


def cli():
    """usage: scene.py <shot> [scale] [spp]  -> returns (shot, scale, spp)"""
    a = sys.argv[1:]
    return (a[0] if a else 'all', float(a[1]) if len(a) > 1 else 1.0, int(a[2]) if len(a) > 2 else None)


# ---------------------------------------------------------------- composites used by several scenes
def haze_all(color, near, far, amount=.85, skip=()):
    """Aerial perspective: blend every material toward the sky colour with camera distance (camera rays only)."""
    c = (*lin(color), 1)
    for m in D.materials:
        if m.name in skip or not m.node_tree:
            continue
        nt = m.node_tree
        out = next((n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'), None)
        if not out or not out.inputs[0].links:
            continue
        cut = nt.nodes.get('ALPHA')                     # leaf cards: haze the leaf, not the cut-out
        dst = cut.inputs[2] if cut else out.inputs[0]
        src = dst.links[0].from_socket
        g = NB(nt)
        d = g.n('CameraData').outputs['View Distance']
        f = g.rng(d, near, far, 0, amount)
        f = g.math('MULTIPLY', f, g.n('LightPath').outputs['Is Camera Ray'])
        em = g.n('Emission', i={0: c, 1: 1.0})
        mx = g.n('MixShader')
        g.ln(f, mx.inputs[0])
        g.ln(src, mx.inputs[1])
        g.ln(em.outputs[0], mx.inputs[2])
        g.ln(mx.outputs[0], dst)


_trees = {}


def _spruce(ms):
    """The generated conifers end in a round clump. Pull them into a cone with a pointed top and a straighter stem."""
    P = []
    for o in ms:
        n = len(o.data.vertices); a = np.empty(n * 3); o.data.vertices.foreach_get('co', a)
        M = np.array(o.matrix_world); P.append(a.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3])
    leaf = np.concatenate([p for o, p in zip(ms, P) if o.name.startswith('leaves')])
    top = leaf[:, 2].max(); n = 28; mid = (np.arange(n) + .5) / n
    k = np.clip((leaf[:, 2] / top * n).astype(int), 0, n - 1)
    have = np.array([(k == i).sum() > 40 for i in range(n)])
    stem = next(p for o, p in zip(ms, P) if o.name.startswith('branches'))[:9 * 16].reshape(16, 9, 3).mean(1)      # the trunk comes first, in rings of nine
    stem = stem[:next((i for i in range(1, 16) if stem[i, 2] <= stem[i - 1, 2]), 16)]
    cx, cy = (np.interp(mid * top, stem[:, 2], stem[:, j]) for j in (0, 1))
    r = np.hypot(leaf[:, 0] - cx[k], leaf[:, 1] - cy[k])
    R = np.interp(mid, mid[have], [np.percentile(r[k == i], 92) for i in range(n) if have[i]])
    R = np.convolve(np.pad(R, 2, 'edge'), np.ones(5) / 5, 'valid')
    want = R.max() * .92 * np.clip(1 - mid, .004, 1) ** .82
    s = np.minimum(want / np.maximum(R, 1e-3), 1.25)
    for o, p in zip(ms, P):
        z = p[:, 2] / top
        f = np.interp(z, np.r_[0, .08, mid[3:], 1], np.r_[1, 1, s[3:], .02]); ax, ay = (np.interp(p[:, 2], stem[:, 2], stem[:, j]) for j in (0, 1))
        q = np.stack([ax * .2 + (p[:, 0] - ax) * f, ay * .2 + (p[:, 1] - ay) * f, p[:, 2]], 1)
        I = np.linalg.inv(np.array(o.matrix_world))
        o.data.vertices.foreach_set('co', (q @ I[:3, :3].T + I[:3, 3]).ravel()); o.data.update()


def tree(kind, loc, height, rot=0, leaf=None, bark=None, leaves=True, tint=None, hue=None):
    """Instance a generated tree model scaled to a height in metres."""
    if kind not in _trees:
        e, objs = import_glb(os.path.join(ROOT, 'models', kind + '.glb'), kind)
        ms = [o for o in objs if o.type == 'MESH']
        bpy.context.view_layer.update()
        if kind.startswith('pine'):
            _spruce(ms)
        zmax = max((o.matrix_world @ Vector(c)).z for o in ms for c in o.bound_box)
        for o in ms:
            for m in o.data.materials:
                nt = m.node_tree
                b = nt.nodes.get('Principled BSDF')
                if b:
                    b.inputs['Roughness'].default_value = .85
                    b.inputs['Specular IOR Level'].default_value = .2
                if o.name.startswith('leaves'):
                    _tint_leaf(m, tint or '#8fa05a')
                elif bark:
                    g = NB(nt)
                    l = b.inputs['Base Color'].links
                    if l:
                        g.ln(g.mix(.75, l[0].from_socket, bark), b.inputs['Base Color'])
        _trees[kind] = (ms, zmax)
        for o in ms:
            o.hide_render = True
        e.hide_render = True
    ms, zmax = _trees[kind]
    use = [o for o in ms if leaves or not o.name.startswith('leaves')]
    k = height / zmax
    r = instance(use, loc, rot, k)
    for o in r:
        o.hide_render = False
    return r


def _tint_leaf(m, tint):
    nt = m.node_tree
    g = NB(nt)
    img = next((n for n in nt.nodes if n.type == 'TEX_IMAGE'), None)
    out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
    bw = g.n('RGBToBW', i={0: img.outputs[0]}).outputs[0]
    rnd = g.noise(g.coord('World'), .7, 3, .6)
    dark = tuple(c * .45 for c in lin(tint)) + (1,)
    col = g.mix(g.rng(bw, .02, .35, 0, 1), dark, (*[min(1, c * 1.35) for c in lin(tint)], 1))
    col = g.mix(g.rng(rnd, .3, .7, 0, .5), col, (*[c * .7 for c in lin(tint)], 1))
    d = g.n('BsdfDiffuse')
    g.ln(col, d.inputs[0])
    t = g.n('BsdfTranslucent')
    g.ln(col, t.inputs[0])
    mx = g.n('MixShader', i={0: .4})
    g.ln(d.outputs[0], mx.inputs[1])
    g.ln(t.outputs[0], mx.inputs[2])
    tr = g.n('BsdfTransparent')
    a = g.math('GREATER_THAN', img.outputs[1], .5)
    m2 = g.n('MixShader')
    m2.name = 'ALPHA'
    g.ln(a, m2.inputs[0])
    g.ln(tr.outputs[0], m2.inputs[1])
    g.ln(mx.outputs[0], m2.inputs[2])
    g.ln(m2.outputs[0], out.inputs[0])


def glazing(p0, p1, z0, z1, gm, fm, n=4, t=.05, d=.08, rail=False, transom=None):
    """Framed glass between two plan points. n panes."""
    p0, p1 = Vector((*p0, 0)), Vector((*p1, 0))
    v = p1 - p0
    L = v.length
    a = math.degrees(math.atan2(v.y, v.x))
    e = D.objects.new('glz', None)
    bpy.context.collection.objects.link(e)
    e.location = (p0.x, p0.y, 0)
    e.rotation_euler = (0, 0, math.radians(a))
    P = []
    P.append(mesh_np('pane', [(0, 0, z0), (L, 0, z0), (L, 0, z1), (0, 0, z1)], [(0, 1, 2, 3)], gm))
    P.append(box(0, -d / 2, z0, L, d / 2, z0 + t, fm))
    P.append(box(0, -d / 2, z1 - t, L, d / 2, z1, fm))
    for i in range(n + 1):
        x = L * i / n
        P.append(box(x - t / 2, -d / 2, z0, x + t / 2, d / 2, z1, fm))
    if transom:
        P.append(box(0, -d / 2, transom - t / 2, L, d / 2, transom + t / 2, fm))
    for o in P:
        o.parent = e
    return e


def curtain(p0, p1, z0, z1, mat, waves=None, amp=.05, seed=0, name='curtain'):
    """Hanging sheer with irregular folds."""
    p0, p1 = np.array(p0, float), np.array(p1, float)
    v = p1 - p0
    L = np.linalg.norm(v)
    n = np.array([-v[1], v[0]]) / L
    k = waves or L / .16
    r = np.random.default_rng(seed)
    ph = np.cumsum(r.uniform(.6, 1.4, 400))
    nx = int(max(60, k * 12))

    def fn(u, w):
        t = u * k
        i = np.clip(t.astype(int), 0, 398)
        th = 2 * np.pi * (ph[i] + (t - i) * (ph[i + 1] - ph[i]))
        o = amp * np.sin(th) * (.75 + .25 * w) + .012 * np.sin(u * 9 + w * 3)
        return p0[0] + v[0] * u + n[0] * o, p0[1] + v[1] * u + n[1] * o, z0 + (z1 - z0) * w
    return grid(nx, 8, fn, mat, name)


def sheer(name='sheer', color='#f4f0e8', a=.55):
    m = D.materials.new(name)
    nt = _nt(m)
    nt.nodes.clear()
    g = NB(nt)
    d = g.n('BsdfDiffuse', i={0: (*lin(color), 1)})
    t = g.n('BsdfTranslucent', i={0: (*lin(color), 1)})
    mx = g.n('MixShader', i={0: .55})
    g.ln(d.outputs[0], mx.inputs[1])
    g.ln(t.outputs[0], mx.inputs[2])
    tr = g.n('BsdfTransparent')
    m2 = g.n('MixShader', i={0: a})
    g.ln(tr.outputs[0], m2.inputs[1])
    g.ln(mx.outputs[0], m2.inputs[2])
    o = g.n('OutputMaterial')
    g.ln(m2.outputs[0], o.inputs[0])
    return m


def sofa(c, w, d, mat, rot=0, leg=None, back=True, arms=True, seat_h=.42, cushions=3):
    """Low contemporary sofa built from soft volumes. Local front faces -Y."""
    e = D.objects.new('sofa', None)
    bpy.context.collection.objects.link(e)
    e.location = c
    e.rotation_euler = (0, 0, math.radians(rot))
    P = [cbox((0, 0, .17), (w, d, .22), mat, .05)]
    k = cushions
    aw = .18 if arms else 0
    sw = (w - 2 * aw) / k
    for i in range(k):
        x = -w / 2 + aw + sw * (i + .5)
        P.append(cbox((x, -.05, .36), (sw - .015, d - .22, .19), mat, .07, seg=5))
        if back:
            P.append(cbox((x, d / 2 - .2, .62), (sw - .03, .2, .44), mat, .08, seg=5, tilt=(-10, 0)))
    if back:
        P.append(cbox((0, d / 2 - .06, .42), (w, .14, .56), mat, .05))
    if arms:
        for s_ in (-1, 1):
            P.append(cbox((s_ * (w / 2 - aw / 2), 0, .33), (aw, d, .46), mat, .06))
    for o in P:
        o.parent = e
    return e


def drape(c, s, mat, seed=0, amp=.02, n=60, sag=.1):
    """Soft blanket or duvet surface over a box footprint: rounded, wrinkled, falling at the edges."""
    r = np.random.default_rng(seed)
    kx = r.uniform(2, 14, 26)
    ky = r.uniform(2, 14, 26)
    p = r.uniform(0, 6.28, 26)
    a = r.uniform(.3, 1, 26) / np.hypot(kx, ky) * 6

    def fn(u, v):
        x, y = (u - .5) * 2, (v - .5) * 2
        h = np.zeros_like(u)
        for i in range(26):
            h += a[i] * np.sin(kx[i] * u * 3 + ky[i] * v * 3 + p[i] + .8 * np.sin(ky[i] * u + p[i]))
        edge = np.maximum(np.abs(x), np.abs(y)) ** 14
        z = c[2] + amp * h / 3 - edge * s[2]
        return c[0] + x * s[0] / 2, c[1] + y * s[1] / 2, z
    return grid(n * 2, n * 2, fn, mat, 'drape')


# ---------------------------------------------------------------- drawing passes
def _override(kind):
    m = D.materials.new('ov_' + kind)
    nt = _nt(m)
    nt.nodes.clear()
    g = NB(nt)
    if kind == 'nrm':
        geo = g.n('NewGeometry')
        v = g.n('VectorMath', operation='MULTIPLY_ADD', i={0: geo.outputs['True Normal'], 1: (.5, .5, .5), 2: (.5, .5, .5)}).outputs[0]
        e = g.n('Emission', i={0: v, 1: 1.0})
    elif kind == 'z':
        d = g.n('CameraData').outputs['View Z Depth']
        f = g.math('DIVIDE', g.math('LOGARITHM', g.math('ADD', d, 1), 2.0), 8.0)
        e = g.n('Emission', i={0: g.n('CombineXYZ', i={0: f, 1: f, 2: f}).outputs[0], 1: 1.0})
    else:
        b = g.n('NewGeometry').outputs['Backfacing']
        e = g.n('Emission', i={0: g.n('CombineXYZ', i={0: b, 1: b, 2: b}).outputs[0], 1: 1.0})
    o = g.n('OutputMaterial')
    g.ln(e.outputs[0], o.inputs[0])
    return m


def drawing(path, w, h, hide=(), ink='#2b2824', paper=None, poche=False, ss=2, z_k=1.0, heavy=1.0, light=.5):
    """Line drawing of the current camera view, traced from the model's normals and depth."""
    import cv2
    s = bpy.context.scene
    vl = bpy.context.view_layer
    keep = []
    for o in D.objects:
        if any(o.name.startswith(h_) for h_ in hide) and not o.hide_render:
            o.hide_render = True
            keep.append(o)
    st = (s.view_settings.view_transform, s.view_settings.look, s.view_settings.exposure, s.cycles.use_denoising, s.cycles.pixel_filter_type, s.render.film_transparent, s.cycles.max_bounces)
    s.view_settings.look = 'None'
    s.view_settings.view_transform = 'Raw'
    s.view_settings.exposure = 0
    s.cycles.use_denoising = False
    s.cycles.pixel_filter_type = 'BOX'
    s.cycles.filter_width = .01
    s.cycles.max_bounces = 0
    s.render.film_transparent = True
    s.render.resolution_x, s.render.resolution_y = w * ss, h * ss
    s.cycles.samples = 1
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.color_mode = 'RGBA'
    s.render.image_settings.color_depth = '16'
    im = {}
    for kd in ('nrm', 'z'):
        vl.material_override = _override(kd)
        tmp = os.path.join(OUT, '_tmp_%s_%d.png' % (kd, os.getpid()))
        s.render.filepath = tmp
        bpy.ops.render.render(write_still=True)
        im[kd] = cv2.imread(tmp, cv2.IMREAD_UNCHANGED).astype(np.float32) / 65535
        os.remove(tmp)
    vl.material_override = None
    n, a = im['nrm'][..., :3], im['nrm'][..., 3]
    z = im['z'][..., 0]
    z = np.where(a > .5, z, 1.2)

    def diff(x, ax, st_=1):
        return np.abs(np.roll(x, -st_, ax) - np.roll(x, st_, ax))
    en = np.maximum(diff(n, 0).max(-1), diff(n, 1).max(-1))
    # second derivative of depth: ignores planes seen at an angle
    ez = np.maximum(np.abs(np.roll(z, -1, 0) + np.roll(z, 1, 0) - 2 * z), np.abs(np.roll(z, -1, 1) + np.roll(z, 1, 1) - 2 * z))
    sil = np.maximum(diff(a, 0), diff(a, 1)) > .5
    fine = (en > .16)
    bold = (ez > .004 * z_k) | sil
    ink_a = np.zeros(z.shape, np.float32)
    ink_a[fine] = light
    kk = np.ones((2, 2), np.uint8) if ss > 1 else np.ones((1, 1), np.uint8)
    ink_a = np.maximum(ink_a, cv2.dilate(bold.astype(np.uint8), kk).astype(np.float32) * heavy)
    if poche:
        ink_a = np.maximum(ink_a, _poche(poche, w * ss, h * ss, hide))
    ink_a[:2] = ink_a[-2:] = 0
    ink_a[:, :2] = ink_a[:, -2:] = 0
    ink_a = cv2.resize(ink_a, (w, h), interpolation=cv2.INTER_AREA)
    c = np.array([int(ink.lstrip('#')[i:i + 2], 16) for i in (4, 2, 0)], np.float32)
    if not os.path.isabs(path):
        path = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if paper:
        p = np.array([int(paper.lstrip('#')[i:i + 2], 16) for i in (4, 2, 0)], np.float32)
        out = p * (1 - ink_a[..., None]) + c * ink_a[..., None]
        cv2.imwrite(path, out.astype(np.uint8))
    else:
        out = np.dstack([np.broadcast_to(c, (h, w, 3)), ink_a * 255]).astype(np.uint8)
        cv2.imwrite(path, out)
    s.view_settings.view_transform, s.view_settings.look, s.view_settings.exposure, s.cycles.use_denoising, s.cycles.pixel_filter_type, s.render.film_transparent, s.cycles.max_bounces = st
    s.cycles.filter_width = 1.5
    s.render.image_settings.color_depth = '8'
    for o in keep:
        o.hide_render = False
    print('DREW', path, flush=True)


def _poche(cut, W, H, hide, thin=.62):
    """Solid fill where the section plane passes through walls and slabs. cut = (axis, value)."""
    import cv2
    ax, val = cut
    cam = bpy.context.scene.camera
    M = cam.matrix_world.inverted()
    sc = cam.data.ortho_scale / max(W, H)
    img = np.zeros((H, W), np.uint8)
    bpy.context.view_layer.update()
    for o in D.objects:
        if o.type != 'MESH' or o.hide_render or any(o.name.startswith(k) for k in hide) or o.name.startswith(('grid', 'plane', 'drape', 'sph')) or len(o.data.vertices) > 200:
            continue
        P = [o.matrix_world @ v.co for v in o.data.vertices]
        lo, hi = min(p[ax] for p in P), max(p[ax] for p in P)
        if not (lo < val < hi):
            continue
        q = []
        for e in o.data.edges:
            a, b = P[e.vertices[0]], P[e.vertices[1]]
            if (a[ax] - val) * (b[ax] - val) < 0:
                t = (val - a[ax]) / (b[ax] - a[ax])
                q.append(M @ a.lerp(b, t))
        if len(q) < 3:
            continue
        pts = np.array([[(p.x / sc + W / 2) * 16, (H / 2 - p.y / sc) * 16] for p in q], np.float32)
        hull = cv2.convexHull(pts).astype(np.int32)
        cv2.fillPoly(img, [hull], 255, cv2.LINE_AA, 4)
    return img.astype(np.float32) / 255


def ortho(kind, x0, x1, y0, y1, cut, z_top=60, pad=0):
    """Orthographic drawing cameras. plan: cut = height. front: looks +Y from y=cut. Returns aspect."""
    c = D.cameras.new('ortho')
    c.type = 'ORTHO'
    o = D.objects.new('ortho', c)
    bpy.context.collection.objects.link(o)
    w, h = x1 - x0, y1 - y0
    c.ortho_scale = max(w, h)
    c.clip_start = .001
    c.clip_end = 400
    if kind == 'plan':
        o.location = ((x0 + x1) / 2, (y0 + y1) / 2, cut)
        o.rotation_euler = (0, 0, 0)
    elif kind == 'front':       # x across, y0..y1 are heights
        o.location = ((x0 + x1) / 2, cut, (y0 + y1) / 2)
        o.rotation_euler = (math.pi / 2, 0, 0)
    elif kind == 'side':        # looks +X; x0..x1 are Y positions
        o.location = (cut, (x0 + x1) / 2, (y0 + y1) / 2)
        o.rotation_euler = (math.pi / 2, 0, -math.pi / 2)
    bpy.context.scene.camera = o
    return w / h
