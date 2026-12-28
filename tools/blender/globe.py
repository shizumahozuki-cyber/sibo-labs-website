"""Earth horizon centred on the Philippines, city lights on. usage: globe.py out w h spp texdir"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from common import *
out, W, H, spp, tex = sys.argv[1], *map(int, sys.argv[2:5]), sys.argv[5]
s = reset(); s.world.node_tree.nodes['Background'].inputs[1].default_value = 0
R = 5; nu, nv = 512, 256; P = np.zeros((nu, nv, 3)); 
u = np.linspace(0, 2*np.pi, nu); v = np.linspace(.0001, np.pi-.0001, nv); U, V_ = np.meshgrid(u, v, indexing='ij')
P = np.stack([np.sin(V_)*np.sin(U), -np.sin(V_)*np.cos(U), np.cos(V_)], -1)*R     # u=0 -> lon 0 facing camera, east = +x
me = grid_mesh('earth', P, False, True); uv = me.uv_layers.new()
for l in me.loops:
    i, j = divmod(l.vertex_index, nv); uv.data[l.index].uv = (((i/(nu-1))+.5) % 1.0 if i/(nu-1) != .5 else .9999, 1-j/(nv-1))
# avoid the seam: shift instead of wrapping
for l in me.loops:
    i, j = divmod(l.vertex_index, nv); uv.data[l.index].uv = (i/(nu-1)+.5, 1-j/(nv-1))
m = mat('earth', '#081321', .55, 0); nt = m.node_tree; b = nt.nodes['Principled BSDF']
def img(f, cs='sRGB'):
    n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(os.path.join(tex, f)); n.image.colorspace_settings.name = cs; n.extension = 'REPEAT'; n.interpolation = 'Cubic'; return n
day, wat, ngt = img('earth-blue-marble.jpg'), img('earth-water.png', 'Non-Color'), img('earth-night.jpg')
mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (.03, .10, .22, 1); mx.inputs[7].default_value = (.006, .03, .10, 1)
nt.links.new(wat.outputs[0], mx.inputs[0]); nt.links.new(mx.outputs[2], b.inputs['Base Color'])
# lights: only bright pixels of the night map, tinted warm
bw = nt.nodes.new('ShaderNodeRGBToBW'); nt.links.new(ngt.outputs[0], bw.inputs[0])
rp = nt.nodes.new('ShaderNodeMapRange'); rp.inputs[1].default_value = .035; rp.inputs[2].default_value = .5; nt.links.new(bw.outputs[0], rp.inputs[0])
ml = nt.nodes.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = 7; nt.links.new(rp.outputs[0], ml.inputs[0])
b.inputs['Emission Color'].default_value = (1, .72, .38, 1); nt.links.new(ml.outputs[0], b.inputs['Emission Strength'])
e = obj('earth', me, m)
from mathutils import Euler
lat, lon = 12.5, 122.5
# spin the wanted longitude to the camera, then tip so its latitude sits high on the visible cap
tip = 52
e.rotation_mode = 'QUATERNION'
e.rotation_quaternion = (Matrix.Rotation(math.radians(-(tip-lat)), 3, 'X') @ Matrix.Rotation(math.radians(-lon), 3, 'Z')).to_quaternion()
# atmosphere: fresnel shell
a = superellipsoid('atmo', (R*1.014,)*3, 2, 256, m=None); am = bpy.data.materials.new('atmo'); am.use_nodes = True; n = am.node_tree; n.nodes.clear()
o = n.nodes.new('ShaderNodeOutputMaterial'); mix = n.nodes.new('ShaderNodeMixShader'); tr = n.nodes.new('ShaderNodeBsdfTransparent'); em = n.nodes.new('ShaderNodeEmission')
em.inputs[0].default_value = (.05, .32, 1, 1); em.inputs[1].default_value = 2.6
lw = n.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; pw = n.nodes.new('ShaderNodeValToRGB')
c = pw.color_ramp; c.elements[0].position = .74; c.elements[0].color = (0,0,0,1); c.elements[1].position = .90; c.elements[1].color = (.6,.6,.6,1)
q = c.elements.new(.965); q.color = (.22,.22,.22,1); q = c.elements.new(1.0); q.color = (0,0,0,1)
n.links.new(lw.outputs['Facing'], pw.inputs[0]); n.links.new(pw.outputs[0], mix.inputs[0]); n.links.new(tr.outputs[0], mix.inputs[1]); n.links.new(em.outputs[0], mix.inputs[2]); n.links.new(mix.outputs[0], o.inputs[0])
a.data.materials.append(am)
area((-9,-2,10), (0,0,3), 6, 900, '#5AA9FF'); area((9,-3,9), (0,0,3), 6, 500, '#2F8BFF')
camera((0,-17,4.6), (0,0,3.55), 62)
render(out, W, H, spp)
