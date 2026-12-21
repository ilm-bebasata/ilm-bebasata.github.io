/* ============================================================
   chapter-art.js — flat-vector chapter art for the stories app.
   CHAPTER_ART(story, chapterIndex, chapterTitle) -> '<svg …>'
   No external images, no web fonts. ES5, deterministic.
   Same story + chapter + title always gives the same picture.
   ============================================================ */
var CHAPTER_ART = (function () {
  'use strict';

  var HZ = 122;   /* horizon */
  var ID = 'a';   /* gradient-id suffix, set on every render */

  /* ---------- deterministic randomness ---------- */
  function hashStr(s) {
    var h = 2166136261, i;
    s = String(s == null ? '' : s);
    for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function RNG(seed) {
    var s = (seed >>> 0) || 1;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function n(v) { return Math.round(v * 10) / 10; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length) % a.length]; }

  /* ---------- light palettes: morning / noon / sunset / night ---------- */
  var LIGHT = {
    morning: { sky1: '#ffe9c4', sky2: '#ffd2a6', sun: '#ffe08a', cloud: '#fff8ee',
      far: '#a9c6a2', g1: '#a8d49a', g2: '#69a86a', ink: '#3a3454', accent: '#e2574c',
      warm: '#ffe9a8', wall1: '#f7e8d6', wall2: '#e6cfb4', floor1: '#dcb88c',
      floor2: '#c39a6d', stars: 0 },
    noon: { sky1: '#a6d9ff', sky2: '#e9f7ff', sun: '#fff7cc', cloud: '#ffffff',
      far: '#93b9a9', g1: '#a3d896', g2: '#5c9d5f', ink: '#2f4a5c', accent: '#e2574c',
      warm: '#fff2be', wall1: '#eef3f7', wall2: '#d9e4ea', floor1: '#cfd8dd',
      floor2: '#b3c0c8', stars: 0 },
    sunset: { sky1: '#ff9c66', sky2: '#ffd9ad', sun: '#ffb35c', cloud: '#ffc7a2',
      far: '#a9806b', g1: '#d9a86e', g2: '#a1764c', ink: '#4a2f3a', accent: '#e2574c',
      warm: '#ffd18a', wall1: '#f3d8c3', wall2: '#dbb499', floor1: '#c49a6d',
      floor2: '#a17a54', stars: 0 },
    night: { sky1: '#141c38', sky2: '#2c3a62', sun: '#f4f1de', cloud: '#49557e',
      far: '#26324e', g1: '#2e4058', g2: '#1d2a3c', ink: '#101729', accent: '#e2574c',
      warm: '#ffe9a8', wall1: '#2f2b46', wall2: '#211e34', floor1: '#3a3454',
      floor2: '#2a2440', stars: 1 }
  };

  /* ---------- primitives ---------- */
  function skyRect(p) {
    return '<rect width="360" height="200" fill="url(#sk' + ID + ')"/>';
  }
  function sun(p, x, y, r, col) {
    col = col || p.sun;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * 2.4) + '" fill="' + col + '" opacity="0.18"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * 1.6) + '" fill="' + col + '" opacity="0.26"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>';
  }
  function sunIn(p, L) {
    return L === 'sunset' ? '#ff9f4d' : (L === 'noon' ? '#fff2a6' : '#ffcf5c');
  }
  function moon(p, x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * 2.1) + '" fill="' + p.sun + '" opacity="0.1"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + p.sun + '"/>' +
      '<circle cx="' + n(x - r * 0.32) + '" cy="' + n(y - r * 0.28) + '" r="' + n(r * 0.2) + '" fill="#2b3358" opacity="0.35"/>' +
      '<circle cx="' + n(x + r * 0.34) + '" cy="' + n(y + r * 0.3) + '" r="' + n(r * 0.15) + '" fill="#2b3358" opacity="0.3"/>';
  }
  function stars(p, r, count) {
    var out = '', i, x, y, o, rad;
    for (i = 0; i < count; i++) {
      x = ri(r, 6, 352); y = ri(r, 4, 96);
      o = 0.3 + r() * 0.6;
      rad = r() < 0.22 ? 1.5 : 1;
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="#ffffff" opacity="' + o.toFixed(2) + '"/>';
    }
    return out;
  }
  function cloud(p, x, y, s, op) {
    op = op == null ? 0.92 : op;
    return '<g opacity="' + op + '" fill="' + p.cloud + '">' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + n(25 * s) + '" ry="' + n(8 * s) + '"/>' +
      '<circle cx="' + n(x - 11 * s) + '" cy="' + n(y - 5 * s) + '" r="' + n(9 * s) + '"/>' +
      '<circle cx="' + n(x + 5 * s) + '" cy="' + n(y - 8 * s) + '" r="' + n(11 * s) + '"/>' +
      '<circle cx="' + n(x + 19 * s) + '" cy="' + n(y - 2 * s) + '" r="' + n(7 * s) + '"/>' +
      '</g>';
  }
  function mountains(p, r, baseY) {
    var a = ri(r, 40, 70), b = ri(r, 26, 46);
    return '<path d="M' + ri(r, -20, 10) + ',' + baseY + ' L96,' + (baseY - a) + ' L' + ri(r, 190, 215) + ',' + baseY + ' Z" fill="' + p.far + '"/>' +
      '<path d="M' + ri(r, 150, 175) + ',' + baseY + ' L258,' + (baseY - b) + ' L360,' + baseY + ' Z" fill="' + p.far + '" opacity="0.85"/>' +
      '<path d="M96,' + (baseY - a) + ' L116,' + (baseY - a + 16) + ' L76,' + (baseY - a + 20) + ' Z" fill="#ffffff" opacity="0.35"/>';
  }
  function hills(p, baseY) {
    return '<path d="M0,' + baseY + ' q70,-22 150,-4 q70,16 210,-10 v30 H0 z" fill="' + p.far + '" opacity="0.9"/>';
  }
  function ground(p, y) {
    return '<rect x="0" y="' + y + '" width="360" height="' + (200 - y) + '" fill="url(#gr' + ID + ')"/>';
  }
  function grassTufts(p, y, count, r) {
    var out = '', i, x, h;
    for (i = 0; i < count; i++) {
      x = ri(r, 8, 352); h = ri(r, 6, 12);
      out += '<path d="M' + x + ',' + (y + 4) + ' q-2,-' + h + ' 1,-' + h + ' q3,0 1,' + h + ' z" fill="' + p.g2 + '" opacity="0.55"/>';
    }
    return out;
  }
  function tree(p, x, baseY, s, r) {
    var lean = ri(r, -3, 3), leaf = pick(r, ['#5fa163', '#4f8a5b', '#6faa6a']);
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="2" rx="' + n(18 * s) + '" ry="5" fill="' + p.ink + '" opacity="0.18"/>' +
      '<path d="M' + lean + ',0 l-4,-30 q-2,-14 4,-26 l6,0 q6,12 4,26 l-4,30 z" fill="#7a5a3a"/>' +
      '<circle cx="-9" cy="-62" r="15" fill="' + leaf + '"/>' +
      '<circle cx="9" cy="-64" r="13" fill="' + leaf + '"/>' +
      '<circle cx="0" cy="-76" r="16" fill="' + leaf + '"/>' +
      '<circle cx="-2" cy="-58" r="14" fill="' + leaf + '" opacity="0.9"/>' +
      '</g>';
  }
  function bush(p, x, baseY, s, col) {
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="2" rx="16" ry="4" fill="' + p.ink + '" opacity="0.15"/>' +
      '<circle cx="-8" cy="-6" r="9" fill="' + col + '"/><circle cx="7" cy="-7" r="10" fill="' + col + '"/>' +
      '<circle cx="0" cy="-13" r="9" fill="' + col + '"/></g>';
  }
  function fence(p, x, baseY, w, col) {
    var out = '<g fill="' + (col || '#b9a07c') + '">', i, step = w / 4;
    for (i = 0; i <= 4; i++) out += '<rect x="' + n(x + i * step - 2.5) + '" y="' + (baseY - 26) + '" width="5" height="28" rx="2"/>';
    out += '<rect x="' + x + '" y="' + (baseY - 20) + '" width="' + w + '" height="4" rx="2"/>';
    out += '<rect x="' + x + '" y="' + (baseY - 11) + '" width="' + w + '" height="4" rx="2"/></g>';
    return out;
  }
  function lamp(p, x, baseY, s, on) {
    var glow = on ? '<circle cx="' + x + '" cy="' + n(baseY - 46 * s) + '" r="' + n(18 * s) + '" fill="' + p.warm + '" opacity="0.22"/>' +
      '<circle cx="' + x + '" cy="' + n(baseY - 46 * s) + '" r="' + n(9 * s) + '" fill="' + p.warm + '" opacity="0.3"/>' : '';
    return '<rect x="' + n(x - 1.5) + '" y="' + n(baseY - 44 * s) + '" width="3" height="' + n(44 * s) + '" fill="' + p.ink + '" opacity="0.75"/>' +
      '<path d="M' + x + ',' + n(baseY - 44 * s) + ' h' + n(9 * s) + '" stroke="' + p.ink + '" stroke-width="3" fill="none" opacity="0.75"/>' +
      '<path d="M' + n(x + 9 * s) + ',' + n(baseY - 44 * s) + ' l5,6 h-11 z" fill="' + (on ? p.warm : '#8f9aa8') + '"/>' +
      '<rect x="' + n(x - 4) + '" y="' + n(baseY - 40 * s) + '" width="8" height="4" rx="1.5" fill="' + p.ink + '" opacity="0.5"/>' + glow;
  }
  function figure(p, x, baseY, s, kind, coat) {
    /* male figures only: short hair, trousers, no facial features */
    coat = coat || '#3f5f7a';
    var boy = kind === 'boy';
    var hd = boy ? 8 : 10, body = boy ? 0.72 : 1;
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="1" rx="' + n(13 * body) + '" ry="3.5" fill="' + p.ink + '" opacity="0.22"/>' +
      '<rect x="' + n(-5 * body) + '" y="-12" width="' + n(4 * body) + '" height="12" fill="#2f3b52"/>' +
      '<rect x="' + n(1 * body) + '" y="-12" width="' + n(4 * body) + '" height="12" fill="#2f3b52"/>' +
      '<path d="M' + n(-8 * body) + ',-30 h' + n(16 * body) + ' l3,18 h-' + n(22 * body) + ' z" fill="' + coat + '"/>' +
      '<rect x="' + n(-9 * body) + '" y="-31" width="' + n(4 * body) + '" height="16" rx="2" fill="' + coat + '"/>' +
      '<rect x="' + n(5 * body) + '" y="-31" width="' + n(4 * body) + '" height="16" rx="2" fill="' + coat + '"/>' +
      '<circle cx="0" cy="' + n(-30 - hd) + '" r="' + hd + '" fill="#e0b48f"/>' +
      '<path d="M' + n(-hd) + ',' + n(-30 - hd - 1) + ' a' + hd + ',' + hd + ' 0 0 1 ' + n(2 * hd) + ',0 z" fill="#3a2b23"/>' +
      '</g>';
  }
  function bird(p, x, y, s) {
    return '<path d="M' + n(x - 7 * s) + ',' + y + ' q' + n(4 * s) + ',-' + n(5 * s) + ' ' + n(7 * s) + ',0 q' + n(3 * s) + ',-' + n(5 * s) + ' ' + n(7 * s) + ',0" stroke="' + p.ink + '" stroke-width="' + n(1.6 * s) + '" fill="none" stroke-linecap="round"/>';
  }
  function rain(p, x, y, w, h, r, count, col) {
    var out = '<g stroke="' + (col || '#dfeaf5') + '" stroke-width="1.6" stroke-linecap="round" opacity="0.75">', i, px, py, len;
    for (i = 0; i < count; i++) {
      px = n(x + 4 + r() * (w - 8)); py = n(y + 4 + r() * (h - 18)); len = ri(r, 8, 15);
      out += '<path d="M' + px + ',' + py + ' l-3,' + len + '"/>';
    }
    return out + '</g>';
  }
  function windowBox(p, x, y, w, h, inner) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="url(#sk' + ID + ')"/>' + inner +
      '<g stroke="' + p.ink + '" stroke-width="3" fill="none" opacity="0.75">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"/>' +
      '<line x1="' + (x + w / 2) + '" y1="' + y + '" x2="' + (x + w / 2) + '" y2="' + (y + h) + '"/>' +
      '<line x1="' + x + '" y1="' + (y + h / 2) + '" x2="' + (x + w) + '" y2="' + (y + h / 2) + '"/></g>' +
      '<rect x="' + (x - 6) + '" y="' + (y + h) + '" width="' + (w + 12) + '" height="7" rx="3" fill="' + p.ink + '" opacity="0.55"/>';
  }
  function cup(p, x, y, s, hot) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M-11,-12 h22 l-3,12 h-16 z" fill="#fdf3e4"/>' +
      '<path d="M11,-9 q9,3 0,8" stroke="#fdf3e4" stroke-width="3" fill="none"/>' +
      '<ellipse cx="0" cy="-12" rx="11" ry="3.2" fill="#c98a5a"/>' +
      (hot ? '<path d="M-4,-18 q4,-5 0,-10" stroke="#ffffff" stroke-width="1.6" fill="none" opacity="0.5"/>' +
        '<path d="M4,-19 q4,-5 0,-10" stroke="#ffffff" stroke-width="1.6" fill="none" opacity="0.4"/>' : '') +
      '</g>';
  }
  function table(p, x, y, w, h) {
    h = h || 10;
    return '<g fill="#a9744c"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>' +
      '<rect x="' + (x + 6) + '" y="' + (y + h) + '" width="5" height="26" fill="#8a5a3a"/>' +
      '<rect x="' + (x + w - 11) + '" y="' + (y + h) + '" width="5" height="26" fill="#8a5a3a"/></g>';
  }
  function chair(p, x, baseY, s, col) {
    col = col || '#8a5a9c';
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')" fill="' + col + '">' +
      '<rect x="-10" y="-34" width="20" height="18" rx="3"/>' +
      '<rect x="-11" y="-17" width="22" height="5" rx="2"/>' +
      '<rect x="-9" y="-12" width="4" height="12"/><rect x="5" y="-12" width="4" height="12"/>' +
      '<rect x="-10" y="-34" width="3" height="18" opacity="0.7"/></g>';
  }
  function books(p, x, y, s, r) {
    var cols = ['#e2574c', '#f0a53c', '#5f8fa8', '#7fb069', '#c98ad6', '#c98a5a'], out = '', i, w, h;
    out = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">';
    out += '<rect x="-20" y="0" width="40" height="4" rx="2" fill="#8a5a3a"/>';
    for (i = 0; i < 5; i++) {
      w = ri(r, 5, 8); h = ri(r, 16, 24);
      out += '<rect x="' + (-18 + i * 7.4) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + pick(r, cols) + '"/>';
    }
    return out + '</g>';
  }
  function clock(p, x, y, r, hand1, hand2) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<circle r="' + r + '" fill="#fdf3e4"/>' +
      '<circle r="' + r + '" fill="none" stroke="' + p.ink + '" stroke-width="3" opacity="0.7"/>' +
      '<line x1="0" y1="0" x2="0" y2="' + n(-r * 0.6) + '" stroke="' + p.ink + '" stroke-width="2.4" stroke-linecap="round" transform="rotate(' + (hand1 == null ? 0 : hand1) + ')"/>' +
      '<line x1="0" y1="0" x2="0" y2="' + n(-r * 0.85) + '" stroke="' + p.ink + '" stroke-width="1.8" stroke-linecap="round" transform="rotate(' + (hand2 == null ? 120 : hand2) + ')"/>' +
      '<circle r="2" fill="' + p.ink + '"/></g>';
  }
  function doorShape(p, x, baseY, w, h, open) {
    var d = '<rect x="' + x + '" y="' + (baseY - h) + '" width="' + w + '" height="' + h + '" rx="3" fill="#8a5a3a"/>' +
      '<rect x="' + (x + 4) + '" y="' + (baseY - h + 4) + '" width="' + (w - 8) + '" height="' + (h - 4) + '" rx="2" fill="#a9744c"/>';
    if (open) d += '<rect x="' + (x + 6) + '" y="' + (baseY - h + 6) + '" width="' + (w - 12) + '" height="' + (h - 10) + '" fill="' + p.warm + '" opacity="0.65"/>';
    d += '<circle cx="' + (x + w - 8) + '" cy="' + (baseY - h / 2) + '" r="2.6" fill="' + p.warm + '"/>';
    return d;
  }
  function fishShape(p, x, y, s, dir) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (dir < 0 ? -s : s) + ',' + s + ')">' +
      '<path d="M-9,0 q9,-8 18,0 q-9,8 -18,0 z" fill="#f0a53c"/>' +
      '<path d="M-9,0 l-6,-5 v10 z" fill="#e08a2c"/></g>';
  }
  function boat(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M-24,0 h48 l-8,10 h-32 z" fill="#8a5a3a"/>' +
      '<rect x="-1" y="-34" width="2.5" height="34" fill="#7a5a3a"/>' +
      '<path d="M2,-33 q20,12 0,24 z" fill="#fdf3e4"/>' +
      '<path d="M-2,-30 q-14,10 0,20 z" fill="#e2574c" opacity="0.9"/>' +
      '</g>';
  }
  function car(p, x, baseY, s, col) {
    col = col || '#e2574c';
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="3" rx="34" ry="4" fill="' + p.ink + '" opacity="0.2"/>' +
      '<path d="M-34,-10 h10 l8,-12 h22 l9,12 h11 q4,0 4,5 v6 h-68 q-4,0 -4,-5 z" fill="' + col + '"/>' +
      '<path d="M-14,-21 h20 l6,9 h-32 z" fill="#cfe3ef"/>' +
      '<circle cx="-20" cy="-4" r="7" fill="#2f3b52"/><circle cx="22" cy="-4" r="7" fill="#2f3b52"/>' +
      '<circle cx="-20" cy="-4" r="2.6" fill="#8f9aa8"/><circle cx="22" cy="-4" r="2.6" fill="#8f9aa8"/>' +
      '<circle cx="34" cy="-12" r="3" fill="#ffe9a8"/></g>';
  }
  function bus(p, x, baseY, s, col) {
    col = col || '#5f8fa8';
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="3" rx="56" ry="5" fill="' + p.ink + '" opacity="0.2"/>' +
      '<rect x="-56" y="-46" width="112" height="44" rx="6" fill="' + col + '"/>' +
      '<rect x="-50" y="-40" width="100" height="18" rx="3" fill="#cfe3ef"/>' +
      '<rect x="-50" y="-18" width="100" height="6" rx="2" fill="#f0a53c" opacity="0.9"/>' +
      '<rect x="-46" y="-8" width="92" height="6" fill="' + col + '"/>' +
      '<circle cx="-32" cy="-2" r="8" fill="#2f3b52"/><circle cx="32" cy="-2" r="8" fill="#2f3b52"/>' +
      '<circle cx="-32" cy="-2" r="3" fill="#8f9aa8"/><circle cx="32" cy="-2" r="3" fill="#8f9aa8"/>' +
      '<rect x="-56" y="-24" width="4" height="14" fill="#fdf3e4" opacity="0.8"/></g>';
  }
  function train(p, x, baseY, s, col) {
    col = col || '#3f5f7a';
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<rect x="-62" y="-44" width="96" height="40" rx="5" fill="' + col + '"/>' +
      '<rect x="-56" y="-38" width="24" height="14" rx="2" fill="#ffe9a8"/>' +
      '<rect x="-28" y="-38" width="24" height="14" rx="2" fill="#ffe9a8"/>' +
      '<rect x="0" y="-38" width="24" height="14" rx="2" fill="#ffe9a8"/>' +
      '<rect x="34" y="-46" width="28" height="42" rx="4" fill="' + col + '"/>' +
      '<rect x="38" y="-40" width="20" height="12" rx="2" fill="#ffe9a8"/>' +
      '<rect x="-64" y="-8" width="128" height="5" fill="#4a5f8f"/>' +
      '<circle cx="-40" cy="-2" r="7" fill="#2f3b52"/><circle cx="-12" cy="-2" r="7" fill="#2f3b52"/>' +
      '<circle cx="16" cy="-2" r="7" fill="#2f3b52"/><circle cx="46" cy="-2" r="7" fill="#2f3b52"/></g>';
  }
  function stairsShape(p, x, baseY, steps, dir) {
    var out = '', i, w = 26, h = 12;
    for (i = 0; i < steps; i++) {
      out += '<rect x="' + n(x + (dir < 0 ? -i * w : i * w)) + '" y="' + (baseY - (i + 1) * h) + '" width="' + (w + 2) + '" height="' + h + '" fill="' + (i % 2 ? '#b6c2c9' : '#cfd8dd') + '" opacity="0.95"/>';
    }
    return out;
  }
  function wall(p, r) {
    return '<rect width="360" height="200" fill="url(#wl' + ID + ')"/>' +
      '<rect x="0" y="' + HZ + '" width="360" height="' + (200 - HZ) + '" fill="url(#fl' + ID + ')"/>' +
      '<rect x="0" y="' + (HZ - 4) + '" width="360" height="4" fill="' + p.ink + '" opacity="0.25"/>';
  }
  /* ---------- water ---------- */
  var WAT = { morning: ['#6fb6d0', '#3f8fb0'], noon: ['#5fb0d6', '#2f83ab'],
    sunset: ['#a98aa8', '#6a6f96'], night: ['#25415e', '#152638'] };
  function water(L, y) {
    var c = WAT[L] || WAT.noon, out = '<rect x="0" y="' + y + '" width="360" height="' + (200 - y) + '" fill="url(#wa' + ID + ')"/>', i;
    for (i = 0; i < 5; i++) {
      out += '<path d="M' + (10 + i * 70) + ',' + (y + 14 + (i % 3) * 16) + ' q14,-5 28,0" stroke="' + c[0] + '" stroke-width="2" fill="none" opacity="0.5"/>';
    }
    return out;
  }

  /* ---------- scenes ---------- */
  function scWindowRoom(p, r, v, L) {
    var wx = 26 + v * 8;
    var inner = sun(p, wx + 116, 50, 10, sunIn(p, L)) + cloud(p, wx + 46, 46, 0.62, 0.9) + cloud(p, wx + 108, 82, 0.42, 0.65);
    return wall(p) + windowBox(p, wx, 22, 150, 92, inner) +
      table(p, 196, 138, 116, 10) + cup(p, 238, 138, 1.3, 1) + books(p, 286, 138, 1, r) +
      chair(p, 196, 190, 1.15, '#8a5a9c') + lamp(p, 330, 190, 1.1, p.stars ? 1 : 0) +
      '<path d="M20,192 h26 l-4,-18 h-18 z" fill="#c98a5a"/>' + bush(p, 33, 176, 1, '#5fa163');
  }
  function scWindowRain(p, r, v) {
    var wx = 24, inner = cloud(p, wx + 70, 46, 0.9, 0.8) + cloud(p, wx + 130, 70, 0.7, 0.65) +
      rain(p, wx + 2, 24, 146, 88, r, 26, '#8fa8bd');
    return wall(p) + windowBox(p, wx, 22, 150, 92, inner) +
      table(p, 200, 140, 110, 10) + cup(p, 244, 140, 1.25, 1) +
      chair(p, 214, 192, 1.1, '#5f8fa8') + lamp(p, 330, 192, 1.1, 1);
  }
  function scSeaBoat(p, r, v, L) {
    var out = skyRect(p);
    out += p.stars ? moon(p, 70 + v * 20, 40, 13) : sun(p, 62 + v * 22, 44, 15);
    out += cloud(p, 150 + v * 30, 36, 0.8, 0.8) + cloud(p, 268, 54 + v * 8, 0.6, 0.7);
    if (p.stars) out += stars(p, r, 18);
    out += water(L, 108);
    out += boat(p, 168 + v * 40, 138, 1.1);
    out += fishShape(p, 90, 160, 0.9, 1) + fishShape(p, 300, 172, 0.8, -1);
    out += bird(p, 244, 60, 1) + bird(p, 268, 52, 0.85) + bird(p, 224, 50, 0.8);
    return out;
  }
  function scFishPond(p, r, v, L) {
    var out = skyRect(p) + (p.stars ? moon(p, 300, 34, 12) : sun(p, 300, 34, 14)) +
      cloud(p, 90 + v * 24, 40, 0.75, 0.8) + hills(p, 104);
    out += water(L, 116);
    out += tree(p, 60, 120, 1.1, r) + bush(p, 130, 120, 1, '#5fa163');
    out += fishShape(p, 150, 150, 1.1, 1) + fishShape(p, 226, 168, 0.9, -1) + fishShape(p, 280, 142, 0.8, 1);
    out += bird(p, 200, 54, 0.9);
    return out;
  }
  function scTrainStation(p, r, v) {
    var out = skyRect(p);
    if (p.stars) { out += stars(p, r, 22) + moon(p, 300, 32, 11); } else { out += sun(p, 306, 34, 13) + cloud(p, 70, 38, 0.7, 0.8); }
    out += '<rect x="0" y="' + (HZ - 16) + '" width="360" height="16" fill="' + p.far + '"/>';
    out += '<rect x="0" y="' + (HZ - 10) + '" width="360" height="6" fill="#cfd8dd" opacity="0.9"/>';
    out += train(p, 150 + v * 20, HZ - 8, 1.15, p.stars ? '#2b3a63' : '#3f5f7a');
    out += '<rect x="0" y="' + HZ + '" width="360" height="' + (200 - HZ) + '" fill="#8f9aa8"/>';
    out += '<g fill="#6b7683"><rect x="0" y="' + (HZ + 26) + '" width="360" height="4"/>' +
      '<rect x="0" y="' + (HZ + 46) + '" width="360" height="4"/></g>';
    out += lamp(p, 44, 190, 1.5, 1) + figure(p, 300, 190, 1.05, 'man', '#3f5f7a');
    out += '<rect x="290" y="176" width="14" height="11" rx="2" fill="#8a5a3a"/>';
    return out;
  }
  function scBusStreet(p, r, v) {
    var out = skyRect(p);
    out += p.stars ? moon(p, 300, 32, 12) : sun(p, 300, 32, 14);
    out += cloud(p, 100 + v * 30, 40, 0.75, 0.75) + cloud(p, 210, 30, 0.5, 0.6);
    out += '<rect x="0" y="104" width="360" height="20" fill="' + p.far + '" opacity="0.85"/>';
    out += '<rect x="0" y="124" width="360" height="76" fill="#7d8894"/>';
    out += '<rect x="0" y="150" width="360" height="5" fill="#fdf3e4" opacity="0.55"/>';
    out += bus(p, 150 + v * 18, 146, 1, p.stars ? '#3f5f7a' : '#5f8fa8');
    out += '<rect x="40" y="112" width="4" height="52" fill="' + p.ink + '" opacity="0.7"/>';
    out += '<circle cx="42" cy="110" r="9" fill="#3f6f8a"/><circle cx="42" cy="110" r="6" fill="#fdf3e4"/>';
    out += figure(p, 300, 176, 1.05, 'man', '#8a5a9c') + lamp(p, 330, 176, 1.2, p.stars ? 1 : 0);
    return out;
  }
  function scCarRoad(p, r, v) {
    var out = skyRect(p) + mountains(p, r, 116);
    out += p.stars ? moon(p, 286, 34, 12) : sun(p, 286, 34, 15);
    out += cloud(p, 80 + v * 26, 40, 0.7, 0.8);
    out += '<rect x="0" y="118" width="360" height="82" fill="#6b7683"/>';
    out += '<g stroke="#fdf3e4" stroke-width="4" stroke-dasharray="14 12" opacity="0.8"><line x1="0" y1="166" x2="360" y2="166"/></g>';
    out += car(p, 140 + v * 40, 158, 1.15, p.stars ? '#c94f45' : '#e2574c');
    out += fence(p, 0, 118, 80) + tree(p, 40, 118, 0.8, r) + lamp(p, 330, 152, 1.2, p.stars ? 1 : 0);
    return out;
  }
  function scGardenTree(p, r, v) {
    var out = skyRect(p) + (p.stars ? moon(p, 296, 34, 12) : sun(p, 296, 34, 15));
    out += cloud(p, 110 + v * 26, 42, 0.8, 0.8) + hills(p, 112);
    out += ground(p, 116) + grassTufts(p, 150, 16, r);
    out += tree(p, 84, 150, 1.5, r) + tree(p, 320, 140, 0.9, r);
    out += bush(p, 190, 150, 1.2, '#5fa163') + bush(p, 250, 156, 0.9, '#6faa6a');
    out += fence(p, 200, 126, 150, '#d8c4a8');
    out += '<g fill="#e2574c"><circle cx="212" cy="158" r="4"/><circle cx="228" cy="164" r="3.5"/></g>';
    out += bird(p, 240, 70, 1) + bird(p, 262, 62, 0.85);
    out += figure(p, 170, 186, 0.95, 'boy', '#f0a53c');
    return out;
  }
  function scMountainSky(p, r, v) {
    var out = skyRect(p) + (p.stars ? moon(p, 300, 30, 12) : sun(p, 300, 30, 14));
    out += cloud(p, 80 + v * 30, 36, 0.85, 0.85) + cloud(p, 220, 52, 0.6, 0.7);
    out += mountains(p, r, 140) + '<path d="M0,150 q90,-26 180,-6 q90,20 180,-8 v64 H0 z" fill="' + p.g2 + '"/>';
    out += ground(p, 158) + grassTufts(p, 180, 12, r);
    out += bird(p, 200, 62, 1) + bird(p, 224, 54, 0.85) + bird(p, 178, 50, 0.8);
    out += tree(p, 40, 190, 0.75, r);
    return out;
  }
  function scNightStars(p, r, v) {
    var out = skyRect(p) + stars(p, r, 34) + moon(p, 84 + v * 40, 40, 15);
    out += '<path d="M0,132 L80,96 L150,132 Z" fill="' + p.far + '"/>' +
      '<path d="M120,138 L210,88 L300,138 Z" fill="' + p.far + '" opacity="0.9"/>' +
      '<path d="M250,140 L320,104 L360,140 Z" fill="' + p.far + '" opacity="0.8"/>';
    out += ground(p, 136) + tree(p, 60, 172, 1, r) + tree(p, 300, 166, 0.8, r);
    out += grassTufts(p, 180, 10, r) + bird(p, 240, 60, 0.8);
    return out;
  }
  function scDoorHome(p, r, v) {
    var out = skyRect(p) + (p.stars ? moon(p, 306, 32, 12) : sun(p, 306, 32, 14)) + cloud(p, 70 + v * 20, 38, 0.7, 0.8);
    out += '<rect x="0" y="' + (HZ - 4) + '" width="360" height="4" fill="' + p.far + '"/>';
    out += '<rect x="70" y="56" width="150" height="' + (HZ - 52) + '" fill="' + p.wall1 + '"/>';
    out += '<path d="M62,58 L145,34 L228,58 z" fill="#a9744c"/>';
    out += doorShape(p, 116, 122, 58, 66, p.stars ? 1 : 0);
    out += '<rect x="70" y="' + HZ + '" width="150" height="6" fill="#c39a6d"/>';
    out += '<rect x="0" y="128" width="360" height="72" fill="#8f9aa8"/>';
    out += '<g fill="#7d8894"><rect x="70" y="128" width="150" height="7"/><rect x="78" y="135" width="134" height="7"/></g>';
    out += fence(p, 236, 190, 90, '#d8c4a8') + tree(p, 300, 190, 1.1, r) + lamp(p, 268, 190, 1.3, 1);
    out += figure(p, 100, 190, 1.05, 'man', '#3f5f7a');
    return out;
  }
  function scLibraryBooks(p, r, v) {
    var out = wall(p) + '<g fill="#8a5a3a">' +
      '<rect x="18" y="34" width="150" height="8"/><rect x="18" y="86" width="150" height="8"/></g>';
    var i, j, cols = ['#e2574c', '#f0a53c', '#5f8fa8', '#7fb069', '#c98ad6'];
    for (j = 0; j < 2; j++) {
      for (i = 0; i < 9; i++) {
        out += '<rect x="' + (22 + i * 16) + '" y="' + (j ? 60 : 8) + '" width="12" height="' + (j ? 26 : 26) + '" rx="1.5" fill="' + cols[(i + j + v) % 5] + '"/>';
      }
    }
    out += '<rect x="190" y="30" width="150" height="8" fill="#8a5a3a"/>';
    for (i = 0; i < 7; i++) out += '<rect x="' + (196 + i * 20) + '" y="4" width="14" height="26" rx="1.5" fill="' + cols[(i + v) % 5] + '"/>';
    out += table(p, 150, 140, 150, 10) + books(p, 190, 140, 1.1, r) + cup(p, 240, 140, 1.1, 0);
    out += chair(p, 130, 192, 1.15, '#8a5a9c') + lamp(p, 320, 192, 1.15, 1);
    return out;
  }
  function scTableCup(p, r, v, L) {
    var inner = sun(p, 96, 50, 9, sunIn(p, L)) + cloud(p, 70, 80, 0.5, 0.75);
    return wall(p) + windowBox(p, 28, 24, 128, 78, inner) +
      table(p, 140, 142, 180, 11) + cup(p, 200, 142, 1.4, 1) + books(p, 262, 142, 1.1, r) +
      chair(p, 160, 194, 1.2, '#5f8fa8') + chair(p, 296, 194, 1.15, '#8a5a9c') +
      clock(p, 300, 74, 17, 40 + v * 30, 200);
  }
  function scClockWall(p, r, v) {
    var out = wall(p) + clock(p, 180, 74, 34, 30 + v * 40, 140);
    out += '<rect x="150" y="40" width="60" height="4" fill="' + p.ink + '" opacity="0.2"/>';
    out += table(p, 90, 150, 180, 10) + cup(p, 150, 150, 1.2, 1) + books(p, 210, 150, 1, r);
    out += chair(p, 110, 194, 1.2, '#5f8fa8') + chair(p, 268, 194, 1.15, '#8a5a9c');
    out += lamp(p, 30, 194, 1.2, 1) + lamp(p, 330, 194, 1.2, 1);
    return out;
  }
  function scStairsLamp(p, r, v) {
    var out = wall(p) + stairsShape(p, 90, 194, 7, 1);
    out += '<rect x="248" y="52" width="86" height="' + (HZ - 52) + '" fill="' + p.wall2 + '"/>';
    out += doorShape(p, 268, 122, 46, 62, 1);
    out += lamp(p, 60, 194, 1.5, 1) + lamp(p, 220, 120, 1.1, 1);
    out += '<path d="M84,194 v-84" stroke="' + p.ink + '" stroke-width="3" opacity="0.6"/>';
    out += '<path d="M84,110 q20,-16 40,0" stroke="' + p.ink + '" stroke-width="3" fill="none" opacity="0.4"/>';
    return out;
  }
  function scShopCorner(p, r, v) {
    var out = skyRect(p) + (p.stars ? moon(p, 300, 34, 12) : sun(p, 300, 34, 14));
    out += '<rect x="0" y="' + HZ + '" width="360" height="' + (200 - HZ) + '" fill="#c39a6d"/>';
    out += '<rect x="14" y="46" width="230" height="' + (HZ - 40) + '" fill="' + p.wall1 + '"/>';
    out += '<rect x="14" y="40" width="230" height="14" rx="4" fill="#e2574c"/>';
    out += '<path d="M14,54 q16,12 32,0 q16,12 32,0 q16,12 32,0 q16,12 32,0 q16,12 32,0 q16,12 32,0 q16,12 32,0 v6 h-224 z" fill="#c94f45" opacity="0.9"/>';
    out += '<rect x="30" y="72" width="70" height="46" rx="3" fill="#cfe3ef"/>';
    out += table(p, 120, 118, 110, 9) + cup(p, 150, 118, 1) + books(p, 196, 118, 0.9, r);
    out += '<g fill="#f0a53c"><circle cx="212" cy="112" r="6"/><circle cx="226" cy="110" r="6"/></g>';
    out += figure(p, 290, 190, 1.05, 'man', '#5f8fa8');
    out += lamp(p, 336, 190, 1.2, p.stars ? 1 : 0);
    return out;
  }
  function scBirdsField(p, r, v) {
    var out = skyRect(p) + (p.stars ? moon(p, 292, 34, 12) : sun(p, 292, 34, 15));
    out += cloud(p, 90 + v * 24, 38, 0.85, 0.85) + cloud(p, 210, 30, 0.55, 0.7);
    out += hills(p, 116) + ground(p, 122) + grassTufts(p, 156, 18, r);
    out += fence(p, 20, 150, 140, '#d8c4a8');
    out += tree(p, 306, 164, 1.1, r) + bush(p, 60, 168, 1.1, '#5fa163');
    out += bird(p, 120, 74, 1.1) + bird(p, 150, 62, 0.9) + bird(p, 182, 78, 1) + bird(p, 208, 58, 0.8);
    return out;
  }
  /* ---------- scene library (keyword -> picture) ---------- */
  var SCENES = [
    { id: 'windowRoom', build: scWindowRoom, keys: ['window', 'balcony', 'room', 'inside', 'sit', 'sits', 'chair', 'mirror', 'bedroom'] },
    { id: 'windowRain', build: scWindowRain, keys: ['rain', 'wet', 'storm', 'umbrella', 'drip', 'cloudy', 'cold', 'sad', 'wait'] },
    { id: 'seaBoat', build: scSeaBoat, keys: ['sea', 'ocean', 'boat', 'ship', 'sail', 'beach', 'wave', 'harbour', 'harbor', 'coast', 'island'] },
    { id: 'fishPond', build: scFishPond, keys: ['fish', 'pond', 'river', 'lake', 'swim', 'net', 'water'] },
    { id: 'trainStation', build: scTrainStation, keys: ['train', 'station', 'platform', 'rail', 'travel', 'trip', 'alexandria', 'depart', 'arrive', 'ticket', 'luggage', 'cairo'] },
    { id: 'busStreet', build: scBusStreet, keys: ['bus', 'stop', 'street', 'city', 'traffic', 'ride', 'driver', 'crowd', 'crowded', 'corner'] },
    { id: 'carRoad', build: scCarRoad, keys: ['car', 'taxi', 'drive', 'road', 'highway', 'engine', 'garage', 'journey', 'petrol', 'fuel'] },
    { id: 'gardenTree', build: scGardenTree, keys: ['garden', 'tree', 'flower', 'plant', 'neighbour', 'neighbor', 'yard', 'green', 'spring', 'leaf', 'park'] },
    { id: 'mountainSky', build: scMountainSky, keys: ['mountain', 'hill', 'climb', 'peak', 'wind', 'sky', 'top', 'valley', 'far'] },
    { id: 'nightStars', build: scNightStars, keys: ['night', 'star', 'stars', 'midnight', 'dream', 'sleep', 'dark', 'moon', 'silent', 'quiet'] },
    { id: 'doorHome', build: scDoorHome, keys: ['door', 'knock', 'house', 'key', 'keys', 'lock', 'enter', 'opened', 'gate', 'visit', 'welcome', 'guest', 'apartment'] },
    { id: 'libraryBooks', build: scLibraryBooks, keys: ['book', 'books', 'read', 'library', 'page', 'letter', 'study', 'learn', 'english', 'word', 'exam', 'write', 'notebook', 'pen'] },
    { id: 'tableCup', build: scTableCup, keys: ['table', 'dinner', 'breakfast', 'eat', 'eats', 'food', 'coffee', 'lunch', 'meal', 'plate', 'hungry', 'milk', 'tea', 'cup', 'kitchen', 'drink'] },
    { id: 'clockWall', build: scClockWall, keys: ['clock', 'late', 'early', 'time', 'hour', 'minute', 'wait', 'hurry', 'alarm', 'hurry'] },
    { id: 'stairsLamp', build: scStairsLamp, keys: ['stairs', 'upstairs', 'floor', 'building', 'lamp', 'light', 'power', 'climb', 'corridor', 'hall', 'electricity'] },
    { id: 'shopCorner', build: scShopCorner, keys: ['shop', 'money', 'wallet', 'buy', 'market', 'price', 'pay', 'shopkeeper', 'change', 'coins', 'sell', 'cost'] },
    { id: 'birdsField', build: scBirdsField, keys: ['bird', 'birds', 'sing', 'fly', 'field', 'cloud', 'song', 'spring', 'morning'] }
  ];

  /* ---------- text helpers ---------- */
  function has(t, k) {
    if (!t || !k) return false;
    if (k.indexOf(' ') >= 0) return t.indexOf(k) >= 0;
    return new RegExp('(^|[^a-z])' + k + '([^a-z]|$)').test(t);
  }
  function sentencesOf(ch) {
    var out = '', i;
    if (!ch) return '';
    if (ch.sentences) for (i = 0; i < ch.sentences.length; i++) {
      if (ch.sentences[i] && ch.sentences[i].en) out += ' ' + ch.sentences[i].en;
    }
    if (ch.text) out += ' ' + ch.text;
    if (ch.paragraphs) for (i = 0; i < ch.paragraphs.length; i++) out += ' ' + ch.paragraphs[i];
    return out;
  }
  function lower(s) { return String(s == null ? '' : s).toLowerCase(); }

  function chapterText(story, idx, title) {
    var st = story && typeof story === 'object' ? story : null;
    var ch = st && st.chapters && st.chapters[idx] ? st.chapters[idx] : null;
    var t = lower(title) + ' ' + lower(ch && ch.title) + ' ' + lower(sentencesOf(ch));
    return t;
  }
  function storyText(story) {
    var st = story && typeof story === 'object' ? story : null;
    if (!st) return typeof story === 'string' ? lower(story) : '';
    return lower(st.title) + ' ' + lower(st.titleAr) + ' ' + lower(st.id);
  }

  /* ---------- lighting ---------- */
  var NIGHT_AR = ['الليل', 'بالليل', 'منتصف الليل', 'العتمة'];
  var SUNSET_AR = ['المساء', 'المغرب', 'العصر', 'بعد الضهر', 'الغروب'];
  var NOON_AR = ['الضهر', 'الظهر', 'النهار'];
  var MORNING_AR = ['الصبح', 'الصباح', 'الفجر'];
  var NIGHT_EN = ['night', 'midnight', 'dark', 'stars', 'moon', 'sleep', 'dream', 'power went out'];
  var SUNSET_EN = ['sunset', 'evening', 'dusk', 'afternoon', 'sun went down'];
  var MORNING_EN = ['morning', 'sunrise', 'dawn', 'breakfast', 'early'];

  function anyIn(list, t) {
    var i;
    for (i = 0; i < list.length; i++) if (t.indexOf(list[i]) >= 0) return true;
    return false;
  }
  function lightFor(t, idx, total) {
    if (anyIn(NIGHT_AR, t) || anyIn(NIGHT_EN, t)) return 'night';
    if (anyIn(SUNSET_AR, t) || anyIn(SUNSET_EN, t)) return 'sunset';
    if (anyIn(NOON_AR, t)) return 'noon';
    if (anyIn(MORNING_AR, t) || anyIn(MORNING_EN, t)) return 'morning';
    if (total > 1) {
      var f = idx / (total - 1);
      if (f < 0.3) return 'morning';
      if (f < 0.6) return 'noon';
      if (f < 0.85) return 'sunset';
      return 'night';
    }
    return ['morning', 'noon', 'sunset', 'night'][idx % 4];
  }

  /* ---------- pick a scene (deterministic, neighbours differ) ---------- */
  function scoresFor(story, idx, title) {
    var body = chapterText(story, idx, title), head = lower(title) + ' ' + lower(story && story.chapters && story.chapters[idx] && story.chapters[idx].title);
    var st = storyText(story), out = [], i, k, s, sc;
    for (i = 0; i < SCENES.length; i++) {
      sc = SCENES[i]; s = 0;
      for (k = 0; k < sc.keys.length; k++) {
        if (has(head, sc.keys[k])) s += 4;
        else if (has(body, sc.keys[k])) s += 2;
        else if (has(st, sc.keys[k])) s += 1;
      }
      out.push(s);
    }
    return out;
  }
  function bestIndex(scores, seed, skip) {
    var i, best = -1, bestScore = -1, ties = [];
    for (i = 0; i < scores.length; i++) {
      if (i === skip) continue;
      if (scores[i] > bestScore) { bestScore = scores[i]; best = i; ties = [i]; }
      else if (scores[i] === bestScore) ties.push(i);
    }
    if (bestScore <= 0) return seed % SCENES.length;
    if (ties.length > 1) return ties[seed % ties.length];
    return best;
  }
  function keyOf(story, idx, title) {
    var total = story && story.chapters ? story.chapters.length : 0;
    return (story && typeof story === 'object' ? (story.id || story.title || '') : (story || '')) + '|' + idx + '|' + title + '|' + total;
  }
  function sceneIndex(story, idx, title) {
    var seed = hashStr(keyOf(story, idx, title));
    var pick = bestIndex(scoresFor(story, idx, title), seed, -1);
    if (idx > 0) {
      var prev = sceneIndex(story, idx - 1, prevTitle(story, idx - 1));
      if (prev === pick) pick = bestIndex(scoresFor(story, idx, title), seed, pick);
    }
    return pick;
  }
  function sceneFor(story, idx, title, seed) {
    return SCENES[sceneIndex(story, idx, title)];
  }
  function prevTitle(story, i) {
    var ch = story && story.chapters && story.chapters[i];
    return ch && ch.title ? ch.title : '';
  }
  /* ---------- gradients + wrapper ---------- */
  function defs(p, L) {
    var w = WAT[L] || WAT.noon;
    function lg(id, a, b) {
      return '<linearGradient id="' + id + ID + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
    }
    return '<defs>' + lg('sk', p.sky1, p.sky2) + lg('gr', p.g1, p.g2) +
      lg('wl', p.wall1, p.wall2) + lg('fl', p.floor1, p.floor2) + lg('wa', w[0], w[1]) + '</defs>';
  }

  function render(story, chapterIndex, chapterTitle) {
    var idx = Math.floor(Number(chapterIndex));
    if (!(idx >= 0)) idx = 0;
    var total = story && story.chapters && story.chapters.length ? story.chapters.length : 0;
    var title = chapterTitle == null ? '' : String(chapterTitle);
    var t = chapterText(story, idx, title) + ' ' + lower(title);
    var L = lightFor(t, idx, total);
    var p = LIGHT[L] || LIGHT.noon;
    var key = (story && typeof story === 'object' ? (story.id || story.title || '') : (story || '')) + '|' + idx + '|' + title + '|' + total;
    var seed = hashStr(key);
    ID = seed.toString(36);
    var r = RNG(seed);
    var sc = sceneFor(story, idx, title, seed);
    if (sc.id === 'nightStars') { L = 'night'; p = LIGHT.night; }
    var body;
    try { body = sc.build(p, r, seed % 3, L); }
    catch (e) { body = skyRect(p) + ground(p, HZ) + '<circle cx="300" cy="40" r="14" fill="' + p.sun + '"/>'; }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" ' +
      'style="width:100%;height:auto;display:block" aria-hidden="true" focusable="false">' +
      defs(p, L) + body + '</svg>';
  }

  /* small helper for tests / debugging: which scene and light were used */
  render.debug = function (story, chapterIndex, chapterTitle) {
    var idx = Math.floor(Number(chapterIndex)) || 0;
    var total = story && story.chapters ? story.chapters.length : 0;
    var title = chapterTitle == null ? '' : String(chapterTitle);
    var t = chapterText(story, idx, title) + ' ' + lower(title);
    var key = (story && typeof story === 'object' ? (story.id || story.title || '') : (story || '')) + '|' + idx + '|' + title + '|' + total;
    var seed = hashStr(key);
    return { scene: sceneFor(story, idx, title, seed).id, light: lightFor(t, idx, total), seed: seed };
  };

  return render;
})();
