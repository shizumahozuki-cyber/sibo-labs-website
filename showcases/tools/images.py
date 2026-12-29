"""Turns finished renders into the responsive WebP files each site uses, and writes src/data/photos.ts.

usage: python tools/images.py <render_dir> [site ...]
Renders live outside the repository; see tools/blender for the scenes that make them.
"""
import os, sys
import numpy as np
from PIL import Image, ImageEnhance

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1]
ONLY = sys.argv[2:]

# name: (render, widths, options)
WIDE = (640, 1080, 1760)
MID = (640, 1080, 1500)
TALL = (480, 800, 1200)
SLUGS = ("atelier-form", "nexora", "maison-solene", "playform-studio", "novacare-dental", "vantor-automotive")
SITES = {
    "atelier-form": ("atelier", {
        "ridge": ("ridge", WIDE, {"lift": 1.07}), "ridge-drawing": ("ridge-line", WIDE, {"paper": "#f3efe7"}),
        "court": ("court", MID, {}), "court-drawing": ("court-line", MID, {"paper": "#f3efe7"}),
        "barn": ("barn", MID, {}), "barn-drawing": ("barn-line", MID, {"paper": "#f3efe7"}),
        "arcade": ("arcade", TALL, {}), "arcade-drawing": ("arcade-line", TALL, {"paper": "#f3efe7"}),
        "reading": ("reading", MID, {}), "stair": ("stair", TALL, {}),
        "ridge-plan-upper": ("ridge-plan-upper", (800, 1500), {"trim": 1}), "ridge-plan-ground": ("ridge-plan-ground", (800, 1500), {"trim": 1}),
        "ridge-section": ("ridge-section", (800, 1500), {}), "ridge-elevation": ("ridge-elevation", (800, 1500), {}),
        "court-plan": ("court-plan", (700, 1270), {"trim": 1}), "court-section": ("court-section", (800, 1500), {}),
        "barn-plan": ("barn-plan", (800, 1500), {"trim": 1}), "barn-elevation": ("barn-elevation", (800, 1500), {}),
        **{f"m-{n}": (f"m-{n}", (480, 900), {}) for n in ("concrete", "oak", "travertine", "plaster", "steel", "larch", "pine", "linen", "plinth")},
        "arcade-plan": ("arcade-plan", (400, 731), {"trim": 1}), "arcade-elevation": ("arcade-elevation", (900, 1800), {}),
    }),
    "maison-solene": ("solene", {
        "dawn": ("hero-dawn", (640, 1200, 1920), {}), "dusk": ("hero-dusk", (640, 1200, 1920), {}), "night": ("hero-night", (640, 1200, 1920), {}),
        "villa": ("villa-dusk", MID, {}), "suite": ("suite", MID, {}), "dining": ("dining", MID, {}),
        "spa": ("spa", TALL, {}), "still": ("still", TALL, {}),
    }),
    "novacare-dental": ("novacare", {
        "room": ("room", (640, 1080, 1560), {}), "reception": ("reception", (640, 1080, 1560), {}), "tray": ("tray", (640, 1200), {}),
        **{n: (n, (320, 640, 1000), {}) for n in ("tooth", "implant", "aligner", "brace", "check", "clean")},
    }),
    "playform-studio": ("playform", {
        "bust": ("bust", (480, 800, 1200), {}), **{n: (n, (480, 800, 1200), {}) for n in ("kiosko", "moth", "odd", "radio")},
    }),
    "vantor-automotive": ("vantor", {
        "hero": ("hero", (640, 1080, 1800), {}), "side": ("side", (640, 1080, 2000), {}), "rear": ("rear", (640, 1080, 1800), {}),
        "cabin": ("cabin", (640, 1080, 1600), {}), "wheel": ("wheel", TALL, {}), "tunnel": ("tunnel", (640, 1080, 1800), {}),
        "track": ("track", (640, 1080, 1800), {}), "top": ("top", (480, 1000), {}),
        "sides": ("sides", (640, 1080, 2000), {}), "sider": ("sider", (640, 1080, 2000), {}),
    }),
    "index": ("", {             # captures of the finished sites, plus three pictures borrowed from them
        **{f"{s}-desk": (f"index/{s}-desk", (640, 1080, 1440), {}) for s in SLUGS},
        **{f"{s}-long": (f"index/{s}-long", (540, 960), {"crop": 4.1}) for s in SLUGS[:-1]},
        "novacare-dental-phone": ("index/novacare-dental-phone", (380,), {}), "vantor-poster": ("index/vantor-poster", (640, 1080, 1800), {}),
        "solene-dusk": ("solene/hero-dusk", (640, 1200), {}), "solene-dawn": ("solene/hero-dawn", (640, 1200), {}), "bust": ("playform/bust", (480, 900), {}),
    }),
}
TEST = {"vantor": "v-%s"}          # preview names, used until the final render exists
FULL = {"ridge": (1760, 1100), "ridge-line": (1760, 1100)}


def load(folder, name, target):
    p = os.path.join(SRC, folder, name + ".png")
    if os.path.exists(p):
        return Image.open(p), True
    q = os.path.join(SRC, "test", TEST.get(folder, "%s") % name + ".png")
    if not os.path.exists(q):
        q = os.path.join(SRC, "test", {"villa-dusk": "villa"}.get(name, name) + ".png")
    im = Image.open(q)
    k = target / im.width
    return im.resize((target, round(im.height * k)), Image.LANCZOS), False


for site, (folder, items) in SITES.items():
    if ONLY and site not in ONLY:
        continue
    out = os.path.join(HERE, site, "public", "images")
    os.makedirs(out, exist_ok=True)
    rows, total, draft = [], 0, []
    for name, (render, widths, opt) in items.items():
        try:
            im, final = load(folder, render, max(widths))
        except FileNotFoundError:
            print("  missing", site, name)
            continue
        if not final:
            draft.append(name)
        if opt.get("paper"):
            bg = Image.new("RGB", im.size, opt["paper"])
            im = im.convert("RGBA")
            bg.paste(im, (0, 0), im)
            im = bg
        if opt.get("lift"):
            im = ImageEnhance.Brightness(im.convert("RGB")).enhance(opt["lift"])
        if opt.get("crop"):             # keep the top of a very long capture
            im = im.crop((0, 0, im.width, min(im.height, int(im.width * opt["crop"]))))
        if opt.get("trim"):
            a = np.asarray(im.convert("RGBA"))[..., 3]
            ys, xs = np.where(a > 20)
            im = im.crop((max(0, xs.min() - 6), max(0, ys.min() - 6), xs.max() + 7, ys.max() + 7))
        ws = sorted({min(w, im.width) for w in widths})
        for w in ws:
            r = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            f = os.path.join(out, f"{name}-{w}.webp")
            r.save(f, "WEBP", quality=80 if w > 700 else 78, method=6, alpha_quality=90)
            total += os.path.getsize(f)
        rows.append(f'  "{name}": {{ src: "/images/{name}", w: {im.width}, h: {im.height}, widths: [{", ".join(map(str, ws))}] }},')
    data = os.path.join(HERE, site, "src", "data")
    os.makedirs(data, exist_ok=True)
    with open(os.path.join(data, "photos.ts"), "w") as f:
        f.write('/* Generated by tools/images.py. To swap a picture, replace the files in public/images and update its size here. */\nexport const photos = {\n' + "\n".join(rows) + "\n} as const;\n\nexport type PhotoName = keyof typeof photos;\n")
    print(f"{site}: {len(rows)} pictures, {total // 1024} KB" + (f"  (previews: {', '.join(draft)})" if draft else ""))
