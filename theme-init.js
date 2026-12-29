/*
 * Applies the saved theme before first paint so a light-mode visitor does not
 * see a dark flash. Loaded as a classic render-blocking script in <head>;
 * the toggle itself lives in app.js. Default is dark.
 */
(function () {
  try {
    var saved = window.localStorage.getItem("romanai-theme");
    var theme = saved === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f3f1eb" : "#0a0b0d");
  } catch (err) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
