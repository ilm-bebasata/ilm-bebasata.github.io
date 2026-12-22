/* ============================================================================
   حكايات — design-system shim (hakayat-ds.js · v1)
   Three small jobs the CSS file cannot do on its own:
   1. re-point every legacy colour still hard-coded inside the app's own
      stylesheets (including the CSS each module injects at runtime) at the
      8 tokens, and keep tokens.css as the last stylesheet in the cascade;
   2. one mascot: every mascot <img> uses the fox drawing;
   3. honest HUD: drop the gems/hearts chips, show today's goal instead.
   No app logic is touched. Load it with defer, after the other scripts.
   ========================================================================== */
(function () {
  'use strict';

  var T = {
    bg: '#0B161A', surface: '#17292F', raised: '#223C45',
    ink: '#EAF2F5', ink2: '#A9BDC4',
    accent: '#3FD4C0', warm: '#F2A03D', danger: '#FF7B72',
    onAccent: '#07201D', onWarm: '#241503', onDanger: '#2A0B09'
  };

  /* legacy hex -> token. Roles were read off the live app, so each entry is
     unambiguous: surfaces become surfaces, inks become inks. */
  var MAP = {
    /* --- page + surfaces (dark teal family) --- */
    '#131f24': T.bg, '#0e1a1f': T.bg, '#0f1a17': T.bg, '#0d1a13': T.bg,
    '#0b1338': T.bg, '#0d1740': T.bg, '#14204d': T.bg, '#101a44': T.bg,
    '#1b2145': T.bg, '#0c1218': T.bg, '#111c21': T.bg, '#0a1216': T.bg,
    '#1b2a31': T.surface, '#202f36': T.surface, '#182550': T.surface,
    '#1b2350': T.surface, '#131f4a': T.surface, '#16265a': T.surface,
    '#22323a': T.surface, '#26363e': T.surface, '#1e2c33': T.surface,
    '#22314b': T.surface, '#1a2630': T.surface, '#1d2b32': T.surface,
    '#2b3b43': T.raised, '#37464f': T.raised, '#3e525c': T.raised,
    '#2e4149': T.raised, '#24305e': T.raised, '#1e3378': T.raised,
    '#26356b': T.raised, '#2a3a75': T.raised, '#1c2957': T.raised,
    '#3a4a86': T.raised, '#2c3a42': T.raised, '#2f3f47': T.raised,
    '#3d4d55': T.raised, '#223c45': T.raised,

    /* --- ink --- */
    '#f1f7fb': T.ink, '#eaf3f8': T.ink, '#eaf1fa': T.ink, '#e6f0f5': T.ink,
    '#eef2ff': T.ink, '#dfe6ff': T.ink, '#eef0f7': T.ink, '#f4f8fb': T.ink,
    '#d6def8': T.ink, '#c9d8e0': T.ink, '#eef3f6': T.ink,
    '#9bb0ba': T.ink2, '#8fa3ad': T.ink2, '#a9bec8': T.ink2, '#9fb0c9': T.ink2,
    '#b9c3e2': T.ink2, '#c9d2f2': T.ink2, '#a9b6dd': T.ink2, '#c7d6dd': T.ink2,
    '#b7c6ce': T.ink2, '#c3d2da': T.ink2, '#7e8c93': T.ink2, '#8b99a8': T.ink2,
    '#8a90ad': T.ink2, '#5c6486': T.ink2, '#737b9d': T.ink2, '#9aa0bd': T.ink2,
    '#4b4b4b': T.ink2, '#3c3c3c': T.ink2, '#777777': T.ink2, '#6b7a82': T.ink2,

    /* --- accent (progress, primary action, links, success) --- */
    '#58cc02': T.accent, '#58a700': T.accent, '#93d333': T.accent,
    '#a5ed6e': T.accent, '#b8f397': T.accent, '#7bd93a': T.accent,
    '#5ca61a': T.accent, '#1f9d63': T.accent, '#46a302': T.accent,
    '#33b074': T.accent, '#3e8a00': T.accent, '#4caf50': T.accent,
    '#187b4e': T.accent, '#1cb0f6': T.accent, '#2d7ff9': T.accent,
    '#0e7fb8': T.accent, '#0b79ac': T.accent, '#4cc3f0': T.accent,
    '#7fd8f5': T.accent, '#cdebfb': T.accent, '#d6f7b0': T.accent,
    '#ce82ff': T.accent, '#1899d6': T.accent, '#d7ffb8': T.accent,
    '#e8ffd6': T.accent, '#e9f9ee': T.accent, '#f2fff6': T.accent,
    '#0b1a10': T.onAccent, '#0f2a08': T.onAccent, '#0b1a16': T.onAccent,

    /* --- warm (streak, XP, attention) --- */
    '#ffc800': T.warm, '#ff9600': T.warm, '#ff9d55': T.warm,
    '#f4701f': T.warm, '#ff8a3c': T.warm, '#f2802b': T.warm,
    '#ff9a4d': T.warm, '#ffb066': T.warm, '#ffb37a': T.warm,
    '#ffc69b': T.warm, '#a9520f': T.warm, '#c4550c': T.warm,
    '#b26a00': T.onWarm, '#a64b0d': T.warm, '#9e5e00': T.warm,
    '#20140a': T.onWarm, '#1a1206': T.onWarm,

    /* --- danger --- */
    '#ff4b4b': T.danger, '#ff6b6b': T.danger, '#e2574c': T.danger,
    '#c42f2f': T.danger, '#c0392b': T.danger, '#d33': T.danger,
    '#ffb4ae': T.danger, '#ffb4a8': T.danger, '#ffd2d2': T.danger,
    '#ffd9d6': T.danger, '#ff9a9a': T.danger,

    /* --- light leftovers that must not stay light --- */
    '#fdf8f1': T.surface,
    '#fffdf8': T.surface, '#fffdf9': T.surface, '#f7f7f7': T.surface,
    '#f7f4ee': T.surface, '#f4f1e9': T.surface, '#fff1e0': T.surface,
    '#fff1e2': T.surface, '#fff4e0': T.surface, '#fff4e5': T.surface,
    '#fff7d6': T.surface, '#eef7f1': T.surface, '#dde3f4': T.surface,
    '#e5e5e5': T.raised, '#e7e2d8': T.raised, '#e9e4d9': T.raised,
    '#ece6da': T.raised, '#cfcfcf': T.raised, '#ededed': T.raised,
    '#f3d3b4': T.raised, '#e7e2d8': T.raised, '#fff3e6': T.raised
  };

  /* soft tints, so tinted blocks keep their job without adding a colour */
  var TINT = {
    accent: 'rgba(63,212,192,.12)', warm: 'rgba(242,160,61,.14)', danger: 'rgba(255,123,114,.14)'
  };
  var MAP_TINT = {
    '#16301e': TINT.accent, '#142b1c': TINT.accent, '#2c3d1e': TINT.accent,
    '#12313d': TINT.accent, '#10251f': TINT.accent,
    '#2a2417': TINT.warm, '#3a3019': TINT.warm, '#2b2417': TINT.warm,
    '#3a2124': TINT.danger, '#331b1b': TINT.danger, '#2a1618': TINT.danger
  };

  var RGBA = {
    'rgba(22,38,90,.06)': 'rgba(0,0,0,.35)', 'rgba(22,38,90,.05)': 'rgba(0,0,0,.35)',
    'rgba(22,38,90,.09)': 'rgba(0,0,0,.35)', 'rgba(22,38,90,.07)': 'rgba(0,0,0,.35)',
    'rgba(22,38,90,.16)': 'rgba(0,0,0,.4)', 'rgba(22,38,90,.35)': 'rgba(0,0,0,.45)',
    'rgba(59,59,79,.06)': 'rgba(0,0,0,.3)', 'rgba(59,59,79,.04)': 'rgba(0,0,0,.3)',
    'rgba(244,112,31,.3)': 'rgba(0,0,0,.35)', 'rgba(244,112,31,.28)': 'rgba(0,0,0,.35)',
    'rgba(244,112,31,.25)': 'rgba(0,0,0,.35)', 'rgba(244,112,31,.34)': 'rgba(0,0,0,.35)',
    'rgba(244,112,31,.35)': 'rgba(0,0,0,.35)', 'rgba(255,138,60,.35)': 'rgba(0,0,0,.35)',
    'rgba(88,204,2,.25)': 'rgba(0,0,0,.35)', 'rgba(88,167,0,.2)': 'rgba(0,0,0,.35)',
    'rgba(13,23,64,.55)': 'rgba(4,10,12,.72)', 'rgba(12,18,45,.45)': 'rgba(4,10,12,.72)',
    'rgba(8,14,18,.72)': 'rgba(4,10,12,.72)',
    'rgba(255,255,255,.92)': 'rgba(234,242,245,.10)', 'rgba(255,255,255,.97)': 'rgba(234,242,245,.10)',
    'rgba(255,255,255,.14)': 'rgba(234,242,245,.10)', 'rgba(255,255,255,.15)': 'rgba(234,242,245,.10)',
    'rgba(255,255,255,.18)': 'rgba(234,242,245,.10)', 'rgba(255,255,255,.2)': 'rgba(234,242,245,.12)',
    'rgba(255,255,255,.22)': 'rgba(234,242,245,.14)', 'rgba(255,255,255,.5)': 'rgba(234,242,245,.24)',
    'rgba(253,248,241,.94)': 'rgba(23,41,47,.96)', 'rgba(253,248,241,.96)': 'rgba(23,41,47,.96)',
    'rgba(55,70,79,.55)': 'rgba(34,60,69,.6)'
  };

  var ALL = {};
  (function merge() {
    var k;
    for (k in MAP) ALL[k] = MAP[k];
    for (k in MAP_TINT) ALL[k] = MAP_TINT[k];
  })();

  function toHex(r, g, b) {
    return '#' + [r, g, b].map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join('');
  }
  var COLOR_RE = /rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}\b/g;

  function recolor(text) {
    /* white is both a text colour and a surface in the old CSS: the property
       in front of it decides which token it becomes. Works on hex and on the
       rgb() form the CSSOM hands back. */
    var W = '(?:#fff(?:fff)?\\b|rgba?\\(\\s*255\\s*,\\s*255\\s*,\\s*255\\s*\\))';
    text = text.replace(new RegExp('(background(?:-color)?\\s*:\\s*)' + W, 'gi'), '$1' + T.surface);
    text = text.replace(new RegExp('((?:^|[;{\\s])color\\s*:\\s*)' + W, 'gi'), '$1' + T.ink);
    text = text.replace(new RegExp('(border(?:-[a-z]+)?\\s*:\\s*[^;{}]*?)' + W, 'gi'), '$1' + T.raised);
    text = text.replace(new RegExp('(outline(?:-color)?\\s*:\\s*)' + W, 'gi'), '$1' + T.raised);
    text = text.replace(new RegExp('(fill\\s*:\\s*)' + W, 'gi'), '$1' + T.ink);

    return text.replace(COLOR_RE, function (m) {
      var s = m.toLowerCase().replace(/\s+/g, '');
      if (s.charAt(0) === '#') {
        if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
        if (s.length === 9) s = s.slice(0, 7);
        return ALL[s] || m;
      }
      var body = s.slice(s.indexOf('(') + 1, -1);
      var n = body.split(',').map(parseFloat);
      var a = n.length > 3 ? n[3] : 1;
      if (a >= 0.99) {
        var hex = toHex(n[0], n[1], n[2]);
        return ALL[hex] || m;
      }
      return RGBA['rgba(' + n[0] + ',' + n[1] + ',' + n[2] + ',' + n[3] + ')'] || m;
    });
  }

  function fixSheet(ss) {
    var rules;
    try { rules = ss.cssRules; } catch (e) { return; }
    if (!rules) return;
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (!r || !r.cssText) continue;
      var t = r.cssText;
      var nt = recolor(t);
      if (nt !== t) {
        try { ss.deleteRule(i); ss.insertRule(nt, i); } catch (e) { /* leave as-is */ }
      }
    }
  }

  function fixInline() {
    var els = document.querySelectorAll('[style]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var s = el.getAttribute('style');
      if (!s || s.indexOf('#') < 0) continue;
      var ns = recolor(s);
      if (ns !== s) el.setAttribute('style', ns);
    }
  }

  function fixAll() {
    for (var i = 0; i < document.styleSheets.length; i++) fixSheet(document.styleSheets[i]);
    fixInline();
  }

  /* ---------- keep tokens.css last in the cascade ---------- */
  function raiseTokens() {
    var link = document.getElementById('hkTokens');
    if (!link) return;
    var host = document.body || document.head;
    if (host.lastElementChild !== link) host.appendChild(link);
  }

  /* ---------- one mascot ---------- */
  function oneMascot() {
    var imgs = document.querySelectorAll('img[src*="mascot/fox-"]');
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].getAttribute('src') !== 'mascot/fox-cheer.svg') imgs[i].setAttribute('src', 'mascot/fox-cheer.svg');
    }
    try {
      if (window.PEEP) { for (var k in PEEP) PEEP[k] = 'mascot/fox-cheer.svg'; }
    } catch (e) {}
  }

  /* ---------- honest HUD: streak + today's goal ---------- */
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function goalNumbers() {
    var mins = 0, goal = 10;
    try {
      if (window.DASHBOARD) {
        var g = DASHBOARD.goal();
        if (g && g.type === 'minutes') goal = g.value;
        var s = DASHBOARD.dayStat(todayKey());
        if (s && s.min) mins = s.min;
        else if (s && s.ch) mins = s.ch;
      }
    } catch (e) {}
    return { mins: Math.round(mins), goal: goal };
  }
  function paintGoal() {
    var chip = document.getElementById('pGoal');
    if (!chip) return;
    var n = goalNumbers();
    chip.setAttribute('title', n.mins + ' من ' + n.goal + ' دقيقة النهارده');
    chip.setAttribute('aria-label', 'هدف النهارده: ' + n.mins + ' من ' + n.goal + ' دقيقة');
    chip.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg>' +
      '<b>' + n.mins + '/' + n.goal + '</b><span>د</span>';
  }
  function hud() {
    var row = document.querySelector('#s-path .ptop');
    if (!row || document.getElementById('pGoal')) return;
    var gem = row.querySelector('.pchip-gem');
    var heart = row.querySelector('.pchip-heart');
    if (gem) gem.parentNode.removeChild(gem);
    if (heart) heart.parentNode.removeChild(heart);
    var chip = document.createElement('span');
    chip.className = 'pchip pchip-goal';
    chip.id = 'pGoal';
    row.appendChild(chip);
    paintGoal();
  }

  /* ---------- boot ---------- */
  function run() {
    raiseTokens();
    fixAll();
    oneMascot();
    hud();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 500);
  setTimeout(run, 1500);
  setTimeout(run, 3000);

  /* modules inject their CSS when a screen opens: recolour + re-raise */
  if (window.MutationObserver) {
    var mo = new MutationObserver(function (muts) {
      var hit = false;
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1 && (n.tagName === 'STYLE' || n.tagName === 'LINK' || n.id === 'pGoal')) { hit = true; }
        }
      }
      if (hit) { fixAll(); raiseTokens(); oneMascot(); hud(); }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  document.addEventListener('visibilitychange', paintGoal);
  setInterval(paintGoal, 15000);
  window.HK_DS = { tokens: T, recolor: recolor, refresh: run };
})();
