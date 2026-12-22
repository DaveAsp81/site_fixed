#!/usr/bin/env python3
"""Write schema.org structured data (JSON-LD) into every page.

Each page gets one block, marked data-sd="site", that this script owns and
rewrites on every run. Hand-written blocks (the FAQPage on the mech guides)
are left alone, except that an article's old hand-written Article block is
replaced by the generated one.

What each kind of page gets:

  index.html        WebSite (with the site search) and Organization
  articles/*.html   Article + BreadcrumbList (Home > Guides > article)
  mech guides       Article + BreadcrumbList (Home > Mechs > mech)
  vehicle guides    the same, with Home > Vehicles > vehicle
  mechs, guides,    CollectionPage + ItemList of what the page links to
  tools
  the tools         WebApplication (free, runs in the browser)
  about / contact   AboutPage (with the author) / ContactPage
  everything else   WebPage

Dates:

  Articles use the dates in their visible byline ("Updated 24 September
  2026", "First published 3 May 2026"), so what search engines read always
  matches what readers see. Change the byline, re-run this.

  Mech guides have no visible date, so they use git: the first commit of the
  page is datePublished, and the last commit that changed the guide's own
  text (ignoring the head, header, nav and footer, so sitewide passes such as
  apply_chrome.py don't count) is dateModified. Commit first, then run this.

Run from the repository root:

    python build-scripts/structured_data.py

It also makes each article's canonical and og:url extensionless
(/articles/foo, not /articles/foo.html), to match the sitemap and the
site's own links.
"""
import glob
import html
import json
import os
import re
import subprocess

BASE = "https://battletechhq.com"
ORG_ID = BASE + "/#organization"
SITE_ID = BASE + "/#website"
AUTHOR_ID = BASE + "/about#david-white"
AUTHOR = {
    "@type": "Person",
    "@id": AUTHOR_ID,
    "name": "David White",
    "url": BASE + "/about",
    "sameAs": [
        "https://www.youtube.com/@DaveAsp81",
        "https://www.reddit.com/user/daveasp1981",
    ],
}
ORG = {
    "@type": "Organization",
    "@id": ORG_ID,
    "name": "BattleTech HQ",
    "url": BASE + "/",
    "logo": {
        "@type": "ImageObject",
        "url": BASE + "/assets/images/icon-512.png",
        "width": 512,
        "height": 512,
    },
    "sameAs": ["https://www.youtube.com/@DaveAsp81"],
}
TOOL_NAMES = {
    "lance-builder": "Lance Builder",
    "game-tracker": "Game Tracker",
    "opfor-command": "OpFor Command",
    "campaign": "Campaign Tracker",
    "scenario-generator": "Scenario Generator",
    "paint-tool": "Paint Scheme Generator",
    "dice-roller": "Dice and Hit Location Roller",
    "compare": "Mech Compare",
    "mech-finder": "Mech Finder",
}
TOOLS = set(TOOL_NAMES)
COLLECTIONS = {"mechs", "guides", "tools", "units", "force-packs"}
# Famous Units: articles that sit under /units in the breadcrumb
UNITS = {"wolfs-dragoons", "kell-hounds", "northwind-highlanders", "eridani-light-horse"}
# ForcePack reviews: articles that sit under /force-packs in the breadcrumb
PACKS = {"inner-sphere-command-lance", "inner-sphere-battle-lance", "inner-sphere-direct-fire-lance",
         "inner-sphere-urban-lance", "clan-command-star", "wolfs-dragoons-assault-star"}
SKIP = {"404", "offline"}
MONTHS = ["january", "february", "march", "april", "may", "june", "july",
          "august", "september", "october", "november", "december"]

SD_RE = re.compile(r'[ \t]*<script type="application/ld\+json" data-sd="site">.*?</script>\n?', re.S)
LD_RE = re.compile(r'<script type="application/ld\+json">(.*?)</script>', re.S)


# ── helpers ────────────────────────────────────────────────────────────

def clean(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s))).strip()


def meta(src, attr, name):
    m = re.search(r'<meta %s="%s" content="([^"]*)"' % (attr, re.escape(name)), src)
    return html.unescape(m.group(1)) if m else None


def title_of(src):
    t = clean(re.search(r"<title>(.*?)</title>", src, re.S).group(1))
    return re.sub(r"\s*[|·]\s*BattleTech HQ$", "", t)


def h1_of(src):
    m = re.search(r"<h1[^>]*>(.*?)</h1>", src, re.S)
    return clean(m.group(1)) if m else None


def url_of(path):
    slug = path[:-5]
    return BASE + "/" + ("" if slug == "index" else slug)


def iso_from_words(words):
    m = re.match(r"(\d{1,2}) ([A-Za-z]+) (\d{4})", words.strip())
    if not m or m.group(2).lower() not in MONTHS:
        return None
    return "%s-%02d-%02d" % (m.group(3), MONTHS.index(m.group(2).lower()) + 1, int(m.group(1)))


def byline_dates(src):
    m = re.search(r'<p class="article-meta">(.*?)</p>', src, re.S)
    if not m:
        return None, None
    text = clean(m.group(1))
    upd = re.search(r"Updated (\d{1,2} \w+ \d{4})", text)
    pub = re.search(r"(?:First published|Published) (\d{1,2} \w+ \d{4})", text)
    pub = iso_from_words(pub.group(1)) if pub else None
    upd = iso_from_words(upd.group(1)) if upd else pub
    return pub, upd


def guide_text(src):
    """The page's own words, without the parts sitewide scripts rewrite."""
    src = re.sub(r"<head\b.*?</head>", "", src, flags=re.S)
    m = re.search(r"<article\b.*?</article>", src, re.S) or re.search(r"<main\b.*?</main>", src, re.S)
    s = m.group(0) if m else src
    s = re.sub(r"<(nav|header|footer|aside|script|style)\b.*?</\1>", "", s, flags=re.S)
    s = re.sub(r'<p class="article-meta">.*?</p>', "", s, flags=re.S)
    s = re.sub(r'<div class="related-guides">.*?</div>', "", s, flags=re.S)
    return clean(s)


def git_dates(path):
    log = subprocess.run(["git", "log", "--follow", "--format=%H %cs", "--", path],
                         capture_output=True, text=True).stdout.split()
    commits = list(zip(log[0::2], log[1::2]))
    if not commits:
        return None, None
    # --follow can latch onto a similar older page as a "copy" source (a new
    # guide built from an existing one's shell), so the page counts as
    # published at the first commit that holds it under its own name.
    published = modified = prev = None
    for sha, date in reversed(commits):
        src = subprocess.run(["git", "show", "%s:%s" % (sha, path)],
                             capture_output=True, text=True).stdout
        if not src:
            continue
        if published is None:
            published = modified = date
        t = guide_text(src)
        if t != prev:
            modified = date
        prev = t
    return published, modified


def hero_image(path, src):
    """Largest version of the first image in the article body, as an absolute URL."""
    body = re.search(r"<article\b.*?</article>", src, re.S)
    img = re.search(r"<img\b[^>]*>", body.group(0)) if body else None
    if not img:
        return None
    tag = img.group(0)
    best = None
    ss = re.search(r'srcset="([^"]+)"', tag)
    if ss:
        cands = []
        for part in ss.group(1).split(","):
            bits = part.split()
            if len(bits) == 2 and bits[1].endswith("w"):
                cands.append((int(bits[1][:-1]), bits[0]))
        if cands:
            best = max(cands)[1]
    if not best:
        m = re.search(r'\bsrc="([^"]+)"', tag)
        best = m.group(1) if m else None
    if not best or best.startswith("data:"):
        return None
    if best.startswith("http"):
        return best
    rel = os.path.normpath(os.path.join(os.path.dirname(path), best.split("?")[0])) if not best.startswith("/") else best.lstrip("/")
    return BASE + "/" + rel


def breadcrumb(url, trail):
    items = [{"@type": "ListItem", "position": i + 1, "name": n, "item": u}
             for i, (n, u) in enumerate(trail)]
    return {"@type": "BreadcrumbList", "@id": url + "#breadcrumb", "itemListElement": items}


def page_links(src, prefix):
    """(url, name) for each card link on a collection page, in page order."""
    main = re.search(r"<main\b.*?</main>", src, re.S)
    body = main.group(0) if main else src
    seen, out = set(), []
    for href, inner in re.findall(r'<a\b[^>]*href="(%s[^"#?]*)"[^>]*>(.*?)</a>' % re.escape(prefix), body, re.S):
        href = re.sub(r"\.html$", "", href)
        if href in seen or href.rstrip("/") in ("", "/guides", "/mechs", "/tools", "/units", "/force-packs"):
            continue
        target = href.lstrip("/") + ".html"
        if not os.path.exists(target):
            continue
        slug = target[:-5]
        if slug in TOOL_NAMES:
            name = TOOL_NAMES[slug]
        else:
            tsrc = open(target, encoding="utf-8").read()
            name = h1_of(tsrc) or title_of(tsrc)
        seen.add(href)
        out.append((BASE + href, name))
    return out


# ── per-page graphs ────────────────────────────────────────────────────

def article_graph(path, src, kind):
    url = url_of(path)
    if kind == "article":
        pub, mod = byline_dates(src)
        if not pub:
            old = next((json.loads(b) for b in LD_RE.findall(src) if '"Article"' in b), {})
            pub, mod = old.get("datePublished"), old.get("dateModified")
        if os.path.basename(path)[:-5] in UNITS:
            trail = [("Home", BASE + "/"), ("Famous Units", BASE + "/units"), (h1_of(src), url)]
        elif os.path.basename(path)[:-5] in PACKS:
            trail = [("Home", BASE + "/"), ("Force Packs", BASE + "/force-packs"), (h1_of(src), url)]
        else:
            trail = [("Home", BASE + "/"), ("Guides", BASE + "/guides"), (h1_of(src), url)]
        section = None
    else:
        pub, mod = git_dates(path)
        trail = [("Home", BASE + "/"), ("Mechs", BASE + "/mechs"), (h1_of(src), url)]
        section = "Mech Guides"
        if "vehicle-hero" in src:
            trail[1] = ("Vehicles", BASE + "/mechs#vehicles")
            section = "Vehicle Guides"
    art = {
        "@type": "Article",
        "@id": url + "#article",
        "headline": title_of(src)[:110],
        "description": meta(src, "name", "description"),
        "image": (hero_image(path, src) if kind == "article" else None) or meta(src, "property", "og:image"),
        "url": url,
        "mainEntityOfPage": url,
        "author": {"@id": AUTHOR_ID},
        "publisher": {"@id": ORG_ID},
        "isPartOf": {"@id": SITE_ID},
        "inLanguage": "en",
        "datePublished": pub,
        "dateModified": mod or pub,
        "breadcrumb": {"@id": url + "#breadcrumb"},
    }
    if section:
        art["articleSection"] = section
    return [art, breadcrumb(url, trail), AUTHOR, ORG]


def collection_graph(path, src):
    url = url_of(path)
    slug = path[:-5]
    prefix = {"guides": "/articles/", "tools": "/", "units": "/articles/", "force-packs": "/articles/"}.get(slug, "/")
    links = page_links(src, prefix)
    if slug == "mechs":
        links = [(u, n) for u, n in links
                 if os.path.exists("assets/images/og/%s.jpg" % u[len(BASE) + 1:])]
    if slug == "tools":
        links = [(u, n) for u, n in links if u[len(BASE) + 1:] in TOOLS]
    if slug == "units":
        links = [(u, n) for u, n in links if u.rsplit("/", 1)[-1] in UNITS]
    if slug == "force-packs":
        links = [(u, n) for u, n in links if u.rsplit("/", 1)[-1] in PACKS]
    page = {
        "@type": "CollectionPage",
        "@id": url + "#webpage",
        "url": url,
        "name": title_of(src),
        "description": meta(src, "name", "description"),
        "isPartOf": {"@id": SITE_ID},
        "breadcrumb": {"@id": url + "#breadcrumb"},
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": len(links),
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": u, "name": n}
                                for i, (u, n) in enumerate(links)],
        },
    }
    return [page, breadcrumb(url, [("Home", BASE + "/"), (title_of(src).split(":")[0], url)]), ORG]


def tool_graph(path, src):
    url = url_of(path)
    app = {
        "@type": "WebApplication",
        "@id": url + "#app",
        "name": TOOL_NAMES[path[:-5]],
        "url": url,
        "description": meta(src, "name", "description"),
        "applicationCategory": "GameApplication",
        "operatingSystem": "Any (runs in a web browser)",
        "isAccessibleForFree": True,
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
        "image": meta(src, "property", "og:image"),
        "author": {"@id": AUTHOR_ID},
        "publisher": {"@id": ORG_ID},
    }
    return [app, AUTHOR, ORG]


def simple_graph(path, src, typ="WebPage"):
    url = url_of(path)
    page = {
        "@type": typ,
        "@id": url + "#webpage",
        "url": url,
        "name": title_of(src),
        "description": meta(src, "name", "description"),
        "isPartOf": {"@id": SITE_ID},
    }
    graph = [page, ORG]
    if typ == "AboutPage":
        page["mainEntity"] = {"@id": AUTHOR_ID}
        graph.append(AUTHOR)
    return graph


def home_graph(path, src):
    site = {
        "@type": "WebSite",
        "@id": SITE_ID,
        "url": BASE + "/",
        "name": "BattleTech HQ",
        "description": meta(src, "name", "description"),
        "publisher": {"@id": ORG_ID},
        "inLanguage": "en",
        "potentialAction": {
            "@type": "SearchAction",
            "target": {"@type": "EntryPoint", "urlTemplate": BASE + "/search?q={search_term_string}"},
            "query-input": "required name=search_term_string",
        },
    }
    return [site, ORG]


# ── main ───────────────────────────────────────────────────────────────

def strip_nones(o):
    if isinstance(o, dict):
        return {k: strip_nones(v) for k, v in o.items() if v is not None}
    if isinstance(o, list):
        return [strip_nones(v) for v in o]
    return o


def graph_for(path, src):
    slug = path[:-5]
    if path.startswith("articles/"):
        return article_graph(path, src, "article")
    if slug == "index":
        return home_graph(path, src)
    if slug in COLLECTIONS:
        return collection_graph(path, src)
    if slug in TOOLS:
        return tool_graph(path, src)
    if os.path.exists("assets/images/og/%s.jpg" % slug):
        return article_graph(path, src, "mech")
    if slug == "about":
        return simple_graph(path, src, "AboutPage")
    if slug == "contact":
        return simple_graph(path, src, "ContactPage")
    return simple_graph(path, src)


def fix_article_urls(path, src):
    if not path.startswith("articles/"):
        return src
    return re.sub(r'((?:rel="canonical" href|property="og:url" content)="%s/articles/[a-z0-9-]+)\.html"' % re.escape(BASE),
                  r'\1"', src)


def process(path):
    src = original = open(path, encoding="utf-8").read()
    src = fix_article_urls(path, src)
    src = SD_RE.sub("", src)
    graph = strip_nones({"@context": "https://schema.org", "@graph": graph_for(path, src)})
    if path.startswith("articles/"):
        # the hand-written Article block is superseded by the generated one
        src = re.sub(r'[ \t]*<script type="application/ld\+json">\{[^<]*"@type": "Article"[^<]*</script>\n?', "", src)
    block = '    <script type="application/ld+json" data-sd="site">%s</script>\n' % (
        json.dumps(graph, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/"))
    # first in <head> after the description/canonical/og block: before </head>,
    # but ahead of any other JSON-LD so enhance_articles.py reads this one
    first_ld = src.find('<script type="application/ld+json"')
    at = first_ld if first_ld != -1 and first_ld < src.find("</head>") else src.find("</head>")
    line_start = src.rfind("\n", 0, at) + 1
    src = src[:line_start] + block + src[line_start:]
    if src != original:
        open(path, "w", encoding="utf-8").write(src)
        return True
    return False


def main():
    pages = sorted(glob.glob("*.html")) + sorted(glob.glob("articles/*.html"))
    changed = 0
    for p in pages:
        if p[:-5] in SKIP:
            continue
        if process(p):
            changed += 1
    print("%d pages updated" % changed)


if __name__ == "__main__":
    main()
