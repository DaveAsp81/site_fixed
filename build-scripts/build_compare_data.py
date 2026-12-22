#!/usr/bin/env python3
"""Build assets/data/compare.json for the Mech Compare tool (/compare).

mechs.json is 13 MB, most of it lore text. Loading that on a phone just to put
three variants side by side would be slow and expensive, so this writes a slim
copy holding only what the compare page shows: Battle Value, Point Value,
movement, heat sinks, weapons, Alpha Strike values, plus two things mechs.json
does not have:

  * the guide verdict (Worth it / Solid / Situational / Trap) for every
    variant that has a chassis guide, read from that guide's variant table, so
    the tool and the guide can never disagree;
  * a weapons-heat estimate: the heat the variant builds if every weapon fires
    once, against what its heat sinks dissipate. Weapons not in the table below
    are left out of the total and the variant is flagged as partial.

Re-run after mechs.json or any guide's variant table changes:

    python build-scripts/build_compare_data.py
"""
import glob
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "data", "compare.json")

# Heat per weapon firing once (Total Warfare / TechManual). Inner Sphere and
# Clan versions share a heat value for every weapon listed here, which matters
# because mechs.json does not say which one a variant mounts. Ultra and rotary
# autocannons are counted at a single shot. Defensive and electronic kit (AMS,
# TAG, Narc, C3, pods) is not fired in an alpha and counts as zero.
HEAT = {
    # lasers
    "Small Laser": 1, "Medium Laser": 3, "Large Laser": 8,
    "ER Micro Laser": 1, "ER Small Laser": 2, "ER Medium Laser": 5, "ER Large Laser": 12,
    "Micro Pulse Laser": 1, "Small Pulse Laser": 2, "Medium Pulse Laser": 4, "Large Pulse Laser": 10,
    "ER Small Pulse Laser": 3, "ER Medium Pulse Laser": 6, "ER Large Pulse Laser": 13,
    "Heavy Small Laser": 3, "Heavy Medium Laser": 7, "Heavy Large Laser": 18,
    "Improved Heavy Small Laser": 3, "Improved Heavy Medium Laser": 7, "Improved Heavy Large Laser": 18,
    "Small X-Pulse Laser": 3, "Medium X-Pulse Laser": 6, "Large X-Pulse Laser": 14,
    "Small VSP Laser": 4, "Medium VSP Laser": 7, "Large VSP Laser": 10,
    "Small Re-engineered Laser": 4, "Medium Re-engineered Laser": 6, "Large Re-engineered Laser": 10,
    "Binary Laser (Blazer) Cannon": 16, "Bombast Laser": 12,
    "Prototype ER Medium Laser (CP)": 5, "Prototype ER Large Laser": 12,
    # PPCs and plasma
    "PPC": 10, "ER PPC": 15, "Light PPC": 5, "Heavy PPC": 15, "Snub-Nose PPC": 10,
    "Enhanced PPC": 15, "Plasma Rifle": 10, "Plasma Cannon": 7,
    # flamers
    "Flamer": 3, "ER Flamer": 4, "Heavy Flamer": 5,
    # ballistics
    "Machine Gun": 0, "Light Machine Gun": 0, "Heavy Machine Gun": 0,
    "Machine Gun Array": 0, "Light Machine Gun Array": 0, "Heavy Machine Gun Array": 0,
    "AC/2": 1, "AC/5": 1, "AC/10": 3, "AC/20": 7,
    "Light AC/2": 1, "Light AC/5": 1,
    "LB 2-X AC": 1, "LB 5-X AC": 1, "LB 10-X AC": 2, "LB 20-X AC": 6,
    "Ultra AC/2": 1, "Ultra AC/5": 1, "Ultra AC/10": 4, "Ultra AC/20": 8,
    "Rotary AC/2": 1, "Rotary AC/5": 1, "HVAC/10": 7,
    "ProtoMech AC/4": 1, "ProtoMech AC/8": 2,
    "Gauss Rifle": 1, "Light Gauss Rifle": 1, "Heavy Gauss Rifle": 2, "Improved Heavy Gauss Rifle": 2,
    "AP Gauss Rifle": 1, "Silver Bullet Gauss Rifle": 1, "Magshot": 1, "Improved Gauss Rifle": 1,
    "HAG/20": 4, "HAG/30": 6, "HAG/40": 8,
    "Arrow IV": 10, "Sniper": 10, "Long Tom Cannon": 20,
    # missiles
    "LRM 5": 2, "LRM 10": 4, "LRM 15": 5, "LRM 20": 6,
    "Streak LRM 5": 2, "Streak LRM 10": 4, "Streak LRM 15": 5, "Streak LRM 20": 6,
    "Extended LRM 5": 3, "Extended LRM 10": 6, "Extended LRM 15": 8, "Extended LRM 20": 10,
    "Enhanced LRM 5": 2,
    "LRT 5": 2, "LRT 10": 4, "LRT 15": 5, "LRT 20": 6,
    "SRM 2": 2, "SRM 4": 3, "SRM 6": 4, "SRT 2": 2, "SRT 4": 3, "SRT 6": 4,
    "Streak SRM 2": 2, "Streak SRM 4": 3, "Streak SRM 6": 4,
    "MML 3": 2, "MML 5": 3, "MML 7": 4, "MML 9": 5,
    "ATM 3": 2, "ATM 6": 4, "ATM 9": 6, "ATM 12": 8,
    "Improved ATM 3": 2, "Improved ATM 6": 4, "Improved ATM 9": 6, "Improved ATM 12": 8,
    "MRM 10": 4, "MRM 20": 6, "MRM 30": 10, "MRM 40": 12,
    "Rocket Launcher 10": 3, "Rocket Launcher 15": 4, "Rocket Launcher 20": 5,
    "Thunderbolt 5": 3, "Thunderbolt 10": 5, "Thunderbolt 15": 7, "Thunderbolt 20": 8,
    # other weapons
    "TSEMP Cannon": 10, "TSEMP One-Shot": 10, "BattleMech Taser": 6, "Fluid Gun": 0,
    # equipment that does not fire in an alpha
    "Anti-Missile System": 0, "Laser AMS": 0, "RISC Advanced Point Defense System": 0,
    "TAG": 0, "Light TAG": 0, "Narc": 0, "iNarc": 0,
    "C3 Computer (Master)": 0, "C3 Boosted System (Master)": 0,
    "Anti-BattleArmor Pods (B-Pods)": 0, "M-Pod": 0,
}

TIER_RE = re.compile(
    r'<td class="vname">(.*?)</td>.*?<span class="tier tier-(pick|solid|situational|trap)">', re.S)
ROW_RE = re.compile(r"<tr>(.*?)</tr>", re.S)


def weapon_heat(weapons):
    total, unknown = 0, []
    for w in weapons:
        m = re.match(r"(\d+)x (.+)", w)
        n, name = (int(m.group(1)), m.group(2)) if m else (1, w)
        base = re.sub(r"\s*\((?:I-)?OS\)$", "", name)  # one-shot launchers heat like the base
        if base in HEAT:
            total += n * HEAT[base]
        else:
            unknown.append(name)
    return total, unknown


def dissipation(hs):
    m = re.match(r"(\d+)\s+(.*)", hs)
    if not m:
        return None
    return int(m.group(1)) * (2 if re.search(r"Double|Laser", m.group(2)) else 1)


def guide_tiers():
    """{slug: {variant name: tier}} from every chassis guide's variant table."""
    out = {}
    for path in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
        src = open(path, encoding="utf-8").read()
        if 'class="vtable"' not in src or "vehicle-hero" in src:
            continue  # not a guide, or a vehicle guide (vehicles are not in mechs.json)
        tiers = {}
        for row in ROW_RE.findall(src):
            m = TIER_RE.search("<tr>" + row)
            if m:
                tiers[html.unescape(m.group(1)).strip()] = m.group(2)
        out[os.path.basename(path)[:-5]] = tiers
    return out


def guide_rows(slug):
    """{(BV, year)} from one guide's variant table."""
    src = open(os.path.join(ROOT, slug + ".html"), encoding="utf-8").read()
    return {(bv, y) for y, bv in re.findall(
        r'<td class="vname">.*?</td><td>(\w+)</td><td[^>]*>(\d+)</td>', src)}


def main():
    mechs = json.load(open(os.path.join(ROOT, "mechs.json"), encoding="utf-8"))
    guides = guide_tiers()

    # Match each guide to the chassis whose variants (BV and year) overlap
    # it most, so renamed chassis (Mad Dog is "Vulture" in the data) still line
    # up. Names are no use here: every OmniMech has a Prime, A, B and C.
    slug_for = {}
    for slug, tiers in guides.items():
        rows = guide_rows(slug)
        def overlap(m):
            return len(rows & {(str(v["bv"]), str(v["date_introduced"])) for v in m["variants"]})
        # The name only breaks a tie, which small families can produce.
        best = max(mechs, key=lambda m: (overlap(m), m["chassis"].lower().replace(" ", "-") == slug))
        # Three rows must agree, or all but one where a guide has fewer than
        # four (the original Solitaire is not in mechs.json, only the 2).
        if overlap(best) < max(min(3, len(tiers) - 1), len(tiers) // 2):
            raise SystemExit("could not match guide %s to a chassis" % slug)
        slug_for[best["chassis"]] = slug

    chassis, unknown_weapons, n_variants, n_tiers = [], {}, 0, 0
    for m in sorted(mechs, key=lambda m: m["chassis"].strip("'").lower()):
        slug = slug_for.get(m["chassis"])
        tiers = dict(guides.get(slug, {}))
        # Guides sometimes write a bare Clan variant out in full ("Griffin C").
        prefix = m["chassis"].strip("'") + " "
        for name, tier in list(tiers.items()):
            if name.startswith(prefix):
                tiers.setdefault(name[len(prefix):], tier)
        vs = []
        for v in m["variants"]:
            mv = [int(x) for x in re.findall(r"\d+", v["movement"])]
            heat, unknown = weapon_heat(v["weapons"])
            for u in unknown:
                unknown_weapons[u] = unknown_weapons.get(u, 0) + 1
            d = v["bf_damage"]
            row = {
                "id": v["id"], "n": v["name"], "bv": v["bv"], "pv": v["pv"],
                "t": v["tons"], "r": v["role"], "mv": mv, "hs": v["heatsinks"],
                "dis": dissipation(v["heatsinks"]), "ht": heat,
                "w": v["weapons"], "e": v["engine"], "era": v["era"],
                "y": v["date_introduced"], "tech": v["technology"],
                "a": v["bf_armor"], "s": v["bf_structure"],
                "d": [d.get("short", 0), d.get("medium", 0), d.get("long", 0), d.get("extreme", 0)],
                "ab": v["bf_abilities"],
            }
            if unknown:
                row["hp"] = 1  # heat is partial
            if v["name"] in tiers:
                row["tr"] = tiers[v["name"]]
                n_tiers += 1
            vs.append(row)
            n_variants += 1
        entry = {"c": m["chassis"], "v": vs}
        if m.get("aliases"):
            entry["al"] = m["aliases"]
        if slug:
            entry["g"] = slug
        chassis.append(entry)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(chassis, f, separators=(",", ":"), ensure_ascii=False)
    print("wrote %s: %d chassis, %d variants, %d guide verdicts, %d KB"
          % (os.path.relpath(OUT, ROOT), len(chassis), n_variants, n_tiers,
             os.path.getsize(OUT) // 1024))
    missing = sum(len(t) for t in guides.values()) - n_tiers
    if missing:
        print("warning: %d guide verdicts did not match a variant" % missing)
    if unknown_weapons:
        top = sorted(unknown_weapons.items(), key=lambda x: -x[1])[:10]
        print("heat unknown for %d weapon types (partial totals), most common: %s"
              % (len(unknown_weapons), ", ".join("%s (%d)" % t for t in top)))


if __name__ == "__main__":
    main()
