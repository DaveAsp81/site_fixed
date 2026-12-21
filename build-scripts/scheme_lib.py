"""Paint scheme helpers for build_schemes.py.

Loads the scheme and paint data, matches colours to paints the same way
assets/js/paint-tool.js does (nearest in CIELAB, same finish, neutrals only
matched to neutrals), and colours the preview Warhammer with Pillow. If the matching
rules change in paint-tool.js, change them here too, or the article and the
Paint Tool will name different pots.
"""
import json
import math

from PIL import Image

SCHEMES = json.load(open("assets/data/paint-schemes.json", encoding="utf-8"))["schemes"]
BY_ID = {s["id"]: s for s in SCHEMES}
PAINTS = json.load(open("assets/data/paints.json", encoding="utf-8"))
MAP = Image.open("assets/images/schemes/warhammer-map.webp").convert("RGB")
ZONES = [None, "primary", "secondary", "accent", "metal", "cockpit"]
METAL = (120, 126, 132)


def rgb(hexcode):
    h = hexcode.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def lab(hexcode):
    t = [v / 255 for v in rgb(hexcode)]
    t = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in t]
    x = (t[0] * 0.4124 + t[1] * 0.3576 + t[2] * 0.1805) / 0.95047
    y = t[0] * 0.2126 + t[1] * 0.7152 + t[2] * 0.0722
    z = (t[0] * 0.0193 + t[1] * 0.1192 + t[2] * 0.9505) / 1.08883
    fx, fy, fz = [v ** (1 / 3) if v > 0.008856 else 7.787 * v + 16 / 116 for v in (x, y, z)]
    return (116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz))


def chroma(hexcode):
    _, a, b = lab(hexcode)
    return math.hypot(a, b)


def nearest(range_key, colour):
    """Name of the closest paint in a range, as nearest() in paint-tool.js."""
    finish = "metallic" if colour.get("finish") == "metallic" else "matt"
    pool = [p for p in PAINTS["ranges"][range_key]["paints"] if p["finish"] == finish]
    if chroma(colour["hex"]) < 6:
        neutral = [p for p in pool if chroma(p["hex"]) < 4]
        if len(neutral) >= 3:
            pool = neutral
    target = lab(colour["hex"])
    return min(pool, key=lambda p: math.dist(target, lab(p["hex"])))["name"]


def draw_mech(scheme, height):
    """The preview Warhammer in a scheme's colours, on a transparent background.

    MAP packs three pictures into one: red is the shading and line work, green
    is which colour goes where (index in ZONES times 40), blue is the outline.
    recolour() in paint-tool.js does the same sums.
    """
    shade, zones, alpha = MAP.split()
    colours = {c["role"]: rgb(c["hex"]) for c in scheme["colours"]}
    colours["metal"] = METAL
    out = Image.new("RGB", MAP.size)
    for i, zone in enumerate(ZONES):
        if not zone:
            continue
        floor = 0.55 if zone == "cockpit" else 0
        bands = []
        for v in colours[zone]:
            table = [min(255, round(v * max(x / 255, floor) + 25.5 * (x / 255) ** 3)) for x in range(256)]
            bands.append(shade.point(table))
        out.paste(Image.merge("RGB", bands), mask=zones.point([255 if x == i * 40 else 0 for x in range(256)]))
    out.putalpha(alpha)
    return out.resize((round(out.width * height / out.height), height), Image.LANCZOS)


def plate(w, h, top=(126, 136, 146), bottom=(62, 69, 76)):
    """Mid-grey backdrop, so black schemes and white schemes both stand out."""
    strip = Image.new("RGB", (1, h))
    for y in range(h):
        t = y / max(1, h - 1)
        strip.putpixel((0, y), tuple(round(a + (b - a) * t) for a, b in zip(top, bottom)))
    return strip.resize((w, h))
