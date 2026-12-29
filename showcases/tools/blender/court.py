"""Atelier Form / Court House: white walls, travertine, one tree."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=.25)
SKY = [(-1, '#a89f92'), (-.02, '#e9e4da'), (.12, '#bcd0de'), (.45, '#7fa6c6'), (1, '#5585b0')]
world_gradient(SKY, .72)
sun(39, -122, 5.2, '#ffeacb', .8)
wall = plaster('wall', '#ece6da', .10, .92, .22)
trav = stone('trav', '#d8ccb8', '#b9a88c', .5, (1.6, .8), vary=.2)
travw = stone('travw', '#d6c9b3', '#b7a588', .55)
oak = wood('oak', '#b88d60', '#8a623b', .1, 3.2, 'Z', 'Y', .5)
oakc = wood('oakc', '#b88d60', '#8a623b', .16, 3.2, 'X', 'Y', .5)
metal = pbr('frame', '#22201d', .4, .7)
glass = glass_arch('glass')
grav = ground('gravel', '#cfc4b0', '#b9ad97', '#e2d9c8', scale=9, bump=.7)
wat = water('water', '#20302c', '#5b7f78', .06, 1.4, .0, .03, .55)
linen = fabric('linen', '#ddd4c5', '#b9ad99')
dark = pbr('dark', '#2a2622', .55)
lamp = emission('lamp', '#ffd9a6', 10)
sh = sheer('sheer', '#f5efe4', .45)

# floors
box(-6.4, -9, -.3, 6.4, -1.9, 0, trav)
box(-6.4, -1.9, -.3, -.6, 4.2, 0, trav)
box(-.6, 3.0, -.3, 6.4, 4.2, 0, trav)
box(-.6, -1.9, -.5, 6.4, 3.0, -.06, grav)
# reflecting pool in the foreground right
box(.2, -6.6, -.5, 6.4, -3.4, -.45, dark)
W0 = plane(.3, -6.5, 6.4, -3.5, -.05, wat)
for (a, b, c, d) in ((.2, -6.6, .3, -3.4), (.2, -6.6, 6.4, -6.5), (.2, -3.5, 6.4, -3.4)):
    box(a, b, -.5, c, d, .02, travw)

# cut the paving where the pool sits: rebuild as strips
for o in list(D.objects):
    if o.name == 'box':
        D.objects.remove(o)
        break
box(-6.4, -9, -.3, .2, -1.9, 0, trav)
box(.2, -9, -.3, 6.4, -6.6, 0, trav)
box(.2, -3.4, -.3, 6.4, -1.9, 0, trav)
# back wall with a wide opening, left
H = 3.15
box(-6.4, 4.2, 0, -4.9, 4.55, H, wall, .006)
box(-4.9, 4.2, 2.55, -.9, 4.55, H, wall, .006)
box(-.9, 4.2, 0, 6.4, 4.55, H, wall, .006)
# right wall, higher
box(6.4, -9, 0, 6.75, 4.55, 3.75, wall, .006)
# left wing under a deep timber soffit
box(-9.6, -9, 2.62, -4.6, 4.55, 2.98, wall, .006)
box(-9.6, -9, 2.585, -4.62, 4.2, 2.618, oakc)
for y in np.arange(-8.6, 4.2, 2.13):
    box(-4.86, y, 0, -4.7, y + .16, 2.6, metal)
box(-9.6, -9, 0, -9.4, 4.55, 2.98, travw)
box(-9.6, -9, -.3, -6.4, 4.2, 0, trav)
glazing((-6.6, -9), (-6.6, 4.2), 0, 2.6, glass, metal, 6)
sofa((-8.4, -.4, 0), 3.0, 1.0, linen, 90)
cyl((-7.2, -.4, 0), .4, .34, dark, bevel=.02)
# room behind the opening
box(-6.4, 10.5, 0, 2.5, 10.7, 3.2, wall)
box(-6.4, 4.55, 2.9, 2.5, 10.7, 3.2, wall)
box(-6.4, 4.55, -.3, 2.5, 10.7, 0, trav)
box(-6.5, 4.55, 0, -6.4, 10.7, 3.2, oak)
box(2.4, 4.55, 0, 2.5, 10.7, 3.2, wall)
glazing((-4.9, 4.42), (-.9, 4.42), 0, 2.55, glass, metal, 2)
box(-4.6, 7.2, .7, -1.3, 8.2, .75, oakc, .01)
for x in (-4.2, -1.8):
    box(x, 7.35, 0, x + .08, 8.05, .7, oakc)
for i, x in enumerate((-4.0, -3.0, -2.0)):
    for y, r in ((6.85, 0), (8.55, 180)):
        cbox((x, y, .45), (.46, .44, .05), dark, .02)
        cbox((x, y + (-.2 if r == 0 else .2), .68), (.46, .04, .42), dark, .02)
        for dx in (-.19, .19):
            for dy in (-.17, .17):
                box(x + dx - .012, y + dy - .012, 0, x + dx + .012, y + dy + .012, .44, dark)
tube([(-3, 7.7, 2.9), (-3, 7.7, 1.75)], .006, dark)
lathe([(.05, .22), (.3, .06), (.34, 0)], dark, c=(-3, 7.7, 1.55))
sphere((-3, 7.7, 1.6), .08, lamp)
area((-3, 7.2, 2.85), (-3, 7.2, 0), 3, 160, '#ffd5a2', size_y=3)
# foreground soffit edge: we stand under a roof
box(-6.4, -12, 3.35, 6.8, -6.35, 3.75, wall)
# bench cut from travertine
box(1.6, 3.35, 0, 5.4, 3.85, .42, travw, .01)
# stepping slabs
for i in range(4):
    box(-.3 + i * 1.05, -1.2 + (i % 2) * .12, -.1, .55 + i * 1.05, 0 + (i % 2) * .12, 0, travw, .01)
# tree and planting
tree('ash1', (3.35, 1.05, -.05), 5.4, 65, tint='#8a9560', bark='#8a8172')
gm = leaf_mat('gm', '#76804b', '#a9ab72', .3, .8)
def ring(cx, cy, r0, n):
    def f(r, _):
        a = r.uniform(0, 6.283, n); q = r0 * np.sqrt(r.uniform(0, 1, n))
        return np.stack([cx + q * np.cos(a), cy + q * np.sin(a)], -1)
    return f
grass(ring(3.35, 1.05, .8, 2600), 0, gm, (.12, .36), .004, 2, z=-.06, bend=.9)
grass(ring(5.7, 2.4, .5, 1300), 0, gm, (.2, .55), .004, 5, z=-.06, bend=.8)
grass(ring(.35, 2.5, .32, 600), 0, gm, (.12, .34), .004, 7, z=-.06, bend=.8)
r = np.random.default_rng(3)
lathe([(0.001, 0), (.16, 0), (.24, .16), (.27, .36), (.2, .52), (.15, .56), (.17, .6)], pbr('clay', '#a98f74', .8, bump=(18, .3, .01)), c=(-1.55, 3.55, 0))
VEG = ('leaves', 'grass', 'pane', 'curtain')
level_camera((-.55, -9.3, 1.38), (.1, 4), 27, horizon=.03, shift_x=.02)
W, H_ = 1600, 1066
if shot in ('a', 'all'):
    render('atelier/court.png' if k == 1 else 'test/court.png', int(W * k), int(H_ * k), spp or 56)
if shot in ('line', 'all'):
    drawing('atelier/court-line.png', W, H_, VEG)
if shot in ('plans', 'all'):
    G = VEG + ('bush', 'branches')
    r_ = ortho('plan', -11, 9, -10, 12, 1.1)
    drawing('atelier/court-plan.png', int(1400 * r_), 1400, G, poche=(2, 1.1))
    r_ = ortho('front', -11, 9, -1.4, 7.0, 2.0)
    drawing('atelier/court-section.png', 1500, int(1500 / r_), VEG, z_k=2, poche=(1, 2.0))
