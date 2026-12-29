"""Atelier Form / Arcade Pavilion: travertine arches, long shadows. Also: the stair."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
shot, k, spp = cli()
s = reset(exposure=.2)
world_gradient([(-1, '#a99a86'), (-.02, '#f0e4d2'), (.1, '#d5dbdc'), (.4, '#8fb0c8'), (1, '#5f8cb3')], .62)
sun(27, 62, 5.2, '#fff0da', .7)
trav = stone('trav', '#e4dac8', '#cbbb9f', .55, dist=1.6)
travf = stone('travf', '#d9cebb', '#bfae94', .42, (1.2, 1.2), vary=.18)
pl = plaster('pl', '#f1ebdf', .06)
earth = ground('earth', '#b29a75', '#94805e', '#cdb893', scale=1.2, bump=.5)
dark = pbr('dark', '#2a2521', .5)
wat = water('water', '#24413f', '#5f928b', .05, 1.6, .0, .03, .5)
reed = leaf_mat('reed', '#8c8a56', '#c4b27c', .3, .8)

def arch_wall(x0, y, n, span, pier, spring, top, t, mat, cap=True, axis='X'):
    """Wall of n semicircular arches, built as one outline."""
    pts = [(0, 0)]
    r = span / 2
    x = pier
    for i in range(n):
        pts += [(x, 0), (x, spring)]
        pts += [(x + r - r * math.cos(a), spring + r * math.sin(a)) for a in np.linspace(0, math.pi, 33)[1:-1]]
        pts += [(x + span, spring), (x + span, 0)]
        x += span + pier
    L = x
    pts += [(L, 0), (L, top), (0, top)]
    if axis == 'X':
        V = [(x0 + a, y, b) for a, b in pts] + [(x0 + a, y + t, b) for a, b in pts]
    else:
        V = [(y, x0 + a, b) for a, b in pts] + [(y + t, x0 + a, b) for a, b in pts]
    m = len(pts)
    F = [tuple(range(m)), tuple(range(m, 2 * m))[::-1]] + [(i + m, (i + 1) % m + m, (i + 1) % m, i) for i in range(m)]
    me = D.meshes.new('archwall'); me.from_pydata(V, [], F); me.update()
    o = link(D.objects.new('archwall', me), mat)
    b = o.modifiers.new('b', 'BEVEL'); b.width = .012; b.segments = 2; b.angle_limit = math.radians(40)
    return L

# gallery: two parallel arcades along +Y, seen down the middle
n, sp, pr, spr, top, t = 9, 2.3, .55, 2.15, 4.3, .7
L = arch_wall(-1, -2.75, n, sp, pr, spr, top, t, trav, axis='Y')
arch_wall(-1, 2.05, n, sp, pr, spr, top, t, trav, axis='Y')
box(-2.75, -1, top, 2.75, -1 + L, top + .35, pl)
box(-2.05, -1, top - .02, 2.05, -1 + L, top, pl)
# floor plinth and steps, courtyard either side
box(-3.6, -4, -.5, 3.6, L + 2, 0, travf, .01)
box(-4.1, -4, -.5, -3.6, L + 2, -.17, travf, .01)
box(3.6, -4, -.5, 4.1, L + 2, -.17, travf, .01)
plane(-80, -40, 80, 160, -.34, earth)
# end: wall with a single tall niche of light and a stone seat
yE = L + 1.2
box(-6, yE, -.3, -1.0, yE + .6, 5.6, trav)
box(1.0, yE, -.3, 6, yE + .6, 5.6, trav)
box(-1.0, yE, 4.6, 1.0, yE + .6, 5.6, trav)
box(-1.5, L - 1.4, 0, 1.5, L - .8, .44, trav, .015)
lathe([(.001, 0), (.2, 0), (.34, .25), (.36, .5), (.22, .8), (.14, .92), (.17, 1.0)], pbr('clay', '#8c6d50', .85, bump=(16, .35, .012)), c=(-1.05, 2.2, 0))
# landscape seen through the arches
for i, (x, y, h, a) in enumerate(((-7.5, 6, 6, 10), (-9, 14, 7, 80), (8.4, 9, 7, 150), (9.6, 18, 8, 220), (-8, 24, 8, 300), (7.6, 27, 7, 40), (0.4, 34, 9, 10))):
    tree(['ash1', 'oak1'][i % 2], (x, y, -.4), h, a, tint='#8d9360', bark='#7d7263')
def sides(r, _):
    P = np.stack([r.uniform(-16, 16, 60000), r.uniform(-2, 40, 60000)], -1)
    return P[(np.abs(P[:, 0]) > 4.4)]
grass(sides, 0, reed, (.15, .55), .008, 5, z=-.34, bend=.9)
VEG = ('leaves', 'grass')
W, H_ = 1200, 1500
if shot in ('a', 'all'):
    level_camera((.55, -3.4, 1.45), (-.25, 12), 25, horizon=-.03)
    render('atelier/arcade.png' if k == 1 else 'test/arcade.png', int(W * k), int(H_ * k), spp or 42)
if shot in ('line', 'all'):
    level_camera((.55, -3.4, 1.45), (-.25, 12), 25, horizon=-.03)
    drawing('atelier/arcade-line.png', W, H_, VEG)
if shot in ('plans', 'all'):
    r_ = ortho('plan', -8, 8, -5, 30, 1.2)
    drawing('atelier/arcade-plan.png', int(1600 * r_), 1600, VEG + ('branches',), poche=None)
    r_ = ortho('side', -4, 29, -1.2, 7, -7)
    drawing('atelier/arcade-elevation.png', 1800, int(1800 / r_), VEG, z_k=2)
