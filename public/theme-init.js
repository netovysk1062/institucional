(() => {
  const key = "traders-automatizados-theme";
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = "auto";

  try {
    const saved = window.localStorage.getItem(key);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {}

  const applyTheme = () => {
    const theme = preference === "auto" ? (system.matches ? "dark" : "light") : preference;
    root.dataset.theme = theme;
    root.dataset.themePreference = preference;
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#07080a" : "#f4f6f9");
  };

  applyTheme();
  system.addEventListener("change", () => {
    if (preference === "auto") applyTheme();
  });
})();
