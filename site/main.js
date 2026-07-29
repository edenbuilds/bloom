(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const burger = document.getElementById("nav-burger");
  const mobileNav = document.getElementById("mobile-nav");
  const key = "agentloop-theme";

  const system = () =>
    window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

  const apply = (theme) => {
    root.dataset.theme = theme;
    try {
      localStorage.setItem(key, theme);
    } catch {}
    toggle?.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
    );
  };

  let theme = system();
  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch {}
  apply(theme);

  toggle?.addEventListener("click", () => {
    apply(root.dataset.theme === "dark" ? "light" : "dark");
  });

  burger?.addEventListener("click", () => {
    if (!mobileNav) return;
    const open = mobileNav.hasAttribute("hidden");
    if (open) mobileNav.removeAttribute("hidden");
    else mobileNav.setAttribute("hidden", "");
    burger.setAttribute("aria-expanded", String(open));
  });

  mobileNav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      burger?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-tabs]").forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll('[role="tab"]')];
    const panels = [...tabs.querySelectorAll("[data-panel]")];
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.tab;
        buttons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        panels.forEach((p) => {
          if (p.dataset.panel === id) p.removeAttribute("hidden");
          else p.setAttribute("hidden", "");
        });
      });
    });
  });
})();
