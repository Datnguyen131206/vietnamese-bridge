/* Vietnamese Bridge Edmonton — site language switcher.
 *
 * The dictionaries are keyed by the English source text, so no markup changes
 * are needed: this walks the rendered text nodes and translatable attributes,
 * remembers the English original once, and swaps values in place.
 *
 * The choice is kept in localStorage, so it follows the reader from page to page.
 */
(function () {
  'use strict';

  var LANGS = ['en', 'fr', 'vi', 'zh'];
  var SHORT = { en: 'EN', fr: 'FR', vi: 'VI', zh: '中文' };
  var STORE = 'vbe-lang';
  var ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];

  // where the dictionaries live, worked out from this script's own URL
  var here = (document.currentScript && document.currentScript.src) || '';
  var BASE = here.replace(/[^/]*$/, '');

  var dicts = { en: {} };
  var texts = [];            // { node, lead, trail, src, out } — src is English, out is what we last wrote
  var attrs = [];            // { el, attr, src, out }
  var knownNodes = new WeakMap();   // text node -> record
  var knownAttrs = new WeakMap();   // element -> { attr: record }
  var current = 'en';

  function translatable(v) {
    return !!v && v.indexOf('{{') < 0 && /[a-zA-ZÀ-ỹ]/.test(v) &&
      v.replace(/\s+/g, ' ').trim().length > 1;
  }

  function inSkipped(node) {
    for (var el = node.parentNode; el && el.nodeType === 1; el = el.parentNode) {
      var t = el.nodeName.toLowerCase();
      if (t === 'script' || t === 'style' || t === 'svg' || t === 'template') return true;
      if (el.hasAttribute && el.hasAttribute('data-i18n-skip')) return true;
    }
    return false;
  }

  // English source for a value the page itself wrote. If the page wrote an
  // already-translated string (via vbeT), map it back to its English key.
  function source(v) {
    v = v.replace(/\s+/g, ' ').trim();
    var d = dicts[current] || {};
    if (d[v]) return v;
    for (var k in d) if (d[k] === v) return k;
    return v;
  }

  function textRecord(r, v) {
    r.lead = (v.match(/^\s*/) || [''])[0];
    r.trail = (v.match(/\s*$/) || [''])[0];
    r.src = translatable(v) ? source(v) : null;
    r.out = v;
    return r;
  }

  // Records each node once. A node whose value no longer matches what we last
  // wrote was changed by the page (a new month, a form status…), so its source is
  // re-read instead of being painted back to the stale text.
  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue, r = knownNodes.get(n);
      if (r) { if (v !== r.out) textRecord(r, v); continue; }
      if (!translatable(v) || inSkipped(n)) continue;
      r = textRecord({ node: n }, v);
      knownNodes.set(n, r);
      texts.push(r);
    }
    ATTRS.forEach(function (a) {
      Array.prototype.forEach.call(document.querySelectorAll('[' + a + ']'), function (el) {
        if (el.closest('svg,[data-i18n-skip]')) return;
        var v = el.getAttribute(a) || '', seen = knownAttrs.get(el), r = seen && seen[a];
        if (r) {
          if (v !== r.out) { r.src = translatable(v) ? source(v) : null; r.out = v; }
          return;
        }
        if (!translatable(v)) return;
        if (!seen) { seen = {}; knownAttrs.set(el, seen); }
        r = seen[a] = { el: el, attr: a, src: source(v), out: v };
        attrs.push(r);
      });
    });
  }

  function paint(code) {
    var d = dicts[code] || {};
    texts = texts.filter(function (r) { return r.node.isConnected; });
    attrs = attrs.filter(function (r) { return r.el.isConnected; });
    texts.forEach(function (r) {
      if (r.src === null) return;
      var v = r.lead + (d[r.src] || r.src) + r.trail;
      if (r.node.nodeValue !== v) r.node.nodeValue = v;
      r.out = v;
    });
    attrs.forEach(function (r) {
      if (r.src === null) return;
      var v = d[r.src] || r.src;
      if (r.el.getAttribute(r.attr) !== v) r.el.setAttribute(r.attr, v);
      r.out = v;
    });
    document.documentElement.setAttribute('lang', code);
    Array.prototype.forEach.call(document.querySelectorAll('#nlh-lang [data-lang]'), function (b) {
      b.setAttribute('aria-current', b.getAttribute('data-lang') === code ? 'true' : 'false');
    });
    var tag = document.querySelector('#nlh-lang-btn [data-code]');
    if (tag) tag.setAttribute('data-code', SHORT[code] || code.toUpperCase());
    current = code;
  }

  function load(code) {
    if (dicts[code]) return Promise.resolve(dicts[code]);
    return fetch(BASE + code + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; })
      .then(function (d) { dicts[code] = d || {}; return dicts[code]; });
  }

  function setLang(code, remember) {
    if (LANGS.indexOf(code) < 0) code = 'en';
    if (remember !== false) {
      try { localStorage.setItem(STORE, code); } catch (e) { /* private browsing */ }
    }
    if (code === 'en') { paint('en'); return Promise.resolve(); }
    return load(code).then(function () { paint(code); });
  }

  function stored() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }

  function wire() {
    var box = document.getElementById('nlh-lang');
    if (!box) return;
    // on phones the pill folds into a button + dropdown (CSS decides when the button shows)
    var wrap = document.getElementById('nlh-lang-wrap');
    var btn = document.getElementById('nlh-lang-btn');
    var dropdown = function () { return btn && btn.offsetParent !== null; };
    var options = function () { return Array.prototype.slice.call(box.querySelectorAll('[data-lang]')); };
    function setOpen(open, focusBtn) {
      if (!wrap || !btn) return;
      wrap.setAttribute('data-open', open ? 'true' : 'false');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var cur = box.querySelector('[aria-current="true"]') || options()[0];
        if (cur) setTimeout(function () { cur.focus(); }, 30);
      } else if (focusBtn) btn.focus();
    }
    var isOpen = function () { return wrap && wrap.getAttribute('data-open') === 'true'; };
    if (btn) {
      btn.addEventListener('click', function (ev) { ev.preventDefault(); setOpen(!isOpen()); });
      document.addEventListener('click', function (ev) {
        if (isOpen() && !wrap.contains(ev.target)) setOpen(false);
      });
      document.addEventListener('keydown', function (ev) {
        if (!isOpen()) return;
        if (ev.key === 'Escape') { ev.preventDefault(); setOpen(false, true); return; }
        if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
          var list = options(), i = list.indexOf(document.activeElement);
          i = ev.key === 'ArrowDown' ? (i + 1) % list.length : (i <= 0 ? list.length - 1 : i - 1);
          ev.preventDefault(); list[i].focus();
        }
      });
      wrap.addEventListener('focusout', function (ev) {
        if (isOpen() && ev.relatedTarget && !wrap.contains(ev.relatedTarget)) setOpen(false);
      });
    }
    box.addEventListener('click', function (ev) {
      var t = ev.target;
      var b = t && t.closest ? t.closest('[data-lang]') : null;
      if (!b || !box.contains(b)) return;
      ev.preventDefault();
      setLang(b.getAttribute('data-lang'));
      if (dropdown()) setOpen(false, true);
    });
  }

  function start() {
    collect();
    wire();
    setLang(stored() || 'en', false);
    // the page re-renders after load (new markup, changed text) — catch up 250 ms later
    if (window.MutationObserver) {
      var pending = null;
      new MutationObserver(function () {
        clearTimeout(pending);
        pending = setTimeout(function () {
          collect();
          paint(current);
        }, 250);
      }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    }
  }

  window.vbeSetLang = setLang;
  window.vbeGetLang = function () { return current; };
  // for strings a script builds at runtime (form confirmations and the like),
  // which never exist as markup for the walker to find
  window.vbeT = function (src) {
    var d = dicts[current] || {};
    return d[String(src).replace(/\s+/g, ' ').trim()] || src;
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
