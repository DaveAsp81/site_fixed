#!/usr/bin/env python3
"""Build the artwork for the Famous Units pages.

For each unit in UNITS this draws a "colour plate": the unit's paint scheme
as angled stripes on the site's dark background, with the white-line
schematic of one of its signature 'Mechs over the top. No unit insignia is
drawn (those are trademarks); the colours come from
assets/data/paint-schemes.json, the same data the Paint Tool uses, so the
plate always matches the scheme the page links to.

Writes, per unit:
  assets/images/units/<slug>-480.webp, -800.webp, -1280.webp   (hero + card)
  assets/images/og/units/<slug>.jpg                             (1200x630 share card)
and one share card for the index, assets/images/og/units/index.jpg.

Run from the repository root after adding a unit or changing its scheme:

    python build-scripts/build_unit_art.py
"""
import json
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
BOLD = os.path.join(HERE, "fonts", "Rajdhani-Bold.ttf")
SEMI = os.path.join(HERE, "fonts", "Rajdhani-SemiBold.ttf")
BG = (12, 12, 12)
ORANGE = (255, 140, 0)
TEXT = (230, 230, 230)
MUTED = (160, 160, 160)

# slug -> (display name, paint scheme id, schematic used for the plate)
UNITS = {
    "wolfs-dragoons": ("Wolf's Dragoons", "wolfs-dragoons", "marauder"),
    "kell-hounds": ("Kell Hounds", "kell-hounds", "archer"),
    "northwind-highlanders": ("Northwind Highlanders", "northwind-highlanders", "highlander"),
    "eridani-light-horse": ("Eridani Light Horse", "eridani-light-horse", "phoenix-hawk"),
}


def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def schemes():
    data = json.load(open("assets/data/paint-schemes.json", encoding="utf-8"))
    return {s["id"]: s for s in data["schemes"]}


def colours(scheme):
    by = {c["role"]: hexrgb(c["hex"]) for c in scheme["colours"]}
    return by["primary"], by["secondary"], by["accent"]


def line_art(mech, height):
    """The schematic as light line art on transparent, scaled to height."""
    src = Image.open("assets/images/%s-schematic.png" % mech).convert("LA")
    lum, alpha = src.split()
    if src.mode == "LA" and alpha.getextrema() == (255, 255):
        # opaque dark-on-light or light-on-dark sheet: use luminance as alpha
        alpha = lum if lum.getpixel((0, 0)) < 128 else lum.point(lambda v: 255 - v)
    art = Image.new("RGBA", src.size, (236, 236, 236, 0))
    art.putalpha(alpha)
    bbox = art.getbbox()
    if bbox:
        art = art.crop(bbox)
    w = round(art.width * height / art.height)
    return art.resize((w, height), Image.LANCZOS)


def plate(w, h, scheme, mech, art_h_frac=0.88, art_x_frac=0.70, stripe_x=0.04, stripe_w=1.0, slant_f=1.0):
    pri, sec, acc = colours(scheme)
    im = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(im)
    # faint grid, like a spec sheet
    step = max(24, w // 40)
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=(20, 20, 20))
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=(20, 20, 20))
    # three angled stripes: primary (wide), secondary, accent (thin)
    slant = h * 0.45 * slant_f
    x0 = w * stripe_x
    for colour, width in ((pri, w * 0.17 * stripe_w), (sec, w * 0.065 * stripe_w), (acc, w * 0.028 * stripe_w)):
        # a light edge keeps black and near-black stripes visible on the dark ground
        d.polygon([(x0 + slant, 0), (x0 + slant + width, 0), (x0 + width, h), (x0, h)],
                  fill=colour, outline=(90, 90, 90), width=max(1, h // 300))
        x0 += width + w * 0.012 * stripe_w
    # thin frame
    d.rectangle([0, 0, w - 1, h - 1], outline=(40, 40, 40))
    # schematic with a soft dark halo so it reads over any stripe colour
    art = line_art(mech, int(h * art_h_frac))
    ax = int(w * art_x_frac - art.width / 2)
    ay = int((h - art.height) / 2)
    halo = Image.new("RGBA", im.size, (0, 0, 0, 0))
    a = art.split()[3].point(lambda v: min(255, v * 3))
    shadow = Image.new("RGBA", art.size, (0, 0, 0, 255))
    shadow.putalpha(a)
    halo.paste(shadow, (ax, ay), shadow)
    halo = halo.filter(ImageFilter.GaussianBlur(max(4, h // 90)))
    im = Image.alpha_composite(im.convert("RGBA"), halo)
    im.alpha_composite(art, (ax, ay))
    return im.convert("RGB")


def og_card(name, scheme, mech, sub):
    im = Image.new("RGB", (1200, 630), BG)
    im.paste(plate(620, 630, scheme, mech, art_h_frac=0.84, art_x_frac=0.73, stripe_x=0.0, stripe_w=1.0, slant_f=0.3), (580, 0))
    d = ImageDraw.Draw(im)
    d.text((60, 70), "FAMOUS UNITS", font=ImageFont.truetype(BOLD, 34), fill=ORANGE)
    size = 96
    while size > 64 and d.textlength(name, font=ImageFont.truetype(BOLD, size)) > 500:
        size -= 4
    f = ImageFont.truetype(BOLD, size)
    lines, line = [], ""
    for word in name.split():
        trial = (line + " " + word).strip()
        if d.textlength(trial, font=f) <= 500:
            line = trial
        else:
            lines.append(line)
            line = word
    lines.append(line)
    y = 140
    for ln in lines:
        d.text((60, y), ln, font=f, fill=TEXT)
        y += int(f.size * 1.0)
    fs = ImageFont.truetype(SEMI, 34)
    y += 24
    for ln in sub:
        d.text((60, y), ln, font=fs, fill=MUTED)
        y += 44
    d.text((60, 560), "battletechhq.com", font=ImageFont.truetype(SEMI, 30), fill=ORANGE)
    return im


def main():
    s = schemes()
    os.makedirs("assets/images/units", exist_ok=True)
    os.makedirs("assets/images/og/units", exist_ok=True)
    for slug, (name, sid, mech) in UNITS.items():
        big = plate(1600, 900, s[sid], mech)
        for width in (480, 800, 1280):
            big.resize((width, round(width * 900 / 1600)), Image.LANCZOS).save(
                "assets/images/units/%s-%d.webp" % (slug, width), "WEBP", quality=82, method=6)
        og_card(name, s[sid], mech, ["Lore, a ready-made lance", "and the paint scheme"]).save(
            "assets/images/og/units/%s.jpg" % slug, "JPEG", quality=85, optimize=True, progressive=True)
        print("units/%s" % slug)
    # index card: the four schemes side by side, no schematic
    im = Image.new("RGB", (1200, 630), BG)
    d = ImageDraw.Draw(im)
    n = len(UNITS)
    for i, (slug, (name, sid, mech)) in enumerate(UNITS.items()):
        pri, sec, acc = colours(s[sid])
        x = 640 + i * (560 // n)
        bw = 560 // n - 10
        d.rectangle([x, 0, x + bw, 630], fill=pri, outline=(90, 90, 90), width=2)
        d.rectangle([x, 380, x + bw, 470], fill=sec)
        d.rectangle([x, 470, x + bw, 500], fill=acc)
    d.text((60, 70), "FAMOUS UNITS", font=ImageFont.truetype(BOLD, 34), fill=ORANGE)
    f = ImageFont.truetype(BOLD, 84)
    d.text((60, 140), "Mercenary", font=f, fill=TEXT)
    d.text((60, 225), "legends", font=f, fill=TEXT)
    fs = ImageFont.truetype(SEMI, 34)
    for j, ln in enumerate(["History, a ready-made lance", "and the paint scheme for each"]):
        d.text((60, 350 + j * 44), ln, font=fs, fill=MUTED)
    d.text((60, 560), "battletechhq.com", font=ImageFont.truetype(SEMI, 30), fill=ORANGE)
    im.save("assets/images/og/units/index.jpg", "JPEG", quality=85, optimize=True, progressive=True)
    print("units/index")


if __name__ == "__main__":
    main()
