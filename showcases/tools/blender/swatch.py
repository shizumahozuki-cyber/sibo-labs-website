"""Material close-ups for Atelier Form, lit from the side. usage: swatch.py out"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
for nm in ('concrete', 'oak', 'travertine', 'plaster', 'steel', 'larch', 'pine', 'linen', 'plinth'):
    s = reset(exposure=.25)
    world_color('#dfe6ec', .55)
    m = {'concrete': lambda: concrete('m', '#bdb8ae', '#9d978d', boards=.1, board_axis='Y'),
         'oak': lambda: wood('m', '#b0814f', '#7d5531', .12, 2.4, 'X', 'Y', .5),
         'travertine': lambda: stone('m', '#dccfba', '#bda987', .5, dist=1.4),
         'plaster': lambda: plaster('m', '#ece6da', .14, .92, .5),
         'steel': lambda: pbr('m', '#2a2825', .38, .85, bump=(30, .12, .004)),
         'larch': lambda: wood('m', '#33302c', '#15120f', .14, 3.0, 'X', 'Y', .6),
         'pine': lambda: wood('m', '#d3b288', '#b08c60', .12, 3.0, 'X', 'Y', .5),
         'linen': lambda: fabric('m', '#d3c7b4', '#a99a83', weave=420, bump=.6),
         'plinth': lambda: concrete('m', '#a5a29b', '#7f7c75')}[nm]()
    grid(200, 120, lambda u, v: ((u - .5) * 1.6, (v - .5) * 1.0, .004 * np.sin(u * 5) * np.sin(v * 4)), m, 'sw')
    sun(22, -70, 4.2, '#fff0dc', .8)
    camera((0, 0, 3), (0, .0001, 0), 72)
    render('atelier/m-%s.png' % nm, 900, 560, 40)
