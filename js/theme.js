/**
 * ========================================================================
 * THEME SWITCHER (CLASSIC EARTH-616 VS SPIDER-VERSE NEON)
 * ========================================================================
 */
function setupThemeSwitcher() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  const themeLabel = document.getElementById("theme-label");
  const themeIcon = document.getElementById("theme-icon");
  const body = document.body;

  const savedTheme = localStorage.getItem("spidey-portfolio-theme") || "classic";
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = body.getAttribute("data-theme");
    const nextTheme = currentTheme === "classic" ? "spiderverse" : "classic";
    applyTheme(nextTheme);
    localStorage.setItem("spidey-portfolio-theme", nextTheme);
  });

  function applyTheme(theme) {
    body.setAttribute("data-theme", theme);
    if (theme === "spiderverse") {
      themeLabel.textContent = "EARTH-1610: SPIDER-VERSE";
      themeIcon.textContent = "⚡";
    } else {
      themeLabel.textContent = "EARTH-616: CLASSIC";
      themeIcon.textContent = "🕷️";
    }
  }
}
