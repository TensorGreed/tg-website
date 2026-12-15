// Workflow tabs (WAI-ARIA tabs pattern, automatic activation).
// All three flows are in the HTML; without JS the first one is shown.
(function () {
  "use strict";

  var tablist = document.querySelector('[role="tablist"]');
  if (!tablist) return;

  var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

  function panelFor(tab) {
    return document.getElementById(tab.getAttribute("aria-controls"));
  }

  function select(tab, moveFocus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      var panel = panelFor(t);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (!panel) return;
      if (on) {
        var wasHidden = panel.hidden;
        panel.hidden = false;
        if (wasHidden && !(reduceMotion && reduceMotion.matches)) {
          panel.classList.remove("is-entering");
          void panel.offsetWidth; // restart the animation
          panel.classList.add("is-entering");
        }
      } else {
        panel.hidden = true;
        panel.classList.remove("is-entering");
      }
    });
    if (moveFocus) tab.focus();
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      select(tab, false);
    });
  });

  tablist.addEventListener("keydown", function (e) {
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var next = null;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = tabs[(i + 1) % tabs.length];
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = tabs[(i - 1 + tabs.length) % tabs.length];
        break;
      case "Home":
        next = tabs[0];
        break;
      case "End":
        next = tabs[tabs.length - 1];
        break;
      default:
        return;
    }
    e.preventDefault();
    select(next, true);
  });

  document.addEventListener("animationend", function (e) {
    var panel = e.target.closest && e.target.closest(".flow.is-entering");
    if (panel && e.target.classList.contains("flow-foot")) {
      panel.classList.remove("is-entering");
    }
  });
})();
