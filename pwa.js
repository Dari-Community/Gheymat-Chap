/* قیمت‌چاپ — theme, install prompt, offline badge and service worker registration */
(() => {
  "use strict";
  const t = (key) => (window.I18N ? window.I18N.t(key) : key);

  /* ---------- Light / dark theme ---------- */
  const THEME_KEY = "gheymat-chap-theme";
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const THEME_COLORS = { light: "#059669", dark: "#06120e" };

  const currentTheme = () => (root.dataset.theme === "dark" ? "dark" : "light");
  const paintMeta = () => { if (themeMeta) themeMeta.content = THEME_COLORS[currentTheme()]; };

  function setTheme(theme, save) {
    root.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    paintMeta();
    if (save) { try { localStorage.setItem(THEME_KEY, theme); } catch (_) {} }
  }

  themeToggle.addEventListener("click", (event) => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (document.startViewTransition && !reduce) {
      // Circular reveal that grows from the toggle button.
      const rect = themeToggle.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty("--tx", `${x}px`);
      root.style.setProperty("--ty", `${y}px`);
      root.style.setProperty("--tr", `${r}px`);
      document.startViewTransition(() => setTheme(next, true));
    } else {
      root.classList.add("theme-anim");
      setTheme(next, true);
      setTimeout(() => root.classList.remove("theme-anim"), 500);
    }
  });

  // Follow the system setting until the user picks a theme.
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    if (!saved) setTheme(e.matches ? "dark" : "light", false);
  });
  setTheme(currentTheme(), false);

  /* ---------- Install (banner + hero button) ---------- */
  const INSTALLED_KEY = "gheymat-chap-installed";
  const DISMISS_KEY = "gheymat-chap-install-dismissed";
  const banner = document.getElementById("install-banner");
  const bannerClose = document.getElementById("install-banner-close");
  const heroInstall = document.querySelector(".hero-install");
  const installButtons = document.querySelectorAll("[data-install]");
  let deferredPrompt = null;

  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} }
  };

  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: window-controls-overlay)").matches ||
    window.navigator.standalone === true;
  const isInstalled = () => isStandalone() || store.get(INSTALLED_KEY) === "1";

  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isIOSSafari = isIOS && /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);

  const dismissedRecently = () => {
    const at = Number(store.get(DISMISS_KEY) || 0);
    return Date.now() - at < 7 * 24 * 60 * 60 * 1000; // ask again after a week
  };

  function hideAll() {
    banner.classList.add("hidden");
    heroInstall.classList.add("hidden");
  }

  function showInstallUI() {
    if (isInstalled()) { hideAll(); return; }
    heroInstall.classList.remove("hidden");
    if (!dismissedRecently()) banner.classList.remove("hidden");
  }

  function markInstalled() {
    store.set(INSTALLED_KEY, "1");
    deferredPrompt = null;
    hideAll();
  }

  function showIOSHint() {
    if (document.querySelector(".ios-hint")) return;
    const box = document.createElement("div");
    box.className = "ios-hint";
    box.setAttribute("role", "dialog");
    box.innerHTML = `<strong></strong><span></span><button type="button" class="button button-primary"></button>`;
    box.querySelector("strong").textContent = t("iosTitle");
    box.querySelector("span").textContent = t("iosSteps");
    const ok = box.querySelector("button");
    ok.textContent = t("gotIt");
    ok.addEventListener("click", () => box.remove());
    document.body.appendChild(box);
  }

  installButtons.forEach((btn) => btn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice.catch(() => null);
      deferredPrompt = null;
      if (choice && choice.outcome === "accepted") markInstalled();
    } else if (isIOS) {
      showIOSHint();
    }
  }));

  bannerClose.addEventListener("click", () => {
    store.set(DISMISS_KEY, String(Date.now()));
    banner.classList.add("leaving");
    setTimeout(() => { banner.classList.add("hidden"); banner.classList.remove("leaving"); }, 300);
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    // The browser only fires this when the app is NOT installed, so clear a stale flag.
    if (!isStandalone()) store.set(INSTALLED_KEY, "0");
    showInstallUI();
  });

  window.addEventListener("appinstalled", markInstalled);
  window.matchMedia("(display-mode: standalone)").addEventListener?.("change", (e) => { if (e.matches) markInstalled(); });

  if (isInstalled()) hideAll();
  else if (isIOSSafari) showInstallUI();

  /* ---------- Service worker + offline badge ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    });
  }

  const offlineBadge = document.getElementById("offline-badge");
  const updateOnline = () => offlineBadge.classList.toggle("hidden", navigator.onLine);
  window.addEventListener("online", updateOnline);
  window.addEventListener("offline", updateOnline);
  updateOnline();
})();
