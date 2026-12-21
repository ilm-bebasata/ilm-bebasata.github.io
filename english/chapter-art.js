/* ============================================================
   chapter-art.js — flat-vector chapter art for the stories app.
   CHAPTER_ART(story, chapterIndex, chapterTitle) -> '<svg …>'
   Depth: layered sky/ground, soft shadows, warm light, vignette.
   No external images, no web fonts. ES5, deterministic.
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
  function n(v) { return (v > -10 && v < 10) ? Math.round(v * 10) / 10 : Math.round(v); }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length) % a.length]; }

  /* ---------- palettes: warm beige / teal / soft orange ---------- */
  var LIGHT = {
    morning: { sky1: '#F7D9B4', sky2: '#FCE6C6', sky3: '#FFF2DE', sun: '#FFC773',
      cloud1: '#FFF8EF', cloud2: '#F0D4B6', far: '#CBB79C', mid: '#A9C6A4',
      g1: '#B6D8A4', g2: '#7BA871', gline: '#63905E', ink: '#4A3B3F', accent: '#DE7440',
      warm: '#FFC46B', wall1: '#F7E7D4', wall2: '#E8CEB3', wline: '#D9BB9C',
      floor1: '#E2BF95', floor2: '#BE9569', w1: '#8CC3CB', w2: '#5A9BA8', stars: 0,
      leaf1: '#86C07E', leaf2: '#5E9A64', leaf3: '#4C8256' },
    noon: { sky1: '#B6DDEA', sky2: '#D6EDF1', sky3: '#F4F6EE', sun: '#FFF0B0',
      cloud1: '#fff', cloud2: '#E4EDEE', far: '#B3C6B6', mid: '#9DC89C',
      g1: '#BBDCA6', g2: '#7AAC6E', gline: '#619159', ink: '#414B4B', accent: '#D96A3F',
      warm: '#FFE7A6', wall1: '#EFF3F0', wall2: '#DCE5E0', wline: '#C6D2CC',
      floor1: '#DCC7AA', floor2: '#BA9C7D', w1: '#86C2CE', w2: '#4E93A6', stars: 0,
      leaf1: '#93CE88', leaf2: '#6BA56C', leaf3: '#558C5A' },
    sunset: { sky1: '#F4A97A', sky2: '#FBC79C', sky3: '#FDE4C6', sun: '#FFA05C',
      cloud1: '#FFE2C8', cloud2: '#E8B091', far: '#B18A76', mid: '#B98A62',
      g1: '#D8B084', g2: '#A87B54', gline: '#8E6746', ink: '#4A3340', accent: '#D8603A',
      warm: '#FFB36B', wall1: '#F4DAC3', wall2: '#DDB89C', wline: '#CBA284',
      floor1: '#CB9E74', floor2: '#A3794F', w1: '#C79C97', w2: '#8A6E80', stars: 0,
      leaf1: '#93A468', leaf2: '#71855A', leaf3: '#5B6E4A' },
    night: { sky1: '#1B2440', sky2: '#2A3556', sky3: '#3D4A6C', sun: '#F2EFDC',
      cloud1: '#4A567C', cloud2: '#37436A', far: '#26304C', mid: '#2C3A50',
      g1: '#35465E', g2: '#1F2B3E', gline: '#16202F', ink: '#141B2E', accent: '#D8603A',
      warm: '#FFCE8A', wall1: '#332F49', wall2: '#232135', wline: '#1B1A2A',
      floor1: '#3E3856', floor2: '#2A2440', w1: '#2B4A66', w2: '#16283D', stars: 1,
      leaf1: '#3E5F50', leaf2: '#315043', leaf3: '#274036' }
  };

  /* ---------- gradients ---------- */
  function defs(p) {
    function lg(id, stops) {
      var o = '<linearGradient id="' + id + ID + '" x1="0" y1="0" x2="0" y2="1">', i;
      for (i = 0; i < stops.length; i++) o += '<stop offset="' + stops[i][0] + '" stop-color="' + stops[i][1] + '"/>';
      return o + '</linearGradient>';
    }
    return '<defs>' +
      lg('sk', [[0, p.sky1], [58, p.sky2], [100, p.sky3]]) +
      lg('gr', [[0, p.g1], [100, p.g2]]) +
      lg('wl', [[0, p.wall1], [100, p.wall2]]) +
      lg('fl', [[0, p.floor1], [100, p.floor2]]) +
      lg('wa', [[0, p.w1], [100, p.w2]]) +
      lg('ds', [[0, '#ffffff'], [100, '#d8d8d8']]) +
      '<radialGradient id="vg' + ID + '" cx="50%" cy="46%" r="78%">' +
      '<stop offset="52%" stop-color="#1B1206" stop-opacity="0"/>' +
      '<stop offset="100%" stop-color="#1B1206" stop-opacity=".3"/></radialGradient>' +
      '</defs>';
  }

  /* ---------- depth helpers ---------- */
  function vignette() { return '<rect width="360" height="200" fill="url(#vg' + ID + ')"/>'; }
  function glow(x, y, r, col, k) {
    k = k == null ? 1 : k;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + n(r) + '" fill="' + col + '" opacity="' + n(0.05 * k) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * 0.62) + '" fill="' + col + '" opacity="' + n(0.06 * k) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * 0.32) + '" fill="' + col + '" opacity="' + n(0.09 * k) + '"/>';
  }
  function shadow(x, y, rx, op) {
    op = op == null ? 0.12 : op;
    return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(rx * 0.19) + '" fill="#20140c" opacity="' + n(op * 0.45) + '"/>' +
      '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx * 0.62) + '" ry="' + n(rx * 0.12) + '" fill="#20140c" opacity="' + op + '"/>';
  }
  function sky(p) { return '<rect width="360" height="200" fill="url(#sk' + ID + ')"/>'; }
  function ground(p, y) { return '<rect x="0" y="' + y + '" width="360" height="' + (200 - y) + '" fill="url(#gr' + ID + ')"/>'; }
  function sunDisc(p, x, y, r, col) {
    col = col || p.sun;
    return glow(x, y, r * 4.6, col, 1.15) +
      '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * 1.35) + '" fill="' + col + '" opacity=".35"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>' +
      '<circle cx="' + n(x - r * 0.25) + '" cy="' + n(y - r * 0.25) + '" r="' + n(r * 0.45) + '" fill="#ffffff" opacity=".35"/>';
  }
  function moonDisc(p, x, y, r) {
    return glow(x, y, r * 4, p.sun, 0.85) +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + p.sun + '"/>' +
      '<circle cx="' + n(x - r * 0.3) + '" cy="' + n(y - r * 0.25) + '" r="' + n(r * 0.19) + '" fill="#d9d4c0" opacity=".55"/>' +
      '<circle cx="' + n(x + r * 0.32) + '" cy="' + n(y + r * 0.28) + '" r="' + n(r * 0.14) + '" fill="#d9d4c0" opacity=".5"/>';
  }
  function starField(p, r, count) {
    var out = '', i, x, y, s, o;
    for (i = 0; i < count; i++) {
      x = ri(r, 4, 356); y = ri(r, 3, 100);
      s = r() < 0.14 ? 1.9 : (r() < 0.45 ? 1.3 : 0.9);
      o = 0.3 + r() * 0.6;
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + s + '" fill="#fff" opacity="' + o.toFixed(2) + '"/>';
    }
    out += '<path d="M296,26 l2.6,6.4 6.4,2.6 -6.4,2.6 -2.6,6.4 -2.6,-6.4 -6.4,-2.6 6.4,-2.6 z" fill="#fff" opacity=".85"/>';
    return out;
  }
  function cloud(p, x, y, s, op, col) {
    return '<g opacity="' + (op == null ? 0.92 : op) + '" fill="' + (col || p.cloud1) + '">' +
      '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(26 * s) + '" ry="' + n(7.5 * s) + '"/>' +
      '<circle cx="' + n(x - 12 * s) + '" cy="' + n(y - 4 * s) + '" r="' + n(9 * s) + '"/>' +
      '<circle cx="' + n(x + 3 * s) + '" cy="' + n(y - 8 * s) + '" r="' + n(11 * s) + '"/>' +
      '<circle cx="' + n(x + 18 * s) + '" cy="' + n(y - 3 * s) + '" r="' + n(7.5 * s) + '"/>' +
      (op > 0.9 ? '<ellipse cx="' + n(x + 2 * s) + '" cy="' + n(y - 6 * s) + '" rx="' + n(14 * s) + '" ry="' + n(4 * s) + '" fill="#fff" opacity=".3"/>' : '') +
      '</g>';
  }
  function clouds(p, r, v) {
    var k = p.stars ? 0.5 : 1;
    return cloud(p, 66 + v * 26, 34, 0.85, 0.7 * k, p.cloud2) +
      cloud(p, 142 + v * 18, 52, 1, 0.95 * k, p.cloud1) + cloud(p, 296, 60, 0.62, 0.8 * k, p.cloud1);
  }
  function mountains(p, r, baseY) {
    var a = ri(r, 44, 68), b = ri(r, 28, 44);
    return '<path d="M-20,' + baseY + ' L96,' + (baseY - a) + ' L214,' + baseY + ' Z" fill="' + p.far + '"/>' +
      '<path d="M150,' + baseY + ' L252,' + (baseY - b) + ' L380,' + baseY + ' Z" fill="' + p.far + '" opacity=".8"/>' +
      '<path d="M96,' + (baseY - a) + ' L112,' + (baseY - a + 13) + ' L80,' + (baseY - a + 17) + ' Z" fill="#fff" opacity=".32"/>' +
      '<path d="M252,' + (baseY - b) + ' L264,' + (baseY - b + 10) + ' L240,' + (baseY - b + 13) + ' Z" fill="#fff" opacity=".24"/>' +
      '<rect x="0" y="' + (baseY - 8) + '" width="360" height="8" fill="' + p.far + '" opacity=".45"/>';
  }
  function hills(p, baseY) {
    return '<path d="M-10,' + baseY + ' q70,-20 148,-4 q74,15 226,-10 v26 H-10 z" fill="' + p.mid + '" opacity=".9"/>' +
      '<path d="M-10,' + (baseY + 6) + ' q90,-14 170,-2 q80,12 210,-8 v22 H-10 z" fill="' + p.mid + '"/>';
  }

  /* ---------- water with reflection ---------- */
  function water(p, y, sunX, sunY) {
    var out = '<rect x="0" y="' + y + '" width="360" height="' + (200 - y) + '" fill="url(#wa' + ID + ')"/>';
    out += '<rect x="0" y="' + y + '" width="360" height="6" fill="#fff" opacity=".18"/>';
    if (sunX != null) {
      var k, h, w;
      for (k = 0; k < 7; k++) {
        h = y + 8 + k * 11;
        w = 6 + k * 3;
        out += '<ellipse cx="' + sunX + '" cy="' + h + '" rx="' + w + '" ry="2" fill="' + p.sun + '" opacity="' + n(0.3 - k * 0.035) + '"/>';
      }
    }
    var i;
    for (i = 0; i < 7; i++) {
      out += '<path d="M' + (6 + i * 52) + ',' + (y + 12 + (i % 3) * 18) + ' q12,-4 24,0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".22"/>';
    }
    return out;
  }

  /* ---------- plants ---------- */
  function tree(p, x, baseY, s, r, sunSide) {
    var lean = ri(r, -2, 2), leafA = p.leaf2, leafB = p.leaf3, hi = p.leaf1;
    return shadow(x, baseY + 2, 16 * s, 0.18) +
      '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<path d="M' + lean + ',0 l-3.5,-26 q-1.5,-12 3.5,-22 l5,0 q5,10 3.5,22 l-3.5,26 z" fill="#8A6440"/>' +
      '<path d="M' + lean + ',0 l-3.5,-26 q-1.5,-12 3.5,-22 l2,0 q2,14 1,26 l-1,22 z" fill="#9E7550"/>' +
      '<circle cx="-9" cy="-56" r="14" fill="' + leafB + '"/>' +
      '<circle cx="9" cy="-58" r="12.5" fill="' + leafB + '"/>' +
      '<circle cx="0" cy="-70" r="15" fill="' + leafA + '"/>' +
      '<circle cx="' + (sunSide < 0 ? -7 : 7) + '" cy="-66" r="9" fill="' + hi + '" opacity=".7"/>' +
      '</g>';
  }
  function bush(p, x, baseY, s, col) {
    return shadow(x, baseY + 1, 12 * s, 0.14) +
      '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<circle cx="-8" cy="-6" r="8.5" fill="' + col + '"/><circle cx="7" cy="-7" r="9.5" fill="' + col + '"/>' +
      '<circle cx="0" cy="-13" r="8.5" fill="' + col + '"/>' +
      '<circle cx="-2" cy="-15" r="4" fill="#fff" opacity=".18"/></g>';
  }
  function flowers(p, x, baseY, s, col) {
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<path d="M0,0 v-9" stroke="#5E9A64" stroke-width="1.6"/>' +
      '<circle cx="-3.4" cy="-11" r="3" fill="' + col + '"/><circle cx="3.4" cy="-11" r="3" fill="' + col + '"/>' +
      '<circle cx="0" cy="-14.4" r="3" fill="' + col + '"/><circle cx="0" cy="-11" r="1.6" fill="#FFD08A"/></g>';
  }
  function grassTufts(p, y, count, r) {
    var out = '', i, x, h;
    for (i = 0; i < count; i++) {
      x = ri(r, 6, 354); h = ri(r, 6, 13);
      out += '<path d="M' + x + ',' + (y + 4) + ' q-2.5,-' + h + ' 0.5,-' + h + ' q3,0 1,' + h + ' z" fill="' + p.gline + '" opacity=".5"/>';
    }
    return out;
  }
  function fence(p, x, baseY, w, col) {
    col = col || '#C6A981';
    var out = shadow(x + w / 2, baseY + 1, w / 2.2, 0.1) + '<g fill="' + col + '">', i, step = w / 4;
    for (i = 0; i <= 4; i++) {
      out += '<rect x="' + n(x + i * step - 2.5) + '" y="' + (baseY - 26) + '" width="5" height="28" rx="2"/>';
    }
    out += '<rect x="' + x + '" y="' + (baseY - 20) + '" width="' + w + '" height="4" rx="2"/>';
    out += '<rect x="' + x + '" y="' + (baseY - 11) + '" width="' + w + '" height="4" rx="2"/></g>';
    return out;
  }
  function lamp(p, x, baseY, s, on) {
    var hy = baseY - 46 * s, out;
    out = shadow(x, baseY + 1, 7 * s, 0.14);
    if (on) out += glow(x + 9 * s, hy + 4, 30 * s, p.warm, 1.3);
    out += '<rect x="' + n(x - 1.4) + '" y="' + n(hy) + '" width="2.8" height="' + n(46 * s) + '" fill="' + p.ink + '" opacity=".8"/>' +
      '<path d="M' + x + ',' + n(hy) + ' h' + n(9 * s) + '" stroke="' + p.ink + '" stroke-width="2.6" fill="none" opacity=".8"/>' +
      '<path d="M' + n(x + 4 * s) + ',' + n(hy + 2) + ' h' + n(10 * s) + ' l4,' + n(6 * s) + ' h-' + n(18 * s) + ' z" fill="' + p.ink + '" opacity=".85"/>' +
      '<ellipse cx="' + n(x + 9 * s) + '" cy="' + n(hy + 8 * s) + '" rx="' + n(5 * s) + '" ry="' + n(2.4 * s) + '" fill="' + (on ? p.warm : '#9AA6A6') + '"/>' +
      '<rect x="' + n(x - 4 * s) + '" y="' + n(baseY - 3) + '" width="' + n(8 * s) + '" height="4" rx="1.6" fill="' + p.ink + '" opacity=".5"/>';
    return out;
  }
  function bird(p, x, y, s) {
    return '<path d="M' + n(x - 7 * s) + ',' + y + ' q' + n(4 * s) + ',-' + n(5 * s) + ' ' + n(7 * s) + ',0 q' + n(3 * s) + ',-' + n(5 * s) + ' ' + n(7 * s) + ',0" stroke="' + p.ink + '" stroke-width="' + n(1.5 * s) + '" fill="none" stroke-linecap="round" opacity=".85"/>';
  }

  /* ---------- people: men and boys only, no faces ---------- */
  function limb(x, y, len, w, ang, col) {
    return '<rect x="' + n(-w / 2) + '" y="0" width="' + w + '" height="' + len + '" rx="' + n(w / 2) + '" fill="' + col +
      '" transform="translate(' + n(x) + ',' + n(y) + ') rotate(' + ang + ')"/>';
  }
  function figure(p, x, baseY, s, kind, pose, coat) {
    coat = coat || '#4E7A8C';
    var boy = kind === 'boy', hd = boy ? 6.6 : 7.8, torso = boy ? 15 : 19, legL = boy ? 12 : 16;
    var skin = '#E8BE96', hair = '#3A2B23', trouser = '#3E4A63', shoe = '#2A2A33';
    var hipY = -legL, shY = hipY - torso, armL = boy ? 11 : 14;
    var out = shadow(x, baseY + 1, (boy ? 8 : 10) * s, 0.2) + '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">';
    if (pose === 'walk') {
      out += limb(-2, hipY, legL, 4.6, 16, trouser) + limb(2, hipY, legL, 4.6, -14, trouser);
      out += '<rect x="-7" y="' + (hipY + legL - 3) + '" width="7" height="3.4" rx="1.6" fill="' + shoe + '"/>' +
        '<rect x="2" y="' + (hipY + legL - 3) + '" width="7" height="3.4" rx="1.6" fill="' + shoe + '" transform="rotate(-14 2 ' + (hipY + legL - 3) + ')"/>';
    } else {
      out += limb(-2.4, hipY, legL, 4.6, 3, trouser) + limb(2.4, hipY, legL, 4.6, -3, trouser);
      out += '<rect x="-6.6" y="' + (hipY + legL - 3) + '" width="6.4" height="3.4" rx="1.6" fill="' + shoe + '"/>' +
        '<rect x="0.6" y="' + (hipY + legL - 3) + '" width="6.4" height="3.4" rx="1.6" fill="' + shoe + '"/>';
    }
    out += '<path d="M-7.4,' + shY + ' q7.4,-3 14.8,0 l-1.6,' + (torso + 2) + ' q-5.8,2 -11.6,0 z" fill="' + coat + '"/>';
    out += '<path d="M-7.4,' + shY + ' q4,-1.6 8,0 l0,' + (torso + 2) + ' q-4,1.4 -8,0 z" fill="#fff" opacity=".12"/>';
    if (pose === 'wave') {
      out += limb(-7, shY + 2, armL, 4.2, 10, coat) + limb(7, shY + 2, armL, 4.2, -128, coat);
      out += '<circle cx="' + n(7 + Math.sin(-128 * Math.PI / 180) * armL * -1) + '" cy="' + n(shY + 2 + Math.cos(-128 * Math.PI / 180) * armL) + '" r="2.6" fill="' + skin + '"/>';
    } else if (pose === 'walk') {
      out += limb(-7, shY + 2, armL, 4.2, 22, coat) + limb(7, shY + 2, armL, 4.2, -22, coat);
    } else {
      out += limb(-7, shY + 2, armL, 4.2, 8, coat) + limb(7, shY + 2, armL, 4.2, -8, coat);
    }
    out += '<rect x="-2" y="' + (shY - 4) + '" width="4" height="5" fill="' + skin + '"/>';
    out += '<circle cx="0" cy="' + n(shY - 5 - hd) + '" r="' + hd + '" fill="' + skin + '"/>';
    out += '<path d="M-' + hd + ',' + n(shY - 5 - hd) + ' a' + hd + ',' + hd + ' 0 0 1 ' + n(2 * hd) + ',0 q-' + hd + ',-3 -' + n(2 * hd) + ',0 z" fill="' + hair + '"/>';
    return out + '</g>';
  }

  /* ---------- indoor room ---------- */
  function room(p, r) {
    var out = '<rect width="360" height="200" fill="url(#wl' + ID + ')"/>';
    out += '<rect x="0" y="0" width="360" height="' + HZ + '" fill="#fff" opacity=".05"/>';
    out += '<path d="M34,6 l5,16 -3,12 6,15" stroke="' + p.wline + '" stroke-width="1" fill="none" opacity=".5"/>' +
      '<path d="M322,2 l-4,18 5,10" stroke="' + p.wline + '" stroke-width="1" fill="none" opacity=".35"/>';
    out += '<rect x="0" y="' + HZ + '" width="360" height="' + (200 - HZ) + '" fill="url(#fl' + ID + ')"/>';
    out += '<g stroke="#fff" stroke-width="1" opacity="' + (p.stars ? '.06' : '.2') + '"><path d="M0,' + (HZ + 20) + ' H360"/><path d="M0,' + (HZ + 42) + ' H360"/><path d="M0,' + (HZ + 66) + ' H360"/></g>';
    out += '<rect x="0" y="' + HZ + '" width="360" height="12" fill="#20140C" opacity=".15"/>';
    out += '<rect x="0" y="' + (HZ - 6) + '" width="360" height="7" fill="' + p.wline + '"/>' +
      '<rect x="0" y="' + (HZ - 6) + '" width="360" height="2" fill="#fff" opacity=".28"/>';
    return out;
  }
  function windowView(p, x, y, w, h, inner, sheer) {
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="url(#sk' + ID + ')"/>' + inner;
    if (sheer !== false) {
      out += '<g stroke="#fff" stroke-width="1" opacity=".24">';
      var i;
      for (i = 1; i < 6; i++) out += '<path d="M' + n(x + (w / 6) * i) + ',' + y + ' V' + (y + h) + '"/>';
      for (i = 1; i < 4; i++) out += '<path d="M' + x + ',' + n(y + (h / 4) * i) + ' H' + (x + w) + '"/>';
      out += '</g>';
    }
    out += '<g fill="none" stroke="' + p.ink + '" opacity=".72">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" stroke-width="4"/>' +
      '<path d="M' + (x + w / 2) + ',' + y + ' V' + (y + h) + '" stroke-width="3"/>' +
      '<path d="M' + x + ',' + (y + h / 2) + ' H' + (x + w) + '" stroke-width="3"/></g>';
    out += '<rect x="' + (x - 7) + '" y="' + (y + h) + '" width="' + (w + 14) + '" height="8" rx="3" fill="' + p.ink + '" opacity=".55"/>' +
      '<rect x="' + (x - 7) + '" y="' + (y + h) + '" width="' + (w + 14) + '" height="3" rx="1.5" fill="#fff" opacity=".25"/>';
    return out;
  }
  function doorShape(p, x, baseY, w, h, open) {
    var out = '<rect x="' + (x - 4) + '" y="' + (baseY - h - 4) + '" width="' + (w + 8) + '" height="' + (h + 4) + '" rx="3" fill="' + p.wline + '"/>';
    if (open) out += '<rect x="' + (x + 4) + '" y="' + (baseY - h + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" fill="' + p.warm + '" opacity=".6"/>';
    out += '<rect x="' + x + '" y="' + (baseY - h) + '" width="' + w + '" height="' + h + '" rx="2" fill="#A9794E"/>' +
      '<rect x="' + (x + 5) + '" y="' + (baseY - h + 6) + '" width="' + (w - 10) + '" height="' + (h * 0.38) + '" rx="2" fill="#B98858"/>' +
      '<rect x="' + (x + 5) + '" y="' + (baseY - h * 0.44) + '" width="' + (w - 10) + '" height="' + (h * 0.36) + '" rx="2" fill="#B98858"/>' +
      '<rect x="' + x + '" y="' + (baseY - h) + '" width="3" height="' + h + '" fill="#fff" opacity=".16"/>' +
      '<circle cx="' + (x + w - 9) + '" cy="' + (baseY - h * 0.52) + '" r="2.8" fill="' + p.warm + '"/>';
    return out;
  }
  function table(p, x, y, w, h) {
    h = h || 9;
    return shadow(x + w / 2, y + h + 24, w / 3.6, 0.07) +
      '<g><rect x="' + x + '" y="' + (y + h) + '" width="' + w + '" height="4" fill="#8A5A3A"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#B08050"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="3" rx="1.5" fill="#fff" opacity=".28"/>' +
      '<rect x="' + (x + 7) + '" y="' + (y + h + 4) + '" width="6" height="24" rx="2" fill="#94653F"/>' +
      '<rect x="' + (x + w - 13) + '" y="' + (y + h + 4) + '" width="6" height="24" rx="2" fill="#94653F"/></g>';
  }
  function chair(p, x, baseY, s, col) {
    col = col || '#7C6A96';
    return shadow(x, baseY + 1, 9 * s, 0.15) +
      '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<rect x="-10" y="-36" width="20" height="20" rx="4" fill="' + col + '"/>' +
      '<rect x="-7" y="-33" width="14" height="4" rx="2" fill="#fff" opacity=".22"/>' +
      '<rect x="-11" y="-18" width="22" height="6" rx="2.5" fill="' + col + '"/>' +
      '<rect x="-11" y="-18" width="22" height="2" rx="1" fill="#fff" opacity=".2"/>' +
      '<rect x="-9" y="-13" width="4" height="13" rx="1.6" fill="#5E4F73"/>' +
      '<rect x="5" y="-13" width="4" height="13" rx="1.6" fill="#5E4F73"/></g>';
  }
  function cup(p, x, y, s, hot) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="1" rx="13" ry="2.6" fill="#20140C" opacity=".18"/>' +
      '<path d="M-12,0 h24 l-3,-4 h-18 z" fill="#F3E6D3"/>' +
      '<path d="M-8,-4 h16 l-2.5,-9 h-11 z" fill="#FBF3E6"/>' +
      '<path d="M-8,-4 h5 l-2,-9 h-3 z" fill="#fff" opacity=".5"/>' +
      '<ellipse cx="0" cy="-13" rx="5.5" ry="1.8" fill="#C08B5C"/>' +
      '<path d="M8,-11 q6,2 0,5" stroke="#FBF3E6" stroke-width="2.6" fill="none"/>' +
      (hot ? '<path d="M-3,-17 q3,-4 0,-8" stroke="#fff" stroke-width="1.4" fill="none" opacity=".5"/>' +
        '<path d="M3,-18 q3,-4 0,-8" stroke="#fff" stroke-width="1.4" fill="none" opacity=".38"/>' : '') +
      '</g>';
  }
  function books(p, x, y, s, r) {
    var cols = ['#D8603A', '#E8A24C', '#5E8FA0', '#7FA36B', '#B47FA8', '#C08B5C'], out = '', i, w, h;
    out = shadow(x, y + 3, 15 * s, 0.14) + '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-21" y="0" width="42" height="4" rx="2" fill="#8A6440"/>';
    for (i = 0; i < 5; i++) {
      w = ri(r, 5, 7); h = ri(r, 15, 23);
      out += '<rect x="' + (-18 + i * 7.4) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" rx="1.4" fill="' + pick(r, cols) + '"/>';
      out += '<rect x="' + (-18 + i * 7.4) + '" y="' + (-h) + '" width="1.6" height="' + h + '" fill="#fff" opacity=".3"/>';
    }
    return out + '</g>';
  }
  function clock(p, x, y, r, h1, h2) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<circle r="' + (r + 2.5) + '" fill="' + p.ink + '" opacity=".18"/>' +
      '<circle r="' + r + '" fill="#FBF3E6"/>' +
      '<circle r="' + r + '" fill="none" stroke="' + p.ink + '" stroke-width="2.6" opacity=".65"/>' +
      '<g stroke="' + p.ink + '" stroke-width="1.2" opacity=".45">' +
      '<path d="M0,' + (-r + 3) + ' v4"/><path d="M0,' + (r - 3) + ' v-4"/><path d="M' + (-r + 3) + ',0 h4"/><path d="M' + (r - 3) + ',0 h-4"/></g>' +
      '<line x1="0" y1="0" x2="0" y2="' + n(-r * 0.58) + '" stroke="' + p.ink + '" stroke-width="2.2" stroke-linecap="round" transform="rotate(' + (h1 == null ? 0 : h1) + ')"/>' +
      '<line x1="0" y1="0" x2="0" y2="' + n(-r * 0.82) + '" stroke="' + p.accent + '" stroke-width="1.7" stroke-linecap="round" transform="rotate(' + (h2 == null ? 120 : h2) + ')"/>' +
      '<circle r="1.9" fill="' + p.ink + '"/></g>';
  }
  function stairsShape(p, x, baseY, steps, dir) {
    var out = '', i, w = 24, h = 11;
    for (i = 0; i < steps; i++) {
      out += '<rect x="' + n(x + (dir < 0 ? -i * w : i * w)) + '" y="' + (baseY - (i + 1) * h) + '" width="' + (w + 2) + '" height="' + h + '" fill="' + (p.stars ? (i % 2 ? '#5C6076' : '#6A6E86') : (i % 2 ? '#C6CEDA' : '#DCE4EC')) + '"/>';
      out += '<rect x="' + n(x + (dir < 0 ? -i * w : i * w)) + '" y="' + (baseY - (i + 1) * h) + '" width="' + (w + 2) + '" height="3" fill="#fff" opacity=".5"/>';
      out += '<rect x="' + n(x + (dir < 0 ? -i * w : i * w)) + '" y="' + (baseY - i * h - 2) + '" width="' + (w + 2) + '" height="2" fill="#20140C" opacity=".16"/>';
    }
    return out;
  }
  function rain(p, x, y, w, h, r, count, col) {
    var out = '<g stroke="' + (col || '#EAF2F7') + '" stroke-width="1.4" stroke-linecap="round" opacity=".65">', i, px, py, len;
    for (i = 0; i < count; i++) {
      px = n(x + 4 + r() * (w - 8)); py = n(y + 4 + r() * (h - 20)); len = ri(r, 7, 14);
      out += '<path d="M' + px + ',' + py + ' l-2.5,' + len + '"/>';
    }
    return out + '</g>';
  }

  /* ---------- vehicles ---------- */
  function car(p, x, baseY, s, col) {
    col = col || '#D8603A';
    return shadow(x, baseY + 2, 30 * s, 0.22) +
      '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<path d="M-33,-9 h9 l8,-12 h21 l9,12 h11 q4,0 4,4.5 v5 h-66 q-4,0 -4,-4.5 z" fill="' + col + '"/>' +
      '<path d="M-33,-9 h66 v4 h-66 z" fill="#fff" opacity=".18"/>' +
      '<path d="M-14,-20 h19 l6,8 h-30 z" fill="' + (p.stars ? '#FFE7A6' : '#CFE3EE') + '"/>' +
      '<path d="M-14,-20 h8 l-5,8 h-6 z" fill="#fff" opacity=".45"/>' +
      '<rect x="-34" y="-13" width="68" height="2.6" rx="1.3" fill="#20140C" opacity=".18"/>' +
      '<circle cx="-19" cy="-3" r="7" fill="#2C3446"/><circle cx="21" cy="-3" r="7" fill="#2C3446"/>' +
      '<circle cx="-19" cy="-3" r="2.6" fill="#C6CEDA"/><circle cx="21" cy="-3" r="2.6" fill="#C6CEDA"/>' +
      '<circle cx="35" cy="-11" r="2.6" fill="#FFE7A6"/>' +
      '<rect x="-37" y="-12" width="3" height="4" rx="1.2" fill="#FFE7A6" opacity=".8"/></g>';
  }
  function bus(p, x, baseY, s, col) {
    col = col || '#5E8FA0';
    return shadow(x, baseY + 2, 50 * s, 0.22) +
      '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<rect x="-55" y="-46" width="110" height="43" rx="6" fill="' + col + '"/>' +
      '<rect x="-55" y="-46" width="110" height="6" rx="3" fill="#fff" opacity=".2"/>' +
      '<rect x="-49" y="-40" width="98" height="17" rx="3" fill="' + (p.stars ? '#FFE7A6' : '#CFE3EE') + '"/>' +
      '<g fill="#fff" opacity=".4"><rect x="-45" y="-38" width="10" height="13" rx="1.5"/>' +
      '<rect x="-20" y="-38" width="10" height="13" rx="1.5"/><rect x="6" y="-38" width="10" height="13" rx="1.5"/></g>' +
      '<rect x="-49" y="-19" width="98" height="5" rx="2" fill="#E8A24C"/>' +
      '<rect x="-49" y="-19" width="98" height="1.6" rx="0.8" fill="#fff" opacity=".4"/>' +
      '<rect x="-45" y="-11" width="88" height="5" fill="' + col + '"/>' +
      '<rect x="-53" y="-11" width="6" height="10" rx="2" fill="#2C3446"/>' +
      '<circle cx="-31" cy="-2" r="8" fill="#2C3446"/><circle cx="31" cy="-2" r="8" fill="#2C3446"/>' +
      '<circle cx="-31" cy="-2" r="3" fill="#C6CEDA"/><circle cx="31" cy="-2" r="3" fill="#C6CEDA"/>' +
      '<rect x="-55" y="-26" width="3" height="12" fill="#FFF3D6" opacity=".85"/></g>';
  }
  function train(p, x, baseY, s, col) {
    col = col || '#46647A';
    return shadow(x, baseY + 2, 58 * s, 0.2) +
      '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<rect x="-58" y="-42" width="92" height="38" rx="5" fill="' + col + '"/>' +
      '<rect x="-58" y="-42" width="92" height="5" rx="2.5" fill="#fff" opacity=".18"/>' +
      '<g fill="#FFE7A6"><rect x="-53" y="-36" width="20" height="13" rx="2"/>' +
      '<rect x="-28" y="-36" width="20" height="13" rx="2"/><rect x="-3" y="-36" width="20" height="13" rx="2"/></g>' +
      '<rect x="-58" y="-18" width="92" height="4" fill="#2C3A46" opacity=".4"/>' +
      '<rect x="34" y="-46" width="28" height="42" rx="5" fill="' + col + '"/>' +
      '<rect x="38" y="-40" width="20" height="12" rx="2" fill="#FFE7A6"/>' +
      '<rect x="34" y="-46" width="28" height="4" rx="2" fill="#fff" opacity=".2"/>' +
      '<rect x="-62" y="-6" width="128" height="4" fill="#8E9AA6"/>' +
      '<g fill="#2C3446"><circle cx="-42" cy="-1" r="6"/><circle cx="-16" cy="-1" r="6"/><circle cx="10" cy="-1" r="6"/><circle cx="40" cy="-1" r="6"/></g></g>';
  }
  function boat(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="4" rx="26" ry="3" fill="#0E2230" opacity=".25"/>' +
      '<path d="M-25,-2 h50 l-8,11 h-34 z" fill="#8A5A3A"/>' +
      '<path d="M-25,-2 h50 l-2,4 h-46 z" fill="#A9794E"/>' +
      '<rect x="-1" y="-36" width="2.4" height="34" fill="#7A5A3A"/>' +
      '<path d="M2,-35 q21,12 0,25 z" fill="#FBF3E6"/>' +
      '<path d="M2,-35 q10,6 0,12 z" fill="#E8DCC8" opacity=".7"/>' +
      '<path d="M-2,-31 q-15,10 0,20 z" fill="#D8603A" opacity=".9"/>' +
      '<path d="M-24,-2 q12,5 24,0 q12,-5 24,0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".35"/></g>';
  }
  function fishShape(p, x, y, s, dir) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (dir < 0 ? -s : s) + ',' + s + ')">' +
      '<path d="M-9,0 q9,-7.5 17,0 q-9,7.5 -17,0 z" fill="#E8A24C"/>' +
      '<path d="M-9,0 q-3,-4 -6,-5 v10 q3,-1 6,-5 z" fill="#D08A34"/>' +
      '<path d="M-1,-5 q4,-4 6,0" stroke="#C07A28" stroke-width="1.2" fill="none"/>' +
      '<circle cx="5" cy="-1" r="1.1" fill="#2C3446"/></g>';
  }

  /* ---------- scenes ---------- */
  function scWindowRoom(p, r, v, L) {
    var wx = 24 + v * 8, wy = 20, ww = 148, wh = 94;
    var inner = sunDisc(p, wx + 112, wy + 30, 9, L === 'sunset' ? '#FFA060' : (L === 'noon' ? '#FFF2A6' : '#FFCF7A')) +
      cloud(p, wx + 44, wy + 26, 0.6, 0.85) + cloud(p, wx + 100, wy + 64, 0.44, 0.6, p.cloud2) +
      '<path d="M' + wx + ',' + (wy + 74) + ' q40,-12 80,-2 q34,9 68,-4 v26 h-148 z" fill="' + p.mid + '" opacity=".55"/>';
    return room(p, r) + glow(wx + 112, wy + 30, 92, p.warm, 0.9) + windowView(p, wx, wy, ww, wh, inner) +
      table(p, 196, 136, 116, 9) + cup(p, 236, 136, 1.3, 1) + books(p, 286, 136, 1, r) +
      chair(p, 198, 190, 1.15, '#7C6A96') + lamp(p, 332, 190, 1.1, p.stars ? 1 : 0) +
      '<path d="M22,192 h26 l-4,-17 h-18 z" fill="#B08050"/>' + bush(p, 35, 175, 1, p.leaf2);
  }
  function scWindowRain(p, r, v, L) {
    var wx = 22, wy = 20, ww = 150, wh = 94;
    var inner = cloud(p, wx + 70, wy + 22, 0.95, 0.9, p.cloud2) + cloud(p, wx + 118, wy + 46, 0.7, 0.7, p.cloud1) +
      rain(p, wx, wy, ww, wh, r, 30, '#E4EFF6') +
      '<path d="M' + wx + ',' + (wy + 78) + ' q36,-10 74,-2 q36,8 76,-6 v24 h-150 z" fill="' + p.mid + '" opacity=".5"/>';
    return room(p, r) + glow(wx + 40, wy + 40, 60, p.warm, 0.5) + windowView(p, wx, wy, ww, wh, inner) +
      table(p, 200, 138, 112, 9) + cup(p, 246, 138, 1.25, 1) +
      chair(p, 214, 192, 1.1, '#5E8FA0') + lamp(p, 330, 192, 1.1, 1);
  }
  function scSeaBoat(p, r, v, L) {
    var sx = 62 + v * 26;
    var out = sky(p) + (p.stars ? starField(p, r, 14) + moonDisc(p, sx, 40, 12) : sunDisc(p, sx, 40, 14));
    out += clouds(p, r, v);
    out += '<path d="M0,104 q60,-12 120,-2 q60,10 120,-4 q60,-12 120,2 v22 H0 z" fill="' + p.far + '" opacity=".75"/>';
    out += water(p, 108, p.stars ? null : sx);
    out += boat(p, 170 + v * 36, 136, 1.05);
    out += fishShape(p, 88, 158, 0.9, 1) + fishShape(p, 296, 170, 0.8, -1);
    out += bird(p, 240, 58, 1) + bird(p, 264, 50, 0.85) + bird(p, 220, 48, 0.8);
    return out;
  }
  function scFishPond(p, r, v, L) {
    var out = sky(p) + (p.stars ? moonDisc(p, 298, 32, 11) : sunDisc(p, 298, 32, 13)) + clouds(p, r, v);
    out += '<path d="M0,100 q70,-14 150,-4 q70,9 210,-8 v26 H0 z" fill="' + p.mid + '"/>';
    out += water(p, 114, p.stars ? null : 298);
    out += '<path d="M0,114 q46,10 96,2 q54,-9 104,3 q58,12 160,-3 v-9 H0 z" fill="' + p.g2 + '"/>' +
      '<path d="M0,116 q46,10 96,2 q54,-9 104,3 q58,12 160,-3" stroke="' + p.gline + '" stroke-width="2" fill="none" opacity=".5"/>';
    out += tree(p, 54, 118, 1.05, r, -1) + bush(p, 122, 118, 1, p.leaf2);
    out += fishShape(p, 148, 148, 1.1, 1) + fishShape(p, 224, 166, 0.9, -1) + fishShape(p, 278, 140, 0.8, 1);
    out += '<path d="M300,120 q16,-6 30,-1" stroke="' + p.gline + '" stroke-width="3" fill="none" opacity=".6"/>';
    out += bird(p, 196, 50, 0.9);
    return out;
  }
  function scTrainStation(p, r, v, L) {
    var out = sky(p);
    out += p.stars ? starField(p, r, 16) + moonDisc(p, 300, 30, 11) : sunDisc(p, 300, 32, 12) + cloud(p, 66, 36, 0.75, 0.85);
    out += mountains(p, r, 106);
    out += '<rect x="0" y="' + (HZ - 14) + '" width="360" height="14" fill="#B7C2CC"/>';
    out += '<rect x="0" y="' + (HZ - 14) + '" width="360" height="3" fill="#fff" opacity=".4"/>';
    out += train(p, 150 + v * 18, HZ - 10, 1.12, p.stars ? '#3A4A66' : '#46647A');
    out += '<rect x="0" y="' + HZ + '" width="360" height="' + (200 - HZ) + '" fill="' + (p.stars ? '#5E6874' : '#9AA6AE') + '"/>';
    out += '<g fill="' + (p.stars ? '#4C5560' : '#7E8A94') + '"><rect x="0" y="' + (HZ + 26) + '" width="360" height="3"/>' +
      '<rect x="0" y="' + (HZ + 48) + '" width="360" height="3"/></g>';
    out += '<rect x="0" y="' + HZ + '" width="360" height="8" fill="#20140C" opacity=".14"/>';
    out += lamp(p, 40, 192, 1.6, 1) + figure(p, 296, 192, 1.05, 'man', 'stand', '#4E7A8C');
    out += '<rect x="286" y="180" width="16" height="12" rx="2" fill="#8A5A3A"/>' +
      '<rect x="286" y="180" width="16" height="3" rx="1.5" fill="#B08050"/>';
    return out;
  }
  function scBusStreet(p, r, v, L) {
    var out = sky(p) + (p.stars ? starField(p, r, 14) + moonDisc(p, 300, 30, 11) : sunDisc(p, 300, 30, 13)) + clouds(p, r, v);
    out += '<rect x="0" y="100" width="360" height="18" fill="' + p.far + '" opacity=".9"/>';
    out += '<rect x="0" y="118" width="360" height="82" fill="#8A96A0"/>';
    out += '<rect x="0" y="118" width="360" height="6" fill="#6E7A84"/>';
    out += '<rect x="0" y="150" width="360" height="4" fill="#FBF3E6" opacity=".5"/>';
    out += '<g fill="#FBF3E6" opacity=".35"><rect x="30" y="160" width="26" height="3"/><rect x="96" y="160" width="26" height="3"/>' +
      '<rect x="162" y="160" width="26" height="3"/><rect x="228" y="160" width="26" height="3"/><rect x="294" y="160" width="26" height="3"/></g>';
    out += bus(p, 150 + v * 16, 146, 0.98, p.stars ? '#46647A' : '#5E8FA0');
    out += '<rect x="40" y="112" width="4" height="56" rx="2" fill="' + p.ink + '" opacity=".75"/>' +
      '<circle cx="42" cy="108" r="9" fill="#3E6E86"/><circle cx="42" cy="108" r="5.5" fill="#FBF3E6"/>' +
      '<rect x="36" y="164" width="12" height="4" rx="2" fill="' + p.ink + '" opacity=".4"/>';
    out += figure(p, 296, 178, 1.05, 'man', 'wave', '#7C6A96') + lamp(p, 334, 178, 1.2, p.stars ? 1 : 0);
    return out;
  }
  function scCarRoad(p, r, v, L) {
    var out = sky(p) + (p.stars ? starField(p, r, 12) + moonDisc(p, 286, 32, 11) : sunDisc(p, 286, 32, 14)) + clouds(p, r, v);
    out += mountains(p, r, 112);
    out += '<rect x="0" y="116" width="360" height="84" fill="#7E8A94"/>';
    out += '<rect x="0" y="116" width="360" height="5" fill="#67737D"/>';
    out += '<g stroke="#FBF3E6" stroke-width="4" stroke-dasharray="16 14" opacity=".75"><path d="M0,168 H360"/></g>';
    out += '<rect x="0" y="196" width="360" height="4" fill="#5E6A74" opacity=".6"/>';
    out += fence(p, 0, 118, 74) + tree(p, 34, 118, 0.8, r, 1);
    out += car(p, 148 + v * 34, 158, 1.12, p.stars ? '#C9543A' : '#D8603A');
    out += lamp(p, 330, 150, 1.25, p.stars ? 1 : 0);
    return out;
  }
  function scGardenTree(p, r, v, L) {
    var out = sky(p) + (p.stars ? moonDisc(p, 296, 32, 11) : sunDisc(p, 296, 32, 14)) + clouds(p, r, v);
    out += hills(p, 110) + ground(p, 116);
    out += grassTufts(p, 150, 6, r);
    out += tree(p, 76, 152, 1.5, r, 1) + tree(p, 322, 138, 0.85, r, -1);
    out += bush(p, 186, 150, 1.2, p.leaf2);
    out += flowers(p, 214, 162, 1, '#E8A24C') + flowers(p, 148, 172, 0.9, '#B47FA8');
    out += fence(p, 200, 126, 150, '#D2B896');
    out += bird(p, 240, 66, 1) + bird(p, 262, 58, 0.85);
    out += figure(p, 168, 186, 0.95, 'boy', 'walk', '#E8A24C');
    return out;
  }
  function scMountainSky(p, r, v, L) {
    var out = sky(p) + (p.stars ? starField(p, r, 16) + moonDisc(p, 300, 28, 11) : sunDisc(p, 300, 28, 13)) + clouds(p, r, v);
    out += mountains(p, r, 138);
    out += '<path d="M0,148 q90,-24 180,-6 q90,18 180,-8 v66 H0 z" fill="' + p.mid + '"/>';
    out += '<path d="M0,162 q110,-16 200,-2 q80,12 160,-6 v46 H0 z" fill="' + p.g2 + '"/>';
    out += ground(p, 168) + grassTufts(p, 184, 10, r);
    out += bird(p, 200, 58, 1) + bird(p, 224, 50, 0.85) + bird(p, 178, 46, 0.8);
    out += tree(p, 34, 192, 0.7, r, 1) + bush(p, 300, 190, 0.9, p.leaf2);
    return out;
  }
  function scNightStars(p, r, v, L) {
    var out = sky(p) + starField(p, r, 24) + moonDisc(p, 80 + v * 44, 38, 14);
    out += '<path d="M0,128 L74,92 L148,128 Z" fill="' + p.far + '"/>' +
      '<path d="M112,134 L204,84 L296,134 Z" fill="' + p.far + '" opacity=".9"/>' +
      '<path d="M246,136 L318,100 L360,136 Z" fill="' + p.far + '" opacity=".8"/>' +
      '<path d="M204,84 L216,96 L190,100 Z" fill="#fff" opacity=".22"/>';
    out += '<path d="M0,138 q90,-14 180,-4 q90,10 180,-6 v72 H0 z" fill="' + p.g2 + '"/>';
    out += tree(p, 56, 176, 1, r, 1) + tree(p, 306, 168, 0.78, r, -1);
    out += grassTufts(p, 186, 8, r) + bird(p, 236, 56, 0.75);
    return out;
  }
  function scDoorHome(p, r, v, L) {
    var out = sky(p) + (p.stars ? starField(p, r, 5) + moonDisc(p, 306, 30, 11) : sunDisc(p, 306, 30, 13)) +
      cloud(p, 76, 34, 0.8, 0.85) + cloud(p, 268, 48, 0.6, 0.7, p.cloud2);
    out += hills(p, 108);
    out += '<rect x="0" y="' + (HZ - 6) + '" width="360" height="6" fill="' + p.far + '" opacity=".7"/>';
    out += '<rect x="66" y="50" width="152" height="' + (HZ - 46) + '" fill="' + p.wall1 + '"/>';
    out += '<rect x="66" y="50" width="152" height="4" fill="#fff" opacity=".35"/>';
    out += '<rect x="176" y="18" width="14" height="22" fill="#A9794E"/>' +
      '<rect x="174" y="15" width="18" height="5" rx="2" fill="#8A5A3A"/>' +
      '<path d="M58,52 L142,26 L226,52 z" fill="#B08050"/>' +
      '<path d="M58,52 L142,26 L226,52 z" fill="none" stroke="#8A5A3A" stroke-width="2" opacity=".45"/>' +
      '<g stroke="#8A5A3A" stroke-width="1.4" opacity=".3"><path d="M84,44 L142,26"/></g>';
    out += glow(113, 73, 26, p.warm, 1) +
      '<rect x="98" y="60" width="30" height="24" rx="2" fill="' + (p.stars ? p.warm : '#CFE3EE') + '" opacity="' + (p.stars ? '.85' : '1') + '"/>' +
      '<rect x="98" y="60" width="30" height="24" rx="2" fill="none" stroke="#8A5A3A" stroke-width="2.4"/>' +
      '<path d="M113,60 v24" stroke="#8A5A3A" stroke-width="2"/>' +
      '<rect x="176" y="66" width="30" height="24" rx="2" fill="' + (p.stars ? p.warm : '#CFE3EE') + '" opacity=".9"/>' +
      '<rect x="176" y="66" width="30" height="24" rx="2" fill="none" stroke="#8A5A3A" stroke-width="2.4"/>' +
      '<g stroke="#8A5A3A" stroke-width="1.2" opacity=".3"><path d="M66,96 h152"/></g>';
    out += glow(145, 118, 40, p.warm, 0.9) + doorShape(p, 116, 122, 56, 64, p.stars ? 1 : 0);
    out += '<rect x="66" y="' + HZ + '" width="152" height="6" fill="#C6A981"/>' +
      '<rect x="112" y="' + (HZ + 6) + '" width="66" height="5" rx="2" fill="#D8BE9C"/>';
    out += '<rect x="0" y="128" width="360" height="72" fill="#9AA6AE"/>';
    out += '<g fill="#8A96A0"><rect x="66" y="128" width="152" height="7"/><rect x="74" y="135" width="136" height="7"/></g>';
    out += '<rect x="0" y="128" width="360" height="6" fill="#20140C" opacity=".12"/>';
    out += fence(p, 236, 190, 92, '#D2B896') + tree(p, 302, 190, 1.05, r, -1) + lamp(p, 268, 190, 1.3, 1);
    out += figure(p, 100, 190, 1.05, 'man', 'stand', '#4E7A8C');
    return out;
  }
  function scLibraryBooks(p, r, v, L) {
    var out = room(p, r);
    var cols = ['#D8603A', '#E8A24C', '#5E8FA0', '#7FA36B', '#B47FA8'], i, j, h;
    out += glow(320, 150, 60, p.warm, 0.7);
    out += '<g fill="#8A6440"><rect x="16" y="32" width="152" height="7" rx="2"/><rect x="16" y="84" width="152" height="7" rx="2"/></g>';
    for (j = 0; j < 2; j++) {
      for (i = 0; i < 7; i++) {
        h = 22 + ((i + j + v) % 3) * 3;
        out += '<rect x="' + (22 + i * 19) + '" y="' + ((j ? 84 : 32) - h) + '" width="14" height="' + h + '" rx="1.4" fill="' + cols[(i + j + v) % 5] + '"/>';
      }
    }
    out += '<rect x="186" y="30" width="154" height="7" rx="2" fill="#8A6440"/>';
    for (i = 0; i < 6; i++) {
      h = 20 + ((i + v) % 3) * 3;
      out += '<rect x="' + (196 + i * 22) + '" y="' + (30 - h) + '" width="16" height="' + h + '" rx="1.4" fill="' + cols[(i + v) % 5] + '"/>';
    }
    out += table(p, 150, 138, 150, 9) + books(p, 190, 138, 1.1, r) + cup(p, 240, 138, 1.1, 0);
    out += chair(p, 128, 192, 1.15, '#7C6A96') + lamp(p, 320, 192, 1.15, 1);
    return out;
  }
  function scTableCup(p, r, v, L) {
    var wx = 26, wy = 22, ww = 126, wh = 76;
    var inner = sunDisc(p, wx + 92, wy + 26, 8, L === 'sunset' ? '#FFA060' : (L === 'noon' ? '#FFF2A6' : '#FFCF7A')) +
      cloud(p, wx + 40, wy + 50, 0.5, 0.8) +
      '<path d="M' + wx + ',' + (wy + 60) + ' q34,-10 66,-2 q28,7 60,-4 v22 h-126 z" fill="' + p.mid + '" opacity=".5"/>';
    return room(p, r) + glow(wx + 92, wy + 26, 78, p.warm, 0.85) + windowView(p, wx, wy, ww, wh, inner) +
      table(p, 138, 140, 184, 10) + cup(p, 196, 140, 1.45, 1) + books(p, 262, 140, 1.1, r) +
      '<ellipse cx="300" cy="140" rx="16" ry="4" fill="#E8DCC8"/><path d="M292,138 q8,-8 16,0" fill="#E8A24C" opacity=".9"/>' +
      chair(p, 150, 194, 1.2, '#5E8FA0') + chair(p, 296, 194, 1.15, '#7C6A96') +
      clock(p, 300, 70, 16, 40 + v * 30, 200);
  }
  function scClockWall(p, r, v, L) {
    var out = room(p, r) + glow(180, 74, 70, p.warm, 0.55) + clock(p, 180, 74, 33, 30 + v * 40, 140);
    out += '<rect x="150" y="34" width="60" height="4" rx="2" fill="#20140C" opacity=".12"/>';
    out += table(p, 88, 150, 184, 10) + cup(p, 148, 150, 1.2, 1) + books(p, 208, 150, 1, r);
    out += chair(p, 106, 194, 1.2, '#5E8FA0') + chair(p, 268, 194, 1.15, '#7C6A96');
    out += lamp(p, 26, 194, 1.25, 1) + lamp(p, 336, 194, 1.25, 1);
    return out;
  }
  function scStairsLamp(p, r, v, L) {
    var out = room(p, r);
    out += '<rect x="244" y="48" width="92" height="' + (HZ - 44) + '" fill="' + p.wall2 + '"/>';
    out += glow(214, 120, 52, p.warm, 1) + stairsShape(p, 92, 194, 7, 1);
    out += doorShape(p, 264, 122, 46, 62, 1);
    out += '<rect x="252" y="' + (HZ - 4) + '" width="76" height="6" fill="' + p.wall1 + '" opacity=".9"/>';
    out += '<path d="M84,194 v-88" stroke="' + p.ink + '" stroke-width="3" opacity=".5"/>' +
      '<path d="M84,106 q26,-18 52,0" stroke="' + p.ink + '" stroke-width="3" fill="none" opacity=".3"/>' +
      '<g stroke="' + p.ink + '" stroke-width="2" opacity=".28"><path d="M96,150 v-8"/><path d="M120,138 v-8"/><path d="M144,126 v-8"/></g>';
    out += lamp(p, 56, 194, 1.5, 1) + lamp(p, 214, 118, 1.1, 1);
    return out;
  }
  function scShopCorner(p, r, v, L) {
    var out = sky(p) + (p.stars ? starField(p, r, 10) + moonDisc(p, 300, 32, 11) : sunDisc(p, 300, 32, 13));
    out += '<rect x="0" y="' + HZ + '" width="360" height="' + (200 - HZ) + '" fill="#C6A981"/>';
    out += '<rect x="0" y="' + HZ + '" width="360" height="6" fill="#B08F6A"/>';
    out += '<rect x="12" y="44" width="232" height="' + (HZ - 38) + '" fill="' + p.wall1 + '"/>';
    out += '<rect x="12" y="44" width="232" height="4" fill="#fff" opacity=".4"/>';
    out += '<rect x="8" y="36" width="240" height="14" rx="4" fill="#D8603A"/>' +
      '<path d="M8,50 q16,13 32,0 q16,13 32,0 q16,13 32,0 q16,13 32,0 q16,13 32,0 q16,13 32,0 q16,13 32,0 v7 H8 z" fill="#C9543A" opacity=".9"/>';
    out += glow(120, 90, 70, p.warm, 0.7);
    out += '<rect x="118" y="60" width="112" height="20" rx="4" fill="#FBF3E6" opacity=".95"/>' +
      '<rect x="126" y="66" width="52" height="8" rx="4" fill="' + p.accent + '" opacity=".85"/>' +
      '<rect x="186" y="66" width="34" height="8" rx="4" fill="' + p.mid + '" opacity=".8"/>' +
      '<rect x="28" y="70" width="72" height="44" rx="3" fill="#CFE3EE"/>' +
      '<rect x="28" y="70" width="72" height="44" rx="3" fill="none" stroke="#8A6440" stroke-width="3"/>' +
      '<rect x="28" y="70" width="72" height="4" fill="#fff" opacity=".4"/>';
    out += table(p, 118, 116, 112, 9) + cup(p, 148, 116, 1) + books(p, 194, 116, 0.9, r);
    out += '<ellipse cx="212" cy="116" rx="12" ry="4" fill="#E8DCC8"/><path d="M204,114 q8,-7 16,0" fill="#E8A24C"/>';
    out += figure(p, 288, 190, 1.05, 'man', 'stand', '#5E8FA0');
    out += '<rect x="274" y="178" width="16" height="12" rx="2" fill="#B08050"/>';
    out += lamp(p, 338, 190, 1.2, p.stars ? 1 : 0);
    return out;
  }
  function scBirdsField(p, r, v, L) {
    var out = sky(p) + (p.stars ? moonDisc(p, 292, 32, 11) : sunDisc(p, 292, 32, 14)) + clouds(p, r, v);
    out += hills(p, 114) + ground(p, 122);
    out += grassTufts(p, 156, 10, r);
    out += fence(p, 16, 152, 146, '#D2B896');
    out += tree(p, 306, 162, 1.1, r, -1) + bush(p, 58, 168, 1.1, p.leaf2);
    out += flowers(p, 230, 176, 0.9, '#E8A24C') + flowers(p, 246, 182, 0.8, '#D8603A');
    out += bird(p, 118, 72, 1.1) + bird(p, 148, 60, 0.9) + bird(p, 180, 76, 1) + bird(p, 208, 56, 0.8);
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
    { id: 'clockWall', build: scClockWall, keys: ['clock', 'late', 'early', 'time', 'hour', 'minute', 'wait', 'hurry', 'alarm'] },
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
    return lower(title) + ' ' + lower(ch && ch.title) + ' ' + lower(sentencesOf(ch));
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

  /* ---------- deterministic scene choice ---------- */
  function scoresFor(story, idx, title) {
    var body = chapterText(story, idx, title);
    var head = lower(title) + ' ' + lower(story && story.chapters && story.chapters[idx] && story.chapters[idx].title);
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
  function prevTitle(story, i) {
    var ch = story && story.chapters && story.chapters[i];
    return ch && ch.title ? ch.title : '';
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

  /* ---------- render ---------- */
  function svgWrap(p, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" ' +
      'style="width:100%;height:auto;display:block" aria-hidden="true" focusable="false">' +
      defs(p) + body + vignette() + '</svg>';
  }
  function render(story, chapterIndex, chapterTitle) {
    var idx = Math.floor(Number(chapterIndex));
    if (!(idx >= 0)) idx = 0;
    var total = story && story.chapters && story.chapters.length ? story.chapters.length : 0;
    var title = chapterTitle == null ? '' : String(chapterTitle);
    var t = chapterText(story, idx, title) + ' ' + lower(title);
    var L = lightFor(t, idx, total);
    var seed = hashStr(keyOf(story, idx, title));
    var sc = SCENES[sceneIndex(story, idx, title)];
    if (sc.id === 'nightStars') L = 'night';
    var p = LIGHT[L] || LIGHT.noon;
    ID = seed.toString(36);
    var body;
    try { body = sc.build(p, RNG(seed), seed % 3, L); }
    catch (e) { body = sky(p) + ground(p, HZ) + sunDisc(p, 300, 40, 12); }
    return svgWrap(p, body);
  }

  render.debug = function (story, chapterIndex, chapterTitle) {
    var idx = Math.floor(Number(chapterIndex)) || 0;
    var total = story && story.chapters ? story.chapters.length : 0;
    var title = chapterTitle == null ? '' : String(chapterTitle);
    var t = chapterText(story, idx, title) + ' ' + lower(title);
    var sc = SCENES[sceneIndex(story, idx, title)];
    return { scene: sc.id, light: sc.id === 'nightStars' ? 'night' : lightFor(t, idx, total), seed: hashStr(keyOf(story, idx, title)) };
  };


  /* ================= street scenes: shared props ================= */
  function facade(p, x, y, w, h, cols, rows, tint) {
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + tint + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="3" fill="#fff" opacity=".1"/>';
    var cw = w / (cols * 2 + 1), ch = h / (rows * 2 + 1), i, j;
    for (j = 0; j < rows; j++) {
      for (i = 0; i < cols; i++) {
        out += '<rect x="' + n(x + cw * (i * 2 + 1)) + '" y="' + n(y + ch * (j * 2 + 1)) + '" width="' + n(cw) + '" height="' + n(ch * 1.3) + '" rx="1" fill="' +
          (p.stars ? p.warm : '#CFE3EE') + '" opacity="' + (p.stars ? '.75' : '.5') + '"/>';
      }
    }
    return out;
  }
  function trafficLight(p, x, baseY, s) {
    return '<rect x="' + n(x - 1.6) + '" y="' + n(baseY - 34 * s) + '" width="3.2" height="' + n(34 * s) + '" fill="' + p.ink + '" opacity=".8"/>' +
      '<rect x="' + n(x - 5 * s) + '" y="' + n(baseY - 50 * s) + '" width="' + n(10 * s) + '" height="' + n(18 * s) + '" rx="2.5" fill="#2C3446"/>' +
      '<circle cx="' + x + '" cy="' + n(baseY - 46 * s) + '" r="' + n(2.4 * s) + '" fill="#D8603A"/>' +
      '<circle cx="' + x + '" cy="' + n(baseY - 41 * s) + '" r="' + n(2.4 * s) + '" fill="#E8A24C" opacity=".55"/>' +
      '<circle cx="' + x + '" cy="' + n(baseY - 36 * s) + '" r="' + n(2.4 * s) + '" fill="#7FA36B"/>' +
      '<circle cx="' + x + '" cy="' + n(baseY - 36 * s) + '" r="' + n(4.6 * s) + '" fill="#7FA36B" opacity=".22"/>';
  }
  function crosswalk(p, y) {
    var out = '<g fill="#FBF3E6" opacity=".62">', i;
    for (i = 0; i < 6; i++) out += '<rect x="' + (14 + i * 58) + '" y="' + y + '" width="34" height="8" rx="1.5"/>';
    return out + '</g>';
  }
  function counter(p, x, y, w, h) {
    return shadow(x + w / 2, y + h + 20, w / 3, .1) +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#A9794E"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#20140C" opacity=".08"/>' +
      '<g fill="#8A6440"><rect x="' + (x + 8) + '" y="' + (y + h * 0.35) + '" width="' + (w - 16) + '" height="2.4" opacity=".6"/></g>' +
      '<rect x="' + (x - 4) + '" y="' + (y - 5) + '" width="' + (w + 8) + '" height="7" rx="2.5" fill="#C6A981"/>' +
      '<rect x="' + (x - 4) + '" y="' + (y - 5) + '" width="' + (w + 8) + '" height="2.4" rx="1.2" fill="#fff" opacity=".35"/>';
  }
  function machine(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-16" y="-22" width="32" height="20" rx="3" fill="#5E6A74"/>' +
      '<rect x="-16" y="-22" width="32" height="4" rx="2" fill="#fff" opacity=".18"/>' +
      '<rect x="-13" y="-18" width="12" height="9" rx="1.5" fill="#2C3446"/>' +
      '<circle cx="8" cy="-13" r="3.4" fill="#C6CEDA"/><circle cx="8" cy="-13" r="1.6" fill="#7E8A94"/>' +
      '<rect x="-11" y="-4" width="9" height="4" rx="1.5" fill="#3C4A54"/>' +
      '<rect x="-13" y="-2" width="30" height="3" rx="1.5" fill="#3C4A54"/>' +
      '<path d="M14,-16 q6,4 0,8" stroke="#8E9AA6" stroke-width="2" fill="none"/>' +
      '<path d="M-8,-25 q3,-4 0,-8" stroke="#fff" stroke-width="1.4" fill="none" opacity=".35"/></g>';
  }
  function menuBoard(p, x, y, w, h) {
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#2C3446"/>' +
      '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (w - 6) + '" height="' + (h - 6) + '" rx="2" fill="#222A38"/>';
    var i;
    for (i = 0; i < 4; i++) {
      out += '<rect x="' + (x + 9) + '" y="' + (y + 11 + i * 11) + '" width="' + (w * (0.42 + (i % 2) * 0.22)) + '" height="3" rx="1.5" fill="' + (i === 0 ? p.warm : '#FBF3E6') + '" opacity="' + (i === 0 ? '.9' : '.45') + '"/>';
      out += '<rect x="' + (x + w - 26) + '" y="' + (y + 11 + i * 11) + '" width="14" height="3" rx="1.5" fill="' + p.warm + '" opacity=".5"/>';
    }
    return out;
  }
  function stool(p, x, baseY, s, col) {
    col = col || '#8A6440';
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="1" rx="9" ry="2.4" fill="#20140C" opacity=".18"/>' +
      '<ellipse cx="0" cy="-20" rx="9" ry="3.4" fill="' + col + '"/>' +
      '<ellipse cx="0" cy="-21" rx="9" ry="3" fill="#C6A981"/>' +
      '<path d="M-6,-19 l-3,19" stroke="#6E5636" stroke-width="2.4"/><path d="M6,-19 l3,19" stroke="#6E5636" stroke-width="2.4"/>' +
      '<path d="M0,-19 v19" stroke="#6E5636" stroke-width="2.2"/>' +
      '<path d="M-7,-8 h14" stroke="#6E5636" stroke-width="1.8"/></g>';
  }
  function pendant(p, x, y, s) {
    return '<path d="M' + x + ',0 v' + n(y) + '" stroke="' + p.ink + '" stroke-width="1.6" opacity=".55"/>' +
      '<path d="M' + n(x - 11 * s) + ',' + n(y + 9 * s) + ' q' + n(11 * s) + ',-' + n(15 * s) + ' ' + n(22 * s) + ',0 z" fill="' + p.ink + '" opacity=".8"/>' +
      '<ellipse cx="' + x + '" cy="' + n(y + 9 * s) + '" rx="' + n(9 * s) + '" ry="' + n(2.6 * s) + '" fill="' + p.warm + '"/>' +
      '<circle cx="' + x + '" cy="' + n(y + 14 * s) + '" r="' + n(26 * s) + '" fill="' + p.warm + '" opacity=".09"/>' +
      '<circle cx="' + x + '" cy="' + n(y + 14 * s) + '" r="' + n(14 * s) + '" fill="' + p.warm + '" opacity=".12"/>';
  }
  function tv(p, x, y, w, h) {
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#222A38"/>' +
      '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (w - 6) + '" height="' + (h - 6) + '" rx="2" fill="#4E8A55"/>';
    out += '<g stroke="#fff" stroke-width="1.2" opacity=".7"><path d="M' + (x + 3) + ',' + (y + h / 2) + ' H' + (x + w - 3) + '"/>' +
      '<circle cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" r="' + n(h * 0.2) + '" fill="none"/>' +
      '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + n(w * 0.14) + '" height="' + n(h * 0.3) + '" fill="none"/>' +
      '<rect x="' + (x + w - 6 - w * 0.14) + '" y="' + (y + h - 6 - h * 0.3) + '" width="' + n(w * 0.14) + '" height="' + n(h * 0.3) + '" fill="none"/></g>';
    out += '<g fill="#FBF3E6" opacity=".85"><circle cx="' + (x + w * 0.4) + '" cy="' + (y + h * 0.62) + '" r="1.8"/>' +
      '<circle cx="' + (x + w * 0.58) + '" cy="' + (y + h * 0.42) + '" r="1.8"/></g>';
    return out;
  }
  function whiteboard(p, x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#FBF3E6"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="none" stroke="#8E9AA6" stroke-width="2.4"/>' +
      '<g stroke="#5E8FA0" stroke-width="2" fill="none"><path d="M' + (x + 12) + ',' + (y + 16) + ' h' + (w * 0.42) + '"/>' +
      '<path d="M' + (x + 12) + ',' + (y + 28) + ' h' + (w * 0.3) + '"/></g>' +
      '<g stroke="#D8603A" stroke-width="2" fill="none"><circle cx="' + (x + w * 0.7) + '" cy="' + (y + h * 0.45) + '" r="' + n(h * 0.2) + '"/>' +
      '<path d="M' + (x + w * 0.5) + ',' + (y + h * 0.78) + ' h' + (w * 0.34) + '"/></g>' +
      '<rect x="' + (x + w * 0.16) + '" y="' + (y + h * 0.62) + '" width="' + (w * 0.22) + '" height="' + (h * 0.16) + '" fill="#7FA36B" opacity=".55"/>';
  }
  function plate(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="13" ry="4" fill="#FBF3E6"/>' +
      '<ellipse cx="0" cy="-0.6" rx="9" ry="2.6" fill="#E8DCC8"/>' +
      '<ellipse cx="0" cy="-1.4" rx="5.5" ry="1.8" fill="#D8603A" opacity=".8"/></g>';
  }
  function papers(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-11" y="-3" width="22" height="6" rx="1" fill="#E8DCC8" transform="rotate(-6)"/>' +
      '<rect x="-10" y="-4" width="20" height="6" rx="1" fill="#FBF3E6" transform="rotate(3)"/>' +
      '<g stroke="#B9A98F" stroke-width=".7"><path d="M-6,-2 h11"/><path d="M-6,0 h8"/></g></g>';
  }
  function plantPot(p, x, baseY, s) {
    return '<path d="M' + n(x - 13 * s) + ',' + baseY + ' h' + n(26 * s) + ' l-' + n(4 * s) + ',-' + n(17 * s) + ' h-' + n(18 * s) + ' z" fill="#B08050"/>' +
      '<rect x="' + n(x - 13 * s) + '" y="' + n(baseY - 19 * s) + '" width="' + n(26 * s) + '" height="3" rx="1.5" fill="#C6A981"/>' +
      bush(p, x, baseY - 16 * s, s, p.leaf2);
  }
  function plane(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="#B7C2CC" opacity=".9">' +
      '<path d="M-34,0 q10,-7 34,-7 q26,0 34,7 q-8,7 -34,7 q-24,0 -34,-7 z"/>' +
      '<path d="M-6,-4 l14,-16 h6 l-4,16 z"/><path d="M-6,4 l14,16 h6 l-4,-16 z"/>' +
      '<path d="M-30,-1 l-10,-12 h5 l10,12 z"/></g>' +
      '<circle cx="' + n(x - 20 * s) + '" cy="' + n(y + 4 * s) + '" r="' + n(2.4 * s) + '" fill="#8E9AA6"/>' +
      '<circle cx="' + n(x + 26 * s) + '" cy="' + n(y + 4 * s) + '" r="' + n(2.4 * s) + '" fill="#8E9AA6"/>';
  }
  function suitcase(p, x, baseY, s, col) {
    col = col || '#5E8FA0';
    return shadow(x, baseY + 1, 9 * s, .16) +
      '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<rect x="-11" y="-24" width="22" height="24" rx="2.5" fill="' + col + '"/>' +
      '<rect x="-11" y="-24" width="22" height="3" rx="1.5" fill="#fff" opacity=".2"/>' +
      '<path d="M-5,-24 v-4 h10 v4" stroke="#3C4A54" stroke-width="2" fill="none"/>' +
      '<rect x="-11" y="-14" width="22" height="2.4" fill="#20140C" opacity=".18"/>' +
      '<circle cx="-7" cy="0" r="1.8" fill="#3C4A54"/><circle cx="7" cy="0" r="1.8" fill="#3C4A54"/></g>';
  }
  function boardRows(p, x, y, w, h, rows) {
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2.5" fill="#222A38"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2.5" fill="none" stroke="#3C4A54" stroke-width="1.6"/>', i;
    for (i = 0; i < rows; i++) {
      out += '<rect x="' + (x + 6) + '" y="' + (y + 7 + i * 9) + '" width="' + (w * 0.34) + '" height="2.6" rx="1.3" fill="' + (i % 3 === 0 ? p.warm : '#FBF3E6') + '" opacity="' + (i % 3 === 0 ? '.85' : '.4') + '"/>' +
        '<rect x="' + (x + w * 0.46) + '" y="' + (y + 7 + i * 9) + '" width="' + (w * 0.2) + '" height="2.6" rx="1.3" fill="#7FA36B" opacity=".6"/>' +
        '<rect x="' + (x + w - 24) + '" y="' + (y + 7 + i * 9) + '" width="16" height="2.6" rx="1.3" fill="#8E9AA6" opacity=".7"/>';
    }
    return out;
  }
  function tire(p, x, baseY, r) {
    return '<circle cx="' + x + '" cy="' + n(baseY - r) + '" r="' + r + '" fill="#2C3446"/>' +
      '<circle cx="' + x + '" cy="' + n(baseY - r) + '" r="' + n(r * 0.55) + '" fill="#4E5A66"/>' +
      '<circle cx="' + x + '" cy="' + n(baseY - r) + '" r="' + n(r * 0.2) + '" fill="#8E9AA6"/>';
  }
  function toolboard(p, x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#6E5636"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="none" stroke="#8A6440" stroke-width="2"/>' +
      '<g stroke="#C6CEDA" stroke-width="2.4" fill="none" stroke-linecap="round">' +
      '<path d="M' + (x + 10) + ',' + (y + 12) + ' v' + (h - 22) + '"/>' +
      '<path d="M' + (x + 26) + ',' + (y + 12) + ' v' + (h - 26) + '"/></g>' +
      '<circle cx="' + (x + 10) + '" cy="' + (y + 10) + '" r="3.4" fill="none" stroke="#C6CEDA" stroke-width="2.2"/>' +
      '<path d="M' + (x + 26) + ',' + (y + 12) + ' l4,-6 4,6" stroke="#C6CEDA" stroke-width="2" fill="none"/>' +
      '<rect x="' + (x + w - 22) + '" y="' + (y + 12) + '" width="10" height="' + (h - 24) + '" rx="1.5" fill="#8E9AA6" opacity=".8"/>';
  }
  function dumbbell(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-12" y="-1.6" width="24" height="3.2" rx="1.6" fill="#8E9AA6"/>' +
      '<rect x="-16" y="-5" width="5" height="10" rx="1.6" fill="#3C4A54"/>' +
      '<rect x="11" y="-5" width="5" height="10" rx="1.6" fill="#3C4A54"/></g>';
  }
  function gymBench(p, x, baseY, s) {
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<rect x="-26" y="-22" width="52" height="6" rx="3" fill="#3C4A54"/>' +
      '<rect x="-26" y="-22" width="52" height="2" rx="1" fill="#fff" opacity=".15"/>' +
      '<path d="M-20,-16 v16" stroke="#5E6A74" stroke-width="3"/><path d="M20,-16 v16" stroke="#5E6A74" stroke-width="3"/>' +
      '<path d="M-20,-16 h40" stroke="#5E6A74" stroke-width="2" opacity=".7"/></g>';
  }
  function treadmill(p, x, baseY, s) {
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<path d="M-26,-8 h44 l6,-26" stroke="#5E6A74" stroke-width="4" fill="none"/>' +
      '<rect x="-28" y="-10" width="46" height="5" rx="2.5" fill="#3C4A54"/>' +
      '<rect x="18" y="-38" width="12" height="10" rx="2" fill="#222A38"/>' +
      '<g stroke="#8E9AA6" stroke-width="1" opacity=".6"><path d="M-24,-6 h38"/><path d="M-22,-4 h34"/></g></g>';
  }
  function mirrorWall(p, x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#B7D3DE"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#fff" opacity=".22"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="none" stroke="#8E9AA6" stroke-width="2.4"/>' +
      '<path d="M' + n(x + w * 0.12) + ',' + n(y + h * 0.85) + ' L' + n(x + w * 0.42) + ',' + n(y + h * 0.12) + '" stroke="#fff" stroke-width="4" opacity=".45"/>' +
      '<path d="M' + n(x + w * 0.52) + ',' + n(y + h * 0.9) + ' L' + n(x + w * 0.7) + ',' + n(y + h * 0.45) + '" stroke="#fff" stroke-width="2.4" opacity=".3"/>';
  }
  function shelves(p, x, y, w, h, r) {
    var cols = ['#D8603A', '#E8A24C', '#5E8FA0', '#7FA36B', '#B47FA8'], out = '', i, j, bw;
    out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#8A6440" opacity=".18"/>';
    for (j = 0; j < 3; j++) {
      out += '<rect x="' + x + '" y="' + (y + (j + 1) * (h / 3) - 3) + '" width="' + w + '" height="3" rx="1.5" fill="#8A6440"/>';
      for (i = 0; i < 6; i++) {
        bw = 8 + ((i + j) % 3) * 2;
        out += '<rect x="' + n(x + 5 + i * (w - 10) / 6) + '" y="' + n(y + (j + 1) * (h / 3) - 3 - (12 + ((i + j) % 2) * 4)) + '" width="' + bw + '" height="' + (12 + ((i + j) % 2) * 4) + '" rx="1" fill="' + cols[(i + j + (r ? 1 : 0)) % 5] + '"/>';
      }
    }
    return out;
  }
  function crate(p, x, baseY, s, r) {
    var out = '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<rect x="-14" y="-12" width="28" height="12" rx="1.5" fill="#B08050"/>' +
      '<g stroke="#8A6440" stroke-width="1.4"><path d="M-14,-8 h28"/><path d="M-14,-4 h28"/></g>';
    var i, cols = ['#D8603A', '#E8A24C', '#7FA36B', '#B47FA8'];
    for (i = 0; i < 4; i++) out += '<circle cx="' + (-9 + i * 6) + '" cy="-14" r="4" fill="' + cols[i % 4] + '"/>';
    return out + '</g>';
  }
  function stall(p, x, baseY, w, r) {
    var out = '<rect x="' + x + '" y="' + (baseY - 34) + '" width="' + w + '" height="4" rx="2" fill="#8A6440"/>';
    out += '<rect x="' + (x + 3) + '" y="' + (baseY - 30) + '" width="4" height="30" fill="#8A6440"/>' +
      '<rect x="' + (x + w - 7) + '" y="' + (baseY - 30) + '" width="4" height="30" fill="#8A6440"/>';
    out += '<path d="M' + (x - 6) + ',' + (baseY - 46) + ' h' + (w + 12) + ' l-4,12 h-' + (w + 4) + ' z" fill="#D8603A"/>' +
      '<path d="M' + (x - 6) + ',' + (baseY - 46) + ' h' + (w + 12) + ' l-2,5 h-' + (w + 8) + ' z" fill="#fff" opacity=".25"/>';
    out += crate(p, x + w * 0.28, baseY - 30, 0.9, r) + crate(p, x + w * 0.7, baseY - 30, 0.8, r);
    return out;
  }
  function tray(p, x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="14" ry="3.4" fill="#C6CEDA"/>' +
      '<ellipse cx="0" cy="-1" rx="14" ry="3.2" fill="#E8EDF1"/>' +
      '<circle cx="-5" cy="-4" r="3.4" fill="#FBF3E6"/><rect x="2" y="-8" width="4" height="7" rx="1" fill="#CFE3EE"/></g>';
  }

  /* ================= street scenes ================= */
  function scCafe(p, r, v, L) {
    var out = room(p, r);
    out += glow(140, 56, 78, p.warm, .85);
    out += menuBoard(p, 200, 24, 132, 60);
    out += pendant(p, 156, 18, 1);
    out += figure(p, 300, 150, 1, 'man', 'stand', '#5E8FA0');
    out += counter(p, 52, 150, 240, 34);
    out += machine(p, 122, 144, 1.1) + cup(p, 204, 144, 1.1, 1);
    out += stool(p, 160, 196, 1.1);
    out += figure(p, 74, 196, 1.05, 'man', 'stand', '#8A6440');
    return out;
  }
  function scTaxi(p, r, v, L) {
    var out = sky(p) + (p.stars ? starField(p, r, 8) + moonDisc(p, 300, 26, 10) : sunDisc(p, 296, 26, 12)) + cloud(p, 110, 30, .8, .8, p.cloud1);
    out += facade(p, 0, 34, 96, 92, 2, 3, p.stars ? '#2E3A50' : '#B7A896') + facade(p, 268, 26, 92, 100, 2, 3, p.stars ? '#28344A' : '#C2B3A0');
    out += '<rect x="0" y="126" width="360" height="10" fill="#B7C2CC"/>';
    out += '<rect x="0" y="136" width="360" height="64" fill="#7E8A94"/>';
    out += '<rect x="0" y="136" width="360" height="5" fill="#67737D"/>';
    out += crosswalk(p, 158);
    out += '<rect x="0" y="196" width="360" height="4" fill="#5E6A74" opacity=".6"/>';
    out += trafficLight(p, 42, 136, 1) + lamp(p, 330, 136, 1.1, p.stars ? 1 : 0);
    out += car(p, 190 + v * 20, 176, 1.15, '#E8A24C');
    out += '<rect x="' + (170 + v * 20) + '" y="136" width="26" height="7" rx="2" fill="#FBF3E6"/>' +
      '<rect x="' + (174 + v * 20) + '" y="138" width="18" height="3" rx="1.5" fill="' + p.ink + '"/>';
    out += figure(p, 78, 196, 1.05, 'man', 'wave', '#4E7A8C');
    return out;
  }
  function scLandlordDoor(p, r, v, L) {
    var out = room(p, r);
    out += glow(180, 54, 64, p.warm, .8);
    out += '<rect x="18" y="30" width="88" height="' + (HZ - 28) + '" fill="' + p.wall2 + '" opacity=".5"/>' +
      '<rect x="248" y="30" width="94" height="' + (HZ - 28) + '" fill="' + p.wall2 + '" opacity=".5"/>';
    out += doorShape(p, 34, 122, 54, 84, 1) + doorShape(p, 262, 122, 54, 84, 0);
    out += '<rect x="270" y="66" width="30" height="9" rx="2" fill="#FBF3E6" opacity=".85"/>' +
      '<rect x="52" y="72" width="22" height="7" rx="2" fill="#FBF3E6" opacity=".7"/>';
    out += '<ellipse cx="61" cy="128" rx="26" ry="4" fill="#B08F6A" opacity=".85"/>' +
      '<ellipse cx="289" cy="128" rx="26" ry="4" fill="#B08F6A" opacity=".85"/>';
    out += pendant(p, 180, 12, 1.05);
    out += '<path d="M180,86 v14" stroke="' + p.ink + '" stroke-width="2" opacity=".6"/>' +
      '<path d="M172,100 h16 l-3,7 h-10 z" fill="' + p.warm + '"/>' +
      '<circle cx="180" cy="104" r="16" fill="' + p.warm + '" opacity=".12"/>';
    out += figure(p, 150, 190, 1.08, 'man', 'stand', '#5E8FA0');
    out += papers(p, 166, 158, .95);
    out += figure(p, 208, 190, 1.08, 'man', 'wave', '#8A6440');
    out += '<rect x="170" y="' + (HZ + 8) + '" width="160" height="4" rx="2" fill="#20140C" opacity=".1"/>';
    return out;
  }
  function scInterview(p, r, v, L) {
    var out = room(p, r);
    out += windowView(p, 214, 24, 120, 76, sunDisc(p, 306, 46, 8) + '<path d="M214,84 h120 v16 h-120 z" fill="' + p.mid + '" opacity=".4"/>');
    out += pendant(p, 120, 18, .9);
    out += figure(p, 226, 152, 1.05, 'man', 'stand', '#3E4A63');
    out += table(p, 78, 142, 196, 11);
    out += papers(p, 132, 142, 1.1) + cup(p, 196, 142, .95, 0);
    out += figure(p, 46, 196, 1.05, 'man', 'stand', '#8A6440');
    out += chair(p, 292, 196, 1.1, '#7C6A96');
    return out;
  }
  function scBoardroom(p, r, v, L) {
    var out = room(p, r);
    out += whiteboard(p, 214, 26, 132, 66);
    out += pendant(p, 120, 16, .9) + pendant(p, 224, 16, .9);
    out += figure(p, 304, 152, 1, 'man', 'wave', '#3E4A63');
    out += table(p, 66, 142, 232, 11);
    out += cup(p, 120, 142, .9, 1);
    out += chair(p, 104, 194, 1.05, '#5E8FA0') + chair(p, 182, 194, 1.05, '#7C6A96');
    out += figure(p, 250, 196, 1, 'man', 'stand', '#4E7A8C');
    return out;
  }
  function scSportsCafe(p, r, v, L) {
    var out = room(p, r);
    out += glow(150, 62, 96, p.warm, .9);
    out += tv(p, 74, 22, 136, 78);
    out += '<rect x="66" y="100" width="152" height="4" rx="2" fill="' + p.ink + '" opacity=".35"/>';
    out += pendant(p, 268, 20, .9);
    out += '<rect x="236" y="34" width="104" height="56" rx="3" fill="' + p.wall2 + '" opacity=".7"/>' +
      '<rect x="242" y="40" width="92" height="44" rx="2" fill="' + (p.stars ? p.warm : '#CFE3EE') + '" opacity=".35"/>';
    out += table(p, 196, 140, 130, 10) + cup(p, 232, 140, 1.15, 1) + cup(p, 266, 140, 1.1, 0);
    out += chair(p, 214, 194, 1.1, '#5E8FA0') + chair(p, 300, 194, 1.1, '#8A6440');
    out += figure(p, 108, 194, 1.1, 'man', 'wave', '#D8603A');
    return out;
  }
  function scPharmacy(p, r, v, L) {
    var out = room(p, r);
    out += glow(160, 46, 44, '#7FA36B', 1);
    out += shelves(p, 12, 34, 116, 82, r);
    out += '<rect x="152" y="42" width="34" height="10" rx="2" fill="#4E8A55"/>' +
      '<rect x="164" y="30" width="10" height="34" rx="2" fill="#4E8A55"/>' +
      '<rect x="152" y="42" width="34" height="10" rx="2" fill="#fff" opacity=".18"/>';
    out += figure(p, 300, 150, 1, 'man', 'stand', '#EDEFEA');
    out += counter(p, 188, 150, 148, 34);
    out += '<rect x="212" y="140" width="20" height="12" rx="1.5" fill="#FBF3E6"/>' +
      '<rect x="240" y="142" width="14" height="10" rx="1.5" fill="#CFE3EE"/>' +
      '<rect x="262" y="140" width="18" height="12" rx="1.5" fill="#E8A24C" opacity=".85"/>';
    out += figure(p, 112, 194, 1.05, 'man', 'stand', '#5E8FA0');
    return out;
  }
  function scRestaurant(p, r, v, L) {
    var out = room(p, r);
    out += windowView(p, 232, 24, 112, 74, facade(p, 232, 24, 112, 74, 1, 2, p.stars ? '#2E3A50' : '#C6B7A4'));
    out += pendant(p, 96, 18, .95);
    out += table(p, 36, 138, 118, 10) + plate(p, 70, 137, 1.1) + cup(p, 108, 138, 1, 0) +
      chair(p, 52, 192, 1.1, '#8A6440') + chair(p, 122, 192, 1.1, '#8A6440');
    out += table(p, 196, 156, 100, 9) + plate(p, 226, 155, .9);
    out += figure(p, 172, 192, 1.05, 'man', 'stand', '#3E4A63');
    return out;
  }
  function scAirport(p, r, v, L) {
    var out = '<rect width="360" height="200" fill="url(#wl' + ID + ')"/>';
    out += '<rect x="0" y="0" width="360" height="' + HZ + '" fill="#fff" opacity=".05"/>';
    out += windowView(p, 22, 18, 196, 86, sunDisc(p, 176, 44, 9) + plane(p, 104, 62, .85) + cloud(p, 60, 38, .5, .8));
    out += boardRows(p, 236, 22, 112, 46, 3);
    out += '<rect x="0" y="' + HZ + '" width="360" height="' + (200 - HZ) + '" fill="#B7C2CC"/>' +
      '<rect x="0" y="' + HZ + '" width="360" height="5" fill="#fff" opacity=".4"/>' +
      '<g stroke="#8E9AA6" stroke-width="2" opacity=".5"><path d="M0,' + (HZ + 30) + ' H360"/><path d="M0,' + (HZ + 56) + ' H360"/></g>';
    out += chair(p, 60, 168, 1.05, '#5E8FA0') + chair(p, 112, 168, 1.05, '#5E8FA0');
    out += figure(p, 250, 196, 1.05, 'man', 'stand', '#3E4A63') + suitcase(p, 282, 196, 1.1, '#5E8FA0');
    out += glow(250, 40, 60, p.warm, .5);
    return out;
  }
  function scGarage(p, r, v, L) {
    var out = room(p, r);
    out += toolboard(p, 18, 28, 96, 58);
    out += tire(p, 38, 196, 13) + tire(p, 68, 196, 13) + tire(p, 53, 172, 13);
    out += '<rect x="112" y="150" width="196" height="7" rx="3" fill="#5E6A74"/>' +
      '<rect x="122" y="157" width="10" height="37" fill="#4E5A66"/><rect x="288" y="157" width="10" height="37" fill="#4E5A66"/>';
    out += car(p, 206, 148, 1.12, '#5E8FA0');
    out += glow(322, 52, 46, p.warm, .8) + lamp(p, 336, 194, 1.2, 1);
    out += figure(p, 108, 194, 1.05, 'man', 'wave', '#3E4A63');
    out += '<rect x="92" y="166" width="3.6" height="20" rx="1.6" fill="#C6CEDA" transform="rotate(18 94 176)"/>' +
      '<circle cx="92" cy="166" r="4" fill="none" stroke="#C6CEDA" stroke-width="2.2"/>';
    out += '<ellipse cx="200" cy="196" rx="34" ry="5" fill="#20140C" opacity=".1"/>';
    return out;
  }
  function scMarket(p, r, v, L) {
    var out = sky(p) + (p.stars ? starField(p, r, 7) + moonDisc(p, 300, 26, 10) : sunDisc(p, 300, 26, 12)) + cloud(p, 110, 28, .8, .8);
    out += hills(p, 108) + ground(p, 118);
    out += grassTufts(p, 150, 6, r);
    out += stall(p, 14, 152, 108, r) + stall(p, 160, 158, 100, r);
    out += figure(p, 66, 190, 1.05, 'man', 'stand', '#5E8FA0');
    out += figure(p, 214, 194, 1.05, 'man', 'walk', '#8A6440');
    return out;
  }
  function scGym(p, r, v, L) {
    var out = room(p, r);
    out += glow(300, 40, 54, p.warm, .6);
    out += mirrorWall(p, 10, 22, 122, 88);
    out += '<rect x="18" y="146" width="94" height="5" rx="2" fill="#5E6A74"/>' +
      '<rect x="22" y="151" width="4" height="43" fill="#4E5A66"/><rect x="104" y="151" width="4" height="43" fill="#4E5A66"/>';
    out += dumbbell(p, 34, 141, 1.5) + dumbbell(p, 66, 141, 1.5) + dumbbell(p, 98, 141, 1.5);
    out += '<rect x="20" y="176" width="90" height="3" rx="1.5" fill="#8E9AA6"/>' +
      '<circle cx="26" cy="177" r="7" fill="#3C4A54"/><circle cx="104" cy="177" r="7" fill="#3C4A54"/>';
    out += gymBench(p, 190, 192, 1.25) + dumbbell(p, 190, 164, 1.1);
    out += treadmill(p, 306, 194, 1.1);
    out += figure(p, 146, 192, 1.12, 'man', 'wave', '#3E4A63');
    return out;
  }

  /* ================= registry + named access ================= */
  var STREET_SCENES = [
    { id: 'cafe', build: scCafe, defLight: 'sunset' },
    { id: 'taxi', build: scTaxi, defLight: 'noon' },
    { id: 'landlordDoor', build: scLandlordDoor, defLight: 'noon' },
    { id: 'interview', build: scInterview, defLight: 'noon' },
    { id: 'boardroom', build: scBoardroom, defLight: 'noon' },
    { id: 'sportsCafe', build: scSportsCafe, defLight: 'night' },
    { id: 'pharmacy', build: scPharmacy, defLight: 'noon' },
    { id: 'restaurant', build: scRestaurant, defLight: 'sunset' },
    { id: 'airport', build: scAirport, defLight: 'morning' },
    { id: 'garage', build: scGarage, defLight: 'noon' },
    { id: 'market', build: scMarket, defLight: 'morning' },
    { id: 'gym', build: scGym, defLight: 'noon' }
  ];
  var ALIAS = {
    cafe: 'cafe', coffee: 'cafe', kiosk: 'cafe', barista: 'cafe', espresso: 'cafe', cake: 'cafe', shopfront: 'cafe',
    taxi: 'taxi', cab: 'taxi', bus: 'busStreet', lastbus: 'busStreet', station: 'trainStation', metro: 'trainStation', train: 'trainStation',
    landlord: 'landlordDoor', door: 'landlordDoor', keys: 'doorHome', delivery: 'landlordDoor', hotel: 'landlordDoor',
    interview: 'interview', office: 'interview', raise: 'interview', bank: 'interview', doctor: 'pharmacy',
    meeting: 'boardroom', boardroom: 'boardroom', decision: 'boardroom', classroom: 'boardroom',
    football: 'sportsCafe', match: 'sportsCafe', tv: 'sportsCafe', sports: 'sportsCafe', seat: 'sportsCafe',
    pharmacy: 'pharmacy', chemist: 'pharmacy', medicine: 'pharmacy',
    restaurant: 'restaurant', diner: 'restaurant', complaint: 'restaurant',
    airport: 'airport', flight: 'airport', plane: 'airport',
    garage: 'garage', mechanic: 'garage', workshop: 'garage',
    market: 'market', souk: 'market',
    gym: 'gym', fitness: 'gym', workout: 'gym',
    window: 'windowRoom', garden: 'gardenTree', bookshop: 'libraryBooks', phonetable: 'tableCup', wallet: 'shopCorner', sim: 'tableCup'
  };
  function findScene(id) {
    var i;
    for (i = 0; i < STREET_SCENES.length; i++) if (STREET_SCENES[i].id === id) return STREET_SCENES[i];
    for (i = 0; i < SCENES.length; i++) if (SCENES[i].id === id) return SCENES[i];
    return null;
  }
  render.named = function (key, seed, light) {
    var id = ALIAS[String(key == null ? '' : key).toLowerCase()] || String(key == null ? '' : key);
    var sc = findScene(id);
    if (!sc) return render(null, 0, '');
    var s = hashStr('n|' + id + '|' + (seed == null ? 0 : seed));
    var L = (light && LIGHT[light]) ? light : (sc.defLight || 'noon');
    var p = LIGHT[L];
    ID = s.toString(36);
    var body;
    try { body = sc.build(p, RNG(s), s % 3, L); }
    catch (e) { body = sky(p) + ground(p, HZ); }
    return svgWrap(p, body);
  };
  render.keys = function () {
    var a = [], i;
    for (i = 0; i < STREET_SCENES.length; i++) a.push(STREET_SCENES[i].id);
    return a;
  };

  return render;
})();
