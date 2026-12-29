/**
 * ========================================================================
 * WORKS PAGE: STUDENT BUILDS, FILTERS & BLUEPRINT MODAL
 * ========================================================================
 */
function renderProjects(filterCategory = "all") {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";

  const filteredProjects = filterCategory === "all"
    ? PORTFOLIO_CONFIG.projects
    : PORTFOLIO_CONFIG.projects.filter(p => p.category === filterCategory);

  filteredProjects.forEach((project, idx) => {
    const article = document.createElement("article");
    const tiltClass = idx % 2 === 0 ? "hover:-rotate-1" : "hover:rotate-1";
    article.className = `comic-panel p-6 flex flex-col justify-between cursor-pointer group ${tiltClass}`;
    article.setAttribute("tabindex", "0");
    article.setAttribute("role", "button");
    article.setAttribute("aria-label", `Inspect project ${project.title}`);

    const techBadges = project.tech
      .map(t => `<span class="font-mono-code text-xs font-bold px-2 py-0.5 rounded-xs border-2" style="border-color: var(--border-ink); background-color: var(--bg-canvas);">${t}</span>`)
      .join("");

    article.innerHTML = `
      <div>
        <div class="flex justify-between items-center mb-4">
          <span class="comic-caption px-2.5 py-0.5 rounded-xs text-sm">${project.issue}</span>
          <span class="font-comic text-lg px-2 py-0.5 rounded-xs border-2 border-black bg-red-600 text-white shadow-[2px_2px_0px_#000] group-hover:scale-110 transition-transform">
            ${project.sfx}
          </span>
        </div>

        <div class="h-36 mb-4 rounded-md border-3 flex items-center justify-center halftone-overlay relative overflow-hidden"
             style="border: 3px solid var(--border-ink); background-color: var(--accent-secondary);">
          <span class="text-6xl group-hover:scale-125 transition-transform duration-300 drop-shadow-[3px_3px_0px_#000]">
            ${project.emoji}
          </span>
        </div>

        <h3 class="font-comic text-3xl tracking-wide mb-2 chromatic-text">${project.title}</h3>
        <p class="text-sm leading-relaxed opacity-90 mb-4">${project.summary}</p>
      </div>

      <div>
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${techBadges}
        </div>
        <div class="pt-3 border-t-2 border-dashed flex items-center justify-between font-comic text-xl" style="border-color: var(--border-ink); color: var(--accent-primary);">
          <span>OPEN BLUEPRINT</span>
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    `;

    article.addEventListener("click", () => openProjectModal(project));
    article.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(project);
      }
    });

    grid.appendChild(article);
  });
}

function setupProjectFilters() {
  const buttons = document.querySelectorAll(".project-filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => {
        b.style.backgroundColor = "#ffffff";
        b.style.color = "#09090b";
      });
      btn.style.backgroundColor = "#fde047";
      renderProjects(btn.getAttribute("data-project-filter"));
    });
  });
}

function openProjectModal(project) {
  const modal = document.getElementById("project-modal");
  document.getElementById("modal-issue-tag").textContent = project.issue;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-emoji").textContent = project.emoji;
  document.getElementById("modal-sfx").textContent = project.sfx;
  document.getElementById("modal-description").textContent = project.fullDescription;
  document.getElementById("modal-live-link").href = project.liveUrl;
  document.getElementById("modal-repo-link").href = project.repoUrl;

  const techContainer = document.getElementById("modal-tech");
  techContainer.innerHTML = project.tech
    .map(t => `<span class="font-mono-code text-xs font-bold px-3 py-1 rounded-xs border-2" style="border-color: var(--border-ink); background-color: var(--bg-canvas);">${t}</span>`)
    .join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function setupModalControls() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("close-modal-btn");

  const closeModal = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}
