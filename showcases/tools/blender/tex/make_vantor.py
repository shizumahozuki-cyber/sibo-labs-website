import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
T='/home/claude/studio/tex/'
import glob
F='/home/claude/studio/tex/Michroma.ttf'
def font(sz):
    return ImageFont.truetype(F, sz)
def spaced(d, xy, s, f, fill, sp):
    w=sum(d.textlength(c,font=f) for c in s)+sp*(len(s)-1); x=xy[0]-w/2
    for c in s: d.text((x,xy[1]),c,font=f,fill=fill,anchor='lm'); x+=d.textlength(c,font=f)+sp
# licence plate 512x128
im=Image.new('RGB',(512,128),(8,9,11)); d=ImageDraw.Draw(im); spaced(d,(256,64),'VANTOR',font(54),(236,240,245),12); im.save(T+'v_plate.png')
# tyre side 1024: wordmark set on the sidewall arc
im=Image.new('RGB',(1024,1024),(29,29,30))
for ang0,txt in ((90,'VANTOR'),(270,'E-ONE')):
    lay=Image.new('L',(1024,1024),0); f=font(34); r=472; step=4.9
    for i,c in enumerate(txt):
        a=ang0+(i-(len(txt)-1)/2)*step*(1)
        g=Image.new('L',(80,80),0); ImageDraw.Draw(g).text((40,40),c,font=f,fill=190,anchor='mm'); g=g.rotate(-a,resample=Image.BICUBIC)
        x=512+r*np.sin(np.radians(a)); y=512-r*np.cos(np.radians(a)); lay.paste(255,(int(x-40),int(y-40)),g)
    im.paste((196,200,206),(0,0),lay)
im.save(T+'v_tyre.png')
# tyre normal: flatten the two embossed trademarks, keep the ribs
n=cv2.imread(T+'car_11.png'); h=1024; yy,xx=np.mgrid[0:h,0:h]; r=np.hypot(xx-512,yy-512); an=np.degrees(np.arctan2(xx-512,-(yy-512)))%360
m=((r>430)&(r<512)&(((an>238)&(an<302))|((an>58)&(an<122))))
prof=np.zeros((600,3)); ref=(an>10)&(an<40)
# rotate the clean arc (10-40 deg) into the damaged sector instead of a flat fill
for a0,a1 in ((238,302),(58,122)):
    s=(r>425)&(r<512)&(an>a0)&(an<a1); src=(an[s]-a0)%28+11; rr=r[s]; sx=512+rr*np.sin(np.radians(src)); sy=512-rr*np.cos(np.radians(src))
    ix,iy=np.clip(sx,0,1022),np.clip(sy,0,1022); x0,y0=ix.astype(int),iy.astype(int); fx,fy=(ix-x0)[:,None],(iy-y0)[:,None]; nn=n.astype(float); c=(nn[y0,x0]*(1-fx)+nn[y0,x0+1]*fx)*(1-fy)+(nn[y0+1,x0]*(1-fx)+nn[y0+1,x0+1]*fx)*fy
    v=c/255*2-1; v=v[:,::-1]; t=np.radians(an[s]-src); x,y=v[:,0].copy(),v[:,1].copy(); v[:,0]=x*np.cos(t)+y*np.sin(t); v[:,1]=-x*np.sin(t)+y*np.cos(t); n[s]=np.clip((v[:,::-1]+1)/2*255,0,255)
cv2.imwrite(T+'v_tyre_n.png',n)
# instrument panel 1024x256, electric readouts
im=Image.new('RGB',(1024,256),(0,0,0)); d=ImageDraw.Draw(im); W=(255,255,255)
d.line([(40,236),(170,22),(854,22),(984,236)],fill=(150,150,150),width=3); d.line([(40,236),(984,236)],fill=(60,60,60),width=2)
d.text((512,118),'0',font=font(104),fill=W,anchor='mm'); d.text((512,200),'km/h',font=font(22),fill=(190,190,190),anchor='mm')
for i in range(22):
    x=205+i*8; hh=20+i*2.4; c=W if i<17 else (70,70,70); d.rectangle([x,150-hh,x+5,150],fill=c)
d.text((292,186),'BATTERY 78%',font=font(17),fill=(200,200,200),anchor='mm')
d.arc([650,56,830,236],200,340,fill=(80,80,80),width=8); d.arc([650,56,830,236],200,236,fill=W,width=8)
d.text((740,150),'412',font=font(34),fill=W,anchor='mm'); d.text((740,186),'RANGE KM',font=font(17),fill=(200,200,200),anchor='mm')
im.save(T+'v_dash.png')
