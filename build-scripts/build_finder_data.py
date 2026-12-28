#!/usr/bin/env python3
"""Build assets/data/mech-finder.json, the small catalogue the Mech Finder
(mech-finder.html) loads instead of the 13 MB mechs.json.

Run from the repository root after editing mechs.json, force-packs.json, the
box lists below, or adding a mech guide:

    python build-scripts/build_finder_data.py

The finder only suggests 'Mechs a beginner can actually buy in plastic: every
chassis in a ForcePack (force-packs.json), every chassis from a boxed set in
BOXES, and every chassis with a guide on this site. Eras and factions are
folded into the handful of buckets the quiz asks about, so the output stays
small enough to load on a phone at the table.
"""
import json
import os

OUT = "assets/data/mech-finder.json"

# Boxed sets, newest first. Contents from Catalyst's own announcements and
# Sarna. Names are the ones printed on the box; NAME_TO_DB maps them to the
# chassis spelling mechs.json uses. Hammerhead and Kontio are new for 2026 and
# not in the Master Unit List data yet, so the finder lists them as owned but
# cannot score them.
BOXES = [
    {"id": "starter26", "name": "Starter Box (2026)",
     "mechs": ["Hammerhead", "Kontio"], "current": True},
    {"id": "core26", "name": "Core Box (2026)",
     "mechs": ["Solitaire", "Hollander", "Eris", "Uziel", "Rakshasa",
               "Vulture Mk IV", "Regent", "Mad Cat Mk II"], "current": True},
    {"id": "agoac", "name": "A Game of Armored Combat",
     "mechs": ["Locust", "Commando", "Wolverine", "Shadow Hawk", "Thunderbolt",
               "Catapult", "BattleMaster", "Awesome"]},
    {"id": "clan", "name": "Clan Invasion box",
     "mechs": ["Executioner", "Timber Wolf", "Nova", "Grendel", "Adder"]},
    {"id": "beginner", "name": "Beginner Box (to 2022)",
     "mechs": ["Griffin", "Wolverine"]},
    {"id": "beginner22", "name": "Beginner Box (2022 on)",
     "mechs": ["Griffin", "Vindicator"]},
]

# Box and pack names (Clan reporting names mostly) -> mechs.json chassis.
NAME_TO_DB = {
    "Timber Wolf": "Mad Cat", "Mad Dog": "Vulture", "Summoner": "Thor",
    "Dire Wolf": "Daishi", "Stormcrow": "Ryoken", "Kit Fox": "Uller",
    "Mist Lynx": "Koshi", "Hellbringer": "Loki", "Gargoyle": "Man O' War",
    "Ice Ferret": "Fenris", "Warhawk": "Masakari", "Fire Moth": "Dasher",
    "Arctic Cheetah": "Hankyu", "Executioner": "Gladiator",
    "Nova": "Black Hawk", "Adder": "Puma", "Stone Rhino": "Behemoth",
    "Vapor Eagle": "Goshawk", "Conjurer": "Hellhound",
    "Horned Owl": "Peregrine", "Incubus": "Vixen", "Huntsman": "Nobori-nin",
    "Howler": "Baboon", "Ebon Jaguar": "Cauldron-Born", "Mongrel": "Grendel",
    # mechs.json files the Clan OmniMech under Dragonfly; its "Viper" is the
    # Black Python, a different 'Mech.
    "Viper": "Dragonfly", "Black Python": "Viper", "Bane": "Kraken",
}

# Mech guides on this site: page slug -> mechs.json chassis.
GUIDES = {
    "archer": "Archer", "atlas": "Atlas", "awesome": "Awesome",
    "axman": "Axman", "battlemaster": "BattleMaster",
    "bushwacker": "Bushwacker", "catapult": "Catapult",
    "centurion": "Centurion", "commando": "Commando", "crusader": "Crusader",
    "dire-wolf": "Daishi", "enforcer": "Enforcer", "griffin": "Griffin",
    "highlander": "Highlander", "locust": "Locust", "mad-dog": "Vulture",
    "marauder": "Marauder", "ostroc": "Ostroc", "rifleman": "Rifleman",
    "shadow-hawk": "Shadow Hawk", "summoner": "Thor",
    "thunderbolt": "Thunderbolt", "timber-wolf": "Mad Cat",
    "warhammer": "Warhammer", "wolverine": "Wolverine",
    "vindicator": "Vindicator", "nova": "Black Hawk",
    "phoenix-hawk": "Phoenix Hawk", "jenner": "Jenner",
    "executioner": "Gladiator", "adder": "Puma", "grendel": "Grendel",
    "urbanmech": "UrbanMech", "hunchback": "Hunchback",
    "king-crab": "King Crab", "stormcrow": "Ryoken",
    "mad-cat-mk-ii": "Mad Cat Mk II", "uziel": "Uziel",
    "hollander": "Hollander",
    "regent": "Regent", "eris": "Eris", "rakshasa": "Rakshasa",
    "solitaire": "Solitaire", "vulture-mk-iv": "Vulture Mk IV",
    "stalker": "Stalker", "raven": "Raven", "blackjack": "Blackjack",
    "wolfhound": "Wolfhound", "orion": "Orion",
    "marauder-ii": "Marauder II", "shadow-cat": "Shadow Cat",
    "wasp": "Wasp", "stinger": "Stinger", "valkyrie": "Valkyrie",
    "victor": "Victor", "annihilator": "Annihilator",
    "mist-lynx": "Koshi",
}

# What /articles/best-beginner-mechs says about each, keyed by DB chassis.
BEGINNER_ADVICE = {
    "Griffin": "start", "Wolverine": "start", "Shadow Hawk": "start",
    "Thunderbolt": "start", "Catapult": "later", "BattleMaster": "later",
    "Locust": "avoid", "Marauder": "avoid",
}

# The variant a box or the article names. Preferred when it is available.
CLASSIC = {
    "GRF-1N", "WVR-6R", "SHD-2H", "TDR-5S", "CPLT-C1", "BLR-1G", "LCT-1V",
    "COM-2D", "AWS-8Q", "MAD-3R", "ARC-2R", "AS7-D", "WHM-6R", "RFL-3N",
    "CRD-3R", "CN9-A", "ENF-4R", "HGN-732", "AXM-1N", "OSR-2C", "PXH-1",
    "WSP-1A", "STG-3R", "VLK-QA", "JR7-D", "PNT-9R", "BJ-1", "HBK-4G",
    "HCT-3F", "DRG-1N", "SPD-5V", "FS9-H", "JVN-10N", "BNC-3E", "GHR-5H",
    "ON1-K", "STK-3F", "ZEU-6S", "TBT-5N", "VTR-9B", "CPLT-K2", "WLF-1",
    "RVN-3L", "BSW-X1", "UM-R60", "VND-1R", "LGB-0W", "OTT-7J", "CDA-2A",
    "SDR-5V", "CP-10-Z", "MAD-5A",
}

ERA_BUCKET = {
    "Age of War": "sl", "Star League": "sl",
    "Early Succession War": "sw",
    "Late Succession War - LosTech": "sw",
    "Late Succession War - Renaissance": "sw",
    "Clan Invasion": "ci",
    "Civil War": "cj", "Jihad": "cj",
    "Early Republic": "da", "Late Republic": "da", "Dark Age": "da",
    "ilClan": "da",
}

FACTION_GROUPS = {
    "fs": {"Davion", "FedSuns", "FedCom"},
    "lc": {"Steiner", "LyranAlliance", "FedCom"},
    "dc": {"Kurita"},
    "fwl": {"Marik"},
    "cc": {"Liao"},
    "merc": {"Mercenaries"},
    "cs": {"ComStar"},
    "wob": {"WordOfBlake"},
    "ros": {"RepublicOfSphere"},
    "cw": {"ClanWolf"},
    "cjf": {"ClanJadeFalcon"},
    "cgb": {"ClanGhostBear"},
    "csj": {"ClanSmokeJaguar"},
}


def groups_for(factions):
    out = set()
    for g, members in FACTION_GROUPS.items():
        if members & set(factions):
            out.add(g)
    if any(f.startswith("Clan") for f in factions):
        out.add("clan")
    # Anyone in the Inner Sphere proper, for "no preference" before 3050.
    if any(not f.startswith("Clan") and f != "Society" for f in factions):
        out.add("is")
    return out


def short_weapons(weapons):
    return [w.replace("1x ", "") for w in weapons]


def main():
    db = {m["chassis"]: m for m in json.load(open("mechs.json"))}
    fp = json.load(open("force-packs.json"))

    pool = {}   # db chassis -> entry

    def entry(display):
        dbname = NAME_TO_DB.get(display, display)
        if dbname not in db:
            return None
        if dbname not in pool:
            pool[dbname] = {"n": display, "db": dbname, "packs": [],
                            "boxes": [], "guide": None}
        return pool[dbname]

    packs = []
    gone = set()   # packs a shop may not have, never suggested first
    for i, p in enumerate(q for q in fp["packs"] if q.get("kind") != "vehicle"):
        packs.append({"name": p["name"], "faction": p["faction"],
                      "mechs": p["mechs"], "amazon": p.get("amazon", "")})
        if p.get("status") in ("retired", "limited", "soon"):
            packs[-1]["gone"] = 1
            gone.add(i)
        for m in p["mechs"]:
            e = entry(m)
            if e is not None:
                e["packs"].append(i)

    for e in pool.values():
        e["packs"].sort(key=lambda i: (i in gone, i))

    unscored = {}
    for b in BOXES:
        for m in b["mechs"]:
            e = entry(m)
            if e is None:
                unscored.setdefault(b["id"], []).append(m)
            else:
                e["boxes"].append(b["id"])

    for slug, dbname in GUIDES.items():
        display = next((k for k, v in NAME_TO_DB.items() if v == dbname),
                       dbname)
        e = entry(display)
        e["guide"] = slug

    mechs = []
    for dbname, e in sorted(pool.items(), key=lambda kv: kv[1]["n"]):
        m = db[dbname]
        variants = []
        for v in m["variants"]:
            if v.get("technology") == "Primitive":
                continue
            avail = {}
            for era, facs in (v.get("availability") or {}).items():
                b = ERA_BUCKET.get(era)
                if b:
                    avail.setdefault(b, set()).update(groups_for(facs))
            if not avail:
                continue
            variants.append({
                "v": v["name"], "role": v.get("role") or "",
                "bv": v.get("bv"), "pv": v.get("pv"),
                "mv": v.get("movement", ""),
                "w": short_weapons(v.get("weapons", [])),
                "tech": v.get("technology", ""),
                "cfg": v.get("config", ""),
                "yr": v.get("date_introduced", ""),
                "c": 1 if v["name"] in CLASSIC or v["name"] == "Prime" else 0,
                "a": {k: sorted(s) for k, s in sorted(avail.items())},
            })
        if not variants:
            continue
        out = {"n": e["n"], "tons": m["tons"], "tech": m["technology"],
               "packs": e["packs"], "boxes": e["boxes"], "vars": variants}
        if e["n"] != dbname:
            out["alt"] = dbname
        if e["guide"]:
            out["guide"] = e["guide"]
        if dbname in BEGINNER_ADVICE:
            out["adv"] = BEGINNER_ADVICE[dbname]
        mechs.append(out)

    boxes = [{"id": b["id"], "name": b["name"], "mechs": b["mechs"],
              "current": b.get("current", False),
              "unscored": unscored.get(b["id"], [])} for b in BOXES]
    data = {"_comment": "Built by build-scripts/build_finder_data.py from "
                        "mechs.json and force-packs.json. Do not edit.",
            "packs": packs, "boxes": boxes, "mechs": mechs}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(data, f, separators=(",", ":"), ensure_ascii=False)
        f.write("\n")
    print(f"{OUT}: {len(mechs)} chassis, {len(packs)} packs, "
          f"{len(boxes)} boxes, {os.path.getsize(OUT) // 1024} KB")


if __name__ == "__main__":
    main()
