/* Portfolio — Update feature (v1.2.0)
   Checks version.json (next to this script) on load and every 30 minutes.
   If a newer version is published, shows a small banner; "Update now"
   clears caches/service workers and reloads with a cache-busting ?v=.
   Footer chip lets visitors check manually. No dependencies, inline styles. */
(function () {
  "use strict";
  var APP_VERSION = "1.2.0";
  var CHECK_INTERVAL_MS = 30 * 60 * 1000;
  var dismissedVersion = null;
  var latestSeen = null;
  var banner = null;
  var chipStatus = null;

  function scriptBase() {
    var s = document.currentScript;
    if (!s) {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        if (/update\.js(\?|$)/.test(scripts[i].src || "")) { s = scripts[i]; break; }
      }
    }
    if (s && s.src) return s.src.replace(/update\.js(\?.*)?$/, "");
    return new URL("./", window.location.href).href;
  }
  var BASE = scriptBase();

  function parseVersion(v) {
    return String(v || "").trim().replace(/^v/i, "").split(".").map(function (p) {
      var n = parseInt(p, 10);
      return isNaN(n) ? 0 : n;
    });
  }
  function isNewer(remote, local) {
    var r = parseVersion(remote), l = parseVersion(local);
    var len = Math.max(r.length, l.length);
    for (var i = 0; i < len; i++) {
      var a = r[i] || 0, b = l[i] || 0;
      if (a > b) return true;
      if (a < b) return false;
    }
    return false;
  }

  function setStatus(msg) { if (chipStatus) chipStatus.textContent = msg; }

  function showBanner(newVersion) {
    if (banner || dismissedVersion === newVersion) return;
    banner = document.createElement("div");
    banner.setAttribute("role", "alert");
    banner.style.cssText = [
      "position:fixed", "left:50%", "transform:translateX(-50%)",
      "bottom:16px", "z-index:99999", "max-width:calc(100vw - 24px)",
      "box-sizing:border-box", "display:flex", "flex-wrap:wrap",
      "align-items:center", "justify-content:center", "gap:8px 12px",
      "padding:10px 14px", "border-radius:14px",
      "background:#111827", "color:#fff",
      "font:500 14px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif",
      "box-shadow:0 10px 30px rgba(0,0,0,.35)", "text-align:center"
    ].join(";");
    var text = document.createElement("span");
    text.textContent = "New version available —";
    var updateBtn = document.createElement("button");
    updateBtn.type = "button";
    updateBtn.textContent = "Update now";
    updateBtn.style.cssText = "border:0;border-radius:999px;padding:7px 16px;background:#2563eb;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer;min-height:36px";
    updateBtn.addEventListener("click", function () { applyUpdate(newVersion); });
    var dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.textContent = "Dismiss";
    dismissBtn.style.cssText = "border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:7px 14px;background:transparent;color:#fff;font:500 14px system-ui,sans-serif;cursor:pointer;min-height:36px";
    dismissBtn.addEventListener("click", function () {
      dismissedVersion = newVersion;
      if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
      banner = null;
    });
    banner.appendChild(text);
    banner.appendChild(updateBtn);
    banner.appendChild(dismissBtn);
    document.body.appendChild(banner);
  }

  function applyUpdate(newVersion) {
    var done = function () {
      var url = new URL(window.location.href);
      url.searchParams.set("v", newVersion || Date.now());
      window.location.replace(url.href);
    };
    var jobs = [];
    try {
      if ("caches" in window) {
        jobs.push(caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return caches.delete(k); }));
        }).catch(function () {}));
      }
      if ("serviceWorker" in navigator) {
        jobs.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
          return Promise.all(regs.map(function (r) { return r.unregister(); }));
        }).catch(function () {}));
      }
    } catch (e) { /* fall through to reload */ }
    if (jobs.length) { Promise.all(jobs).then(done, done); } else { done(); }
  }

  function check(manual) {
    if (manual) setStatus("Checking…");
    var url = BASE + "version.json?t=" + Date.now();
    return fetch(url, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        var remote = data && data.version;
        if (!remote) throw new Error("No version");
        latestSeen = remote;
        if (isNewer(remote, APP_VERSION)) {
          setStatus("New version " + remote + " available");
          dismissedVersion = manual ? null : dismissedVersion;
          showBanner(remote);
        } else if (manual) {
          setStatus("You're on the latest version");
        }
        return remote;
      })
      .catch(function () {
        if (manual) setStatus("Couldn't check — try again");
        return null;
      });
  }

  function addFooterChip() {
    if (document.getElementById("portfolio-update-chip")) return;
    var wrap = document.createElement("div");
    wrap.id = "portfolio-update-chip";
    wrap.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 10px;padding:14px 12px 4px;box-sizing:border-box;max-width:100%;font:500 13px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;opacity:.92";
    var label = document.createElement("span");
    label.textContent = "v" + APP_VERSION;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Check for updates";
    btn.style.cssText = "border:1px solid currentColor;border-radius:999px;padding:5px 13px;background:transparent;color:inherit;font:600 13px system-ui,sans-serif;cursor:pointer;min-height:32px;opacity:.9";
    btn.addEventListener("click", function () { check(true); });
    chipStatus = document.createElement("span");
    chipStatus.setAttribute("aria-live", "polite");
    wrap.appendChild(label);
    var dot = document.createElement("span");
    dot.textContent = "·";
    wrap.appendChild(dot);
    wrap.appendChild(btn);
    wrap.appendChild(chipStatus);
    var footer = document.querySelector("footer");
    if (footer) { footer.appendChild(wrap); }
    else {
      wrap.style.cssText += ";position:fixed;left:12px;bottom:12px;z-index:99998;background:rgba(17,24,39,.9);color:#fff;border-radius:999px;padding:6px 12px";
      document.body.appendChild(wrap);
    }
  }

  function init() {
    addFooterChip();
    check(false);
    setInterval(function () { check(false); }, CHECK_INTERVAL_MS);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
