// Light/dark theme switch.
// Loaded in <head> (not deferred) so a saved choice is applied before the page is drawn, which avoids a flash of the wrong theme.
// Without a saved choice the page follows the device setting. The choice is kept in localStorage on this device only.
(function () {
  var KEY = "ckd-theme";
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try { var t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; }
  }
  function current() { return root.getAttribute("data-theme") || (media.matches ? "dark" : "light"); }

  var t = saved();
  if (t) root.setAttribute("data-theme", t);

  function label(btn) {
    var next = current() === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
    btn.title = "Switch to " + next + " theme";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    label(btn);
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: works for this visit only */ }
      label(btn);
    });
    // If the device setting changes and the visitor never chose a theme, keep the button label right.
    media.addEventListener("change", function () { label(btn); });
  });
})();
