/* g-0s.github.io Portal Script (<65 LOC, offline-safe) */
(() => {
  const root = document.documentElement;
  const KEY = "g-0s-theme";
  const apply = (t) => {
    if (t === "dark" || t === "light") root.setAttribute("data-theme", t);
    else root.removeAttribute("data-theme");
    const b = document.getElementById("theme-toggle");
    if (!b) return;
    const dk = t === "dark" || (!t && matchMedia("(prefers-color-scheme: dark)").matches);
    b.textContent = dk ? "Light" : "Dark";
  };
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  apply(saved);

  document.addEventListener("DOMContentLoaded", () => {
    const b = document.getElementById("theme-toggle");
    if (b) {
      apply(saved);
      b.addEventListener("click", () => {
        const dk = root.getAttribute("data-theme") === "dark" ||
          (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
        saved = dk ? "light" : "dark";
        try { localStorage.setItem(KEY, saved); } catch (_) {}
        apply(saved);
      });
    }
    if (location.protocol === "file:") {
      document.querySelectorAll('a[href^="/docs/"]').forEach((a) => {
        const h = a.getAttribute("href");
        a.setAttribute("href", h === "/docs/" ? "../docs/index.html" : ".." + h);
      });
    }
    let arch = "all";
    const filterRows = () => {
      const q = (document.getElementById("pkg-search")?.value || "").trim().toLowerCase();
      document.querySelectorAll("#pkg-table tbody tr").forEach((tr) => {
        const okArch = arch === "all" || tr.dataset.arch === arch;
        const okQ = !q || tr.dataset.name.includes(q) || tr.dataset.arch.includes(q);
        tr.style.display = (okArch && okQ) ? "" : "none";
      });
    };
    document.querySelectorAll("[data-arch-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        arch = btn.dataset.archFilter;
        document.querySelectorAll("[data-arch-filter]").forEach((x) => x.classList.remove("active"));
        btn.classList.add("active");
        filterRows();
      });
    });
    const inp = document.getElementById("pkg-search");
    if (inp) inp.addEventListener("input", filterRows);
  });
})();
