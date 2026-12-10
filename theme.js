(() => {
  const themes = new Set(["journal", "deco", "archive", "modern"]);
  const key = "pdgo-theme";
  const sheet = document.querySelector("#theme-stylesheet");
  let selected = "journal";

  try {
    const saved = localStorage.getItem(key);
    if (themes.has(saved)) selected = saved;
  } catch {
    // Theme selection still works if browser storage is disabled.
  }

  function applyTheme(theme) {
    sheet.href = `/styles/${theme}.css`;
  }

  if (selected !== "journal") applyTheme(selected);

  document.addEventListener("DOMContentLoaded", () => {
    const selector = document.querySelector("#theme");
    selector.value = selected;
    selector.addEventListener("change", () => {
      const next = selector.value;
      if (!themes.has(next)) return;
      applyTheme(next);
      try {
        localStorage.setItem(key, next);
      } catch {
        // The current page already has the selected theme.
      }
    });
    document.querySelector("#theme-control").hidden = false;
  });
})();
