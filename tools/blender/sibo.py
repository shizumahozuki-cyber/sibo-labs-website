"""Sibo mascot. usage: python sibo.py <pose> <layer> <out.png> <w> <h> <spp>
poses: hero thumb wave peek think   layers: all body head arm"""
import sys, os, json, math; sys.path.insert(0, os.path.dirname(__file__))
from common import *
from bpy_extras.object_utils import world_to_camera_view
pose, layer, out, W, H, spp = sys.argv[1], sys.argv[2], sys.argv[3], *map(int, sys.argv[4:7])
s = reset()
HR, HN = (1.30, 1.02, .97), 2.75
BR, BN = (.68, .56, .84), 2.35
def surf_y(x, z, r=HR, n=HN):
    return -r[1]*max(0, 1-(abs(x)/r[0])**n-(abs(z)/r[2])**n)**(1/n)

root = empty('root')
P = {
 'hero':  dict(root=(4, -7, -6), head=(-4, -11, 9), eyes='happy'),
 'thumb': dict(root=(0, 2, 6), head=(0, 6, 4), eyes='wink'),
 'wave':  dict(root=(0, 0, 0), head=(3, 7, -6), eyes='open'),
 'peek':  dict(root=(0, 0, 0), head=(4, -6, 7), eyes='happy'),
 'think': dict(root=(0, 0, -8), head=(-3, 10, -10), eyes='small'),
}[pose]
root.rotation_euler = [math.radians(a) for a in P['root']]
body = empty('body', root); L = {'body': [], 'head': [], 'arm': []}
def tag(l, *os_): L[l] += os_; return os_[0]

# --- body
tag('body', superellipsoid('torso', BR, BN, m=M('white'), parent=body))
tag('body', capsule('neck', (0,0,.7), (0,0,1.0), .40, .40, 'navy', parent=body))
tag('body', capsule('hips', (0,.02,-.62), (0,.02,-.66), .46, .46, 'navy', parent=body))
def chest(size=.40, cx=-.04, cz=.12):
    for cm, m in ((SVG_GREEN, 'green'), (SVG_BLUE, 'blue')):
        pts = [((p[0]-385)/700*size+cx, -(p[1]-403)/700*size+cz) for p in path_pts(cm)]
        cu = bpy.data.curves.new('ch', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
        sp = cu.splines.new('POLY'); sp.points.add(len(pts)-1); sp.use_cyclic_u = True
        for a, q in zip(sp.points, pts): a.co = (*q, 0, 1)
        t = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(t)
        me = bpy.data.meshes.new_from_object(t); bpy.data.objects.remove(t)
        for v in me.vertices: x, z = v.co.x, v.co.y; v.co = (x, surf_y(x, z, BR, BN)-.006, z)
        me.materials.clear(); o = tag('body', obj('chest', me, m, parent=body))
        so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .012; so.offset = 0
chest()

# --- limbs
def hand(kind, W_, d, side, roll=0):
    """d: direction the hand points"""
    d = Vector(d).normalized(); up = Vector((0,0,1) if kind == 'fist' else (0,-1,0)); r = d.cross(up).normalized(); up = r.cross(d)
    if roll:
        q = Matrix.Rotation(math.radians(roll), 3, d); r = q@r; up = q@up
    f = lambda a, b, c: tuple(Vector(W_)+d*a+r*b+up*c)
    if kind == 'open':
        c = [(f(.10,0,0), f(.22,0,0), .20, .215)]
        for b, l in ((-.15,.50), (0,.58), (.15,.50)): c.append((f(.28,b*.75,0), f(l,b*1.35,.03), .098, .088))
        c.append((f(.12,.13*side,.05), f(.34,.36*side,.10), .095, .085))
    elif kind == 'fist':
        c = [(f(.12,0,0), f(.24,0,0), .23, .24)]
        for i in range(4): c.append((f(.40,-.15,.17-.11*i), f(.36,.13,.17-.11*i), .078, .078))
        c.append((f(.20,0,.16), f(.20,0,.56), .125, .10))
    else:
        c = [(f(.08,0,0), f(.25,0,0), .20, .19), (f(.12,.12*side,.05), f(.28,.2*side,.1), .085, .08)]
    return blob('hand', c, 'white', .014, 7, parent=body)
def limb(l, S, E, W_, r=.225, kind='relax', side=1, roll=0, hd=None):
    S, E, W_ = Vector(S), Vector(E), Vector(W_); a = (E-S).normalized(); b = (W_-E).normalized()
    p = lambda v: tuple(v)
    o = [capsule('sj', p(S-a*.05), p(S+a*.1), r*.93, r*.93, 'navy', parent=body),
         capsule('up', p(S+a*.17), p(E-a*.16), r*.95, r*1.02, 'white', parent=body),
         capsule('el', p(E-a*.10), p(E+b*.10), r*.92, r*.92, 'navy', parent=body),
         capsule('fo', p(E+b*.19), p(W_-b*.15), r*1.06, r*1.0, 'white', parent=body),
         capsule('wr', p(W_-b*.1), p(W_+b*.05), r*.84, r*.84, 'navy', parent=body)]
    if kind: o.append(hand(kind, W_, hd or b, side, roll))
    if l == 'arm': tag('body', o.pop(0))   # the shoulder joint stays with the body when the arm sways
    tag(l, *o)
def leg(S, K, F):
    S, K, F = map(Vector, (S, K, F)); a = (K-S).normalized(); b = (F-K).normalized(); p = tuple
    tag('body', capsule('hp', p(S), p(S+a*.12), .26, .26, 'navy', parent=body),
        capsule('th', p(S+a*.24), p(K-a*.08), .27, .27, 'white', parent=body),
        capsule('kn', p(K-a*.02), p(K+b*.08), .235, .235, 'navy', parent=body),
        blob('ft', [(p(K+b*.24), p(F), .25, .27), (p(F), p(F+Vector((0,-.20,-.02))), .27, .22)], 'white', .02, 8, parent=body))
if pose == 'hero':
    limb('arm', (.62,-.05,.42), (1.10,-.22,.60), (1.52,-.42,.98), kind='open', side=-1, roll=20)
    limb('body', (-.62,.05,.40), (-1.02,.02,.02), (-1.08,-.22,-.42), side=1)
    leg((.30,0,-.72), (.72,-.22,-1.05), (.98,.18,-1.52)); leg((-.26,.02,-.74), (-.42,-.05,-1.28), (-.70,.30,-1.80))
elif pose == 'thumb':
    limb('arm', (-.62,-.05,.40), (-1.02,-.32,.05), (-1.30,-.66,.42), kind='fist', side=1, hd=(-.25,-.72,.42), r=.24)
    limb('body', (.62,0,.40), (1.02,-.02,.02), (1.12,-.25,-.38), side=-1)
elif pose == 'wave':
    limb('arm', (.62,-.05,.40), (1.16,-.15,.22), (1.62,-.32,.52), kind='open', side=-1, hd=(.45,-.05,1))
    limb('body', (-.62,0,.40), (-.98,0,.0), (-1.05,-.2,-.42), side=1)
    leg((.30,0,-.72), (.33,-.02,-1.18), (.36,-.02,-1.62)); leg((-.30,0,-.72), (-.33,-.02,-1.18), (-.36,-.02,-1.62))
elif pose == 'think':
    limb('arm', (.62,-.05,.36), (1.0,-.45,-.05), (.66,-.92,.26), kind='relax', side=-1, hd=(-.45,.05,.7))
    limb('body', (-.62,0,.40), (-.98,0,.0), (-1.05,-.2,-.42), side=1)
    leg((.30,0,-.72), (.33,-.02,-1.18), (.36,-.02,-1.62)); leg((-.30,0,-.72), (-.33,-.02,-1.18), (-.36,-.02,-1.62))

# --- head
piv = empty('hpiv', root, (0,0,.84), P['head']); hd = empty('hd', piv, (0,0,.88))
tag('head', superellipsoid('skull', HR, HN, 160, m=M('white'), parent=hd))
A, B, VN = .985, .625, 3.0
def on(x, z, off=0.): return (x, surf_y(x, z)-off, z)
rs = np.linspace(0, 1, 40)**.6; th = np.linspace(0, 2*np.pi, 160, endpoint=False)
G = np.zeros((160, 40, 3))
def bd(t):
    c, s_ = math.cos(t), math.sin(t); k = (abs(c/A)**VN+abs(s_/B)**VN)**(-1/VN); return c*k, s_*k
for i, t in enumerate(th):
    bx, bz = bd(t)
    for j, r in enumerate(rs): G[i, j] = on(bx*r, bz*r+.02, .055*max(0, 1-r**9)**.5-.012)
tag('head', obj('visor', grid_mesh('visor', G, True), 'ink', parent=hd))
tag('head', tube('rim', [on(bd(t)[0]*1.012, bd(t)[1]*1.018+.02, -.006) for t in th], .034, 'navy', True, parent=hd))
def ex(x): return x
EYES = {}
def arc(cx, cz, w, h, flip=1): return [(cx+w*math.cos(t), cz+flip*h*math.sin(t)-flip*h*.45) for t in np.linspace(math.pi*.97, math.pi*.03, 28)]
if P['eyes'] == 'happy': E_ = [arc(-.43,.03,.165,.20), arc(.43,.03,.165,.20)]
elif P['eyes'] == 'wink': E_ = [arc(-.43,.03,.165,.20), [(.56,.13),(.30,.02),(.56,-.09)]]
else: E_ = None
if E_:
    dense = []
    for e in E_:
        q = []
        for a, b in zip(e, e[1:]): q += [(a[0]+(b[0]-a[0])*k/6, a[1]+(b[1]-a[1])*k/6) for k in range(6)]
        q.append(e[-1]); dense.append(q)
        if layer != 'head': tag('head', tube('eye', [on(x, z, .066) for x, z in q], .044, 'cyan', parent=hd))
else:
    sz = (.105,.15) if P['eyes'] == 'open' else (.085,.105)
    for sx in (-.42, .42):
        g = np.zeros((48, 12, 3))
        for i in range(48):
            for j in range(12):
                t, r = 2*math.pi*i/48, j/11; g[i, j] = on(sx+sz[0]*r*math.cos(t), .03+sz[1]*r*math.sin(t), .06+.02*(1-r*r)**.5)
        tag('head', obj('eye', grid_mesh('e', g, True), 'cyan', parent=hd))
for sx in (-1, 1):
    e = empty('ear', hd, (sx*1.27, .05, -.02), (0, 0, 90*sx))   # local -Y -> outward
    tag('head', cyl('e1', .37, .20, 'blue', .05, parent=e, loc=(0,-.0,0)), cyl('e2', .40, .17, 'white', .075, parent=e, loc=(0,-.15,0)),
        cyl('e3', .25, .05, 'sky', .02, parent=e, loc=(0,-.235,0)))
# sprout
def leaf(L_, wd, base, rot, bend):
    n, k = 40, 17; g = np.zeros((n, k, 3)); rib = []
    for i in range(n):
        t = i/(n-1); w = wd*(math.sin(math.pi*t**.78))**.85*(1-.12*t)
        z = L_*t; y = bend*math.sin(t*math.pi*.62)
        for j in range(k):
            v = 2*j/(k-1)-1; g[i, j] = (w*v, y-.10*(1-abs(v)**1.6)*math.sin(math.pi*t)*.9, z)
        if t < .93: rib.append((0, y-.09*math.sin(math.pi*t)-.012, z))
    o = obj('leaf', grid_mesh('leaf', g), 'green', parent=hd, loc=base, rot=rot)
    so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .05; so.offset = 0
    su = o.modifiers.new('u', 'SUBSURF'); su.levels = su.render_levels = 1
    r = tube('ribt', rib, .009, 'rib', parent=hd, loc=base, rot=rot); tag('head', o, r)
tag('head', tube('stem', [(0,0,.90),(0,0,1.0),(.005,0,1.1),(.015,0,1.2)], .062, 'green', parent=hd))
leaf(.92, .30, (.01,0,1.15), (12, 33, 0), .10); leaf(.80, .25, (.0,0,1.15), (12, -58, 0), .08)

# --- lights + camera
k1 = area((-4,-6,6), (0,0,1), 5, 860, '#FFFFFF'); k2 = area((4.5,-5,2.5), (0,0,1), 4, 210, '#DCE9FF'); k2.visible_glossy = False; k1.visible_glossy = False
k3 = area((-3.4,-6,5.4), (0,0,1.4), 1.5, 40, '#FFFFFF')
area((-4.5,3.0,1.5), (0,0,.6), 2.6, 620, '#2F8BFF'); area((4.5,3.2,2.2), (0,0,.8), 2.6, 720, '#3D9BFF')
area((0,-1.5,-5), (0,0,0), 4, 260, '#2F8BFF'); area((0,4,6), (0,0,1.5), 3, 260, '#CFE6FF')
C = {'hero': ((.18,-12,.9), (.18,0,.72), 66), 'thumb': ((0,-12,1.2), (-.12,0,1.28), 82), 'wave': ((0,-11.5,.9), (.16,0,.85), 66),
     'peek': ((0,-11,2.0), (0,0,2.05), 100), 'think': ((0,-11.5,.9), (0,0,.85), 66)}[pose]
cam = camera(*C)
bpy.context.view_layer.update()
def kids(o):
    yield o
    for c in o.children: yield from kids(c)
if pose == 'peek':
    for o in L['body']+L['arm']: o.hide_render = True
if layer != 'all':
    for l, os_ in L.items():
        if l != layer:
            for o in os_:
                for k in kids(o): k.visible_camera = False
s.render.resolution_x, s.render.resolution_y = W, H
if E_ and layer in ('all', 'head'):
    js = [[(round(v.x*1000, 1), round((1-v.y)*1000*H/W, 1)) for v in (world_to_camera_view(s, cam, hd.matrix_world@Vector(on(x, z, .07))) for x, z in q[::4]+[q[-1]])] for q in dense]
    pv = world_to_camera_view(s, cam, piv.matrix_world.translation); sh = world_to_camera_view(s, cam, body.matrix_world@Vector((.62,-.05,.42)))
    json.dump(dict(eyes=js, pivot=(pv.x, 1-pv.y), shoulder=(sh.x, 1-sh.y)), open(out+'.json', 'w'))
render(out, W, H, spp)
