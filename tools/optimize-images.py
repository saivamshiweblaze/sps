"""Build optimised web images from the ORIGINAL assets.

Originals are only ever read, never modified. Output goes to public/assets/img/
together with images.json (intrinsic sizes + generated widths) which the HTML
templates use to emit width/height, srcset and <picture> fallbacks.

Usage (from the project root):
    "C:/Program Files/Python313/python.exe" tools/optimize-images.py
"""
import json
import os
import shutil
import sys

from PIL import Image, ImageChops

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
LIVE = os.path.join(ROOT, "source-original", "live-assets", "assets")
OUT = os.path.join(ROOT, "public", "assets", "img")

# (output name, source path relative to ROOT, kind, target widths)
# kind: photo  -> opaque photograph (webp + jpg fallback)
#       cutout -> product shot / icon that may carry transparency (webp + png fallback)
#       logo   -> customer logo: whitespace trimmed, height-normalised (webp + png fallback)
DL = "source-original/download"

IMAGES = [
    # Brand
    ("brand/sps-logo", f"{DL}/logo.png", "cutout", [248]),
    # Credited third-party photography (Wikimedia Commons; licences in
    # source-photography/credits.json). Unlicensed stock-like images from the old
    # site are intentionally NOT processed (see docs/client-confirmation-register.md).
    *[(f"photography/{k}", f"source-photography/{k}.jpg", "photo", [640, 960, 1280, 1920]) for k in (
        "hv-circuit-breakers", "power-transformer-yard", "gis-420kv", "relay-panels",
        "scada-control-room", "switchyard-gantries", "aerial-breaker-bay", "transmission-sunset")],
    # SPS equipment product photographs from the original website
    ("equipment/omicron-cpc-100-cp-td1", f"{DL}/5.png", "cutout", [283]),
    ("equipment/test-panel-meters-selector-switches", f"{DL}/3.jpg", "photo", [600, 1156]),
    ("equipment/portable-test-instrument-case", f"{DL}/1.png", "cutout", [180]),
    ("equipment/portable-test-instrument-case-front", f"{DL}/2.png", "cutout", [422]),
    ("equipment/omicron-cmc-356-relay-test-set", f"{LIVE}/services/s1/1.png", "cutout", []),
    ("equipment/fluke-multimeters", f"{LIVE}/services/s1/2.png", "cutout", []),
    # Retrofit comparison (labelled original SPS image)
    ("services/relay-retrofit-before-after", f"{LIVE}/services/5.png", "photo", [800]),
    # Customer logos (original homepage slots 1-16)
    ("customers/rgia-hyderabad-gmr", f"{DL}/1-n.png", "logo", []),
    ("customers/ganpati-sugar-industries", f"{DL}/2-n.png", "logo", []),
    ("customers/blue-star", f"{DL}/3-n.png", "logo", []),
    ("customers/am-ns-india", f"{DL}/4-n.png", "logo", []),
    ("customers/nava", f"{DL}/5-n.png", "logo", []),
    ("customers/jindal-steel-power", f"{DL}/7-n.png", "logo", []),
    ("customers/nutan-ispat-power", f"{DL}/8-n.png", "logo", []),
    ("customers/sanvira", f"{DL}/9-n.png", "logo", []),
    ("customers/enmas-india", f"{DL}/10-n.png", "logo", []),
    ("customers/customer-logo-apt", f"{DL}/11-n.png", "logo", []),
    ("customers/jakson", f"{DL}/12-n.png", "logo", []),
    ("customers/amara-raja", f"{DL}/13.png", "logo", []),
    ("customers/jindal-india-thermal-power", f"{DL}/14.gif", "logo", []),
    ("customers/hindustan-unilever", "source-original/derived/15-static-frame.png", "logo", []),
    ("customers/toshiba", f"{DL}/16.gif", "logo", []),
]

COPIES = [
    # (output, source) — copied byte-for-byte
    ("customers/voltech.svg", f"{DL}/6-n.svg"),
    ("brand/favicon.ico", f"{LIVE}/common/favicon.ico"),
]

LOGO_MAX_H = 160  # 2x the largest display height


def trim(im):
    """Trim uniform white / transparent margins, keep a small breathing border."""
    rgba = im.convert("RGBA")
    white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
    flat = Image.alpha_composite(white, rgba).convert("RGB")
    diff = ImageChops.difference(flat, Image.new("RGB", flat.size, (255, 255, 255)))
    diff = diff.point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    if not box:
        return rgba
    pad = max(2, int(0.03 * max(box[2] - box[0], box[3] - box[1])))
    box = (max(0, box[0] - pad), max(0, box[1] - pad),
           min(rgba.width, box[2] + pad), min(rgba.height, box[3] + pad))
    return rgba.crop(box)


def has_alpha(im):
    if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
        return im.convert("RGBA").getextrema()[3][0] < 255
    return False


def save_variants(name, im, kind, widths):
    os.makedirs(os.path.dirname(os.path.join(OUT, name)), exist_ok=True)
    alpha = has_alpha(im)
    im = im.convert("RGBA" if alpha else "RGB")
    widths = sorted({min(w, im.width) for w in (widths or [im.width])})
    for w in widths:
        h = round(im.height * w / im.width)
        v = im if w == im.width else im.resize((w, h), Image.LANCZOS)
        v.save(os.path.join(OUT, f"{name}-{w}.webp"), "WEBP", quality=82, method=6)
    top = widths[-1]
    big = im if top == im.width else im.resize((top, round(im.height * top / im.width)), Image.LANCZOS)
    if kind == "photo" and not alpha:
        ext = "jpg"
        big.save(os.path.join(OUT, f"{name}.jpg"), "JPEG", quality=82, optimize=True, progressive=True)
    else:
        ext = "png"
        big.save(os.path.join(OUT, f"{name}.png"), "PNG", optimize=True)
    return {"width": im.width, "height": im.height, "widths": widths, "fallback": f"{name}.{ext}", "alpha": alpha}


def main():
    manifest = {}
    for name, src, kind, widths in IMAGES:
        path = src if os.path.isabs(src) else os.path.join(ROOT, src)
        im = Image.open(path)
        im.load()
        if kind == "logo":
            im = trim(im)
            if im.height > LOGO_MAX_H:
                im = im.resize((round(im.width * LOGO_MAX_H / im.height), LOGO_MAX_H), Image.LANCZOS)
        manifest[name] = save_variants(name, im, kind, widths) | {"source": os.path.relpath(path, ROOT).replace("\\", "/")}
        print(f"{name:38s} {manifest[name]['width']}x{manifest[name]['height']}")
    for out, src in COPIES:
        dst = os.path.join(OUT, out)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copyfile(src if os.path.isabs(src) else os.path.join(ROOT, src), dst)
        print(f"copied {out}")
    mpath = os.path.join(OUT, "images.json")
    json.dump(manifest, open(mpath, "w", encoding="utf-8"), indent=1, sort_keys=True)


if __name__ == "__main__":
    sys.exit(main())
