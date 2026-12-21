#!/usr/bin/env python3
"""Build the full 'Mech list on mechs.html from mechs.json.

Rewrites everything between <!-- mech-list --> and <!-- /mech-list -->: one
collapsible table per weight class with every chassis, its tonnage, tech
base, first year and number of variants. A chassis links to its guide when
assets/data/compare.json says it has one, so run build_compare_data.py first
after adding a guide. Run from the repository root:

    python build-scripts/build_mech_list.py
"""
import html
import json
import re

PAGE = "mechs.html"
CLASSES = [("Light", 0, 35), ("Medium", 40, 55), ("Heavy", 60, 75), ("Assault", 80, 100)]


def main():
    mechs = json.load(open("mechs.json", encoding="utf-8"))
    guides = {c["c"]: c["g"] for c in json.load(open("assets/data/compare.json", encoding="utf-8")) if c.get("g")}
    src = open(PAGE, encoding="utf-8").read()
    # "Dire Wolf (Daishi)" on the card, plain "Daishi" in the data
    cards = {slug: html.unescape(name) for name, slug in
             re.findall(r'<h3>([^<]+)</h3>\s*<p class="mech-card-meta">.*?<a href="/([^"]+)" class="read-more"', src, re.S)}
    out, total = [], 0
    for label, lo, hi in CLASSES:
        rows = []
        for m in mechs:
            if not lo <= m["tons"] <= hi:
                continue
            name = m["chassis"].strip("'")
            slug = guides.get(m["chassis"])
            if slug in cards:
                name = cards[slug]
            years = [int(v["date_introduced"]) for v in m["variants"] if v["date_introduced"].isdigit()]
            cell = html.escape(name, quote=False)
            if slug in cards:
                cell = '<a href="/%s">%s</a>' % (slug, cell)
            rows.append((name.lower(), "<tr><td>%s</td><td>%d</td><td>%s</td><td>%s</td><td>%d</td></tr>" % (
                cell, m["tons"], m["technology"], min(years) if years else "&ndash;", len(m["variants"]))))
        rows.sort()
        total += len(rows)
        out.append('        <details class="mech-list">\n            <summary>%s \'Mechs <span>%d chassis</span></summary>\n'
                   '            <table>\n            <thead><tr><th scope="col">\'Mech</th><th scope="col">Tons</th>'
                   '<th scope="col">Tech</th><th scope="col">First year</th><th scope="col">Variants</th></tr></thead>\n'
                   '            <tbody>\n%s\n            </tbody>\n            </table>\n        </details>\n'
                   % (label, len(rows), "\n".join(r for _, r in rows)))
    assert total == len(mechs), "a chassis falls outside the weight classes"
    src, n = re.subn(r"<!-- mech-list -->.*?<!-- /mech-list -->",
                     lambda _: "<!-- mech-list -->\n%s        <!-- /mech-list -->" % "".join(out), src, flags=re.S)
    assert n == 1
    open(PAGE, "w", encoding="utf-8").write(src)
    print("%d chassis listed" % total)


if __name__ == "__main__":
    main()
