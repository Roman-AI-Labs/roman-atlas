/*
 * Applies the saved theme before first paint so a light-mode visitor does not
 * see a dark flash. Loaded as a classic render-blocking script in <head>;
 * the toggle itself lives in app.js. Default is dark.
 *
 * Also upgrades plain-HTTP visits on the production domain to HTTPS.
 */
(function () {
  try {
    var host = window.location.hostname;
    if (window.location.protocol === "http:" && (host === "romanailabs.com" || host === "www.romanailabs.com")) {
      window.location.replace("https://romanailabs.com" + window.location.pathname + window.location.search + window.location.hash);
      return;
    }
  } catch (err) {
    /* ignore and continue to theme init */
  }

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
