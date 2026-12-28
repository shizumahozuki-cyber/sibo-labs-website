"""Brand object set. usage: objects.py <name> <out> <size> <spp>"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from common import *
name, out, S_, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
s = reset(); s.world.node_tree.nodes['Background'].inputs[1].default_value = .9
root = empty('r', None, (0,0,0), (0, 0, -24)); K = dict(parent=root)
def bar(x, z, w, m='steel', y=-.1, h=.09, **k): return rrect('bar', w, h, .05, h*.49, m, .018, loc=(x, y, z), **(K|k))
def chev(x, z, sgn, sz=.2, y=-.1, m='white'): return tube('ch', [(x+sgn*sz*.6, y, z+sz), (x, y, z), (x+sgn*sz*.6, y, z-sz)], .05, m, **K)
def websites():
    rrect('win', 2.5, 1.75, .16, .18, 'white', .05, **K); rrect('hd', 2.5, .36, .19, .17, 'blue', .05, loc=(0,-.01,.70), **K)
    for i, m in enumerate(('green','white','sky')): superellipsoid('d', (.06,)*3, 2, 24, m=m, loc=(-1.05+i*.19,-.13,.70), **K)
    rrect('hero', 1.0, .72, .1, .1, 'sky', .03, loc=(.62,-.1,.05), **K); bar(-.55,.25,1.0,'navy'); bar(-.67,.05,.76); bar(-.72,-.12,.66); rrect('cta', .56,.2,.08,.1,'green',.03,loc=(-.77,-.12,-.4),**K)
    for i in range(3): rrect('c', .30,.24,.06,.06,'steel',.02,loc=(.27+i*.36,-.1,-.55),**K)
    tube('cur', [(0,0,0)], .01, 'white', **K) if False else extrude('cur', [(0,0),(0,-.62),(.15,-.49),(.26,-.72),(.37,-.67),(.27,-.45),(.46,-.44)], .12, 'navy', .03, loc=(.75,-.5,-.15), **K)
def software():
    rrect('ph', 1.15, 2.2, .18, .22, 'navy', .06, loc=(.55,-.25,0), rot=(0,6,0), **K); rrect('sc', .98, 1.98, .04, .15, 'white', .015, loc=(.55,-.35,0), rot=(0,6,0), **K)
    g = empty('g', root, (.55,-.40,0), (0,6,0))
    rrect('a', .8,.5,.06,.1,'blue',.02,parent=g,loc=(0,0,.62)); 
    for i in range(4): rrect('t', .35,.35,.07,.09,('green','sky','steel','blue')[i],.025,parent=g,loc=(-.215+.43*(i%2),0,.13-.43*(i//2)))
    rrect('b', .8,.16,.06,.08,'navy',.02,parent=g,loc=(0,0,-.74))
    rrect('w', 1.9,1.4,.14,.16,'white',.05,loc=(-.55,.25,.15),rot=(0,-5,0),**K)
    chev(-1.15,.2,1,.22,.12,'blue'); chev(-.35,.2,-1,.22,.12,'blue'); tube('sl', [(-.68,.12,-.1),(-.52,.12,.5)], .05, 'green', **K)
def ai():
    superellipsoid('core', (.78,.78,.78), 3.2, 96, m=M('ink'), rot=(0,0,0), **K)
    for z, w in ((0,1),): 
        for sx in (-.27,.27): tube('e', [(sx+.13*math.cos(t), -.80, .04+.17*math.sin(t)) for t in np.linspace(3.0,.14,16)], .045, 'cyan', **K)
    for r, t, m in ((1.22,(70,18,0),'blue'), (1.45,(62,-26,0),'green')):
        g = empty('o', root, rot=t); tube('o', [(r*math.cos(a), r*math.sin(a), 0) for a in np.linspace(0,2*math.pi,96,endpoint=False)], .032, m, True, parent=g)
        for a in (.6, 3.4): superellipsoid('n', (.13,)*3, 2, 32, m=M('white'), parent=g, loc=(r*math.cos(a), r*math.sin(a), 0))
    def star(x,y,z,k,m):
        extrude('st', [(k*(1 if i%2==0 else .34)*math.cos(math.pi*i/4+math.pi/2), k*(1 if i%2==0 else .34)*math.sin(math.pi*i/4+math.pi/2)) for i in range(8)], .12, m, .03, loc=(x,y,z), **K)
    star(1.02,-.7,.98,.34,'green'); star(-1.05,-.6,-.85,.22,'sky')
def gear(R_, th, m, loc, teeth=10, a0=0):
    p = []
    for i in range(teeth):
        for d, r in ((-.30,.80),(-.20,1),(.20,1),(.30,.80)): a = 2*math.pi*(i+d)/teeth+a0; p.append((R_*r*math.cos(a), R_*r*math.sin(a)))
    extrude('gear', p, th, m, .04, loc=loc, **K)
def automation():
    gear(.86,.30,'white',(-.38,0,.30)); cyl('i',.42,.36,'blue',.05,loc=(-.38,-.02,.30),**K)
    gear(.56,.28,'blue',(.84,-.02,-.34),8,.2); cyl('i',.25,.34,'white',.05,loc=(.84,-.04,-.34),**K)
    extrude('bolt', [(.10,.36),(-.22,-.05),(-.02,-.05),(-.10,-.36),(.22,.07),(.02,.07)], .12, 'green', .03, loc=(-.38,-.28,.30), **K)
    tube('flow', [(-1.25,0,-.55),(-1.25,0,-.95),(-1.0,0,-1.1),(.2,0,-1.1)], .05, 'green', **K)
    for x,z in ((-1.25,-.5),(.25,-1.1)): superellipsoid('n',(.15,)*3,2,32,m=M('white'),loc=(x,0,z),**K)
def systems():
    for i, (m, z) in enumerate((('blue',-.72),('white',-.14),('sky',.44))): box('l', (2.0,2.0,.26), m, .1, loc=(0,0,z), **K)
    for i in range(4): box('b', (.26,.26,.3+.24*i), ('steel','sky','blue','green')[i] if i else 'white', .06, loc=(-.6+.4*i,-.2+.12*i,.58+(.3+.24*i)/2), **K)
    for i,z in enumerate((-.72,-.14)):
        for j in range(3): superellipsoid('led',(.05,)*3,2,20,m=M('lime' if j==0 else 'steel'),loc=(-.75+.18*j,-1.0,z),**K)
def operations():
    P_ = [(1.0*math.cos(a),0,1.0*math.sin(a)+.05) for a in np.linspace(math.pi,0,40)]; tube('band', P_, .12, 'white', **K)
    for sx in (-1,1):
        g = empty('c', root, (sx*1.0,0,-.12), (0,0,90*sx)); cyl('p',.44,.24,'navy',.08,parent=g,loc=(0,.10,0)); cyl('q',.46,.20,'white',.08,parent=g,loc=(0,-.12,0)); cyl('r',.27,.06,'blue',.02,parent=g,loc=(0,-.24,0))
    tube('mic', [(1.0,-.05,-.55),(.92,-.35,-.85),(.55,-.62,-.98),(.28,-.7,-.98)], .05, 'navy', **K); capsule('m',(.36,-.7,-.98),(.16,-.7,-.98),.12,.12,'green',**K)
    sh = [(0,.42),(.36,.30),(.36,-.05),(.22,-.32),(0,-.46),(-.22,-.32),(-.36,-.05),(-.36,.30)]; extrude('sh', sh, .16, 'sky', .05, loc=(0,-.15,.0), **K)
    tube('ck', [(-.14,-.27,-.02),(-.03,-.27,-.14),(.17,-.27,.12)], .04, 'white', **K)
def dental():
    c = [((-.36,0,.45),(.36,0,.45),.40,.40),((-.40,0,.30),(-.36,0,-.25),.36,.30),((.40,0,.30),(.36,0,-.25),.36,.30),((-.36,0,-.25),(-.27,0,-1.0),.29,.12),((.36,0,-.25),(.27,0,-1.0),.29,.12),((-.42,0,.55),(-.42,0,.62),.33,.27),((.42,0,.55),(.42,0,.62),.33,.27)]
    blob('tooth', c, 'white', .025, 14, **K)
    g = empty('g', root, (.95,-.35,-.55)); cyl('d',.42,.14,'blue',.05,parent=g); rrect('v',.13,.44,.08,.05,'white',.02,parent=g,loc=(0,-.09,0)); rrect('h',.44,.13,.08,.05,'white',.02,parent=g,loc=(0,-.09,0))
    tube('arc', [(1.2*math.cos(a),.1,1.2*math.sin(a)-.02) for a in np.linspace(2.0,3.7,40)], .035, 'green', **K)
def realestate():
    box('base',(2.5,1.9,.16),'green',.07,loc=(0,0,-1.0),**K); box('h',(1.5,1.2,1.1),'white',.05,loc=(-.1,0,-.38),**K)
    extrude('roof',[(-1.0,0),(1.0,0),(0,.82)],1.45,'blue',.07,loc=(-.1,0,.16),**K); box('ch',(.22,.22,.55),'white',.04,loc=(.42,.1,.68),**K)
    rrect('door',.34,.66,.08,.06,'navy',.02,loc=(-.42,-.62,-.58),**K)
    rrect('win',.5,.44,.08,.05,'glow',.02,loc=(.24,-.62,-.32),**K); rrect('m1',.03,.44,.10,.01,'white',.005,loc=(.24,-.63,-.32),**K); rrect('m2',.5,.03,.10,.01,'white',.005,loc=(.24,-.63,-.32),**K)
    box('bush',(.4,.3,.3),'green',.13,loc=(.95,-.55,-.78),**K)
    g = empty('pin', root, (.98,-.35,.62)); superellipsoid('p',(.30,.30,.30),2,48,m=M('green'),parent=g); capsule('pt',(0,0,-.08),(0,0,-.52),.24,.03,'green',parent=g); superellipsoid('pc',(.13,.13,.13),2,32,m=M('white'),parent=g,loc=(0,-.22,.03))
def professional():
    box('case',(2.1,.72,1.35),'blue',.16,loc=(0,0,-.2),**K); box('band',(2.12,.75,.12),'navy',.05,loc=(0,0,.02),**K); rrect('lock',.34,.30,.1,.07,'steel',.03,loc=(0,-.40,.0),**K)
    tube('hdl',[(-.42,0,.48),(-.42,0,.72),(-.32,0,.84),(.32,0,.84),(.42,0,.72),(.42,0,.48)],.075,'white',**K)
    rrect('doc',1.05,1.35,.06,.1,'white',.02,loc=(.85,-.62,-.25),rot=(0,9,0),**K); g = empty('g',root,(.85,-.68,-.25),(0,9,0))
    for i,(w,m) in enumerate(((.5,'navy'),(.75,'steel'),(.75,'steel'),(.6,'steel'))): rrect('l',w,.08,.04,.035,m,.012,parent=g,loc=(-.375+w/2,0,.42-.2*i))
    cyl('ok',.2,.08,'green',.03,parent=g,loc=(.25,-.02,-.42)); tube('ck',[(-.08+.25,-.08,-.42),(.23,-.08,-.49),(.34,-.08,-.35)],.025,'white',parent=g)
def retail():
    box('b',(2.0,1.2,1.35),'white',.06,loc=(0,0,-.4),**K); box('fl',(2.4,1.8,.12),'navy',.05,loc=(0,-.1,-1.1),**K)
    for i in range(6): 
        g = empty('a',root,(-.95+.38*i,-.60,.42)); m='blue' if i%2==0 else 'white'; box('s',(.37,.62,.1),m,.04,parent=g,loc=(0,-.18,0),rot=(28,0,0)); cyl('sc',.185,.08,m,.03,parent=g,loc=(0,-.46,-.17))
    rrect('door',.52,.88,.08,.06,'navy',.02,loc=(-.5,-.62,-.58),**K); rrect('win',.85,.62,.08,.06,'glow',.02,loc=(.38,-.62,-.42),**K); rrect('sg',1.2,.36,.14,.1,'green',.04,loc=(0,-.5,.72),**K); bar(0,.72,.7,'white',-.6)
def hospitality():
    cyl_ = lambda n,r,h,m,z,b=.04: obj(n, grid_mesh(n, np.array([[[rr*math.cos(t), rr*math.sin(t), zz] for rr,zz in ((.001,-h/2),(r-b,-h/2),(r,-h/2+b),(r,h/2-b),(r-b,h/2),(.001,h/2))] for t in np.linspace(0,2*math.pi,96,endpoint=False)]), True), m, loc=(0,0,z), **K)
    cyl_('tray',1.45,.12,'steel',-.72); cyl_('rim',1.15,.10,'blue',-.60)
    g = np.array([[[1.05*math.cos(p)*math.cos(t),1.05*math.cos(p)*math.sin(t),1.0*math.sin(p)] for p in np.linspace(0,math.pi/2-.001,40)] for t in np.linspace(0,2*math.pi,96,endpoint=False)]); obj('dome',grid_mesh('dome',g,True),'white',loc=(0,0,-.55),**K)
    capsule('st',(0,0,.42),(0,0,.52),.09,.09,'navy',**K); superellipsoid('k',(.17,)*3,2,32,m=M('green'),loc=(0,0,.66),**K)
    for i,x in enumerate((-.4,0,.4)): tube('stm',[(x+.07*math.sin(t*6.28),0,.95+.42*t+(.1 if i==1 else 0)) for t in np.linspace(0,1,24)],.035,'sky',**K)
def other():
    c = {(0,0,0):'white',(1,0,0):'blue',(0,1,0):'sky',(0,0,1):'blue',(1,1,0):'white',(0,1,1):'white',(1,1,1):'green'}
    for (x,y,z),m in c.items(): 
        off = .42 if (x,y,z)==(1,1,1) else 0; box('c',(.8,.8,.8),m,.12,loc=((x-.5)*.86+off*.3,(y-.5)*.86,(z-.5)*.86+off-.1),**K)
globals()[name]()
if name in ('systems','other','realestate','retail','hospitality'): root.rotation_euler = (0,0,math.radians(-34))
a = area((-4,-6,6),(0,0,0),5,760,'#FFFFFF'); b = area((5,-4,2),(0,0,0),4,170,'#DCE9FF')
area((-4.5,3,1.5),(0,0,0),2.6,480,'#2F8BFF'); area((4.5,3.2,2.2),(0,0,0),2.6,520,'#3D9BFF'); area((0,-2,-5),(0,0,0),4,140,'#2F8BFF')
camera((0,-11.5,3.6),(0,0,-.02),130 if name not in ('systems','realestate','hospitality') else 122)
render(out,S_,S_,spp)
