/**
 * ========================================================================
 * INITIALIZATION
 * ========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  // Populate Global Identity & Home Content
  document.title = PORTFOLIO_CONFIG.name;
  document.getElementById("nav-dev-name").textContent = PORTFOLIO_CONFIG.name;
  document.getElementById("nav-universe-tag").textContent = PORTFOLIO_CONFIG.universeTag;
  document.getElementById("footer-dev-name").textContent = PORTFOLIO_CONFIG.name;
  document.getElementById("footer-tagline").textContent = PORTFOLIO_CONFIG.footerTagline;

  setupProfilePhoto();
  setupProfileReveal();
  document.getElementById("hero-headline").innerHTML = PORTFOLIO_CONFIG.heroHeadlineHTML;
  document.getElementById("hero-tagline").textContent = PORTFOLIO_CONFIG.heroTagline;
  document.getElementById("email-text").textContent = PORTFOLIO_CONFIG.email;

  // Render Initial About Board ("origin") & Works Grid ("all")
  renderAboutCategory("origin");
  renderProjects("all");

  // Initialize Interactive Systems
  setupViewRouter();
  setupAboutCategoryTabs();
  setupThemeSwitcher();
  setupProjectFilters();
  setupModalControls();
  setupClipboardCopy();
  setupWebShooterEffect();
});
