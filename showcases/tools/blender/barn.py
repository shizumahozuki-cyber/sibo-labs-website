"""Atelier Form / Lake Barn: charred timber gable on still water, first light."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=.3)
s.cycles.transparent_max_bounces = 64      # the far trees stack many leaf cards
SKY = [(-1, '#8f9696'), (-.01, '#eae2d6'), (.08, '#dfdeda'), (.3, '#b7c3c9'), (1, '#7f94a3')]
world_gradient(SKY, .85)
sun(9, 128, 1.1, '#ffd9b4', 5)
char = wood('char', '#2b2825', '#141210', .14, 4.0, 'Z', 'X', .62)
chary = wood('chary', '#2b2825', '#141210', .14, 4.0, 'Z', 'Y', .62)
roofm = wood('roofm', '#33302c', '#1b1917', .2, 5.0, 'X', 'Z', .55)
pine = wood('pine', '#d3b288', '#b08c60', .12, 3.4, 'Z', 'X', .5)
pinef = wood('pinef', '#c9a779', '#a68256', .14, 3.0, 'X', 'Y', .45)
deck = wood('deck', '#8d857a', '#635c53', .13, 3.0, 'X', 'Y', .7)
metal = pbr('frame', '#171614', .4, .7)
glass = glass_arch('glass')
wat = water('water', '#1d2a2b', '#3a4b4b', .10, .55, .015, .06, .92, (1, .35, 1))
stonew = concrete('plinth', '#8d8a84', '#6c6963')
linen = fabric('linen', '#d9cfbf', '#b3a691')
lamp = emission('lamp', '#ffd29a', 16)
earth = ground('earth', '#6d6a4b', '#54543c', '#8a8363', scale=1, bump=.6)
reed = leaf_mat('reed', '#7d774d', '#b7a673', .3, .8)

def gable(x, y0, y1, zb, ze, zr, t, mat):
    """Solid gable wall in the YZ plane at x, thickness t."""
    ym = (y0 + y1) / 2
    V = [(x, y0, zb), (x, y1, zb), (x, y1, ze), (x, ym, zr), (x, y0, ze)]
    V += [(a + t, b, c) for a, b, c in V]
    n = 5
    F = [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
    me = D.meshes.new('gable'); me.from_pydata(V, [], F); me.update()
    return link(D.objects.new('gable', me), mat)

# volume: long axis X, gable ends at x0/x1. The lake front is -Y.
x0, x1, y0, y1, zf, ze, zr = -1.5, 13.5, 6, 12, .75, 3.35, 6.6
ym = (y0 + y1) / 2
box(x0, y0, zf - .25, x1, y1, zf, stonew)
box(x0, y0, zf, x1, y1, zf + .02, pinef)
# long wall, lake side: solid / wide glass / solid / slot
for a, b in ((x0, 1.0), (8.2, 10.2), (11.4, x1)):
    box(a, y0, zf - .2, b, y0 + .2, ze, char)
box(1.0, y0, 3.05, 8.2, y0 + .2, ze, char)
box(10.2, y0, 3.05, 11.4, y0 + .2, ze, char)
glazing((1.0, y0 + .12), (8.2, y0 + .12), zf, 3.05, glass, metal, 5)
glazing((10.2, y0 + .12), (11.4, y0 + .12), zf, 3.05, glass, metal, 1)
box(x0, y1 - .2, zf - .2, x1, y1, ze, char)
gable(x1 - .2, y0, y1, zf - .2, ze, zr, .2, chary)
# glazed gable end facing the camera side (-X)
gable(x0, y0, y0 + .001 + 6, zf, zf + .01, zf + .02, .01, chary)
for yy in np.linspace(y0 + .1, y1 - .1, 6):
    zt = ze + (zr - ze) * (1 - abs(yy - ym) / 3) - .12
    box(x0 + .1, yy - .035, zf, x0 + .2, yy + .035, zt, metal)
box(x0 + .1, y0, 3.02, x0 + .2, y1, 3.1, metal)
me = D.meshes.new('pane'); me.from_pydata([(x0 + .15, y0, zf), (x0 + .15, y1, zf), (x0 + .15, y1, ze), (x0 + .15, ym, zr), (x0 + .15, y0, ze)], [], [(0, 1, 2, 3, 4)]); me.update()
link(D.objects.new('pane', me), glass)
# roof planes with overhang and inner lining
for sg in (-1, 1):
    ya, yb = ym, ym + sg * 3.22
    sl = (zr - ze) / 3
    def slab(o0, o1, mat, xa, xb):
        V = []
        for x in (xa, xb):
            V += [(x, ya, zr + o0), (x, yb, zr - sl * 3.22 + o0), (x, yb, zr - sl * 3.22 + o1), (x, ya, zr + o1)]
        F = [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]
        m = D.meshes.new('roof'); m.from_pydata(V, [], F); m.update(); link(D.objects.new('roof', m), mat)
    slab(.02, .2, roofm, x0 - .35, x1 + .1)
    slab(-.03, .015, pine, x0 + .2, x1 - .2)
box(5.7, ym + .3, zf, 6.7, ym + 1.1, 7.9, stonew)                       # chimney
# interior
box(x0 + .2, y1 - .24, zf, x1 - .2, y1 - .2, ze, pine)
box(8.3, y0 + .2, zf, 8.4, y1 - .2, 3.3, pine)
box(8.3, 7.7, 3.3, 8.4, 10.3, 4.85, pine)
box(5.75, ym + .22, zf + .35, 6.65, ym + .31, zf + 1.0, metal)
box(5.85, ym + .2, zf + .4, 6.55, ym + .22, zf + .62, emission('fire', '#ff8a35', 26))
sofa((3.6, 10.2, zf), 2.7, 1.0, linen, 180 + 0)
sofa((1.2, 9.1, zf), 1.0, .95, linen, 90, cushions=1)
cyl((3.4, 8.7, zf), .5, .3, metal, bevel=.02)
box(.2, 7.2, zf + .7, 2.6, 8.1, zf + .75, pinef, .01)
for xx in (.4, 2.3):
    box(xx, 7.4, zf, xx + .07, 7.9, zf + .7, pinef)
for xx, yy, zz in ((1.4, 7.6, 2.5), (4.4, 7.4, 2.75), (5.1, 7.7, 2.45)):
    tube([(xx, yy, 5.5), (xx, yy, zz)], .005, metal)
    sphere((xx, yy, zz), .12, lamp)
for xx in (1.6, 5.2, 10.8):
    area((xx, ym, 4.6), (xx, ym, 0), 2.4, 330, '#ffc288', size_y=3)
# deck over the water
box(x0 - 1.9, 2.7, .42, 9.4, 5.98, .56, deck, .01)
for xx in np.arange(-3, 9.4, 2.0):
    cyl((xx, 3.1, -1), .07, 1.45, char)
box(9.4, 3.9, .42, 10.6, 5.98, .56, deck)
for i in range(3):
    box(-3.4 - i * .3, 3.4, .28 - i * .15, -3.1 - i * .3, 5.0, .42 - i * .15, deck)
cbox((6.9, 4.2, .74), (.62, 1.5, .1), linen, .03, rot=8)
cbox((6.8, 4.95, .98), (.62, .1, .55), linen, .03, rot=8, tilt=(-28, 0))
# bank and lake
def bank(x, y):
    d = y - 5.1 - .9 * np.sin(x * .21 + .6) - .5 * np.sin(x * .53)
    return np.clip(d * .22, -1.2, .55) + np.clip(y - 13, 0, 90) * .13 + .1 * np.sin(x * .3) * np.cos(y * .3)
grid(240, 160, lambda u, v: ((u - .5) * 220, v * 130 + .5, bank((u - .5) * 220, v * 130 + .5)), earth)
plane(-300, -80, 300, 40, 0, wat)
def reeds(n, x0_, x1_, y0_, y1_):
    def f(r, _):
        P = np.stack([r.uniform(x0_, x1_, n), r.uniform(y0_, y1_, n)], -1)
        z = bank(P[:, 0], P[:, 1])
        c = np.sin(P[:, 0] * .8) + np.sin(P[:, 0] * .31 + 2) + r.normal(0, .5, n)
        m = (z > -.22) & (z < .5) & (c > -.2) & ~((P[:, 0] > -4.3) & (P[:, 0] < 14) & (P[:, 1] > 2.4))
        return np.concatenate([P[m], z[m][:, None]], 1)
    return f
grass(reeds(90000, -40, 40, 3, 9), 0, reed, (.4, 1.15), .006, 5, bend=.5)
def rough(n):
    def f(r, _):
        P = np.stack([r.uniform(-45, 45, n), r.uniform(7, 30, n)], -1)
        m = ~((P[:, 0] > -2) & (P[:, 0] < 14) & (P[:, 1] < 12.4))
        P = P[m]
        return np.concatenate([P, bank(P[:, 0], P[:, 1])[:, None]], 1)
    return f
grass(rough(90000), 0, reed, (.15, .5), .01, 6, bend=.8)
rr = np.random.default_rng(11)
for i in range(34):
    x = rr.uniform(-42, 42); y = rr.uniform(17, 34)
    tree(['pine1', 'pine2'][i % 2], (x, y, float(bank(np.array(x), np.array(y))) - .2), rr.uniform(9, 17), rr.uniform(0, 360), tint='#4f5f48', bark='#4a433b')
for i in range(60):
    x = rr.uniform(-90, 90); y = rr.uniform(36, 90)
    tree(['pine1', 'pine2'][i % 2], (x, y, float(bank(np.array(x), np.array(y))) - .2), rr.uniform(11, 20), rr.uniform(0, 360), tint='#4f5f48', bark='#4a433b')
for (kd, x, y, h, a) in (('aspen1', -6.4, 11, 8.5, 30), ('aspen2', -8.6, 9.2, 5.5, 200), ('aspen1', 16.4, 9.4, 9.5, 90)):
    tree(kd, (x, y, float(bank(np.array(x), np.array(y))) - .1), h, a, tint='#a08c4e', bark='#b9b2a4')
haze_all('#d9d8d2', 24, 105, .95, skip=('glass', 'water'))
VEG = ('leaves', 'grass', 'pane')
level_camera((-7.2, -15.5, 1.5), (3.0, 6), 34, horizon=.03, shift_x=.035)
W, H_ = 1600, 1066
if shot in ('a', 'all'):
    render('atelier/barn.png' if k == 1 else 'test/barn.png', int(W * k), int(H_ * k), spp or 56)
if shot in ('line', 'all'):
    drawing('atelier/barn-line.png', W, H_, VEG)
if shot in ('plans', 'all'):
    r_ = ortho('plan', -7, 17, 0, 15, zf + 1.1)
    drawing('atelier/barn-plan.png', 1500, int(1500 / r_), VEG + ('branches', 'grid'), poche=(2, zf + 1.1))
    r_ = ortho('front', -7, 17, -1.2, 9.6, -4)
    drawing('atelier/barn-elevation.png', 1500, int(1500 / r_), VEG, z_k=2)
