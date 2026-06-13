(function () {
  "use strict";

  var host = location.hostname;

  function matches(r) {
    if (!r.match.test(host)) return false;
    if (r.path && !r.path.test(location.pathname)) return false;
    if (r.query && !r.query.test(location.search)) return false;
    if (r.notQuery && r.notQuery.test(location.search)) return false;
    return true;
  }

  var rules = (window.GT_RULES || []).filter(matches);
  if (!rules.length) return;

  var selectors = [];
  var rawCss = "";
  rules.forEach(function (r) {
    (r.hide || []).forEach(function (s) { selectors.push(s); });
    if (r.css) rawCss += r.css;
  });
  if (selectors.length || rawCss) {
    var style = document.createElement("style");
    style.textContent =
      (selectors.length ? selectors.join(",") + "{display:none !important;}" : "") + rawCss;
    (document.head || document.documentElement).appendChild(style);
  }

  function hide(el) {
    if (el && el !== document.body && el.tagName !== "HTML") {
      el.style.setProperty("display", "none", "important");
    }
  }

  function hideByText(rule) {
    var needle = (rule.text || "").trim().toLowerCase();
    if (!needle) return;
    if (rule.upTo) {
      var wraps = document.querySelectorAll(rule.upTo);
      for (var i = 0; i < wraps.length; i++) {
        var w = wraps[i];
        if (w.style.display === "none") continue;
        var nodes = w.querySelectorAll("div,span,h1,h2,h3,a");
        for (var j = 0; j < nodes.length; j++) {
          if ((nodes[j].textContent || "").trim().toLowerCase() === needle) { hide(w); break; }
        }
      }
      return;
    }
    var all = document.querySelectorAll("div,span,h1,h2,h3,a");
    for (var k = 0; k < all.length; k++) {
      if ((all[k].textContent || "").trim().toLowerCase() !== needle) continue;
      var t = all[k];
      for (var u = 0; u < (rule.up || 3) && t && t.parentElement; u++) t = t.parentElement;
      hide(t);
    }
  }

  function keepNavTabs(keep) {
    var lists = document.querySelectorAll("[role=list]");
    for (var i = 0; i < lists.length; i++) {
      var items = lists[i].querySelectorAll(":scope > [role=listitem]");
      var texts = [];
      items.forEach(function (it) { texts.push(it.textContent.trim()); });
      if (!keep.some(function (k) { return texts.indexOf(k) !== -1; })) continue;
      items.forEach(function (it) {
        if (keep.indexOf(it.textContent.trim()) === -1) hide(it);
      });
    }
  }

  function limit(rule) {
    var els = [].slice.call(document.querySelectorAll(rule.item));
    if (rule.has) els = els.filter(function (e) { return e.querySelector(rule.has); });
    els.slice(rule.keep).forEach(hide);
  }

  function homeButton() {
    if (document.getElementById("gt-home") || !document.body) return;
    var a = document.createElement("a");
    a.id = "gt-home";
    a.href = "/";
    a.title = "Google home";
    a.style.cssText =
      "position:fixed;top:16px;left:18px;z-index:99999;width:26px;height:26px;" +
      "background:url('/images/branding/googleg/1x/googleg_standard_color_128dp.png') no-repeat center;" +
      "background-size:contain;";
    document.body.appendChild(a);
  }

  function replaceText(find, to) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.indexOf(find) !== -1) {
        node.nodeValue = node.nodeValue.split(find).join(to);
      }
    }
  }

  function apply() {
    if (!document.body) return;
    rules.forEach(function (r) {
      (r.hideByText || []).forEach(hideByText);
      if (r.keepNavTabs) keepNavTabs(r.keepNavTabs);
      if (r.limit) limit(r.limit);
      if (r.homeButton) homeButton();
      (r.replaceText || []).forEach(function (x) { replaceText(x.find, x.to); });
      if (typeof r.run === "function") { try { r.run(); } catch (e) {} }
    });
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; apply(); }, 120);
  }

  function start() {
    apply();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
