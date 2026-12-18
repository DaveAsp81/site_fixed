#!/usr/bin/env python3
"""Set every <lastmod> in sitemap.xml to the date of the last git commit that
touched the page it points at, adding the tag where it is missing.

Run from the repository root, after committing page changes:

    python build-scripts/sitemap_lastmod.py

Uncommitted edits are not seen, so commit first, run this, then commit the
sitemap. A sitewide pass (apply_chrome.py and friends) counts as a change to
every page it touches.
"""
import os
import re
import subprocess

BASE = "https://battletechhq.com/"


def page_for(loc):
    path = loc[len(BASE):] or "index"
    return path + ".html"


def git_date(path):
    out = subprocess.run(["git", "log", "-1", "--format=%cs", "--", path],
                         capture_output=True, text=True).stdout.strip()
    return out or None


def main():
    src = open("sitemap.xml", encoding="utf-8").read()
    changed = 0

    def fix(m):
        nonlocal changed
        block = m.group(0)
        loc = re.search(r"<loc>([^<]+)</loc>", block).group(1)
        page = page_for(loc)
        if not os.path.exists(page):
            print("  no file for", loc)
            return block
        date = git_date(page)
        if not date:
            return block
        if "<lastmod>" in block:
            new = re.sub(r"<lastmod>[^<]*</lastmod>", "<lastmod>%s</lastmod>" % date, block)
        else:
            new = re.sub(r"(\n(\s*)<loc>[^<]+</loc>)",
                         lambda k: "%s\n%s<lastmod>%s</lastmod>" % (k.group(1), k.group(2), date),
                         block, count=1)
        if new != block:
            changed += 1
        return new

    out = re.sub(r"<url>.*?</url>", fix, src, flags=re.S)
    open("sitemap.xml", "w", encoding="utf-8").write(out)
    print("%d entries updated" % changed)


if __name__ == "__main__":
    main()
