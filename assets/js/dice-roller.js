/* BattleTech HQ dice and hit location roller.
 *
 * Classic BattleTech tables, updated for the 2026 BattleTech Core Rulebook
 * (Catalyst master changelog v2, June 2026): punch and kick -1, punch table
 * reversed to match the standard table, UACs no longer jam, MRM -1 and MG
 * array +2 on the Cluster Hits roll, aimed shots 4+ on 1d6, +1 per extra target.
 * Earlier tables (Total Warfare / BattleMech Manual):
 * to-hit modifiers, BattleMech hit location (weapon, punch, kick),
 * Cluster Hits Table, Determining Critical Hits and critical slot rolls.
 * Everything runs locally; the only thing stored is the recent-roll log.
 */
(function () {
    'use strict';

    // ── dice ───────────────────────────────────────────────────────────
    // Unbiased d6 from crypto where available (rejection sampling).
    function d6() {
        if (window.crypto && window.crypto.getRandomValues) {
            var b = new Uint8Array(1);
            do { window.crypto.getRandomValues(b); } while (b[0] >= 252);
            return (b[0] % 6) + 1;
        }
        return Math.floor(Math.random() * 6) + 1;
    }
    function roll2() { var a = d6(), b = d6(); return { dice: [a, b], total: a + b }; }

    // Ways to make each 2d6 total, index = total.
    var WAYS = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
    function chanceAtLeast(tn) {
        if (tn <= 2) { return 100; }
        if (tn > 12) { return 0; }
        var n = 0;
        for (var t = tn; t <= 12; t++) { n += WAYS[t]; }
        return Math.round(n / 36 * 100);
    }

    // ── tables ─────────────────────────────────────────────────────────
    var NAMES = {
        HD: 'Head', CT: 'Center Torso', LT: 'Left Torso', RT: 'Right Torso',
        LA: 'Left Arm', RA: 'Right Arm', LL: 'Left Leg', RL: 'Right Leg'
    };
    // BattleMech Hit Location Table, 2d6 -> location. Index 0 = roll of 2.
    var HIT = {
        left:  ['LT', 'LL', 'LA', 'LA', 'LL', 'LT', 'CT', 'RT', 'RA', 'RL', 'HD'],
        front: ['CT', 'RA', 'RA', 'RL', 'RT', 'CT', 'LT', 'LL', 'LA', 'LA', 'HD'],
        right: ['RT', 'RL', 'RA', 'RA', 'RL', 'RT', 'CT', 'LT', 'LA', 'LL', 'HD']
    };
    HIT.rear = HIT.front;
    // Punch Location Table, 1d6. Index 0 = roll of 1. The Core Rulebook
    // reversed the front column so low rolls land on the right, as on the
    // standard table; the side columns already followed that pattern.
    var PUNCH = {
        left:  ['LT', 'LT', 'CT', 'LA', 'LA', 'HD'],
        front: ['RA', 'RT', 'CT', 'LT', 'LA', 'HD'],
        right: ['RT', 'RT', 'CT', 'RA', 'RA', 'HD']
    };
    PUNCH.rear = PUNCH.front;
    // Kick Location Table, 1d6.
    var KICK = {
        left:  ['LL', 'LL', 'LL', 'LL', 'LL', 'LL'],
        front: ['RL', 'RL', 'RL', 'LL', 'LL', 'LL'],
        right: ['RL', 'RL', 'RL', 'RL', 'RL', 'RL']
    };
    KICK.rear = KICK.front;

    // Cluster Hits Table: weapon size -> hits for a roll of 2..12.
    var CLUSTER = {
        2:  [1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2],
        3:  [1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3],
        4:  [1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4],
        5:  [1, 2, 2, 3, 3, 3, 3, 4, 4, 5, 5],
        6:  [2, 2, 3, 3, 4, 4, 4, 5, 5, 6, 6],
        7:  [2, 2, 3, 4, 4, 4, 4, 6, 6, 7, 7],
        8:  [2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 8],
        9:  [3, 3, 4, 5, 5, 5, 5, 7, 7, 9, 9],
        10: [3, 3, 4, 6, 6, 6, 6, 8, 8, 10, 10],
        11: [4, 4, 5, 7, 7, 7, 7, 9, 9, 11, 11],
        12: [4, 4, 5, 8, 8, 8, 8, 10, 10, 12, 12],
        13: [4, 4, 5, 8, 8, 8, 8, 11, 11, 13, 13],
        14: [5, 5, 6, 9, 9, 9, 9, 11, 11, 14, 14],
        15: [5, 5, 6, 9, 9, 9, 9, 12, 12, 15, 15],
        16: [5, 5, 7, 10, 10, 10, 10, 13, 13, 16, 16],
        17: [5, 5, 7, 10, 10, 10, 10, 14, 14, 17, 17],
        18: [6, 6, 8, 11, 11, 11, 11, 14, 14, 18, 18],
        19: [6, 6, 8, 11, 11, 11, 11, 15, 15, 19, 19],
        20: [6, 6, 9, 12, 12, 12, 12, 16, 16, 20, 20],
        21: [7, 7, 9, 13, 13, 13, 13, 17, 17, 21, 21],
        22: [7, 7, 9, 14, 14, 14, 14, 18, 18, 22, 22],
        23: [7, 7, 10, 15, 15, 15, 15, 19, 19, 23, 23],
        24: [8, 8, 10, 16, 16, 16, 16, 20, 20, 24, 24],
        25: [8, 8, 10, 16, 16, 16, 16, 21, 21, 25, 25],
        26: [9, 9, 11, 17, 17, 17, 17, 21, 21, 26, 26],
        27: [9, 9, 11, 17, 17, 17, 17, 22, 22, 27, 27],
        28: [9, 9, 11, 17, 17, 17, 17, 23, 23, 28, 28],
        29: [10, 10, 12, 18, 18, 18, 18, 23, 23, 29, 29],
        30: [10, 10, 12, 18, 18, 18, 18, 24, 24, 30, 30],
        40: [12, 12, 18, 24, 24, 24, 24, 32, 32, 40, 40]
    };

    // size: cluster column; dmg: damage per missile/pellet/shot;
    // group: damage grouping (5 = 5-point clusters, 0 = each one separately).
    // mods: which cluster modifiers apply.
    var WEAPONS = [
        { id: 'lrm5',  label: 'LRM 5',  size: 5,  dmg: 1, group: 5, mods: ['artemis', 'narc', 'ams'] },
        { id: 'lrm10', label: 'LRM 10', size: 10, dmg: 1, group: 5, mods: ['artemis', 'narc', 'ams'] },
        { id: 'lrm15', label: 'LRM 15', size: 15, dmg: 1, group: 5, mods: ['artemis', 'narc', 'ams'] },
        { id: 'lrm20', label: 'LRM 20', size: 20, dmg: 1, group: 5, mods: ['artemis', 'narc', 'ams'] },
        { id: 'srm2',  label: 'SRM 2',  size: 2,  dmg: 2, group: 0, mods: ['artemis', 'narc', 'ams'] },
        { id: 'srm4',  label: 'SRM 4',  size: 4,  dmg: 2, group: 0, mods: ['artemis', 'narc', 'ams'] },
        { id: 'srm6',  label: 'SRM 6',  size: 6,  dmg: 2, group: 0, mods: ['artemis', 'narc', 'ams'] },
        { id: 'ss2',   label: 'Streak 2', size: 2, dmg: 2, group: 0, streak: true, mods: [] },
        { id: 'ss4',   label: 'Streak 4', size: 4, dmg: 2, group: 0, streak: true, mods: [] },
        { id: 'ss6',   label: 'Streak 6', size: 6, dmg: 2, group: 0, streak: true, mods: [] },
        // MRMs: no to-hit penalty any more, -1 on the Cluster Hits roll instead.
        { id: 'mrm10', label: 'MRM 10', size: 10, dmg: 1, group: 5, fixed: -1, mods: ['ams'] },
        { id: 'mrm20', label: 'MRM 20', size: 20, dmg: 1, group: 5, fixed: -1, mods: ['ams'] },
        { id: 'mrm30', label: 'MRM 30', size: 30, dmg: 1, group: 5, fixed: -1, mods: ['ams'] },
        { id: 'mrm40', label: 'MRM 40', size: 40, dmg: 1, group: 5, fixed: -1, mods: ['ams'] },
        // Machine gun arrays: column = MGs linked, +2 on the Cluster Hits roll.
        { id: 'mga2', label: 'MG Array (2)', size: 2, dmg: 2, group: 0, fixed: 2, mods: [] },
        { id: 'mga3', label: 'MG Array (3)', size: 3, dmg: 2, group: 0, fixed: 2, mods: [] },
        { id: 'mga4', label: 'MG Array (4)', size: 4, dmg: 2, group: 0, fixed: 2, mods: [] },
        { id: 'lb2',   label: 'LB 2-X cluster',  size: 2,  dmg: 1, group: 0, mods: [] },
        { id: 'lb5',   label: 'LB 5-X cluster',  size: 5,  dmg: 1, group: 0, mods: [] },
        { id: 'lb10',  label: 'LB 10-X cluster', size: 10, dmg: 1, group: 0, mods: [] },
        { id: 'lb20',  label: 'LB 20-X cluster', size: 20, dmg: 1, group: 0, mods: [] },
        { id: 'uac2',  label: 'Ultra AC/2',  size: 2, dmg: 2,  group: 0, mods: [] },
        { id: 'uac5',  label: 'Ultra AC/5',  size: 2, dmg: 5,  group: 0, mods: [] },
        { id: 'uac10', label: 'Ultra AC/10', size: 2, dmg: 10, group: 0, mods: [] },
        { id: 'uac20', label: 'Ultra AC/20', size: 2, dmg: 20, group: 0, mods: [] },
        { id: 'rac2',  label: 'Rotary AC/2', size: 0, dmg: 2,  group: 0, rac: true, mods: [] },
        { id: 'rac5',  label: 'Rotary AC/5', size: 0, dmg: 5,  group: 0, rac: true, mods: [] }
    ];

    // Target movement modifier (Total Warfare): hexes moved -> modifier.
    function tmm(hexes) {
        if (hexes <= 2) { return 0; }
        if (hexes <= 4) { return 1; }
        if (hexes <= 6) { return 2; }
        if (hexes <= 9) { return 3; }
        if (hexes <= 17) { return 4; }
        if (hexes <= 24) { return 5; }
        return 6;
    }

    // ── state ──────────────────────────────────────────────────────────
    var S = {
        attack: 'wpn', extra: '0', aim: 'CT', piloting: 5,
        gunnery: 4, thexes: 0, amove: '0', tstate: 'none', range: '0', minr: 0, dist: 1,
        lwoods: 0, hwoods: 0, heat: '0', cover: '0', other: 0,
        side: 'front', table: 'std', weapon: 'lrm10', racshots: 6,
        mods: { artemis: false, narc: false, ams: false },
        critloc: 'CT', plaintn: 0
    };
    var KEY = 'bthq-dice-v1';
    var HKEY = 'bthq-dice-history-v1';
    try {
        var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (saved && typeof saved === 'object') {
            Object.keys(S).forEach(function (k) {
                if (k in saved && typeof saved[k] === typeof S[k]) { S[k] = saved[k]; }
            });
        }
    } catch (e) { /* private mode or bad JSON: use defaults */ }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

    var $ = function (id) { return document.getElementById(id); };
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function buzz() { if (navigator.vibrate) { try { navigator.vibrate(15); } catch (e) {} } }
    function diceHtml(dice, red) {
        return '<span class="dr-dice" aria-hidden="true">' + dice.map(function (d) {
            return '<span class="dr-die' + (red ? ' red' : '') + '">' + d + '</span>';
        }).join('') + '</span>';
    }
    function signed(n) { return (n > 0 ? '+' : n < 0 ? '\u2212' : '\u00b1') + Math.abs(n); }

    // ── history ────────────────────────────────────────────────────────
    var hist = [];
    try { hist = JSON.parse(localStorage.getItem(HKEY) || '[]'); if (!Array.isArray(hist)) { hist = []; } } catch (e) { hist = []; }
    function log(text) {
        var d = new Date();
        var t = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
        hist.unshift({ t: t, x: String(text) });
        hist = hist.slice(0, 40);
        try { localStorage.setItem(HKEY, JSON.stringify(hist)); } catch (e) {}
        renderHist();
    }
    function renderHist() {
        var ol = $('hist');
        ol.innerHTML = hist.length ? hist.map(function (h) {
            return '<li><time>' + esc(h.t) + '</time><span>' + esc(h.x) + '</span></li>';
        }).join('') : '<li><span>Nothing rolled yet.</span></li>';
    }

    // ── controls ───────────────────────────────────────────────────────
    function buildSteppers() {
        var els = document.querySelectorAll('[data-step]');
        Array.prototype.forEach.call(els, function (el) {
            var key = el.getAttribute('data-step');
            var min = +el.getAttribute('data-min'), max = +el.getAttribute('data-max');
            var isSigned = el.hasAttribute('data-signed');
            var label = el.getAttribute('aria-labelledby');
            el.setAttribute('role', 'group');
            el.innerHTML = '<button type="button" aria-label="Decrease">\u2212</button>' +
                '<output aria-live="polite"></output>' +
                '<button type="button" aria-label="Increase">+</button>';
            var out = el.querySelector('output');
            if (label) { out.setAttribute('aria-labelledby', label); }
            function show() {
                var v = S[key];
                out.textContent = isSigned ? signed(v) : String(v);
            }
            var btns = el.querySelectorAll('button');
            btns[0].addEventListener('click', function () { if (S[key] > min) { S[key]--; show(); changed(); } });
            btns[1].addEventListener('click', function () { if (S[key] < max) { S[key]++; show(); changed(); } });
            show();
        });
    }
    function syncSeg(seg) {
        var key = seg.getAttribute('data-seg');
        Array.prototype.forEach.call(seg.querySelectorAll('button'), function (b) {
            b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === S[key]));
        });
    }
    function buildSegs() {
        Array.prototype.forEach.call(document.querySelectorAll('[data-seg]'), function (seg) {
            var key = seg.getAttribute('data-seg');
            seg.setAttribute('role', 'group');
            seg.addEventListener('click', function (e) {
                var b = e.target.closest('button');
                if (!b || !seg.contains(b)) { return; }
                S[key] = b.getAttribute('data-v');
                syncSeg(seg);
                changed();
            });
            syncSeg(seg);
        });
    }
    function buildWeapons() {
        var box = $('weapons');
        box.setAttribute('role', 'group');
        box.innerHTML = WEAPONS.map(function (w) {
            return '<button type="button" data-w="' + w.id + '" aria-pressed="false">' + esc(w.label) + '</button>';
        }).join('');
        box.addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) { return; }
            S.weapon = b.getAttribute('data-w');
            changed();
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-mod]'), function (b) {
            b.addEventListener('click', function () {
                var m = b.getAttribute('data-mod');
                S.mods[m] = !S.mods[m];
                changed();
            });
        });
    }
    function weapon() {
        for (var i = 0; i < WEAPONS.length; i++) { if (WEAPONS[i].id === S.weapon) { return WEAPONS[i]; } }
        return WEAPONS[1];
    }

    // ── tabs ───────────────────────────────────────────────────────────
    var TABS = ['tohit', 'loc', 'cluster', 'crit', 'dice'];
    function showTab(name, focus) {
        TABS.forEach(function (t) {
            var tab = $('tab-' + t), on = t === name;
            tab.setAttribute('aria-selected', String(on));
            tab.tabIndex = on ? 0 : -1;
            $('p-' + t).hidden = !on;
            if (on && focus) { tab.focus(); }
        });
        try { history.replaceState(null, '', '#' + name); } catch (e) {}
    }
    function buildTabs() {
        TABS.forEach(function (t, i) {
            var tab = $('tab-' + t);
            tab.addEventListener('click', function () { showTab(t); });
            tab.addEventListener('keydown', function (e) {
                var j = null;
                if (e.key === 'ArrowRight') { j = (i + 1) % TABS.length; }
                if (e.key === 'ArrowLeft') { j = (i + TABS.length - 1) % TABS.length; }
                if (e.key === 'Home') { j = 0; }
                if (e.key === 'End') { j = TABS.length - 1; }
                if (j !== null) { e.preventDefault(); showTab(TABS[j], true); }
            });
        });
        var h = (location.hash || '').slice(1);
        if (TABS.indexOf(h) >= 0) { showTab(h); }
    }

    // ── to-hit ─────────────────────────────────────────────────────────
    var PHYS = { punch: ['Punch', -1], kick: ['Kick', -1] };
    function toHit() {
        var phys = PHYS[S.attack];
        var parts = phys ? [['Piloting', S.piloting]] : [['Gunnery', S.gunnery]];
        if (phys) { parts.push(phys); }
        if (S.extra === '1') { parts.push(['Secondary target', 1]); }
        var am = +S.amove;
        if (am) { parts.push([['', 'Walked', 'Ran', 'Jumped'][am], am]); }
        var t = tmm(S.thexes);
        if (t) { parts.push(['Target moved ' + S.thexes, t]); }
        if (S.tstate === 'jumped') { parts.push(['Target jumped', 1]); }
        if (S.tstate === 'prone') { parts.push(['Target prone', 1]); }
        if (S.tstate === 'proneadj') { parts.push(['Target prone, adjacent', -2]); }
        if (S.tstate === 'immobile') { parts.push(['Target immobile', -4]); }
        var r = phys ? 0 : +S.range;
        if (r) { parts.push([r === 2 ? 'Medium range' : 'Long range', r]); }
        if (!phys && S.minr > 0 && S.dist <= S.minr) { parts.push(['Minimum range', S.minr - S.dist + 1]); }
        if (S.lwoods) { parts.push(['Light woods', S.lwoods]); }
        if (S.hwoods) { parts.push(['Heavy woods', S.hwoods * 2]); }
        var ht = +S.heat;
        if (ht) { parts.push(['Heat', ht]); }
        if (S.cover === '1') { parts.push(['Partial cover', 1]); }
        if (S.other) { parts.push(['Other', S.other]); }
        var tn = parts.reduce(function (a, p) { return a + p[1]; }, 0);
        return { tn: tn, parts: parts };
    }
    function renderToHit() {
        var r = toHit();
        var phys = !!PHYS[S.attack];
        Array.prototype.forEach.call(document.querySelectorAll('[data-phys-only]'), function (el) { el.hidden = !phys; });
        Array.prototype.forEach.call(document.querySelectorAll('[data-wpn-only]'), function (el) { el.hidden = phys; });
        $('tn-num').textContent = r.tn > 12 ? r.tn + ' \u2014 no shot' : (r.tn <= 2 ? r.tn + ' \u2014 auto hit' : r.tn);
        $('tn-odds').textContent = r.tn > 12 ? 'Cannot hit: target number above 12' :
            r.tn <= 2 ? 'Hits automatically' : chanceAtLeast(r.tn) + '% to hit';
        $('tn-break').textContent = r.parts.map(function (p, i) {
            return (i ? signed(p[1]) + ' ' : p[1] + ' ') + p[0];
        }).join('  ');
        $('tohit-roll').disabled = r.tn > 12;
    }
    function doToHit() {
        var r = toHit();
        if (r.tn > 12) { return; }
        var x = roll2();
        var hit = r.tn <= 2 || x.total >= r.tn;
        var html = '<div class="dr-out ' + (hit ? 'hit' : 'miss') + '">' + diceHtml(x.dice) +
            '<span class="headline ' + (hit ? 'hit' : 'miss') + '">' + (hit ? 'HIT' : 'MISS') + '</span>' +
            '<p>Rolled ' + x.total + ' against ' + r.tn + '.</p>';
        if (hit) {
            html += '<button type="button" class="dr-go alt" id="th-to-loc">Roll hit location \u2192</button>' +
                '<button type="button" class="dr-go alt" id="th-to-cl">Roll cluster hits \u2192</button>';
        }
        html += '</div>';
        $('tohit-out').innerHTML = html;
        if (hit) {
            $('th-to-loc').addEventListener('click', function () {
                if (PHYS[S.attack]) { S.table = S.attack; changed(); }
                showTab('loc'); doLoc();
            });
            $('th-to-cl').addEventListener('click', function () { showTab('cluster'); doCluster(); });
        }
        log('To-hit ' + r.tn + ': rolled ' + x.total + ', ' + (hit ? 'hit' : 'miss'));
        buzz();
    }

    // ── hit location ───────────────────────────────────────────────────
    var SIDE_NAMES = { front: 'Front', left: 'Left side', right: 'Right side', rear: 'Rear' };
    var TABLE_NAMES = { std: 'weapon', punch: 'punch', kick: 'kick', aimed: 'aimed shot' };
    function rollLocation(side, table) {
        // Returns {roll, dice, loc, rear, tac}
        var rear = side === 'rear';
        if (table === 'punch' || table === 'kick') {
            var d = d6();
            var loc = (table === 'punch' ? PUNCH : KICK)[side][d - 1];
            return { roll: d, dice: [d], loc: loc, rear: rear && /T$/.test(loc), tac: false };
        }
        var x = roll2();
        var l = HIT[side][x.total - 2];
        return { roll: x.total, dice: x.dice, loc: l, rear: rear && /T$/.test(l), tac: x.total === 2 };
    }
    function locLabel(h) { return NAMES[h.loc] + (h.rear ? ' (rear)' : ''); }
    function locNotes(h) {
        var s = '';
        if (h.tac) { s += '<span class="dr-flag">Through-armour critical</span>'; }
        if (h.loc === 'HD') { s += '<span class="dr-flag warn">Head hit: pilot takes 1 damage</span>'; }
        return s;
    }
    function doAimed() {
        var d = d6();
        if (d >= 4) {
            var h = { roll: d, dice: [d], loc: S.aim, rear: S.side === 'rear' && /T$/.test(S.aim), tac: false };
            $('loc-out').innerHTML = '<div class="dr-out hit">' + diceHtml(h.dice) +
                '<span class="headline hit">' + esc(locLabel(h)) + '</span>' +
                '<p>Aimed shot: rolled ' + d + ' on 1d6, 4+ hits the location you chose.</p>' + locNotes(h) + '</div>';
            log('Aimed shot at ' + NAMES[S.aim] + ': ' + d + ', on target');
            buzz();
            return;
        }
        var miss = rollLocation(S.side, 'std');
        var html = '<div class="dr-out">' + diceHtml([d], true) + diceHtml(miss.dice) +
            '<span class="headline">' + esc(locLabel(miss)) + '</span>' +
            '<p>Aimed shot: rolled ' + d + ' on 1d6, so it lands on the normal table instead (rolled ' + miss.roll + ').</p>' +
            locNotes(miss) + '</div>';
        $('loc-out').innerHTML = html;
        renderLocTable(miss.roll);
        log('Aimed shot at ' + NAMES[S.aim] + ': ' + d + ', off target, ' + miss.roll + ' \u2192 ' + locLabel(miss));
        buzz();
    }
    function doLoc() {
        if (S.table === 'aimed') { doAimed(); return; }
        var h = rollLocation(S.side, S.table);
        var html = '<div class="dr-out">' + diceHtml(h.dice) +
            '<span class="headline">' + esc(locLabel(h)) + '</span>' +
            '<p>' + esc(SIDE_NAMES[S.side]) + ', ' + TABLE_NAMES[S.table] + ' table, rolled ' + h.roll + '.</p>' +
            locNotes(h);
        if (h.tac) {
            html += '<p>Roll on the critical table even if the armour holds.</p>' +
                '<button type="button" class="dr-go alt" id="loc-to-crit">Roll criticals for ' + esc(NAMES[h.loc]) + ' \u2192</button>';
        }
        html += '</div>';
        $('loc-out').innerHTML = html;
        if (h.tac) {
            $('loc-to-crit').addEventListener('click', function () {
                S.critloc = h.loc; changed(); showTab('crit'); doCrit();
            });
        }
        renderLocTable(h.roll);
        log(SIDE_NAMES[S.side] + ' ' + TABLE_NAMES[S.table] + ' hit: ' + h.roll + ' \u2192 ' + locLabel(h) + (h.tac ? ' (TAC)' : ''));
        buzz();
    }
    function renderLocTable(hl) {
        var cols = ['left', 'front', 'right'];
        var colOn = S.side === 'rear' ? 'front' : S.side;
        var tbl, rows = [], caption;
        $('aim-field').hidden = S.table !== 'aimed';
        if (S.table === 'std' || S.table === 'aimed') {
            caption = 'BattleMech hit location (2d6)' + (S.table === 'aimed' ? ', used when an aimed shot rolls 1 to 3' : '');
            for (var r = 2; r <= 12; r++) { rows.push([r, cols.map(function (c) { return HIT[c][r - 2] + (r === 2 ? '*' : ''); })]); }
        } else {
            tbl = S.table === 'punch' ? PUNCH : KICK;
            caption = (S.table === 'punch' ? 'Punch' : 'Kick') + ' location (1d6)';
            for (var p = 1; p <= 6; p++) { rows.push([p, cols.map(function (c) { return tbl[c][p - 1]; })]); }
        }
        var html = '<table class="dr-table"><caption>' + caption + '</caption><thead><tr><th scope="col">Roll</th>' +
            '<th scope="col">Left</th><th scope="col">Front / Rear</th><th scope="col">Right</th></tr></thead><tbody>';
        rows.forEach(function (row) {
            html += '<tr' + (row[0] === hl ? ' class="on"' : '') + '><th scope="row">' + row[0] + '</th>' +
                row[1].map(function (v, i) {
                    return '<td' + (row[0] === hl && cols[i] === colOn ? ' class="col"' : '') + '>' + v + '</td>';
                }).join('') + '</tr>';
        });
        html += '</tbody></table>';
        if (S.table === 'std' || S.table === 'aimed') { html += '<p class="dr-hint" style="margin-top:6px">* A roll of 2 is a through-armour critical chance. Torso hits from the rear land on rear armour.</p>'; }
        $('loc-table').innerHTML = html;
    }

    // ── cluster ────────────────────────────────────────────────────────
    function clusterSize(w) { return w.rac ? S.racshots : w.size; }
    function activeMods(w) {
        return w.mods.filter(function (m) { return S.mods[m]; });
    }
    var MOD_VAL = { artemis: 2, narc: 2, ams: -4 };
    function clusterMod(w) {
        return (w.fixed || 0) + activeMods(w).reduce(function (a, m) { return a + MOD_VAL[m]; }, 0);
    }
    var MOD_NAME = { artemis: 'Artemis IV', narc: 'Narc', ams: 'AMS' };
    function renderCluster() {
        var w = weapon();
        Array.prototype.forEach.call($('weapons').querySelectorAll('button'), function (b) {
            b.setAttribute('aria-pressed', String(b.getAttribute('data-w') === w.id));
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-mod]'), function (b) {
            var m = b.getAttribute('data-mod');
            var ok = w.mods.indexOf(m) >= 0;
            b.disabled = !ok;
            b.style.opacity = ok ? '' : '0.4';
            b.setAttribute('aria-pressed', String(ok && S.mods[m]));
        });
        $('rac-field').hidden = !w.rac;
        var size = clusterSize(w);
        var desc;
        if (w.streak) {
            desc = w.label + ': all ' + size + ' missiles hit, 2 damage each. No cluster roll.';
        } else {
            var per = w.group ? w.dmg + ' damage per missile, in groups of 5' :
                (w.id.indexOf('lb') === 0 ? '1 damage per pellet, each rolls its own location' :
                 (w.id.indexOf('srm') === 0 ? '2 damage per missile, each rolls its own location' :
                  w.dmg + ' damage per shot, each rolls its own location'));
            var mods = clusterMod(w);
            desc = 'Cluster column ' + size + (mods ? ', roll ' + signed(mods) : '') + '. ' + per + '.';
        }
        $('cl-desc').textContent = desc;
    }
    function splitDamage(w, hits) {
        var total = hits * w.dmg, groups = [];
        if (w.group) {
            while (total > 0) { groups.push(Math.min(w.group, total)); total -= w.group; }
        } else {
            for (var i = 0; i < hits; i++) { groups.push(w.dmg); }
        }
        return groups;
    }
    function doCluster() {
        var w = weapon(), size = clusterSize(w), hits, x = null, mod = 0, used;
        if (w.streak) {
            hits = size;
        } else {
            x = roll2();
            mod = clusterMod(w);
            used = Math.max(2, Math.min(12, x.total + mod));
            hits = CLUSTER[size][used - 2];
        }
        var groups = splitDamage(w, hits);
        var locs = groups.map(function (g) { return { dmg: g, h: rollLocation(S.side, 'std') }; });
        var total = groups.reduce(function (a, b) { return a + b; }, 0);
        var tally = {};
        locs.forEach(function (l) { var k = locLabel(l.h); tally[k] = (tally[k] || 0) + l.dmg; });
        var unit = w.id.indexOf('lb') === 0 ? 'pellets' : (w.id.indexOf('ac') > 0 || w.id.indexOf('mga') === 0 ? 'shots' : 'missiles');
        var html = '<div class="dr-out hit">' + (x ? diceHtml(x.dice) : '') +
            '<span class="headline hit">' + hits + ' of ' + size + ' ' + unit + ' hit</span>' +
            '<p>' + (x ? 'Rolled ' + x.total + (mod ? ' ' + signed(mod) + ' = ' + used : '') + ' on the ' + size + ' column. ' : 'Streak: no cluster roll. ') +
            total + ' damage, attacking from the ' + esc(SIDE_NAMES[S.side].toLowerCase()) + '.</p>' +
            '<ul class="dr-list">' + locs.map(function (l) {
                return '<li><span><b>' + l.dmg + '</b> to ' + esc(locLabel(l.h)) + ' <small>(rolled ' + l.h.roll + ')</small></span>' +
                    (l.h.tac ? '<span class="dr-flag">TAC</span>' : '') + '</li>';
            }).join('') + '</ul>';
        var keys = Object.keys(tally);
        if (keys.length > 1) {
            html += '<p><strong>Totals:</strong> ' + keys.map(function (k) { return esc(k) + ' ' + tally[k]; }).join(', ') + '</p>';
        }
        if (locs.some(function (l) { return l.h.tac; })) {
            html += '<p>TAC: roll on the critical table for that location even if the armour holds.</p>';
        }
        if (locs.some(function (l) { return l.h.loc === 'HD'; })) {
            html += '<span class="dr-flag warn">Head hit: pilot takes 1 damage per hit</span>';
        }
        html += '</div>';
        $('cl-out').innerHTML = html;
        log(w.label + (w.rac ? ' x' + size : '') + ': ' + hits + ' hit, ' +
            locs.map(function (l) { return l.dmg + ' ' + l.h.loc + (l.h.rear ? '(r)' : ''); }).join(', '));
        buzz();
    }

    // ── crits ──────────────────────────────────────────────────────────
    function slotRoll(loc) {
        // Head and legs have 6 slots; arms and torsos have 12 in two blocks of 6.
        if (loc === 'HD' || loc === 'LL' || loc === 'RL') {
            var s = d6();
            return { slot: s, text: 'slot ' + s };
        }
        var blk = d6(), sl = d6();
        var upper = blk <= 3;
        return { slot: (upper ? 0 : 6) + sl, text: 'slot ' + ((upper ? 0 : 6) + sl) + ' (' + (upper ? 'upper' : 'lower') + ' block, rolled ' + blk + ' then ' + sl + ')' };
    }
    function doCrit() {
        var loc = S.critloc, x = roll2(), n = 0, head = '', note = '';
        var limb = /^(HD|LA|RA|LL|RL)$/.test(loc);
        if (x.total <= 7) { head = 'No critical'; }
        else if (x.total <= 9) { n = 1; head = '1 critical hit'; }
        else if (x.total <= 11) { n = 2; head = '2 critical hits'; }
        else if (limb) {
            head = loc === 'HD' ? 'Head blown off' : NAMES[loc] + ' blown off';
            note = loc === 'HD' ? 'The head is destroyed and the pilot is killed.' :
                'The limb is destroyed along with everything in it.';
        } else { n = 3; head = '3 critical hits'; }
        var html = '<div class="dr-out' + (n || note ? ' miss' : '') + '">' + diceHtml(x.dice, true) +
            '<span class="headline' + (n || note ? ' miss' : '') + '">' + esc(head) + '</span>' +
            '<p>' + esc(NAMES[loc]) + ', rolled ' + x.total + '.' + (note ? ' ' + esc(note) : '') + '</p>';
        var slots = [];
        if (n) {
            html += '<ul class="dr-list">';
            for (var i = 0; i < n; i++) {
                var s = slotRoll(loc);
                slots.push(s.slot);
                html += '<li><span>Critical ' + (i + 1) + ': <b data-slot="' + i + '">' + esc(s.text) + '</b></span>' +
                    '<button type="button" data-reroll="' + i + '">Reroll slot</button></li>';
            }
            html += '</ul><p>Reroll any slot that is empty, already destroyed or marked "roll again".</p>';
        }
        html += '</div>';
        $('crit-out').innerHTML = html;
        Array.prototype.forEach.call($('crit-out').querySelectorAll('[data-reroll]'), function (b) {
            b.addEventListener('click', function () {
                var i = b.getAttribute('data-reroll');
                var s = slotRoll(loc);
                $('crit-out').querySelector('[data-slot="' + i + '"]').textContent = s.text;
                log(NAMES[loc] + ' crit ' + (+i + 1) + ' rerolled: slot ' + s.slot);
                buzz();
            });
        });
        log(NAMES[loc] + ' crit check: ' + x.total + ' \u2192 ' + head + (slots.length ? ' (slot ' + slots.join(', ') + ')' : ''));
        buzz();
    }

    // ── plain dice ─────────────────────────────────────────────────────
    function doPlain(n) {
        var dice = [], total = 0;
        for (var i = 0; i < n; i++) { var d = d6(); dice.push(d); total += d; }
        var tn = S.plaintn, verdict = '';
        if (tn) { verdict = total >= tn ? 'pass' : 'fail'; }
        $('dice-out').innerHTML = '<div class="dr-out' + (verdict ? (verdict === 'pass' ? ' hit' : ' miss') : '') + '">' +
            diceHtml(dice) + '<span class="headline' + (verdict ? (verdict === 'pass' ? ' hit' : ' miss') : '') + '">' + total +
            (verdict ? ' \u2014 ' + verdict.toUpperCase() : '') + '</span>' +
            (tn ? '<p>Needed ' + tn + ' or higher.</p>' : '') + '</div>';
        log(n + 'd6: ' + total + (tn ? ' vs ' + tn + ', ' + verdict : ''));
        buzz();
    }

    function changed() {
        save();
        renderToHit();
        renderCluster();
        Array.prototype.forEach.call(document.querySelectorAll('[data-seg]'), syncSeg);
        renderLocTable(null);
    }

    document.addEventListener('DOMContentLoaded', function () {
        buildTabs();
        buildSteppers();
        buildSegs();
        buildWeapons();
        $('tohit-roll').addEventListener('click', doToHit);
        $('loc-roll').addEventListener('click', doLoc);
        $('cl-roll').addEventListener('click', doCluster);
        $('crit-roll').addEventListener('click', doCrit);
        $('roll-2d6').addEventListener('click', function () { doPlain(2); });
        $('roll-1d6').addEventListener('click', function () { doPlain(1); });
        $('hist-clear').addEventListener('click', function () {
            hist = [];
            try { localStorage.removeItem(HKEY); } catch (e) {}
            renderHist();
        });
        renderHist();
        changed();
    });

    // Exposed for the build-time table check only.
    window.BTHQ_DICE = { HIT: HIT, PUNCH: PUNCH, KICK: KICK, CLUSTER: CLUSTER, tmm: tmm, chanceAtLeast: chanceAtLeast };
}());
