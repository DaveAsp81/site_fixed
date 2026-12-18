#!/usr/bin/env python3
"""Build 1200x630 social share cards for the mech guide pages.

For every <mech>.html in the repo root that has a <mech>-schematic.png (or
.webp) in assets/images, writes assets/images/og/<mech>.jpg: the mech name
and the page's og:title subtitle on the left, the white-line schematic on the
right, on the site's dark background. The page's og:image / twitter:image
tags point at it.

Run from the repository root after adding a mech page:

    python build-scripts/build_og_cards.py

Fonts are Rajdhani (SIL Open Font License, see build-scripts/fonts/OFL.txt).
"""
import glob
import html
import os
import re
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (10, 10, 10)
ORANGE = (255, 140, 0)
TEXT = (224, 224, 224)
MUTED = (153, 153, 153)
HERE = os.path.dirname(os.path.abspath(__file__))
BOLD = os.path.join(HERE, "fonts", "Rajdhani-Bold.ttf")
SEMI = os.path.join(HERE, "fonts", "Rajdhani-SemiBold.ttf")
OUT = "assets/images/og"


def fit(draw, text, font_path, max_w, start, minimum):
    size = start
    while size > minimum:
        f = ImageFont.truetype(font_path, size)
        if draw.textlength(text, font=f) <= max_w:
            return f
        size -= 4
    return ImageFont.truetype(font_path, minimum)


def wrap(draw, text, font, max_w):
    lines, line = [], ""
    for word in text.split():
        trial = (line + " " + word).strip()
        if draw.textlength(trial, font=font) <= max_w:
            line = trial
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def card(slug, title, label="MECH GUIDE"):
    name, _, sub = title.partition(":")
    alias = re.search(r"\(([^)]+)\)", name)
    name = re.sub(r"\s*\([^)]*\)", "", name).strip()
    sub = sub.strip()

    im = Image.new("RGB", (W, H), BG)
    # faint radial glow behind the schematic
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse((700, 40, 1220, 600), fill=38)
    from PIL import ImageFilter
    glow = glow.filter(ImageFilter.GaussianBlur(90))
    im.paste(Image.new("RGB", (W, H), (60, 32, 0)), (0, 0), glow)

    src = "assets/images/%s-schematic.png" % slug
    if not os.path.exists(src):
        src = "assets/images/%s-schematic.webp" % slug
    sch = Image.open(src).convert("RGBA")
    box_w, box_h = 430, 550
    scale = min(box_w / sch.width, box_h / sch.height)
    sch = sch.resize((round(sch.width * scale), round(sch.height * scale)), Image.LANCZOS)
    x = 960 - sch.width // 2
    y = (H - sch.height) // 2
    im.paste(sch, (x, y), sch)

    d = ImageDraw.Draw(im)
    d.rectangle((64, 150, 72, 480), fill=ORANGE)
    left, max_w = 104, 600
    d.text((left, 150), label, font=ImageFont.truetype(SEMI, 30), fill=ORANGE)
    nf = fit(d, name.upper(), BOLD, max_w, 128, 64)
    d.text((left, 182), name.upper(), font=nf, fill=TEXT)
    y = 182 + nf.size + 6
    if alias:
        af = ImageFont.truetype(SEMI, 36)
        d.text((left, y), alias.group(1).upper(), font=af, fill=MUTED)
        y += 48
    sf = ImageFont.truetype(SEMI, 40)
    # break before "and How to Play It" rather than leaving a one-word widow
    head, sep, tail = sub.partition(" and ")
    lines = ([head, "and " + tail] if sep else [sub])
    lines = [l for part in lines for l in wrap(d, part, sf, max_w)]
    for line in lines[:3]:
        d.text((left, y + 8), line, font=sf, fill=TEXT)
        y += 46
    d.text((left, 540), "BATTLETECH HQ", font=ImageFont.truetype(BOLD, 34), fill=ORANGE)
    d.text((left + 232, 546), "battletechhq.com", font=ImageFont.truetype(SEMI, 28), fill=MUTED)

    os.makedirs(OUT, exist_ok=True)
    dst = os.path.join(OUT, slug + ".jpg")
    im.save(dst, "JPEG", quality=86, optimize=True, progressive=True)
    return dst


def main():
    n = 0
    for page in sorted(glob.glob("*.html")):
        slug = page[:-5]
        if not glob.glob("assets/images/%s-schematic.*" % slug):
            continue
        s = open(page, encoding="utf-8").read()
        m = re.search(r'<meta property="og:title" content="([^"]*)"', s)
        if not m:
            continue
        dst = card(slug, html.unescape(m.group(1)),
                   "VEHICLE GUIDE" if "vehicle-hero" in s else "MECH GUIDE")
        print("  %-36s %4.0f KB" % (dst, os.path.getsize(dst) / 1024))
        n += 1
    print("\n%d cards written" % n)


if __name__ == "__main__":
    main()
