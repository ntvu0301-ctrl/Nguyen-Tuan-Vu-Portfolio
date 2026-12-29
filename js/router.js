/**
 * ========================================================================
 * MULTI-PAGE VIEW ROUTER (HOME / ABOUT ME / WORKS)
 * ========================================================================
 */
function setupViewRouter() {
  const views = {
    home: document.getElementById("view-home"),
    about: document.getElementById("view-about"),
    works: document.getElementById("view-works")
  };

  function switchView(routeName) {
    if (!views[routeName]) routeName = "home";

    Object.keys(views).forEach(key => {
      views[key].classList.add("hidden");
    });

    const targetView = views[routeName];
    targetView.classList.remove("hidden");
    targetView.classList.remove("page-view");
    void targetView.offsetWidth;
    targetView.classList.add("page-view");

    // If entering About Me page, trigger a fresh Spider-Man web-drop entrance!
    if (routeName === "about") {
      triggerSpideyBoardDrop(currentAboutCategory, false);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".route-trigger").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const targetRoute = trigger.getAttribute("data-route");
      switchView(targetRoute);
    });
  });
}
