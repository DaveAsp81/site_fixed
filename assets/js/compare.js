/* Mech Compare: put up to three variants side by side.
 *
 * Data: /assets/data/compare.json, a slim copy of mechs.json written by
 * build-scripts/build_compare_data.py (re-run it when mechs.json changes and
 * bump DATA_V below so browsers drop their cached copy).
 *
 * State lives in the URL (?m=id1,id2,id3) so a comparison can be shared.
 */
(function () {
    'use strict';

    var DATA_V = '2026-12-18.3';
    var MAX = 3;
    var DEFAULT = ['marauder-mad-3r', 'warhammer-whm-6r', 'archer-arc-2r'];
    var TIERS = {
        pick: 'Worth it', solid: 'Solid', situational: 'Situational', trap: 'Trap'
    };

    var root = document.getElementById('cmp-app');
    if (!root) { return; }
    var slotsEl = document.getElementById('cmp-slots');
    var tableEl = document.getElementById('cmp-table');
    var statusEl = document.getElementById('cmp-status');
    var shareBtn = document.getElementById('cmp-share');
    var shareMsg = document.getElementById('cmp-share-msg');
    var toLb = document.getElementById('cmp-to-lb');
    // base64url, matching the Lance Builder's ?add= and ?force= links
    function b64u(s) {
        return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    var byId = {};       // variant id -> {v, c}
    var searchIndex = []; // {key, v, c}
    var picked = [];     // variant ids, may hold null for an empty slot

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) { e.className = cls; }
        if (text !== undefined && text !== null) { e.textContent = text; }
        return e;
    }

    function chassisName(c) {
        // The guides lead with the Inner Sphere name a Clan design is best
        // known by ("Timber Wolf"), with the data's name in brackets.
        return c.al && c.al.length ? c.al[0] + ' (' + c.c + ')' : c.c;
    }

    function fullName(rec) {
        return chassisName(rec.c) + ' ' + rec.v.n;
    }

    function sortVariants(vs) {
        return vs.slice().sort(function (a, b) {
            return (parseInt(a.y, 10) || 9999) - (parseInt(b.y, 10) || 9999) ||
                a.n.localeCompare(b.n);
        });
    }

    // ── load ─────────────────────────────────────────────────────────
    fetch('/assets/data/compare.json?v=' + DATA_V)
        .then(function (r) {
            if (!r.ok) { throw new Error('HTTP ' + r.status); }
            return r.json();
        })
        .then(function (data) {
            data.forEach(function (c) {
                c.v = sortVariants(c.v);
                var names = [c.c].concat(c.al || []).join(' ').toLowerCase();
                c.v.forEach(function (v) {
                    byId[v.id] = { v: v, c: c };
                    searchIndex.push({
                        key: (names + ' ' + v.n + ' ' + v.id).toLowerCase(),
                        chassisKey: names,
                        v: v, c: c
                    });
                });
            });
            statusEl.hidden = true;
            picked = readUrl();
            if (!picked.length) { picked = DEFAULT.filter(function (id) { return byId[id]; }); }
            while (picked.length < MAX) { picked.push(null); }
            renderSlots();
            renderTable();
            root.classList.add('is-ready');
        })
        .catch(function () {
            statusEl.textContent = 'The mech data did not load. Check your connection and refresh the page.';
            statusEl.classList.add('is-error');
        });

    function readUrl() {
        var m = new URLSearchParams(location.search).get('m');
        if (!m) { return []; }
        return m.split(',').filter(function (id) { return byId[id]; }).slice(0, MAX);
    }

    function writeUrl() {
        var ids = picked.filter(Boolean);
        var url = location.pathname + (ids.length ? '?m=' + ids.join(',') : '');
        history.replaceState(null, '', url);
    }

    // ── search ───────────────────────────────────────────────────────
    function search(q) {
        var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
        if (!terms.length) { return []; }
        var hits = searchIndex.filter(function (r) {
            return terms.every(function (t) { return r.key.indexOf(t) !== -1; });
        });
        // Chassis-name matches first, then by tonnage and intro year.
        hits.sort(function (a, b) {
            var as = a.chassisKey.indexOf(terms[0]) === 0 ? 0 : 1;
            var bs = b.chassisKey.indexOf(terms[0]) === 0 ? 0 : 1;
            return as - bs || a.c.c.localeCompare(b.c.c) ||
                (parseInt(a.v.y, 10) || 9999) - (parseInt(b.v.y, 10) || 9999);
        });
        return hits.slice(0, 40);
    }

    // ── slots ────────────────────────────────────────────────────────
    function renderSlots() {
        slotsEl.textContent = '';
        picked.forEach(function (id, i) { slotsEl.appendChild(slotCard(id, i)); });
    }

    function slotCard(id, i) {
        var card = el('div', 'cmp-slot');
        var head = el('div', 'cmp-slot-head');
        head.appendChild(el('span', 'cmp-slot-num', 'Mech ' + (i + 1)));
        card.appendChild(head);

        if (id) {
            var rec = byId[id];
            card.classList.add('is-filled');
            var name = el('p', 'cmp-slot-name');
            name.appendChild(el('span', 'cmp-slot-chassis', chassisName(rec.c)));
            name.appendChild(el('span', 'cmp-slot-variant', ' ' + rec.v.n));
            card.appendChild(name);

            var lab = el('label', 'cmp-slot-label', 'Variant');
            var sel = el('select', 'cmp-select');
            var selId = 'cmp-var-' + i;
            sel.id = selId;
            lab.setAttribute('for', selId);
            rec.c.v.forEach(function (v) {
                var o = el('option', null, v.n + ' (' + (v.y || '?') + ', ' + v.bv + ' BV)');
                o.value = v.id;
                if (v.id === id) { o.selected = true; }
                sel.appendChild(o);
            });
            sel.addEventListener('change', function () { setSlot(i, sel.value, selId); });
            card.appendChild(lab);
            card.appendChild(sel);

            var row = el('div', 'cmp-slot-actions');
            var change = el('button', 'cmp-btn-link', 'Change mech');
            change.type = 'button';
            change.addEventListener('click', function () {
                var c = slotCard(null, i);
                card.replaceWith(c);
                var input = c.querySelector('input');
                if (input) { input.focus(); }
            });
            var remove = el('button', 'cmp-btn-link', 'Remove');
            remove.type = 'button';
            remove.setAttribute('aria-label', 'Remove mech ' + (i + 1));
            remove.addEventListener('click', function () { setSlot(i, null); });
            row.appendChild(change);
            row.appendChild(remove);
            card.appendChild(row);
            return card;
        }

        var inputId = 'cmp-search-' + i;
        var listId = 'cmp-results-' + i;
        var slab = el('label', 'cmp-slot-label', 'Find a mech');
        slab.setAttribute('for', inputId);
        var input = el('input', 'cmp-input');
        input.type = 'search';
        input.id = inputId;
        input.placeholder = 'e.g. Atlas, Timber Wolf, WHM-6R';
        input.autocomplete = 'off';
        input.setAttribute('role', 'combobox');
        input.setAttribute('aria-autocomplete', 'list');
        input.setAttribute('aria-expanded', 'false');
        input.setAttribute('aria-controls', listId);
        var list = el('ul', 'cmp-results');
        list.id = listId;
        list.setAttribute('role', 'listbox');
        list.hidden = true;
        var active = -1;

        function close() {
            list.hidden = true;
            input.setAttribute('aria-expanded', 'false');
            input.removeAttribute('aria-activedescendant');
            active = -1;
        }

        function highlight(n) {
            var items = list.querySelectorAll('li[role="option"]');
            if (!items.length) { return; }
            active = (n + items.length) % items.length;
            items.forEach(function (li, k) { li.setAttribute('aria-selected', k === active ? 'true' : 'false'); });
            input.setAttribute('aria-activedescendant', items[active].id);
            items[active].scrollIntoView({ block: 'nearest' });
        }

        input.addEventListener('input', function () {
            var hits = search(input.value);
            list.textContent = '';
            active = -1;
            if (!input.value.trim()) { close(); return; }
            if (!hits.length) {
                list.appendChild(el('li', 'cmp-noresult', 'No mech matches that.'));
            }
            hits.forEach(function (h, k) {
                var li = el('li', 'cmp-result');
                li.id = listId + '-' + k;
                li.setAttribute('role', 'option');
                li.setAttribute('aria-selected', 'false');
                li.dataset.id = h.v.id;
                li.appendChild(el('span', 'cmp-r-name', chassisName(h.c) + ' ' + h.v.n));
                li.appendChild(el('span', 'cmp-r-meta', h.v.t + 't \u00b7 ' + (h.v.y || '?') + ' \u00b7 ' + h.v.bv + ' BV'));
                // mousedown, not click, so it lands before the input blurs.
                li.addEventListener('mousedown', function (e) {
                    e.preventDefault();
                    setSlot(i, h.v.id);
                });
                list.appendChild(li);
            });
            list.hidden = false;
            input.setAttribute('aria-expanded', 'true');
        });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') { e.preventDefault(); highlight(active + 1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); highlight(active - 1); }
            else if (e.key === 'Enter') {
                var items = list.querySelectorAll('li[role="option"]');
                var li = items[active >= 0 ? active : 0];
                if (li) { e.preventDefault(); setSlot(i, li.dataset.id); }
            } else if (e.key === 'Escape') { close(); }
        });
        input.addEventListener('blur', function () { setTimeout(close, 150); });

        card.appendChild(slab);
        card.appendChild(input);
        card.appendChild(list);
        return card;
    }

    function setSlot(i, id, focusId) {
        picked[i] = id;
        renderSlots();
        renderTable();
        writeUrl();
        var f = focusId ? document.getElementById(focusId) : null;
        if (f) { f.focus(); }
    }

    // ── comparison table ─────────────────────────────────────────────
    function num(x) { return typeof x === 'number' ? x : parseInt(x, 10); }

    function moveHeat(v) {
        // Running adds 2 heat; jumping adds 1 per hex, minimum 3.
        var jump = v.mv[2] ? Math.max(3, v.mv[2]) : 0;
        return Math.max(2, jump);
    }

    function rowsFor(recs) {
        var R = [];
        function add(group, label, cells, better, opts) {
            R.push({ group: group, label: label, cells: cells, better: better, opts: opts || {} });
        }
        add('Cost', 'Battle Value', recs.map(function (r) { return { v: r.v.bv, t: r.v.bv.toLocaleString() }; }), null);
        add('Cost', 'Point Value (Alpha Strike)', recs.map(function (r) { return { v: r.v.pv, t: String(r.v.pv) }; }), null);
        add('Cost', 'Tonnage', recs.map(function (r) { return { v: r.v.t, t: r.v.t + ' tons' }; }), null);

        add('Movement', 'Walk', recs.map(function (r) { return { v: r.v.mv[0], t: String(r.v.mv[0]) }; }), 'high');
        add('Movement', 'Run', recs.map(function (r) { return { v: r.v.mv[1], t: String(r.v.mv[1]) }; }), 'high');
        add('Movement', 'Jump', recs.map(function (r) { return { v: r.v.mv[2], t: r.v.mv[2] ? String(r.v.mv[2]) : '\u2014' }; }), 'high');
        add('Movement', 'Engine', recs.map(function (r) { return { t: r.v.e }; }), null);

        add('Weapons', 'Weapons', recs.map(function (r) { return { list: r.v.w }; }), null);
        var bands = ['Short', 'Medium', 'Long'];
        if (recs.some(function (r) { return r.v.d[3]; })) { bands.push('Extreme'); }
        bands.forEach(function (band, k) {
            add('Weapons', band + ' range damage (Alpha Strike)', recs.map(function (r) { return { v: r.v.d[k], t: String(r.v.d[k]) }; }), 'high', { bar: 6 });
        });

        add('Heat', 'Heat sinks', recs.map(function (r) { return { t: r.v.hs + ' (sinks ' + r.v.dis + ')' }; }), null);
        add('Heat', 'Heat if every weapon fires', recs.map(function (r) {
            return { v: r.v.ht, t: r.v.ht + (r.v.hp ? '+' : '') };
        }), null);
        add('Heat', 'Heat left over, standing still', recs.map(function (r) {
            var n = r.v.ht - r.v.dis;
            return { v: n, t: heatText(n, r.v.hp), cls: n > 0 ? 'is-hot' : 'is-cool' };
        }), 'low');
        add('Heat', 'Heat left over, moving flat out', recs.map(function (r) {
            var n = r.v.ht + moveHeat(r.v) - r.v.dis;
            return { v: n, t: heatText(n, r.v.hp), cls: n > 0 ? 'is-hot' : 'is-cool' };
        }), 'low');

        add('Toughness', 'Armour (Alpha Strike)', recs.map(function (r) { return { v: r.v.a, t: String(r.v.a) }; }), 'high', { bar: 14 });
        add('Toughness', 'Structure (Alpha Strike)', recs.map(function (r) { return { v: r.v.s, t: String(r.v.s) }; }), 'high', { bar: 10 });
        add('Toughness', 'Special abilities', recs.map(function (r) { return { t: r.v.ab ? r.v.ab.split(',').join(', ') : '\u2014' }; }), null);

        add('Background', 'Role', recs.map(function (r) { return { t: r.v.r }; }), null);
        add('Background', 'Technology', recs.map(function (r) { return { t: r.v.tech }; }), null);
        add('Background', 'Introduced', recs.map(function (r) { return { t: (r.v.y || '?') + ' (' + r.v.era + ')' }; }), null);

        add('Verdict', 'Guide verdict', recs.map(function (r) { return { tier: r.v.tr, guide: r.c.g, chassis: chassisName(r.c) }; }), null);
        return R;
    }

    function heatText(n, partial) {
        if (n > 0) { return '+' + n + (partial ? '+' : '') + ' heat'; }
        return (partial ? 'about ' : '') + 'none (' + Math.abs(n) + ' spare)';
    }

    function renderTable() {
        var recs = picked.map(function (id) { return id ? byId[id] : null; }).filter(Boolean);
        tableEl.textContent = '';
        shareBtn.hidden = recs.length < 1;
        if (toLb) {
            toLb.hidden = recs.length < 1;
            var ids = picked.filter(function (id) { return id && byId[id]; });
            toLb.href = '/lance-builder?add=' + b64u(JSON.stringify({ n: 'From Mech Compare', u: ids }));
        }
        if (recs.length < 2) {
            tableEl.appendChild(el('p', 'cmp-empty', recs.length ?
                'Pick at least one more mech to compare.' : 'Pick two or three mechs above to compare them.'));
            return;
        }
        var n = recs.length;
        tableEl.style.setProperty('--cols', n);

        var head = el('div', 'cmp-row cmp-head');
        head.appendChild(el('div', 'cmp-label', ''));
        recs.forEach(function (r) {
            var c = el('div', 'cmp-cell cmp-colhead');
            c.appendChild(el('span', 'cmp-colhead-chassis', chassisName(r.c)));
            c.appendChild(el('span', 'cmp-colhead-variant', r.v.n));
            head.appendChild(c);
        });
        tableEl.appendChild(head);

        var lastGroup = null;
        rowsFor(recs).forEach(function (row) {
            if (row.group !== lastGroup) {
                var g = el('div', 'cmp-group', row.group);
                g.setAttribute('role', 'heading');
                g.setAttribute('aria-level', '3');
                tableEl.appendChild(g);
                lastGroup = row.group;
            }
            var best = null;
            if (row.better) {
                var vals = row.cells.map(function (c) { return num(c.v); });
                var target = row.better === 'high' ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
                var allSame = vals.every(function (x) { return x === vals[0]; });
                if (!allSame) { best = target; }
            }
            var r = el('div', 'cmp-row');
            r.appendChild(el('div', 'cmp-label', row.label));
            row.cells.forEach(function (cell, k) {
                var c = el('div', 'cmp-cell');
                c.setAttribute('data-mech', fullName(recs[k]));
                if (cell.list) {
                    var ul = el('ul', 'cmp-wlist');
                    cell.list.forEach(function (w) { ul.appendChild(el('li', null, w)); });
                    c.appendChild(ul);
                } else if ('tier' in cell) {
                    if (cell.tier) {
                        c.appendChild(el('span', 'tier tier-' + cell.tier, TIERS[cell.tier]));
                    } else {
                        c.appendChild(el('span', 'cmp-muted', cell.guide ? 'Not rated' : 'No guide yet'));
                    }
                    if (cell.guide) {
                        var a = el('a', 'cmp-guide-link', cell.chassis + ' guide \u2192');
                        a.href = '/' + cell.guide;
                        c.appendChild(a);
                    }
                } else {
                    var span = el('span', 'cmp-val' + (cell.cls ? ' ' + cell.cls : ''), cell.t);
                    c.appendChild(span);
                    if (row.opts.bar && typeof cell.v === 'number') {
                        var bar = el('span', 'cmp-bar');
                        bar.setAttribute('aria-hidden', 'true');
                        var fill = el('span');
                        fill.style.width = Math.min(100, cell.v / row.opts.bar * 100) + '%';
                        bar.appendChild(fill);
                        c.appendChild(bar);
                    }
                    if (best !== null && num(cell.v) === best) {
                        c.classList.add('is-best');
                        var sr = el('span', 'sr-only', ' (best)');
                        c.appendChild(sr);
                    }
                }
                r.appendChild(c);
            });
            tableEl.appendChild(r);
        });
    }

    // ── presets and sharing ──────────────────────────────────────────
    document.querySelectorAll('[data-preset]').forEach(function (b) {
        b.addEventListener('click', function () {
            var ids = b.getAttribute('data-preset').split(',').filter(function (id) { return byId[id]; });
            picked = ids.slice(0, MAX);
            while (picked.length < MAX) { picked.push(null); }
            renderSlots();
            renderTable();
            writeUrl();
            tableEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    shareBtn.addEventListener('click', function () {
        writeUrl();
        var url = location.href;
        function done(msg) {
            shareMsg.textContent = msg;
            setTimeout(function () { shareMsg.textContent = ''; }, 4000);
        }
        if (navigator.share && matchMedia('(pointer: coarse)').matches) {
            navigator.share({ title: document.title, url: url }).catch(function () {});
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(url).then(function () { done('Link copied.'); },
                function () { done(url); });
        } else {
            done(url);
        }
    });
}());
