#!/usr/bin/env python3
"""Build the paint scheme pictures and tables.

For every scheme that articles/faction-color-schemes.html shows, this writes
assets/images/schemes/<id>.webp (the Warhammer in that scheme) and
rewrites the matching block in the article: picture, colours with hex codes,
the nearest paint in each range, and a link that opens the scheme in the
Paint Tool. Also builds the article's share card.

A block is any <div class="scheme" data-scheme="ID">...</div><!-- /scheme -->
in the article. To add a faction: add it to assets/data/paint-schemes.json,
put an empty block where it should go, and run from the repository root:

    python build-scripts/build_schemes.py
"""
import hashlib
import html
import os
import re

from PIL import Image, ImageDraw, ImageFont

from scheme_lib import BY_ID, PAINTS, draw_mech, nearest, plate

ARTICLE = "articles/faction-color-schemes.html"
OUT = "assets/images/schemes"
CARD = "assets/images/og/faction-color-schemes.jpg"
CARD_SCHEMES = ["house-kurita", "house-davion", "jade-falcon"]
FONTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")
W, H = 640, 640


def picture(scheme):
    im = plate(W, H)
    mech = draw_mech(scheme, H - 50)
    im.paste(mech, ((W - mech.width) // 2, 25), mech)
    im.save("%s/%s.webp" % (OUT, scheme["id"]), "WEBP", quality=88, method=6)


def version(sid):
    """Images are cached for a year, so the address has to change when they do."""
    with open("%s/%s.webp" % (OUT, sid), "rb") as f:
        return hashlib.md5(f.read()).hexdigest()[:8]


def block(scheme):
    e = html.escape
    armour = [c for c in scheme["colours"] if c["role"] != "cockpit"]
    names = [c["label"].lower() for c in armour]
    alt = "%s paint scheme on a BattleTech Warhammer: %s, %s and %s" % (scheme["unit"], *names)
    ranges = list(PAINTS["ranges"])
    head = "".join('<th scope="col">%s</th>' % e(PAINTS["ranges"][r]["label"]) for r in ranges)
    rows = ""
    for c in scheme["colours"]:
        cells = "".join('<td data-label="%s">%s</td>' % (e(PAINTS["ranges"][r]["label"]), e(nearest(r, c)))
                        for r in ranges)
        rows += ('\n            <tr><th scope="row"><span class="scheme-chip" style="background:%s"></span>'
                 '<span>%s <code>%s</code></span></th>%s</tr>'
                 % (c["hex"], e(c["label"]), c["hex"].upper(), cells))
    return """<div class="scheme" data-scheme="%s">
    <img src="../assets/images/schemes/%s.webp?v=%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">
    <div class="scheme-info">
        <table class="scheme-table">
            <thead><tr><th scope="col">Colour</th>%s</tr></thead>
            <tbody>%s
            </tbody>
        </table>
        <a class="scheme-open" href="/paint-tool?scheme=%s">Open %s in the Paint Tool &rarr;</a>
    </div>
</div><!-- /scheme -->""" % (scheme["id"], scheme["id"], version(scheme["id"]), W, H, e(alt, quote=True), head, rows,
                             scheme["id"], e(scheme["unit"]))


def share_card():
    im = plate(1200, 630, (112, 122, 132), (38, 43, 48))
    for i, sid in enumerate(CARD_SCHEMES):
        mech = draw_mech(BY_ID[sid], 400)
        im.paste(mech, (205 + i * 395 - mech.width // 2, 212), mech)
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 1200, 178), fill=(10, 10, 10))
    d.rectangle((0, 178, 1200, 184), fill=(255, 140, 0))
    bold = os.path.join(FONTS, "Rajdhani-Bold.ttf")
    semi = os.path.join(FONTS, "Rajdhani-SemiBold.ttf")
    d.text((48, 18), "BATTLETECH PAINT SCHEMES", font=ImageFont.truetype(bold, 84), fill=(224, 224, 224))
    d.text((50, 112), "Houses, Clans and mercenaries, matched to real paints",
           font=ImageFont.truetype(semi, 38), fill=(255, 140, 0))
    im.save(CARD, "JPEG", quality=86, optimize=True, progressive=True)


def main():
    os.makedirs(OUT, exist_ok=True)
    src = open(ARTICLE, encoding="utf-8").read()
    used = []

    def swap(m):
        scheme = BY_ID[m.group(1)]
        used.append(scheme["id"])
        picture(scheme)
        return block(scheme)

    src = re.sub(r'<div class="scheme" data-scheme="([^"]+)">.*?</div><!-- /scheme -->', swap, src, flags=re.S)
    open(ARTICLE, "w", encoding="utf-8").write(src)
    share_card()
    print("%d schemes built" % len(used))


if __name__ == "__main__":
    main()
