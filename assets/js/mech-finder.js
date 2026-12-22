/* Mech Finder: suggests beginner-friendly 'Mechs from a five-question quiz.
 * Data: assets/data/mech-finder.json, built by build-scripts/build_finder_data.py.
 * Answers live in the query string so a result can be shared or bookmarked. */
(function () {
    'use strict';

    var DATA_URL = '/assets/data/mech-finder.json';
    var AMAZON_TAG = 'battletechhq-20';
    var AMAZON = 'https://www.amazon.com';
    var SHOW = 6;

    var WEIGHT = {
        light: [20, 35], medium: [40, 55], heavy: [60, 75], assault: [80, 100]
    };
    var WEIGHT_ORDER = ['light', 'medium', 'heavy', 'assault'];
    var STYLE = {
        all:   { main: ['Skirmisher'], near: ['Brawler', 'Sniper', 'Striker'] },
        close: { main: ['Brawler', 'Juggernaut'], near: ['Skirmisher'] },
        range: { main: ['Sniper', 'Missile Boat'], near: ['Skirmisher'] },
        fast:  { main: ['Scout', 'Striker'], near: ['Skirmisher', 'Ambusher'] }
    };
    var STYLE_TEXT = {
        all: 'a bit of everything', close: 'brawling up close',
        range: 'shooting from range', fast: 'running fast and flanking'
    };
    var ERA_TEXT = {
        sl: 'the Star League', sw: 'the Succession Wars', ci: 'the Clan Invasion',
        cj: 'the Civil War and Jihad', da: 'the Dark Age and ilClan era'
    };
    var FACTION_TEXT = {
        fs: 'the Federated Suns', lc: 'the Lyrans', dc: 'the Draconis Combine',
        fwl: 'the Free Worlds League', cc: 'the Capellans', merc: 'mercenaries',
        cs: 'ComStar', ros: 'the Republic of the Sphere', clan: 'the Clans',
        cw: 'Clan Wolf', cjf: 'Clan Jade Falcon', cgb: 'Clan Ghost Bear',
        csj: 'Clan Smoke Jaguar'
    };
    var ADVICE = {
        start: 'Recommended in Best \u2019Mechs for Beginners',
        later: 'A good second \u2019Mech once you know the basics',
        avoid: 'Our beginner guide says save this one for later'
    };

    var form = document.getElementById('mf-form');
    if (!form) return;
    var els = {
        boxes: document.getElementById('mf-boxes'),
        packs: document.getElementById('mf-packlist'),
        results: document.getElementById('mf-results'),
        summary: document.getElementById('mf-summary'),
        owned: document.getElementById('mf-owned-note'),
        cards: document.getElementById('mf-cards'),
        next: document.getElementById('mf-nextpack'),
        copy: document.getElementById('mf-copy'),
        copied: document.getElementById('mf-copied')
    };
    var data = null;

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }

    function amazonSearch(terms) {
        return AMAZON + '/s?k=' + encodeURIComponent(terms) + '&tag=' + AMAZON_TAG;
    }
    function packLink(p) {
        return p.amazon || amazonSearch('BattleTech ' + p.name + ' ForcePack');
    }
    function shopLink(href, text, ghost) {
        var a = el('a', ghost ? 'ghost' : '', text);
        a.href = href;
        a.target = '_blank';
        a.rel = 'sponsored nofollow noopener';
        return a;
    }

    function weightClass(t) {
        for (var k in WEIGHT) if (t >= WEIGHT[k][0] && t <= WEIGHT[k][1]) return k;
        return t < 20 ? 'light' : 'assault';
    }

    /* ── Answers <-> form <-> URL ─────────────────────────── */
    function answers() {
        var fd = new FormData(form);
        return {
            w: fd.get('w') || 'any', r: fd.get('r') || 'any',
            e: fd.get('e') || 'any', f: fd.get('f') || 'any',
            boxes: fd.getAll('box'), packs: fd.getAll('pack').map(Number)
        };
    }

    function setRadio(name, value) {
        var input = form.querySelector('input[name="' + name + '"][value="' + CSS.escape(value) + '"]');
        if (input) input.checked = true;
    }

    function readUrl() {
        var q = new URLSearchParams(location.search);
        ['w', 'r', 'e', 'f'].forEach(function (k) { if (q.get(k)) setRadio(k, q.get(k)); });
        (q.get('own') || '').split(',').forEach(function (id) {
            var i = form.querySelector('input[name="box"][value="' + CSS.escape(id) + '"]');
            if (i) i.checked = true;
        });
        var anyPack = false;
        (q.get('packs') || '').split(',').forEach(function (id) {
            var i = form.querySelector('input[name="pack"][value="' + CSS.escape(id) + '"]');
            if (i) { i.checked = true; anyPack = true; }
        });
        if (anyPack) form.querySelector('.mf-packs').open = true;
    }

    function writeUrl(a) {
        var q = new URLSearchParams();
        ['w', 'r', 'e', 'f'].forEach(function (k) { if (a[k] !== 'any') q.set(k, a[k]); });
        if (a.boxes.length) q.set('own', a.boxes.join(','));
        if (a.packs.length) q.set('packs', a.packs.join(','));
        var s = q.toString();
        history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
    }

    /* ── Scoring ──────────────────────────────────────────── */
    // A variant is eligible when the chosen side fielded it in the chosen era.
    // "Haven't picked" before 3050 means the Inner Sphere: the Clans are not
    // in the game yet for anyone starting with a Succession Wars box.
    function eligible(v, a) {
        var eras = a.e === 'any' ? Object.keys(v.a) : [a.e];
        for (var i = 0; i < eras.length; i++) {
            var groups = v.a[eras[i]];
            if (!groups) continue;
            if (a.f === 'any') {
                if (eras[i] === 'sw' || eras[i] === 'sl') {
                    if (groups.indexOf('is') !== -1) return true;
                } else if (groups.length) return true;
            } else if (groups.indexOf(a.f) !== -1) return true;
        }
        return false;
    }

    function simple(v) {
        var types = {};
        v.w.forEach(function (w) { types[w.replace(/^\d+x /, '')] = 1; });
        return Object.keys(types).length <= 3;
    }

    function pickVariant(m, a) {
        var style = STYLE[a.r];
        var best = null, bestScore = -1e9;
        m.vars.forEach(function (v) {
            if (!eligible(v, a)) return;
            var s = 0;
            if (style && style.main.indexOf(v.role) !== -1) s += 100;
            else if (style && style.near.indexOf(v.role) !== -1) s += 40;
            if (v.c) s += 70;   // the box / record-sheet classic beats a closer role fit
            if (v.tech === 'Inner Sphere' || v.tech === 'Clan') s += 10;
            if (simple(v)) s += 5;
            s -= (parseInt(v.yr, 10) || 3200) / 1000;   // earliest wins a tie
            if (s > bestScore) { bestScore = s; best = v; }
        });
        return best;
    }

    function ownedSources(m, a) {
        var out = [];
        m.boxes.forEach(function (id) {
            if (a.boxes.indexOf(id) !== -1) out.push(boxById(id).name);
        });
        m.packs.forEach(function (i) {
            if (a.packs.indexOf(i) !== -1) out.push(data.packs[i].name);
        });
        return out;
    }

    function boxById(id) {
        for (var i = 0; i < data.boxes.length; i++) if (data.boxes[i].id === id) return data.boxes[i];
        return null;
    }

    function score(m, a) {
        var v = pickVariant(m, a);
        if (!v) return null;
        var s = 0, why = [];
        var cls = weightClass(m.tons);
        if (a.w !== 'any') {
            var d = Math.abs(WEIGHT_ORDER.indexOf(cls) - WEIGHT_ORDER.indexOf(a.w));
            if (d === 0) { s += 30; why.push('A ' + cls + ' \u2019Mech, like you asked for'); }
            else if (d === 1) s += 6;
            else s -= 20;
        }
        var style = STYLE[a.r];
        if (style) {
            if (style.main.indexOf(v.role) !== -1) {
                s += 28; why.push(v.role + ': built for ' + STYLE_TEXT[a.r]);
            } else if (style.near.indexOf(v.role) !== -1) {
                s += 10;
            } else s -= 6;
        }
        if (a.f !== 'any' || a.e !== 'any') {
            var who = a.f !== 'any' ? FACTION_TEXT[a.f] : 'the Inner Sphere';
            var when = a.e !== 'any' ? ' in ' + ERA_TEXT[a.e] : '';
            if (a.f !== 'any' || a.e === 'sw' || a.e === 'sl') why.push('Fielded by ' + who + when);
            else why.push('In service' + when);
        }
        if (m.adv === 'start' && v.c) { s += 14; why.push(ADVICE.start); }
        else if (m.adv === 'start') s += 6;
        else if (m.adv === 'later') s += 4;
        else if (m.adv === 'avoid') s -= 10;
        if (m.guide) s += 6;
        // Someone playing a Clan wants Clan 'Mechs, not captured Inner Sphere ones.
        var clanSide = a.f === 'clan' || /^c(w|jf|gb|sj)$/.test(a.f);
        if (clanSide && m.tech === 'Clan') s += 18;
        if (v.tech === 'Inner Sphere') s += 3;
        if (simple(v)) { s += 4; why.push('Only a few weapon types to track'); }
        if (/Quad/.test(v.cfg)) s -= 15;
        var owned = ownedSources(m, a);
        if (owned.length) { s += 22; why.unshift('Already on your shelf (' + owned[0] + ')'); }
        // Close to the middle of the chosen class breaks ties toward mediums.
        s -= Math.abs(m.tons - (a.w !== 'any' ? (WEIGHT[a.w][0] + WEIGHT[a.w][1]) / 2 : 55)) / 20;
        return { m: m, v: v, s: s, why: why.slice(0, 4), owned: owned, cls: cls };
    }

    /* ── Rendering ────────────────────────────────────────── */
    function card(r, i) {
        var m = r.m, v = r.v;
        var li = el('li', 'mf-card' + (i === 0 ? ' is-top' : ''));
        var h = el('h3', '', m.n + ' ');
        if (m.alt) h.appendChild(el('span', 'mf-alt', '(' + m.alt + ')'));
        li.appendChild(h);
        li.appendChild(el('p', 'mf-meta', m.tons + ' tons \u00b7 ' + r.cls + ' \u00b7 ' + (v.role || 'No role') + (m.tech === 'Clan' ? ' \u00b7 Clan' : '')));

        var tags = el('div', 'mf-tags');
        if (i === 0) tags.appendChild(el('span', 'mf-tag', 'Best match'));
        if (r.owned.length) tags.appendChild(el('span', 'mf-tag own', 'You own this'));
        if (m.adv === 'start') tags.appendChild(el('span', 'mf-tag', 'Beginner pick'));
        if (m.adv === 'avoid') tags.appendChild(el('span', 'mf-tag warn', 'Tricky for beginners'));
        if (tags.childNodes.length) li.appendChild(tags);

        var p = el('p', 'mf-variant');
        p.appendChild(document.createTextNode('Start with the '));
        p.appendChild(el('b', '', m.n + ' ' + v.v));
        p.appendChild(document.createTextNode(': ' + v.w.join(', ') + '. ' + v.mv + '. ' +
            (v.bv ? v.bv + ' BV' : '') + (v.pv ? ' / ' + v.pv + ' PV' : '') + '.'));
        li.appendChild(p);

        if (r.why.length) {
            var ul = el('ul', 'mf-why');
            r.why.forEach(function (w) { ul.appendChild(el('li', '', w)); });
            li.appendChild(ul);
        }

        var act = el('div', 'mf-actions');
        if (m.guide) {
            var g = el('a', '', 'Read the guide');
            g.href = '/' + m.guide;
            act.appendChild(g);
        }
        if (r.owned.length) {
            act.appendChild(el('span', 'mf-have', 'In your ' + r.owned.join(', ')));
        } else if (m.packs.length) {
            var pk = data.packs[m.packs[0]];
            act.appendChild(shopLink(packLink(pk), pk.name + ' on Amazon', !!m.guide));
        } else if (m.boxes.indexOf('core26') !== -1) {
            act.appendChild(shopLink(amazonSearch('BattleTech Core Box 2026'), 'In the Core Box: Amazon', !!m.guide));
        } else {
            act.appendChild(shopLink(amazonSearch('BattleTech ' + (m.alt || m.n) + ' miniature'), 'Find the mini on Amazon', !!m.guide));
        }
        li.appendChild(act);
        return li;
    }

    function nextPack(ranked, a) {
        var top = {};
        ranked.slice(0, 15).forEach(function (r, i) { if (!r.owned.length) top[r.m.n] = 15 - i; });
        var best = null, bestScore = 0, bestHits = [];
        data.packs.forEach(function (p, i) {
            if (p.gone || a.packs.indexOf(i) !== -1) return;
            var s = 0, hits = [];
            p.mechs.forEach(function (n) { if (top[n]) { s += top[n]; hits.push(n); } });
            if (hits.length >= 2 && s > bestScore) { best = p; bestScore = s; bestHits = hits; }
        });
        els.next.textContent = '';
        if (!best) { els.next.hidden = true; return; }
        els.next.appendChild(el('h3', '', 'Best next ForcePack for you: ' + best.name));
        els.next.appendChild(el('p', '', bestHits.length + ' of its ' + best.mechs.length +
            ' \u2019Mechs match your answers: ' + bestHits.join(', ') +
            '. One box gets you a playable ' + (best.size === 5 ? 'Star' : 'lance') +
            ' (' + best.mechs.join(', ') + ').'));
        els.next.appendChild(shopLink(packLink(best), 'See it on Amazon', false)).className = 'mf-btn';
        els.next.hidden = false;
    }

    function summaryText(a, n) {
        var bits = [];
        if (a.w !== 'any') bits.push(a.w);
        if (a.r !== 'any') bits.push('good at ' + STYLE_TEXT[a.r]);
        var s = 'Top ' + n + ' \u2019Mechs';
        if (bits.length) s += ' that are ' + bits.join(' and ');
        if (a.f !== 'any') s += ' for ' + FACTION_TEXT[a.f];
        if (a.e !== 'any') s += ' in ' + ERA_TEXT[a.e];
        return s + '.';
    }

    function render() {
        if (!data) return;
        var a = answers();
        writeUrl(a);
        var ranked = [];
        data.mechs.forEach(function (m) { var r = score(m, a); if (r) ranked.push(r); });
        ranked.sort(function (x, y) { return y.s - x.s; });

        els.cards.textContent = '';
        if (!ranked.length) {
            els.summary.textContent = 'Nothing in plastic matches that side and era. Try \u201cAny era\u201d, or a different faction: not every side fielded \u2019Mechs in every period.';
            els.next.hidden = true;
        } else {
            var shown = ranked.slice(0, SHOW);
            els.summary.textContent = summaryText(a, shown.length);
            shown.forEach(function (r, i) { els.cards.appendChild(card(r, i)); });
            var toLb = document.getElementById('mf-to-lb');
            if (toLb) {
                var names = shown.slice(0, 4).map(function (r) { return r.m.n + ' ' + r.v.v; });
                toLb.href = '/lance-builder?add=' + btoa(unescape(encodeURIComponent(
                    JSON.stringify({ n: 'From Mech Finder', u: names })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
            }
            nextPack(ranked, a);
        }

        var unscored = [];
        a.boxes.forEach(function (id) {
            var b = boxById(id);
            if (b && b.unscored.length) unscored = unscored.concat(b.unscored);
        });
        els.owned.textContent = '';
        if (unscored.length) {
            els.owned.appendChild(document.createTextNode('Your ' + unscored.join(' and ') +
                ' are new for 2026 and not in the Master Unit List data yet, so they are not ranked here. They are both solid first \u2019Mechs: play them first, then come back for what to add. '));
            var l = el('a', '', 'What is in each box');
            l.href = '/articles/best-starter-sets';
            els.owned.appendChild(l);
            els.owned.hidden = false;
        } else els.owned.hidden = true;
        els.results.setAttribute('aria-busy', 'false');
    }

    /* ── Setup ────────────────────────────────────────────── */
    function checkbox(name, value, text, small) {
        var label = el('label');
        var input = el('input');
        input.type = 'checkbox';
        input.name = name;
        input.value = value;
        var span = el('span', '', text + ' ');
        if (small) span.appendChild(el('small', '', small));
        label.appendChild(input);
        label.appendChild(span);
        return label;
    }

    function build() {
        data.boxes.forEach(function (b) {
            els.boxes.appendChild(checkbox('box', b.id, b.name, b.mechs.length + ' \u2019Mechs'));
        });
        data.packs.forEach(function (p, i) {
            els.packs.appendChild(checkbox('pack', String(i), p.name));
        });
        readUrl();
        form.addEventListener('change', render);
        form.addEventListener('submit', function (e) { e.preventDefault(); render(); });
        els.copy.addEventListener('click', function () {
            var done = function () { els.copied.textContent = 'Link copied.'; };
            if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, function () {
                els.copied.textContent = location.href;
            });
            else els.copied.textContent = location.href;
        });
        render();
    }

    fetch(DATA_URL)
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) { data = d; build(); })
        .catch(function () {
            els.summary.textContent = 'The \u2019Mech list did not load. Check your connection and refresh the page.';
            els.results.setAttribute('aria-busy', 'false');
        });
})();
