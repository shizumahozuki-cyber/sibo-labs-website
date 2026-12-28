"""Night skyline with a light-trail road. usage: city.py out w h spp"""
import sys, os, random; sys.path.insert(0, os.path.dirname(__file__))
from common import *
out, W, H, spp = sys.argv[1], *map(int, sys.argv[2:5]); random.seed(11)
s = reset(); s.world.node_tree.nodes['Background'].inputs[0].default_value = (.02,.07,.2,1); s.world.node_tree.nodes['Background'].inputs[1].default_value = .35
def tower_mat(i, col, st):
    m = mat('tw%d' % i, '#0C2140', .25, .5); nt = m.node_tree; b = nt.nodes['Principled BSDF']; N = nt.nodes.new
    tc = N('ShaderNodeNewGeometry'); sx = N('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Position'], sx.inputs[0])
    ad = N('ShaderNodeMath'); ad.operation = 'ADD'; nt.links.new(sx.outputs[0], ad.inputs[0]); nt.links.new(sx.outputs[1], ad.inputs[1])
    cb = N('ShaderNodeCombineXYZ'); nt.links.new(ad.outputs[0], cb.inputs[0]); nt.links.new(sx.outputs[2], cb.inputs[1])
    br = N('ShaderNodeTexBrick'); br.offset = 0; br.inputs['Scale'].default_value = 1; br.inputs['Brick Width'].default_value = .16; br.inputs['Row Height'].default_value = .11; br.inputs['Mortar Size'].default_value = .022
    br.inputs['Color1'].default_value = (0,0,0,1); br.inputs['Color2'].default_value = (1,1,1,1); br.inputs['Mortar'].default_value = (0,0,0,1); nt.links.new(cb.outputs[0], br.inputs['Vector'])
    mr = N('ShaderNodeMapRange'); mr.inputs[1].default_value = .55; mr.inputs[2].default_value = 1; mr.inputs[4].default_value = st; nt.links.new(br.outputs[0], mr.inputs[0])
    b.inputs['Emission Color'].default_value = (*lin(col), 1); nt.links.new(mr.outputs[0], b.inputs['Emission Strength']); return m
MT = [tower_mat(0,'#42A5FF',2.2), tower_mat(1,'#8CC8FF',1.6), tower_mat(2,'#2878E5',3), tower_mat(3,'#FFD9A0',1.3)]
for i in range(150):
    x = random.uniform(-13, 13); y = random.uniform(1.5, 16); peak = math.exp(-((x-3.2)/4.5)**2)
    h = random.uniform(.5, 1.4)+peak*random.uniform(.6, 4.6)*(1 if y > 3 else .5); w = random.uniform(.45, .95)
    o = box('t', (w, w, h), random.choice(MT), .03, 2, loc=(x, y, h/2)); o.rotation_euler = (0,0,random.choice((0,.3,-.2)))
    if h > 3.6: box('t2', (w*.6, w*.6, h*.22), random.choice(MT), .03, 2, loc=(x, y, h*1.1)); capsule('sp', (x,y,h*1.2), (x,y,h*1.2+.9), .025, .008, 'glow')
gm = mat('ground', '#0A1A33', .12, 1); box('g', (60, 60, .1), gm, 0, loc=(0,10,-.05))
def road(dy, dz, m, r): tube('rd', [(x, -1.6+.055*(x-3)**2*.55+dy, .16+dz+.55*math.exp(-((x-4.5)/3.2)**2)) for x in np.linspace(-14, 14, 160)], r, m)
road(0,0,'navy',.16); road(-.20,.14,'lime',.022); road(-.12,.17,'lime',.014); road(.10,.17,'glow',.022); road(.18,.14,'cyan',.012)
for x in (-3,0,3,6,9): 
    z=.05+.55*math.exp(-((x-4.5)/3.2)**2); capsule('pl',(x,-1.6+.030*(x-3)**2,-.05),(x,-1.6+.030*(x-3)**2,z),.09,.13,'navy')
area((-10,-6,10),(2,5,1),8,900,'#2878E5'); area((14,2,8),(3,6,2),6,1400,'#42A5FF')
# depth haze via mist pass is overkill: back-light with a big soft emitter instead
bk = area((3,24,3),(3,0,2),14,2600,'#1E63D8'); bk.visible_camera = False
camera((-.2,-11.5,1.9),(.6,4,2.45),37)
render(out, W, H, spp)
