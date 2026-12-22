# build-scripts

Maintenance scripts for the site. Nothing here is served: `robots.txt`
disallows the directory, and no page links to it. They are all plain Python 3
with [Pillow](https://pypi.org/project/pillow/) the only dependency, and every
one is safe to re-run — they either skip work that is already done or produce
the same result twice.

Run them from the repository root, not from this directory.

## Watch out for this first

**`build_mech_index.py` (and `mech_page.py`) sit in the repository root, but
they are not runnable from the repo.** They still read their inputs from an
*uploads* directory (`/mnt/user-data/uploads/index.html`, `mechs.json`) and
write to `/mnt/user-data/outputs/for-site/`, and they import helpers that are
not committed (`site_links.py`, `_home_feature.html`, `_page_css.html`). They
are also served as-is by the static host, since they live outside
`build-scripts/`.

If you run `build_mech_index.py` against an uploads copy of `index.html` that
is older than the repo's, then copy its output over the live page, it will
undo:

- the featured-guide shuffle block, which now swaps a real `<img>` `src` and
  `srcset` rather than a CSS background,
- the section jump strip,
- the position of the about strip, which sits below the tools now,
- the shared header and footer, which `apply_chrome.py` and
  `apply_footer.py` maintain (re-run both afterwards).

Upload the repo's current `index.html` before running it, or re-apply those by
hand afterwards.

## Images

    python build-scripts/build_images.py          # generate WebP derivatives
    python build-scripts/refresh_srcset.py        # point every <img> at them

`build_images.py` walks `assets/images`, and for every source over 600px wide
or 40 KB writes `<name>-480.webp`, `-800.webp`, `-1280.webp` and `-1600.webp`,
skipping any width that would be an upscale. A source narrower than 480px gets
one derivative at its native width so it is still WebP. Pass `--force` to
regenerate everything.

It also handles the one image referenced from CSS rather than markup
(`hero-madcat.webp`), which has no `<img>` to carry a srcset.

`refresh_srcset.py` rewrites `src`, `srcset`, `sizes`, `width` and `height` on
every `<img>` that points into `assets/images`, leaving `alt`, `loading` and
`class` alone. Run it after `build_images.py`.

**Adding an image:** drop the original into `assets/images/`, run both scripts,
reference it from a page, then run `check_links.py`. The originals stay in the
repo as the masters and are never served.

    python build-scripts/build_icons.py           # PWA icon set from the touch icon

## Share cards and sitemap dates

    python build-scripts/build_og_cards.py      # assets/images/og/<mech>.jpg
    python build-scripts/sitemap_lastmod.py     # <lastmod> from git dates

`build_og_cards.py` makes the 1200x630 image a mech page shows when its link
is shared (Discord, Reddit, Facebook, X), from the page's `og:title` and its
`<mech>-schematic.png`. A new mech page needs a card, plus the `og:image` and
`twitter:*` tags in its head pointing at `/assets/images/og/<mech>.jpg`. Other
pages use `assets/images/og-default.jpg`. The Rajdhani fonts it draws with
are in `fonts/` (SIL Open Font License).

`sitemap_lastmod.py` sets each sitemap entry's `<lastmod>` to the date of the
last commit touching that page. It reads git, so commit page changes first,
then run it and commit the sitemap.

## Paint scheme pictures

    python build-scripts/build_schemes.py       # pictures, tables and share card

Builds the 'Mech pictures and paint tables in
`articles/faction-color-schemes.html` from `assets/data/paint-schemes.json`,
`paints.json` and `assets/images/schemes/warhammer-map.webp` (the artwork as
shading plus colour areas, also recoloured live by the Paint Tool). Re-run it after changing any of those. `scheme_lib.py` repeats
the paint matching in `assets/js/paint-tool.js`; change both together.

## Full mech list

    python build-scripts/build_mech_list.py     # the list on mechs.html

Re-run after changing `mechs.json`, or after adding a guide (once its card is
on `mechs.html` and `build_compare_data.py` has run) so its name becomes a link.

## Mech Finder data

    python build-scripts/build_finder_data.py   # assets/data/mech-finder.json

The Mech Finder (`mech-finder.html`, `assets/js/mech-finder.js`) loads a
small catalogue instead of the 13 MB `mechs.json`. This script builds it from
`mechs.json` and `force-packs.json`, plus three hand-kept lists at the top of
the script: the boxed sets and their 'Mechs (`BOXES`), the mech guides
(`GUIDES`), and the verdicts from the Best 'Mechs for Beginners article
(`BEGINNER_ADVICE`). Re-run it after changing any of those, after adding a
mech guide, or after filling in an `amazon` link in `force-packs.json`.



    python build-scripts/structured_data.py

Writes one schema.org JSON-LD block (`data-sd="site"`) into every page and
rewrites it on each run: WebSite and Organization on the homepage, Article
and breadcrumbs on articles and mech guides, CollectionPage lists on mechs,
guides and tools, WebApplication on the five tools. The FAQPage blocks on
the mech guides are hand-written and left alone.

Article dates come from each article's visible byline, so edit "Updated ..."
there and re-run. Mech guides have no visible date, so they take theirs from
git (first commit, and last commit that changed the guide's own text), which
means committing first. Run it after adding any page, and after
`build_og_cards.py` for a new mech guide, since that is how it recognises one.

## Page chrome

    python build-scripts/apply_chrome.py          # one header, nav, <main>, skip link
    python build-scripts/apply_footer.py          # one footer
    python build-scripts/enhance_articles.py      # contents list, byline, related guides
    python build-scripts/fix_newsletter.py        # labels and in-page submit

`apply_chrome.py` holds the canonical nav in one place: edit the `NAV` list and
re-run to update all 52 pages. It skips `offline.html`, which must not
reference a webfont or anything else off-origin.

`apply_footer.py` holds the canonical footer the same way. It gives
`opfor-command.html` a scoped link strip instead, because that page carries its
own light theme and does not load the site stylesheet.

`enhance_articles.py` takes its related-guides groupings from `guides.html`, so
it never invents a relationship the site does not already claim. An article
absent from that index gets no related block — which is how the four orphaned
articles were found.

Each of these is idempotent: running it twice changes nothing the second time.

## Checks

    python build-scripts/audit.py                 # structure and accessibility
    python build-scripts/check_scripts.py         # every inline script and JSON block
    python build-scripts/check_links.py           # every local href, src and srcset

Run all three before committing. They print only what is wrong and exit
non-zero on a finding, so they work in a hook or CI as-is.

`audit.py` is the one to extend. Each check is a small function with a
`@check("description")` decorator; add one and it runs across every page.

## Data files these scripts do not touch

Edited by hand, no build step:

| File | What it holds |
| --- | --- |
| `assets/data/paint-schemes.json` | The paint schemes, each with a `sourced` flag and a citation |
| `assets/data/paints.json` | Citadel, Vallejo Model Color and Army Painter, with approximate swatch hexes |
| `mechs.json`, `vehicles.json` | The unit catalogue the tools load (re-run `build_finder_data.py` after editing `mechs.json`) |
| `sitemap.xml` | Add a row when you add a page |
| `_headers` | Cache and security headers, applied by Netlify |

## The one versioned file

`assets/js/opfor-command.v3.js` is the OpFor Command application, extracted
from the page it used to sit inline in. Its filename carries a version because
`_headers` caches it for a year as `immutable`. Editing it in place without
renaming means returning visitors keep the old copy for up to a year, so:

1. rename to the next version (`opfor-command.v4.js` next)
2. update the `<script src>` in `opfor-command.html`
3. update the path in `_headers`

Nothing else in `assets/js/` is versioned; the rest gets a one-hour cache and
can be edited in place.

## After editing mechs.json

Browsers keep `mechs.json` for a week, so bump the version everywhere it is
loaded or returning visitors see the old numbers:

- `lance-builder.html`: the `CATALOGUE_V` above `fetch('mechs.json...')`
- `assets/js/opfor-command.v3.js`: `CATALOGUE_V`, then rename the file as above
- `campaign.html` and `game-tracker.html`: the `?v=` on `mechs.json`
- `assets/js/compare.js`: `DATA_V`, after running `build_compare_data.py`

Then re-run `build_finder_data.py`, `build_mech_list.py` and
`build_force_packs.py`.

## Mech Compare data

    python build-scripts/build_compare_data.py

`/compare` loads `assets/data/compare.json` (about 160 KB gzipped) rather than
the 13 MB `mechs.json`. The script writes it from `mechs.json`, adds each
variant's guide verdict by reading the variant table on every chassis guide,
and works out the heat each variant builds if every weapon fires. Re-run it
after changing `mechs.json` or any guide's verdicts, and bump `DATA_V` in
`assets/js/compare.js` so browsers fetch the new copy. It prints any weapons
missing from its heat table; those variants show a `+` on their heat figure.

## Famous Units artwork

    python build-scripts/build_unit_art.py      # assets/images/units/*, assets/images/og/units/*

The Famous Units pages (`units.html` and `articles/<unit>.html`) use a
"colour plate" for each unit: the unit's Paint Tool colours as angled
stripes with one of its signature 'Mechs' schematics over the top. No unit
insignia is drawn. Colours come from `assets/data/paint-schemes.json`, so
re-run this after changing a unit's scheme or adding a unit (add it to
`UNITS` in the script, and to `UNITS` in `structured_data.py` for the
breadcrumb).

## Force packs

    python build-scripts/build_force_packs.py         # tables, lookup and pack list
    python build-scripts/build_force_packs.py --art   # also redraw the pictures
    python build-scripts/build_finder_data.py         # Mech Finder reads the same file

Both read `force-packs.json`, the catalogue of every ForcePack. To add a pack,
add an entry at the **end** of `packs` (Mech Finder links store a pack's
position), then run both. When Catalyst retires one, set its `status` to
`retired`. Re-run after adding a mech guide too, so its links appear. The Lance
Builder still has its own copy of the older pack list inside `lance-builder.html`.
