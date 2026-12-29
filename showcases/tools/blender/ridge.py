"""Atelier Form / Ridge House: cantilevered concrete tube over a glazed ground floor."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=.35, look='AgX - Medium High Contrast')
s.cycles.transparent_max_bounces = 64      # the far trees stack many leaf cards
rng = np.random.default_rng(4)
SKY = [(-1, '#b9b5aa'), (-.02, '#f6e9d8'), (.07, '#f0e6da'), (.24, '#c9d6de'), (.6, '#8fadc6'), (1, '#6d90b3')]
world_gradient(SKY, .82)
sun(15, -118, 2.4, '#ffd9ad', 2.4)

conc = concrete('conc', '#bdb8ae', '#9d978d', joints=(2.4, 1.2))
bmark = concrete('bmark', '#b3ada2', '#8d877c', boards=.1)
oak = wood('oak', '#b88a5a', '#8a5f38', .14, 2.8, 'X', 'Y', .5)
oakv = wood('oakv', '#b0814f', '#7d5531', .12, 3.4, 'Z', 'X', .5)
metal = pbr('frame', '#1b1a18', .45, .6)
glass = glass_arch('glass')
white = plaster('white', '#e7e1d6', .06)
floor = stone('floor', '#cfc6b6', '#b7ab97', .35, (1.2, 1.2))
warm = emission('warm', '#ffcf94', 9)
lamp = emission('lamp', '#ffd9a6', 14)
sofam = fabric('sofam', '#cbbfae', '#a4967f')
dark = pbr('dark', '#25211d', .6)
sh = sheer('sheer', '#f3ecdf', .5)
gravel = ground('gravel', '#b5ab99', '#9c9282', '#d2c8b6', scale=6, bump=.5)
meadow = ground('meadow', '#8b8763', '#6f6e4c', '#a89e7a')
gmat = leaf_mat('gmat', '#7b7a52', '#b9ab82', .3, .8)

# ---- upper tube
X0, X1, Y0, Y1, Z0, Z1, T = -3.2, 15.5, 0, 7.6, 3.55, 7.15, .42
box(X0, Y0, Z0, X1, Y1, Z0 + T, conc, .015)
box(X0, Y0, Z1 - T, X1, Y1, Z1, conc, .015)
box(X0, Y1 - T, Z0 + T, X1, Y1, Z1 - T, conc)
box(X0, Y0, Z0 + T, X0 + 3.3, Y0 + T, Z1 - T, conc)             # solid corner panel, front
box(9.3, Y0, Z0 + T, 10.1, Y0 + T, Z1 - T, conc)
box(X1 - T, Y0, Z0 + T, X1, Y1, Z1 - T, conc)
# soffit lining and floors
box(X0 + .9, Y0 + T, Z0 + T, X1 - T, Y1 - T, Z0 + T + .02, oak)
box(X0 + .9, Y0 + .75, Z1 - T - .04, X1 - T, Y1 - T, Z1 - T - .005, oak)
# end glazing, recessed
glazing((X0 + 1.0, Y0 + T), (X0 + 1.0, Y1 - T), Z0 + T, Z1 - T, glass, metal, 3)
# front glazing recessed
glazing((X0 + 3.3, Y0 + .72), (9.3, Y0 + .72), Z0 + T, Z1 - T, glass, metal, 5)
glazing((10.1, Y0 + .72), (X1 - T, Y0 + .72), Z0 + T, Z1 - T, glass, metal, 3)
box(X0 + 3.3, Y0, Z0 + T, X0 + 3.3 + .02, Y0 + .75, Z1 - T, white)
# timber fins across part of the front
for x in np.arange(3.6, 9.2, .2):
    box(x, Y0 + .1, Z0 + T, x + .045, Y0 + .3, Z1 - T, oakv)
# interior partitions
box(3.4, .9, Z0 + T, 3.5, Y1 - T, Z1 - T, white)
box(X0 + 1.2, Y1 - T - .03, Z0 + T, X1 - T, Y1 - T, Z1 - T, oakv)
curtain((X0 + 1.35, Y0 + T + .2), (X0 + 1.35, Y0 + 2.2), Z0 + T, Z1 - T - .05, sh, seed=2)
curtain((X0 + 1.35, Y1 - 1.9), (X0 + 1.35, Y1 - T - .1), Z0 + T, Z1 - T - .05, sh, seed=5)
cbox((1.2, 4.6, Z0 + T + .32), (2.3, 2.1, .34), sofam, .08)
cbox((1.2, 5.5, Z0 + T + .7), (2.3, .16, .8), oakv, .02)
drape((1.2, 4.5, Z0 + T + .56), (2.3, 1.9, .22), pbr('linen', '#eee7da', .9), 3)
sphere((-.9, 5.2, Z0 + T + 1.5), .17, lamp)
tube([(-.9, 5.2, Z0 + T), (-.9, 5.2, Z0 + T + 1.4)], .012, dark)
for x in (.6, 6.4, 12.6):
    a = area((x, 3.8, Z1 - T - .1), (x, 3.8, 0), 2.6, 210, '#ffcb8e', size_y=3)
# bookcase upstairs right
for z in np.arange(Z0 + T + .3, Z1 - T, .42):
    box(10.4, Y1 - .85, z, 14.8, Y1 - T - .03, z + .03, oakv)
r2 = random.Random(3)
bm = [pbr('b%d' % i, c, .8) for i, c in enumerate(('#d8cdb9', '#8d6b4c', '#3e3a35', '#b7a58a', '#6a7268', '#e8e0d2'))]
for z in np.arange(Z0 + T + .33, Z1 - T - .3, .42):
    x = 10.45
    while x < 14.7:
        w = r2.uniform(.025, .06)
        if r2.random() < .82:
            box(x, Y1 - .8, z, x + w, Y1 - .55, z + r2.uniform(.2, .33), r2.choice(bm))
        x += w + (.002 if r2.random() < .9 else .25)

# ---- ground floor
box(-1.5, -1.8, -.35, 17, 9, 0, floor, .02)
box(5.4, -.6, 0, 5.85, 7.6, Z0, bmark)                          # fin wall
box(5.4, 7.2, 0, X1, 7.6, Z0, bmark)
box(2.4, 1.6, Z0 - .05, X1, 7.4, Z0 - .01, oak)                  # soffit
box(X0 + .02, .02, Z0 - .035, 2.4, 7.4, Z0 - .008, oak)
glazing((5.85, 1.7), (X1 - .3, 1.7), 0, Z0 - .05, glass, metal, 5)
box(5.9, 7.1, 0, X1, 7.18, Z0, oakv)
sofa((9.3, 4.9, 0), 3.2, 1.0, sofam, 180)
sofa((12.7, 3.8, 0), 2.2, .95, sofam, -90, cushions=2)
cyl((9.6, 3.4, 0), .55, .32, dark, bevel=.02)
cyl((10.3, 3.0, 0), .35, .42, oakv, bevel=.02)
tube([(8.0, 6.0, 0), (8.0, 6.0, 1.7)], .012, dark)
lathe([(.001, .26), (.13, .24), (.22, 0)], lamp, c=(8.0, 6.0, 1.6))
for (x, y) in ((8.2, 4.2), (12.4, 4.2)):
    area((x, y, Z0 - .1), (x, y, 0), 2.4, 230, '#ffc98a', size_y=2.6)
for x in (3.2, 4.4):
    spot((x, 3, Z0 - .06), (x, 3, 0), 60, 70, .8, '#ffcf98')
# terrace furniture under the cantilever
cbox((1.2, 1.4, .2), (1.6, .7, .16), sofam, .05, rot=14)
cbox((1.1, 1.72, .46), (1.6, .14, .4), sofam, .05, rot=14, tilt=(-12, 0))
cyl((-.1, .5, 0), .26, .36, bmark, bevel=.02)
# steps and wall in the landscape
for i in range(3):
    box(-3.6 - i * .42, -1.8, -.35 - i * .17 - .17, -1.5 - i * .42 + .1, 3.6, -.35 - i * .17 + .0 + (.17 if i == 0 else 0) - .17, floor, .01)
box(-9, 5.2, -1.2, -1.5, 5.6, .35, bmark)

# ---- rooms that only the drawings show
# upper floor: stair core, bath, second bedroom, study
box(5.9, 4.6, Z0 + T, 9.3, 4.7, Z1 - T, white)
box(5.9, .95, Z0 + T, 6.0, 3.5, Z1 - T, white)
box(9.3, .95, Z0 + T, 9.4, 5.9, Z1 - T, white)
for i in range(13):
    box(6.2 + i * .23, 5.85, 0, 6.2 + i * .23 + .23, 6.95, Z0 + T - 3.5 + i * .27, conc)
cbox((4.6, 6.0, Z0 + T + .28), (.75, 1.7, .56), white, .06)
cyl((3.95, 1.7, Z0 + T), .24, .42, white)
box(3.5, 2.5, Z0 + T, 4.05, 4.3, Z0 + T + .85, oakv)
cbox((7.6, 3.1, Z0 + T + .3), (1.7, 2.0, .34), sofam, .08)
box(11.0, 2.2, Z0 + T, 13.4, 3.1, Z0 + T + .74, oakv)
cbox((12.2, 3.6, Z0 + T + .4), (.55, .5, .8), dark, .05)
# ground floor: kitchen and dining
box(13.9, 6.3, 0, 15.1, 7.05, .92, white)
box(11.4, 5.9, 0, 14.6, 6.7, .92, conc)

# ---- landscape
def hill(x, y):
    return -.85 + .42 * np.sin(x * .13 + 1) * np.cos(y * .11) + .0035 * np.clip(-x - 8, 0, 80) ** 1.35 - .02 * np.clip(-y - 6, 0, 40) + .05 * np.clip(y - 12, 0, 90)
g = grid(220, 220, lambda u, v: ((u - .5) * 200, (v - .2) * 220, hill((u - .5) * 200, (v - .2) * 220)), meadow)
def scatter(n, x0, x1, y0, y1, keep):
    def f(r, _):
        P = np.stack([r.uniform(x0, x1, n), r.uniform(y0, y1, n)], -1)
        P = P[keep(P)]
        return np.concatenate([P, hill(P[:, 0], P[:, 1])[:, None]], 1)
    return f
out_house = lambda P: ~((P[:, 0] > -4.8) & (P[:, 1] > -1.9) & (P[:, 1] < 9))
grass(scatter(150000, -18, 16, -17, 8, out_house), 0, gmat, (.12, .42), .004, 3, bend=.8)
grass(scatter(60000, -50, 20, 6, 40, out_house), 0, gmat, (.2, .55), .011, 4, bend=.8)
# The headline sits over the left of this view, so nothing tall stands there; the two far trees are mist in the photograph and left out of the drawing.
view = (('ash2', 20, 9, 13.5, 80), ('oak1', 9, 17, 12, 10), ('ash1', 14.5, 14, 13, 140), ('oak1', -16, 30, 7, 200), ('ash2', -25, 40, 9, 60))
flat = (('ash1', -6.3, 10.5, 7.8, 20), ('ash2', 17.4, 12, 6.6, 80))      # section and elevation: two trees that fit on the sheet
for (kind, x, y, h, a) in (flat if shot == 'plans' else view):
    if shot == 'line' and x < -8:
        continue
    tree(kind, (x, y, float(hill(np.array(x), np.array(y))) - .1), h, a, tint='#848f58', bark='#6b6256')
for i in range(26):
    x, y, h, a = rng.uniform(-60, 30), rng.uniform(42, 90), rng.uniform(8, 14), rng.uniform(0, 360)
    if shot in ('line', 'plans'):
        continue
    tree(['ash1', 'oak1', 'ash2'][i % 3], (x, y, float(hill(np.array(x), np.array(y))) - .3), h, a, tint='#848f58')
for i in range(12):
    x, y = [(-4.6, 4.2), (-6.4, 6.4), (-8.2, 6.9), (-2.4, 8.6), (16.5, 1), (17.4, -.8), (-10.5, 6.2), (-3.4, 10), (18, 3), (-12, 7.6), (-6.9, 8.2), (15.9, -2.4)][i]
    h, a = rng.uniform(.8, 1.7), rng.uniform(0, 360)
    if shot == 'line' and x < -9:                 # the caption stands here
        continue
    tree(['bush1', 'bush2'][i % 2], (x, y, float(hill(np.array(x), np.array(y)))), h, a, tint='#7f8a50')
haze_all('#eee3d4', 34, 150, .92, skip=('glass',))

level_camera((-13.2, -14.6, .5), (3.6, 3.4), 33, horizon=.17, shift_x=-.235)
W, H = 1760, 1100
VEG = ('leaves', 'grass', 'pane', 'curtain')
if shot in ('a', 'all'):
    render('atelier/ridge.png' if k == 1 else 'test/ridge.png', int(W * k), int(H * k), spp or 52)
if shot in ('line', 'all'):
    drawing('atelier/ridge-line.png' if k == 1 else 'test/ridge-line.png', int(W * k), int(H * k), VEG)
if shot in ('plans', 'all'):
    G = VEG + ('bush', 'branches', 'grid')
    for nm, c in (('upper', Z0 + T + 1.15), ('ground', 1.15)):
        r_ = ortho('plan', -10, 18, -4, 11, c)
        drawing('atelier/ridge-plan-%s.png' % nm, 1500, int(1500 / r_), G, poche=(2, c))
    r_ = ortho('front', -10, 18, -2.2, 9.2, -30)
    drawing('atelier/ridge-elevation.png', 1500, int(1500 / r_), VEG, z_k=2)
    r_ = ortho('front', -10, 18, -2.2, 9.2, 5.3)
    drawing('atelier/ridge-section.png', 1500, int(1500 / r_), VEG, z_k=2, poche=(1, 5.3))
