"""Convert renders to the WebP files used by the site. usage: export.py <render_dir> <public_dir>"""
import sys, os
from PIL import Image
src, pub = sys.argv[1:3]
def save(im, path, q=82): im.save(os.path.join(pub, path), 'WEBP', quality=q, method=6, alpha_quality=88); print(path, im.size, os.path.getsize(os.path.join(pub, path))//1024, 'KB')
def op(n): return Image.open(os.path.join(src, n)).convert('RGBA')
for l in ('body', 'head', 'arm'): save(op(f'hero-{l}.png'), f'mascot/hero-{l}.webp')
for p in ('thumb', 'wave', 'think', 'peek'): save(op(f'{p}.png'), f'mascot/{p}.webp')
h = op('peek.png'); b = h.getbbox(); s = max(b[2]-b[0], b[3]-b[1])+10; c = ((b[0]+b[2])//2, (b[1]+b[3])//2)
save(h.crop((c[0]-s//2, c[1]-s//2, c[0]+s//2, c[1]+s//2)).resize((240, 240), 1), 'mascot/sibo-head.webp', 86)
for f in sorted(os.listdir(src)):
    if f.startswith('o-') and f.endswith('.png'): save(op(f), 'objects/'+f[2:-4]+'.webp')
save(op('globe.png'), 'images/globe.webp', 74); save(op('city.png'), 'images/city.webp', 74)
