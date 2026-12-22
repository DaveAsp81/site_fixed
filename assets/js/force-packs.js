/* Force Packs lookup: filters the A to Z table on /force-packs as you type.
   The table is in the page itself (written by build-scripts/build_force_packs.py),
   so everything still works, just without the search box, if this doesn't load.
   ?mech=Name in the address fills the box in. */
(function () {
    'use strict';

    var form = document.getElementById('fp-form');
    var input = document.getElementById('fp-q');
    var tries = document.getElementById('fp-try');
    var count = document.getElementById('fp-count');
    var results = document.getElementById('fp-results');
    var all = document.getElementById('fp-all');
    var table = document.getElementById('fp-az');
    if (!form || !table) return;

    var MAX = 12;
    var lastSent = '';

    function key(s) { return s.toLowerCase().replace(/[^a-z0-9 ]/g, ''); }

    var rows = Array.prototype.map.call(table.tBodies[0].rows, function (tr) {
        return { tr: tr, n: key(tr.getAttribute('data-n')), alt: key(tr.getAttribute('data-alt')) };
    });

    // 0 exact, 0.5 exact other name, 1 starts the name, 2 starts a later word or the other name, 3 anywhere
    function rank(r, q) {
        if (r.n === q) return 0;
        if (r.alt === q) return 0.5;
        if (r.n.indexOf(q) === 0) return 1;
        if ((' ' + r.n + ' ' + r.alt).indexOf(' ' + q) !== -1) return 2;
        if (r.n.indexOf(q) !== -1 || r.alt.indexOf(q) !== -1) return 3;
        return -1;
    }

    function show() {
        var q = key(input.value).trim();
        results.textContent = '';
        if (!q) { count.textContent = ''; return; }
        var hits = rows.map(function (r, i) { return { r: r, i: i, s: rank(r, q) }; })
            .filter(function (h) { return h.s !== -1; })
            .sort(function (a, b) { return a.s - b.s || a.i - b.i; });
        if (!hits.length) {
            count.textContent = 'No box we list has a match for "' + input.value.trim() + '". Check the spelling, or try its other name.';
            return;
        }
        count.textContent = hits.length === 1 ? '1 match' :
            hits.length + ' matches' + (hits.length > MAX ? ', showing the first ' + MAX : '');
        var t = document.createElement('table');
        t.className = 'comparison-table';
        t.appendChild(table.tHead.cloneNode(true));
        var body = t.appendChild(document.createElement('tbody'));
        hits.slice(0, MAX).forEach(function (h) { body.appendChild(h.r.tr.cloneNode(true)); });
        results.appendChild(t);
    }

    function track() {
        var q = input.value.trim().slice(0, 40);
        if (!q || q === lastSent) return;
        lastSent = q;
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'force_pack_lookup', {
                mech: q, found: results.firstChild ? 'yes' : 'no'
            });
        }
    }

    form.hidden = tries.hidden = false;
    all.open = false;
    input.addEventListener('input', show);
    input.addEventListener('change', track);
    form.addEventListener('submit', function (e) { e.preventDefault(); show(); track(); });
    tries.addEventListener('click', function (e) {
        if (e.target.tagName !== 'BUTTON') return;
        input.value = e.target.textContent;
        show();
        track();
    });

    var preset = new URLSearchParams(location.search).get('mech');
    if (preset) { input.value = preset.slice(0, 40); show(); }
})();
