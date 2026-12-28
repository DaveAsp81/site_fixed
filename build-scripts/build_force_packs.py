#!/usr/bin/env python3
"""Fill in the ForcePack pages from force-packs.json and mechs.json.

    python build-scripts/build_force_packs.py          # tables and lookup
    python build-scripts/build_force_packs.py --art    # also redraw the pictures

force-packs.html
    <!-- fp:lookup -->   the A to Z "which box has this 'Mech?" table that
                         assets/js/force-packs.js searches
    <!-- fp:list -->     every pack and what is in it, by range

articles/<page>.html, for each pack in PAGES
    <!-- fp:box -->      the 'Mechs in the box, both sides of each card, with
                         the verdict from the 'Mech's own guide if it has one
    <!-- fp:<key> -->    one ready-made force: stats, totals, Lance Builder link

Only the text between a marker and its <!-- /fp:... --> is written; the prose
around it is edited by hand. Stats come from mechs.json and verdicts from the
guides, so re-run this after changing either, or after adding a guide.

--art draws assets/images/packs/<page>-{480,800,1280}.webp and the share card
assets/images/og/packs/<page>.jpg from the line art in
assets/images/packs/mechs/.
"""
import base64
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_finder_data import BOXES, GUIDES, NAME_TO_DB  # noqa: E402

INDEX = "force-packs.html"

GROUPS = [
    ("Inner Sphere", "inner-sphere", "Inner Sphere Lances"),
    ("Clan", "clan", "Clan Stars"),
    ("Mercenary", "mercenary", "Mercenary Units"),
    ("House", "house", "Great Houses"),
    ("Star League", "star-league", "Star League"),
    ("ComStar", "comstar", "ComStar"),
    ("Special", "special", "Legendary MechWarriors and Specials"),
    ("Battlefield Support", "vehicles", "Vehicles"),
]
STATUS = {"retired": "Retired", "unclear": "May be retired", "limited": "Limited run",
          "new": "New", "soon": "Not out yet"}
RETIRED_BOXES = {"agoac", "clan", "beginner", "beginner22"}
VEHICLE_GUIDES = {"Demolisher": "demolisher", "Schrek PPC Carrier": "schrek", "Pegasus": "pegasus",
                  "Manticore": "manticore", "SRM Carrier": "srm-carrier", "Hetzer": "hetzer",
                  "Bulldog": "bulldog", "Vedette": "vedette", "LRM Carrier": "lrm-carrier",
                  "Warrior H-7": "warrior", "Ontos": "ontos"}
# Other names people search for, where mechs.json does not already supply one.
ALSO = {"Mongrel": "Grendel", "Bane": "Kraken", "Black Python": "Viper",
        "Loki Mk II": "Hellbringer Mk II", "Savage Wolf": "Mad Cat Mk IV",
        "Daishi Prometheus": "Dire Wolf Prometheus"}

# page -> (pack name, [(marker, force name, [(name on the box, variant)])])
PAGES = {
    "inner-sphere-command-lance": ("Inner Sphere Command Lance", [
        ("early", "Command Lance (3025)", [("Marauder", "MAD-3R"), ("Archer", "ARC-2R"), ("Valkyrie", "VLK-QA"), ("Stinger", "STG-3R")]),
        ("late", "Command Lance (3050)", [("Marauder", "MAD-5D"), ("Archer", "ARC-5S"), ("Valkyrie", "VLK-QD"), ("Stinger", "STG-5M")])]),
    "inner-sphere-battle-lance": ("Inner Sphere Battle Lance", [
        ("early", "Battle Lance (3025)", [("Warhammer", "WHM-6R"), ("Rifleman", "RFL-3N"), ("Phoenix Hawk", "PXH-1"), ("Wasp", "WSP-1A")]),
        ("late", "Battle Lance (3050)", [("Warhammer", "WHM-7M"), ("Rifleman", "RFL-5D"), ("Phoenix Hawk", "PXH-3K"), ("Wasp", "WSP-1S")])]),
    "inner-sphere-direct-fire-lance": ("Inner Sphere Direct Fire Lance", [
        ("early", "Direct Fire Lance (3025)", [("Atlas", "AS7-D"), ("Marauder II", "MAD-4A"), ("Orion", "ON1-K"), ("Crusader", "CRD-3R")]),
        ("late", "Direct Fire Lance (3050)", [("Atlas", "AS7-K"), ("Marauder II", "MAD-5A"), ("Orion", "ON1-M"), ("Crusader", "CRD-4D")])]),
    "inner-sphere-urban-lance": ("Inner Sphere Urban Lance", [
        ("early", "Urban Lance (3025)", [("Victor", "VTR-9B"), ("Enforcer", "ENF-4R"), ("Hunchback", "HBK-4G"), ("Raven", "RVN-1X")]),
        ("late", "Urban Lance (3050)", [("Victor", "VTR-9D"), ("Enforcer", "ENF-5D"), ("Hunchback", "HBK-5M"), ("Raven", "RVN-3X")])]),
    "clan-command-star": ("Clan Command Star", [
        ("early", "Command Star (Prime)", [("Dire Wolf", "Prime"), ("Summoner", "Prime"), ("Stormcrow", "Prime"), ("Shadow Cat", "Prime"), ("Mist Lynx", "Prime")]),
        ("late", "Command Star (A)", [("Dire Wolf", "A"), ("Summoner", "A"), ("Stormcrow", "A"), ("Shadow Cat", "A"), ("Mist Lynx", "A")])]),
    "wolfs-dragoons-assault-star": ("Wolf's Dragoons Assault Star", [
        ("early", "Dragoons Assault Star (3052)", [("Annihilator", "ANH-2A"), ("Timber Wolf", "Prime"), ("Archer", "ARC-2W"), ("Rifleman", "RFL-3N"), ("Blackjack", "BJ-2")]),
        ("late", "Dragoons Assault Star (3142)", [("Annihilator", "ANH-5W"), ("Timber Wolf", "T"), ("Archer", "C 2"), ("Rifleman", "C 3"), ("Blackjack", "C")])]),
}


def esc(s):
    return html.escape(str(s), quote=True)


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("'", "")).strip("-")


class Site:
    def __init__(self):
        self.cat = json.load(open("force-packs.json", encoding="utf-8"))
        self.packs = self.cat["packs"]
        self.db = {m["chassis"]: m for m in json.load(open("mechs.json", encoding="utf-8"))}
        self.guides = {db: s for s, db in GUIDES.items() if os.path.exists(s + ".html")}
        self.verdicts = {}

    def chassis(self, name):
        return self.db.get(NAME_TO_DB.get(name, name))

    def guide(self, name, vehicle=False):
        if vehicle:
            return VEHICLE_GUIDES.get(name)
        return self.guides.get(NAME_TO_DB.get(name, name))

    def variant(self, name, var):
        m = self.chassis(name)
        for v in m["variants"]:
            if v["name"] == var:
                return m, v
        raise SystemExit("no %s %s in mechs.json" % (name, var))

    def verdict(self, name, var):
        """The tier the 'Mech's own guide gives this variant, or None."""
        g = self.guide(name)
        if not g:
            return None
        if g not in self.verdicts:
            src = open(g + ".html", encoding="utf-8").read()
            found = {}
            for row in re.findall(r"<tr\b.*?</tr>", src, re.S):
                cells = [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", c))).strip()
                         for c in re.findall(r"<td\b.*?</td>", row, re.S)]
                tier = next((t for c in cells for t in ("Worth it", "Solid", "Situational", "Trap")
                             if c == t or c.startswith(t + " ")), None)
                if cells and tier:
                    found.setdefault(cells[0], tier)
            self.verdicts[g] = found
        return self.verdicts[g].get(var)


def link(text, href):
    return '<a href="%s">%s</a>' % (esc(href), esc(text)) if href else esc(text)


def chip(status):
    return ' <span class="fp-chip fp-%s">%s</span>' % (status, STATUS[status]) if status else ""


# ── pack pages ─────────────────────────────────────────────────────────

def box_table(site, pack):
    out = ['<div class="table-wrap"><table class="comparison-table fp-box">',
           "<thead><tr><th>'Mech</th><th>Card side</th><th>Our verdict</th><th>Role</th><th>BV</th><th>PV</th><th>Tons</th></tr></thead>",
           "<tbody>"]
    for name in pack["mechs"]:
        sides = [re.sub(r"^%s (?=C\b)" % re.escape(name), "", s.strip()) for s in pack["cards"][name].split(" / ")]
        g = site.guide(name)
        for i, side in enumerate(sides):
            m, v = site.variant(name, side)
            tier = site.verdict(name, side)
            head = '<td rowspan="%d"><strong>%s</strong></td>' % (len(sides), link(name, g and "/" + g)) if i == 0 else ""
            tail = '<td rowspan="%d">%d</td>' % (len(sides), m["tons"]) if i == 0 else ""
            out.append('<tr>%s<td class="fp-code">%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td>%s</tr>' % (
                head, esc(side),
                '<span class="fp-tier fp-tier-%s">%s</span>' % (slug(tier), tier) if tier else "No guide yet",
                esc(v["role"]), format(v["bv"], ","), v["pv"], tail))
    out += ["</tbody>", "</table></div>"]
    return "\n".join(out)


def force_table(site, title, units):
    ids, rows, tons, bv, pv = [], [], 0, 0, 0
    for name, var in units:
        m, v = site.variant(name, var)
        w, r, j = re.match(r"Walk (\d+) / Run (\d+) / Jump (\d+)", v["movement"]).groups()
        ids.append(v["id"])
        tons, bv, pv = tons + m["tons"], bv + v["bv"], pv + v["pv"]
        g = site.guide(name)
        rows.append("<tr><td>%s</td><td class=\"fp-code\">%s</td><td>%d</td><td>%s/%s/%s</td><td class=\"fp-weapons\">%s</td><td>%s</td><td>%d</td></tr>" % (
            link(name, g and "/" + g), esc(var), m["tons"], w, r, j,
            esc(", ".join(x.replace("1x ", "") for x in v["weapons"])), format(v["bv"], ","), v["pv"]))
    kind = "Star" if len(units) == 5 else "Lance"
    q = base64.urlsafe_b64encode(json.dumps([{"n": title, "t": kind, "u": ids}], separators=(",", ":")).encode()).decode().rstrip("=")
    return "\n".join([
        '<div class="table-wrap"><table class="comparison-table">',
        "<thead><tr><th>'Mech</th><th>Variant</th><th>Tons</th><th>Move (W/R/J)</th><th>Weapons</th><th>BV</th><th>PV</th></tr></thead>",
        "<tbody>"] + rows + [
        "<tr><td><strong>Total</strong></td><td></td><td><strong>%d</strong></td><td></td><td></td><td><strong>%s</strong></td><td><strong>%d</strong></td></tr>" % (tons, format(bv, ","), pv),
        "</tbody></table></div>",
        '<p><a class="unit-cta" href="/lance-builder?force=%s">Load this %s in the Lance Builder</a></p>' % (q, kind.lower())])


# ── index page ─────────────────────────────────────────────────────────

def pack_href(p):
    return "/articles/" + p["page"] if p.get("page") else "#" + slug(p["name"])


def lookup(site):
    """display name -> {"alt", "guide", "in": [html]}; in-print boxes first."""
    rows = {}
    rank = {None: 0, "new": 1, "limited": 2, "unclear": 3, "soon": 4, "retired": 5}

    def add(name, label, href, status, vehicle=False):
        key = (name, vehicle)
        if key not in rows:
            dbname = NAME_TO_DB.get(name, name)
            alt = ALSO.get(name) or (dbname if dbname != name else "")
            rows[key] = {"n": name, "alt": alt, "g": site.guide(name, vehicle), "in": []}
        rows[key]["in"].append((rank[status], len(rows[key]["in"]), link(label, href) + chip(status)))

    for b in BOXES:
        for m in b["mechs"]:
            m = {"Grendel": "Mongrel"}.get(m, m)
            add(m, b["name"], None, "retired" if b["id"] in RETIRED_BOXES else None)
    for b in site.cat["boxes"]:
        for m in b["mechs"]:
            add(m, b["name"], None, None)
    for p in site.packs:
        for m in p["mechs"]:
            add(m, p["name"], pack_href(p), p.get("status"), p.get("kind") == "vehicle")
    return [rows[k] for k in sorted(rows, key=lambda k: k[0].lower())]


def lookup_html(site):
    rows = lookup(site)
    out = ['<table class="comparison-table" id="fp-az">',
           "<thead><tr><th>'Mech or vehicle</th><th>Comes in</th></tr></thead>", "<tbody>"]
    for r in rows:
        alt = ' <small>(%s)</small>' % esc(r["alt"]) if r["alt"] else ""
        guide = ' <a class="fp-guide" href="/%s">Guide</a>' % r["g"] if r["g"] else ""
        out.append('<tr data-n="%s" data-alt="%s"><td><strong>%s</strong>%s%s</td><td><ul>%s</ul></td></tr>' % (
            esc(r["n"]), esc(r["alt"]), esc(r["n"]), alt, guide,
            "".join("<li>%s</li>" % h for _, _, h in sorted(r["in"]))))
    out += ["</tbody>", "</table>"]
    return "\n".join(out)


def list_html(site):
    out = []
    for fac, gid, title in GROUPS:
        packs = [p for p in site.packs if p["faction"] == fac]
        assert packs, fac
        out.append('<h3 class="fp-group" id="%s">%s</h3>' % (gid, esc(title)))
        out.append('<div class="fp-grid">')
        for p in packs:
            veh = p.get("kind") == "vehicle"
            meta = " &middot; ".join(esc(x) for x in (p.get("code"), p.get("year")) if x)
            items = []
            for m in p["mechs"]:
                g = site.guide(m, veh)
                card = p.get("cards", {}).get(m)
                items.append("<li><span>%s</span>%s</li>" % (
                    link(m, g and "/" + g), "<small>%s</small>" % esc(card) if card else ""))
            out.append('<div class="fp-item" id="%s"><h4>%s%s</h4>%s<ul>%s</ul>%s%s</div>' % (
                slug(p["name"]), esc(p["name"]), chip(p.get("status")),
                '<p class="fp-meta">%s</p>' % meta if meta else "", "".join(items),
                '<p class="fp-note">%s</p>' % esc(p["note"]) if p.get("note") else "",
                '<a class="read-more" href="/articles/%s">Is it worth buying? &rarr;</a>' % p["page"] if p.get("page") else ""))
        out.append("</div>")
    unknown = {p["faction"] for p in site.packs} - {g[0] for g in GROUPS}
    assert not unknown, unknown
    return "\n".join(out)


def fill(path, blocks):
    src = original = open(path, encoding="utf-8").read()
    for key, body in blocks.items():
        pat = re.compile(r"(<!-- fp:%s -->).*?(<!-- /fp:%s -->)" % (key, key), re.S)
        if len(pat.findall(src)) != 1:
            raise SystemExit("%s needs exactly one fp:%s block" % (path, key))
        src = pat.sub(lambda m: m.group(1) + "\n" + body + "\n" + m.group(2), src)
    if src != original:
        open(path, "w", encoding="utf-8").write(src)
    print("%-52s %s" % (path, "updated" if src != original else "no change"))


# ── pictures ───────────────────────────────────────────────────────────

def art(site):
    from PIL import Image, ImageDraw, ImageFont
    fonts = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")
    bold, semi = (os.path.join(fonts, "Rajdhani-%s.ttf" % n) for n in ("Bold", "SemiBold"))
    BG, ORANGE = (12, 12, 12), (255, 140, 0)

    def lineup(w, h, names):
        """The pack side by side on one ground line, sized loosely by tonnage."""
        im = Image.new("RGB", (w, h), BG)
        d = ImageDraw.Draw(im)
        step = max(20, w // 40)
        for x in range(0, w, step):
            d.line([(x, 0), (x, h)], fill=(20, 20, 20))
        for y in range(0, h, step):
            d.line([(0, y), (w, y)], fill=(20, 20, 20))
        figs = []
        for n in names:
            f = Image.open("assets/images/packs/mechs/%s.webp" % slug(n)).convert("RGBA")
            figs.append((f, 0.62 + 0.38 * site.chassis(n)["tons"] / 100))
        gap = w * 0.02
        wide = sum(f.width / f.height * s for f, s in figs)
        unit = min(h * 0.86, (w * 0.95 - gap * (len(figs) - 1)) / wide)
        x = (w - unit * wide - gap * (len(figs) - 1)) / 2
        ground = (h + unit * max(s for _, s in figs)) / 2
        d.line([(0, ground), (w, ground)], fill=ORANGE, width=max(2, h // 200))
        for f, s in figs:
            fh = unit * s
            fw = fh * f.width / f.height
            f = f.resize((round(fw), round(fh)), Image.LANCZOS)
            im.paste(f, (round(x), round(ground - fh)), f)
            x += fw + gap
        return im

    def share(title, sub, names):
        im = Image.new("RGB", (1200, 630), BG)
        im.paste(lineup(1200, 400, names), (0, 230))
        d = ImageDraw.Draw(im)
        d.text((50, 34), "FORCE PACKS", font=ImageFont.truetype(bold, 32), fill=ORANGE)
        size = 80
        while d.textlength(title, font=ImageFont.truetype(bold, size)) > 1100:
            size -= 2
        d.text((50, 72), title, font=ImageFont.truetype(bold, size), fill=(230, 230, 230))
        d.text((50, 168), sub, font=ImageFont.truetype(semi, 34), fill=(160, 160, 160))
        site_name = "battletechhq.com"
        f = ImageFont.truetype(semi, 28)
        d.text((1150 - d.textlength(site_name, font=f), 38), site_name, font=f, fill=ORANGE)
        return im

    os.makedirs("assets/images/og/packs", exist_ok=True)
    jpg = dict(quality=85, optimize=True, progressive=True)
    for page, (pack_name, forces) in PAGES.items():
        names = [n for n, _ in forces[0][2]]
        big = lineup(1280, 560, names)
        for width in (480, 800, 1280):
            big.resize((width, width * 560 // 1280), Image.LANCZOS).save(
                "assets/images/packs/%s-%d.webp" % (page, width), quality=82, method=6)
        share(pack_name, "What's in the box, and is it worth buying?", names).save(
            "assets/images/og/packs/%s.jpg" % page, **jpg)
    share("Which box has your 'Mech?", "Every ForcePack, what's in it, and what's still in print",
          ["Atlas", "Timber Wolf", "Warhammer", "Stormcrow", "Stinger"]).save(
        "assets/images/og/packs/index.jpg", **jpg)


def main():
    site = Site()
    if "--art" in sys.argv:
        art(site)
    by_name = {p["name"]: p for p in site.packs}
    assert {p["page"] for p in site.packs if p.get("page")} == set(PAGES)
    fill(INDEX, {"lookup": lookup_html(site), "list": list_html(site)})
    for page, (pack_name, forces) in PAGES.items():
        blocks = {"box": box_table(site, by_name[pack_name])}
        blocks.update({k: force_table(site, t, u) for k, t, u in forces})
        fill("articles/%s.html" % page, blocks)


if __name__ == "__main__":
    main()
