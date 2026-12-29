"""Maison Solene: cliff villa and infinity pool, one camera, three hours of the day.
usage: resort.py dawn|dusk|night|villa|terrace [scale] [spp]"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=0, look='AgX - Medium High Contrast')

lime = plaster('lime', '#e4d8c4', .10, .85, .15)
stonew = stone('stonew', '#c9b596', '#a68f6c', .7, dist=.8)
trav = stone('trav', '#d7c8ae', '#b9a482', .38, (1.2, .8), vary=.2)
teak = wood('teak', '#a9794a', '#744b28', .1, 3.0, 'X', 'Y', .45)
teakv = wood('teakv', '#a9794a', '#744b28', .1, 3.0, 'Z', 'X', .45)
deck = wood('deck', '#b08a5e', '#7d5a37', .13, 2.6, 'Y', 'X', .5)
metal = pbr('bronze', '#4a3826', .35, .85)
glass = glass_arch('glass')
linen = fabric('linen', '#efe6d6', '#cbbda6')
cush = fabric('cush', '#b28f63', '#8c6c46')
sh = sheer('sheer', '#f6eddc', .5)
tile = stone('tile', '#1f5a63', '#143f49', .25, (.3, .3), vary=.35, grout='#0c2a30')
rock = concrete('rock', '#7d7060', '#4e4438')
soil = ground('soil', '#4d5230', '#373d25', '#6f6a45', scale=2)
trunk = pbr('trunk', '#7a6650', .9, bump=(16, .6, .02))
palmleaf = leaf_mat('palmleaf', '#33501f', '#6b8a36', .3, .45)
shrub = leaf_mat('shrub', '#3d5626', '#74893f', .3, .6)
NIGHT = {'dawn': 0, 'day': 0, 'dusk': 1, 'night': 1.0, 'villa': 1}.get(shot, 0)
lampE = {'dawn': 3, 'day': 0.5, 'dusk': 16, 'night': 20, 'villa': 16}.get(shot, 8)
lamp = emission('lamp', '#ffc985', lampE)
flame = emission('flame', '#ff9a42', lampE * 2.2)

# ------------------------------------------------- pool: camera stands at its near-left corner, sea beyond
px0, px1, py0, py1 = -9.0, 5.2, -2.0, 21.0
box(px0 + .05, py0, -1.5, px1, py1, -1.4, tile)
box(px1, py0 - .5, -1.6, px1 + .02, py1, -.02, tile)
box(px0 - .3, py0, -1.6, px0, py1, -.03, tile)
box(px0 - .3, py1, -1.6, px1 + .02, py1 + .3, -.03, tile)
wcol = {'dawn': ('#164a55', '#4fa3a6'), 'dusk': ('#0c3a48', '#3f98a3'), 'night': ('#0a3c4c', '#58bcc4')}.get(shot, ('#1b6a74', '#6cc7c4'))
wat = water('water', wcol[0], wcol[1], .11, .85, .0, .06, .38, (1, .8, 1))
plane(px0 - .3, py0, px1, py1 + .3, -.03, wat)
# terrace on the right
box(px1, -8, -.4, 26, 22, 0, trav)
box(px0 - 4, -8, -.4, px1, py0, 0, trav)
box(px0 - 4, py0, -.6, px0 - .3, py1 - 2, -.25, deck)

# ------------------------------------------------- villa: two long floating roofs
def level(z, x0, x1, y0, y1, h, over, n, seed, back=9.0):
    box(x0 - over, y0 - over, z + h, x1 + .4, y1 + .6, z + h + .34, lime, .01)
    box(x0 - over + .12, y0 - over + .12, z + h - .035, x1, y1, z + h, teak)
    for i in range(n):
        yy = y0 + (y1 - y0) * i / (n - 1)
        box(x0 - .14, yy - .14, z, x0 + .14, yy + .14, z + h - .02, stonew if i % 2 == 0 else teakv)
    glazing((x0 + 1.5, y0 + .4), (x0 + 1.5, y1), z, z + h - .04, glass, metal, 10, t=.045)
    glazing((x0 + 1.5, y0 + .4), (x1, y0 + .4), z, z + h - .04, glass, metal, 6, t=.045)
    r = random.Random(seed)
    yy = y0 + .6
    while yy < y1 - 2:
        w = r.uniform(.9, 1.7)
        curtain((x0 + 1.75, yy), (x0 + 1.75, yy + w), z, z + h - .06, sh, seed=seed + int(yy * 10))
        yy += w + r.uniform(1.4, 2.6)
    box(x0 + back, y0 + .4, z, x0 + back + .15, y1, z + h, stonew)
X, Y0, Y1 = 9.2, 3.2, 21.5
level(0, X, 24, Y0, Y1, 3.25, 1.7, 7, 1)
box(X - 1.7, Y0 - 1.7, 3.59, 24.4, Y1 + .6, 3.62, trav)
level(3.6, X + 1.6, 24, Y0 + 1.6, Y1, 3.1, 1.9, 6, 7, back=8)
# upper glass balustrade
for (p, q) in (((X - 1.55, Y0 - 1.55), (X - 1.55, Y1)), ((X - 1.55, Y0 - 1.55), (24, Y0 - 1.55))):
    g_ = mesh_np('pane', [(*p, 3.62), (*q, 3.62), (*q, 4.6), (*p, 4.6)], [(0, 1, 2, 3)], glass)
    tube([(*p, 4.62), (*q, 4.62)], .018, metal)
# interiors
wl = {'dawn': 120, 'dusk': 330, 'night': 420, 'villa': 330}.get(shot, 60)
for zf, xb in ((0, X + 5), (3.6, X + 6)):
    for yy in np.arange(5.4, 21, 3.3):
        area((xb, yy, zf + 3.0), (xb, yy, zf), 2.6, wl, '#ffbf7c', size_y=2.2)
for yy in np.arange(4, 21, 2.9):                 # downlights washing the soffit columns
    if wl > 60:
        spot((X - .5, yy, 3.16), (X - .5, yy, 0), wl * .17, 74, .7, '#ffc484', .03)
        spot((X + 1.1, yy + 1.4, 6.6), (X + 1.1, yy + 1.4, 3.6), wl * .13, 74, .7, '#ffc484', .03)
for yy, zf in ((6.4, 0), (12.6, 0), (9.4, 3.6), (16.4, 3.6)):
    sofa((X + 5.2, yy, zf), 3.0, 1.05, linen, 90)
    cyl((X + 3.4, yy, zf), .5, .34, metal, bevel=.02)
    sphere((X + 6.4, yy + 2.2, zf + 1.35), .2, lamp)
    tube([(X + 6.4, yy + 2.2, zf), (X + 6.4, yy + 2.2, zf + 1.2)], .02, metal)
for i in range(5):
    sphere((X + 3.1, 17.2 + i * .62, 2.35 - (i % 2) * .22), .13, lamp)
# terrace furniture: daybeds facing the pool, lanterns, fire bowl
for i, yy in enumerate((5.2, 8.4, 11.6, 14.8)):
    box(6.0, yy - .95, .0, 7.9, yy + .95, .16, teak, .01)
    cbox((6.95, yy, .28), (1.82, 1.8, .22), linen, .06, seg=4)
    cbox((7.62, yy - .42, .52), (.2, .74, .42), linen, .07, tilt=(0, 16), seg=4)
    cbox((7.62, yy + .42, .52), (.2, .74, .42), linen, .07, tilt=(0, 16), seg=4)
    cbox((7.4, yy + (.2 if i % 2 else -.24), .5), (.16, .5, .32), cush, .06, tilt=(0, 20), seg=4)
for (x, y, h) in ((5.62, 3.5, .55), (5.72, 3.95, .36), (5.6, 10.0, .5), (5.66, 16.4, .5), (6.3, .6, .6), (6.75, .3, .4)):
    box(x - .12, y - .12, 0, x + .12, y + .12, .03, metal)
    box(x - .12, y - .12, h, x + .12, y + .12, h + .03, metal)
    for dx in (-.11, .11):
        for dy in (-.11, .11):
            box(x + dx - .008, y + dy - .008, .03, x + dx + .008, y + dy + .008, h, metal)
    cyl((x, y, .03), .045, h * .5, pbr('wax', '#f3e6cd', .5, sss=.2), seg=20)
    sphere((x, y, .03 + h * .5 + .045), .02, flame, 16, (1, 1, 2))
    if NIGHT:
        point((x, y, .03 + h * .5 + .07), 7, '#ffae5e', .02)
lathe([(.001, .28), (.5, .34), (.62, .5), (.6, .53), (.46, .42), (.001, .38)], metal, c=(7.7, 1.2, 0))
# pool lights
if NIGHT:
    for yy in np.arange(1, 20, 3.2):
        l = spot((px1 - .06, yy, -.62), (px0, yy, -.9), 300 if shot == 'night' else 60, 120, .8, '#8ff2ee', .06)
# ------------------------------------------------- planting
P = (trunk, palmleaf)
for (x, y, h, l, sd) in ((7.4, 18.6, 8.6, (-.7, -.1), 1), (8.2, 22.6, 10.4, (-.5, .3), 2), (6.6, 22.0, 7.2, (-1.1, .2), 3), (12.5, 1.2, 9.4, (-.6, -.5), 4), (14.2, -.4, 8.0, (.3, -.5), 5), (16, 24, 11.5, (.2, .3), 6), (11.6, 24.6, 9.8, (-.2, .4), 7), (20, 25, 12.4, (.4, .2), 8)):
    palm((x, y, 0), h, l, 24, 2.9, sd, P)
for (x, y, h, l, sd) in ((-9.8, 22.6, 5.6, (-.9, .2), 11), (-11.4, 23.6, 7.4, (-.7, -.3), 12)):
    palm((x, y, -1.2), h, l, 22, 2.7, sd, P)
box(11.2, -.9, 0, 16, 2.0, .3, stonew, .01)
box(5.6, 18.2, 0, 8.9, 23.2, .22, stonew, .01)
rr = np.random.default_rng(5)
def bed(x0, x1, y0, y1, z, n):
    def f(r, _):
        return np.stack([r.uniform(x0, x1, n), r.uniform(y0, y1, n), np.full(n, z)], -1)
    return f
grass(bed(11.3, 15.9, -.8, 1.9, .28, 5200), 0, shrub, (.35, .95), .016, 3, bend=1.0)
grass(bed(5.7, 8.8, 18.3, 23.1, .2, 5200), 0, shrub, (.35, 1.0), .016, 4, bend=1.0)
grass(bed(-13.5, -9.4, 19.5, 25, -1.0, 5200), 0, shrub, (.4, 1.1), .018, 6, bend=1.0)
for i in range(9):
    x, y = [(12, .3), (13.6, 1.2), (15, .2), (6.3, 19), (7.6, 20.6), (8.3, 19.2), (6.2, 22.3), (-10.4, 21), (-12.4, 22)][i]
    tree(['bush1', 'bush2'][i % 2], (x, y, .1 if x > 0 else -1.1), rr.uniform(.9, 1.7), rr.uniform(0, 360), tint='#5d7434')
    if NIGHT and x > 0:
        spot((x - .5, y - .6, .3), (x, y, 2.4), 45, 80, .8, '#ffc27a', .03)
if NIGHT:
    for (x, y) in ((7.4, 18.6), (12.5, 1.2), (6.6, 22.0), (14.2, -.4)):
        spot((x - .9, y - .9, .25), (x - .3, y, 7), 260, 34, .7, '#ffc27a', .04)
# ------------------------------------------------- sea, headland, sky
seacol = {'dawn': ('#3d5a68', '#5c7f8c'), 'dusk': ('#142a3c', '#29475a'), 'night': ('#06101c', '#0b1b2a')}.get(shot, ('#1d6d86', '#3b97a6'))
sea = water('sea', seacol[0], seacol[1], .5, .16, .06, .7, .97, (1, 2.4, 1))
plane(-2500, 24, 2500, 4000, -16, sea)
def cape(x, y):
    d = np.sqrt(((x + 210) / 150) ** 2 + ((y - 560) / 120) ** 2)
    return -17 + 74 * np.clip(1 - d, 0, 1) ** .8 * (1 + .18 * np.sin(x * .05) * np.cos(y * .06) + .1 * np.sin(x * .13 + 1))
capem = ground('cape', '#3a4032', '#2b3128', '#5b574a', scale=.05)
grid(110, 90, lambda u, v: (-380 + u * 340, 420 + v * 280, cape(-380 + u * 340, 420 + v * 280)), capem, 'cape')
def cape2(x, y):
    d = np.sqrt(((x + 420) / 260) ** 2 + ((y - 1500) / 200) ** 2)
    return -17 + 120 * np.clip(1 - d, 0, 1) ** .9 * (1 + .14 * np.sin(x * .02 + 2))

def cloudy(stops, strength, cloud, amount, warm=None, glow=None, sunaz=0):
    """Gradient sky with layered cloud and an optional glow around the sun's bearing."""
    nt = world_gradient(stops, strength)
    g = NB(nt)
    bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
    base = bg.inputs[0].links[0].from_socket
    d = g.n('TexCoord').outputs['Generated']
    sp = g.n('SeparateXYZ', i={0: d})
    z = g.math('MAXIMUM', sp.outputs[2], .02)
    zz = g.math('ADD', z, .16)
    uv = g.n('CombineXYZ', i={0: g.math('DIVIDE', sp.outputs[0], zz), 1: g.math('DIVIDE', sp.outputs[1], zz), 2: 0}).outputs[0]
    n1 = g.noise(g.n('Mapping', i={0: uv, 'Scale': (.55, 1.5, 1)}).outputs[0], 1.15, 8, .58, .35)
    n2 = g.noise(g.n('Mapping', i={0: uv, 'Scale': (1.4, 4.2, 1)}).outputs[0], 2.1, 6, .6, .2)
    c = g.rng(g.math('ADD', g.math('MULTIPLY', n1, .75), g.math('MULTIPLY', n2, .25)), .47, .68, 0, amount)
    col = base
    if glow:
        v = g.n('VectorMath', operation='DOT_PRODUCT', i={0: d, 1: (math.sin(math.radians(sunaz)), math.cos(math.radians(sunaz)), .03)}).outputs['Value']
        col = g.mix(g.math('POWER', g.math('MAXIMUM', v, 0), 9), col, glow)
    lit = g.mix(g.rng(z, 0, .5, 0, 1), warm or cloud, cloud)
    col = g.mix(c, col, lit)
    g.ln(col, bg.inputs[0])

if shot == 'dawn':
    cloudy([(-1, '#6d6a66'), (-.01, '#ffdcb8'), (.05, '#fbd3bd'), (.16, '#d9c4cc'), (.4, '#a4b6d0'), (1, '#7492bd')], 1.0, '#f1dcd8', .75, '#ffcfa8', '#ffe2b4', -28)
    sun(7, -34, 1.6, '#ffc894', 2)
    s.view_settings.exposure = .25
elif shot in ('dusk', 'villa'):
    cloudy([(-1, '#14141c'), (-.01, '#ff9558'), (.03, '#df7a58'), (.10, '#8d5470'), (.24, '#42406f'), (.5, '#1d284f'), (1, '#0f1a3b')], .5, '#4d3f60', .75, '#d0745a', '#ff9c58', -30)
    low = sun(2.5, -30, .5, '#ff9a5e', 4)
    low.visible_glossy = shot != 'villa'      # its mirror image in the facade looks like a broken lamp
    s.view_settings.exposure = .55
elif shot == 'night':
    cloudy([(-1, '#04060c'), (-.01, '#22344f'), (.06, '#1a2b48'), (.3, '#0d1a33'), (1, '#070f22')], .42, '#1d2b45', .6)
    sun(38, 24, .09, '#a9c4ff', .6)
    s.view_settings.exposure = 1.1
    nt = bpy.context.scene.world.node_tree
    g = NB(nt)
    bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
    base = bg.inputs[0].links[0].from_socket
    vo = g.n('TexVoronoi', i={'Vector': g.n('TexCoord').outputs['Generated'], 'Scale': 210})
    st = g.math('LESS_THAN', vo.outputs[0], .085)
    br = g.n('SeparateColor', i={0: vo.outputs[1]}).outputs[0]
    st = g.math('MULTIPLY', st, g.math('POWER', br, 5))
    g.ln(g.mix(g.math('MULTIPLY', st, .9), base, (4, 4.4, 5, 1)), bg.inputs[0])
haze = {'dawn': '#f3cfb8', 'dusk': '#b06a63', 'villa': '#b06a63', 'night': '#16243a'}.get(shot, '#cfdfe4')
haze_all(haze, 200, 1900, .9 if shot != 'night' else .75, skip=('glass', 'water', 'sea'))

W, H_ = 1920, 1080
if shot in ('dawn', 'dusk', 'night'):
    level_camera((-1.4, -6.2, 1.62), (4.6, 18), 26, horizon=.055, shift_x=-.10)
    render(('solene/hero-%s.png' if k == 1 else 'test/hero-%s.png') % shot, int(W * k), int(H_ * k), spp or 42)
if shot == 'villa':
    level_camera((2.2, 1.0, 1.25), (12.6, 9.4), 27, horizon=.12, shift_x=0)
    render('solene/villa-dusk.png' if k == 1 else 'test/villa.png', int(1500 * k), int(1000 * k), spp or 42)
