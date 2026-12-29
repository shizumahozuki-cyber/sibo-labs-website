"""Playform Studio mascot: a stylised classical bust sculpted from signed distance fields.
Writes models/bust.obj parts (head, shades) for Blender and the web."""
import numpy as np, sys, os
from skimage import measure
from scipy import ndimage
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
q = float(sys.argv[1]) if len(sys.argv) > 1 else .02

# face looks toward -Y, Z up, X right. Head height about 2.6 units.
xs = np.arange(-1.75, 1.75, q); ys = np.arange(-1.7, 1.55, q); zs = np.arange(-2.35, 1.75, q)
X, Y, Z = np.meshgrid(xs, ys, zs, indexing='ij')
X, Y, Z = X.astype(np.float32), Y.astype(np.float32), Z.astype(np.float32)
AX = np.abs(X)

def ell(c, r, x=None, rot=None):
    x = X if x is None else x
    px, py, pz = x - c[0], Y - c[1], Z - c[2]
    if rot is not None:                       # rotate about X axis (degrees)
        a = np.radians(rot); py, pz = py * np.cos(a) + pz * np.sin(a), -py * np.sin(a) + pz * np.cos(a)
    k0 = np.sqrt((px / r[0]) ** 2 + (py / r[1]) ** 2 + (pz / r[2]) ** 2)
    k1 = np.sqrt((px / r[0] ** 2) ** 2 + (py / r[1] ** 2) ** 2 + (pz / r[2] ** 2) ** 2)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)

def cap(a, b, ra, rb, x=None):
    x = X if x is None else x
    a, b = np.array(a, np.float32), np.array(b, np.float32); d = b - a
    t = np.clip(((x - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1)
    return np.sqrt((x - a[0] - d[0] * t) ** 2 + (Y - a[1] - d[1] * t) ** 2 + (Z - a[2] - d[2] * t) ** 2) - (ra + (rb - ra) * t)

def U(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def S(a, b, k):                               # a minus b
    h = np.clip(.5 - .5 * (a + b) / k, 0, 1); return a * (1 - h) - b * h + k * h * (1 - h)

# cranium and face mass
d = ell((0, .18, .52), (.92, 1.08, .98))
d = U(d, ell((0, -.26, -.12), (.74, .72, .98)), .28)                 # face
d = U(d, ell((0, -.40, -.70), (.44, .44, .36)), .30)                 # jaw
d = U(d, ell((0, -.72, -.92), (.22, .20, .17)), .16)                 # chin
d = U(d, cap((.62, .10, -.36), (.26, -.52, -.88), .17, .15, AX), .20)  # jaw line
d = U(d, ell((.46, -.62, -.13), (.25, .22, .20), AX), .20)           # cheekbone
d = S(d, ell((.52, -.98, -.50), (.20, .16, .26), AX), .22)           # cheek hollow
# brow, sockets
d = U(d, cap((.10, -.93, .30), (.56, -.76, .30), .105, .085, AX), .13)
d = S(d, ell((.34, -1.02, .10), (.20, .13, .13), AX), .11)
d = U(d, ell((.34, -.80, .09), (.175, .14, .115), AX), .035)         # closed lids
# nose: straight classical bridge from the brow
d = U(d, cap((0, -.93, .34), (0, -1.13, -.24), .085, .105), .09)
d = U(d, ell((0, -1.15, -.28), (.105, .10, .09)), .06)
d = U(d, ell((.115, -1.03, -.30), (.075, .10, .07), AX), .05)
d = S(d, ell((.065, -1.09, -.385), (.038, .055, .035), AX), .02)
# mouth
d = U(d, ell((0, -.84, -.55), (.30, .15, .17)), .12)
d = U(d, cap((.055, -1.00, -.505), (.235, -.90, -.555), .062, .026, AX), .03)
d = U(d, cap((0, -1.00, -.650), (.18, -.915, -.615), .080, .036, AX), .03)
d = S(d, cap((0, -1.075, -.574), (.26, -.93, -.575), .020, .013, AX), .02)
d = S(d, ell((0, -1.03, -.425), (.034, .05, .07)), .035)             # philtrum
d = S(d, ell((0, -1.0, -.765), (.17, .07, .04)), .07)               # under lip
# ears
e = ell((.90, .10, -.02), (.10, .21, .31), AX, 14)
e = S(e, ell((1.00, .06, .02), (.07, .125, .20), AX, 14), .05)
e = U(e, ell((.955, .06, -.08), (.05, .06, .09), AX), .04)
d = U(d, e, .06)
# neck with tendons, shoulders cut like a gallery bust
n = cap((0, .28, -.55), (0, .16, -1.55), .50, .54)
n = U(n, cap((.42, .30, -.42), (.10, -.33, -1.52), .11, .09, AX), .16)
n = U(n, ell((0, -.36, -1.16), (.10, .09, .11)), .12)
d = U(d, n, .16)
ch = ell((0, .22, -2.05), (1.42, .66, .74))
ch = U(ch, cap((.12, -.36, -1.62), (1.05, .05, -1.56), .085, .10, AX), .13)    # collarbones
d = U(d, ch, .24)
cut = np.sqrt((X / 1.30) ** 2 + ((Z + .92) / 1.36) ** 2) - 1.0          # curved lower edge
d = np.maximum(d, np.where(Z < -1.25, cut * .8, -9))
d = np.maximum(d, -(Z + 2.24))
v, f, _, _ = measure.marching_cubes(ndimage.gaussian_filter(d, .6), 0, spacing=(q, q, q))
v += np.array([xs[0], ys[0], zs[0]])
f = f[:, ::-1]
lab = measure.label  # noqa
np.savez(ROOT + '/models/bust.npz', v=v.astype(np.float32), f=f.astype(np.int32))
print('bust', v.shape, f.shape)
