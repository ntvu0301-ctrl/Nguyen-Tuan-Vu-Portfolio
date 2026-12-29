// Track currently active About Me category
let currentAboutCategory = "origin";
let isSpideyAnimating = false;

/**
 * ========================================================================
 * ABOUT ME CATEGORY TABS & SPIDER-MAN WEB-DROP BOARD TRANSITION
 * ========================================================================
 */
function setupAboutCategoryTabs() {
  const tabButtons = document.querySelectorAll(".about-tab-btn");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedCat = btn.getAttribute("data-about-cat");
      if (isSpideyAnimating) return;

      // Update active button visual styling
      tabButtons.forEach(b => {
        b.setAttribute("aria-selected", "false");
        b.style.backgroundColor = "var(--bg-panel)";
        b.style.color = "var(--text-main)";
        b.style.transform = "translateY(0)";
      });

      btn.setAttribute("aria-selected", "true");
      btn.style.backgroundColor = "var(--accent-highlight)";
      btn.style.color = "#09090b";
      btn.style.transform = "translateY(-2px)";

      // Retract current board upward, swap content, then drop Spider-Man down!
      triggerSpideyBoardDrop(selectedCat, true);
    });
  });
}

function triggerSpideyBoardDrop(categoryKey, shouldRetractFirst = true) {
  const rig = document.getElementById("spidey-hanging-rig");
  if (!rig) return;

  isSpideyAnimating = true;
  currentAboutCategory = categoryKey;

  if (shouldRetractFirst) {
    // Step 1: Pull existing board up to the ceiling
    rig.classList.remove("spidey-drop", "spidey-sway");
    void rig.offsetWidth;
    rig.classList.add("spidey-retract");

    setTimeout(() => {
      // Step 2: Swap board content while retracted off-screen
      renderAboutCategory(categoryKey);

      // Step 3: Drop Spider-Man + new board down from the top on a web line
      rig.classList.remove("spidey-retract");
      void rig.offsetWidth;
      rig.classList.add("spidey-drop");

      setTimeout(() => {
        rig.classList.remove("spidey-drop");
        rig.classList.add("spidey-sway");
        isSpideyAnimating = false;
      }, 730);
    }, 280);
  } else {
    // Immediate drop from top (used when first opening About Me page)
    renderAboutCategory(categoryKey);
    rig.classList.remove("spidey-retract", "spidey-drop", "spidey-sway");
    void rig.offsetWidth;
    rig.classList.add("spidey-drop");

    setTimeout(() => {
      rig.classList.remove("spidey-drop");
      rig.classList.add("spidey-sway");
      isSpideyAnimating = false;
    }, 730);
  }
}

function renderAboutCategory(categoryKey) {
  const boardBadge = document.getElementById("board-badge");
  const contentContainer = document.getElementById("about-board-content");

  if (categoryKey === "origin") {
    boardBadge.textContent = "FILE #01 // ORIGIN STORY";
    contentContainer.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-comic text-3xl sm:text-5xl uppercase chromatic-text">${PORTFOLIO_CONFIG.originTitle}</h2>
          <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded-xs border-2 border-black bg-red-600 text-white">CHAPTER 1.1</span>
        </div>
        <p class="text-base sm:text-lg leading-relaxed opacity-95">${PORTFOLIO_CONFIG.originParagraph1}</p>
        <p class="text-base sm:text-lg leading-relaxed opacity-95">${PORTFOLIO_CONFIG.originParagraph2}</p>
        <div class="p-4 rounded-md border-3 border-dashed mt-4" style="border-color: var(--border-ink); background-color: var(--bg-canvas);">
          <p class="font-comic text-xl sm:text-2xl tracking-wide" style="color: var(--accent-primary);">
            ${PORTFOLIO_CONFIG.originQuote}
          </p>
        </div>
      </div>
    `;
  } else if (categoryKey === "achievement") {
    boardBadge.textContent = "FILE #02 // 🏆 ACHIEVEMENT";
    const achievementEntries = PORTFOLIO_CONFIG.achievements.map((achievement, index) => `
      <article class="relative pl-8 pb-5 last:pb-0">
        <span class="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-black" style="background-color: var(--accent-primary);"></span>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
          <span class="font-mono-code text-xs font-bold px-2 py-0.5 rounded-xs border-2 border-black bg-yellow-300 text-black">${achievement.year}</span>
          <h3 class="font-comic text-xl sm:text-2xl tracking-wide">${achievement.title}</h3>
        </div>
        <p class="text-sm sm:text-base leading-relaxed opacity-90">${achievement.description}</p>
      </article>
    `).join("");

    contentContainer.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-comic text-3xl sm:text-5xl uppercase chromatic-text">ACHIEVEMENT</h2>
          <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded-xs border-2 border-black bg-yellow-300 text-black">PROGRESS LOG</span>
        </div>
        <div class="ml-2 border-l-4 border-dashed pl-4" style="border-color: var(--border-ink);">
          ${achievementEntries}
        </div>
      </div>
    `;
  } else if (categoryKey === "profile") {
    boardBadge.textContent = "FILE #02 // PROFILE & SOCIAL STATUS";
    contentContainer.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-comic text-3xl sm:text-5xl uppercase chromatic-text">DOSSIER & STATUS</h2>
          <span class="font-mono-code text-xs font-extrabold px-3 py-1 rounded-xs border-2 border-black bg-green-400 text-black shadow-[2px_2px_0px_#000]">
            ● ${PORTFOLIO_CONFIG.socialStatus}
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono-code text-xs sm:text-sm">
          <div class="p-3.5 rounded-md border-3" style="border-color: var(--border-ink); background-color: var(--bg-canvas);">
            <span class="block text-[11px] font-bold opacity-70 uppercase">ACADEMIC YEAR</span>
            <span class="font-extrabold text-sm sm:text-base">${PORTFOLIO_CONFIG.academicYear}</span>
          </div>
          <div class="p-3.5 rounded-md border-3" style="border-color: var(--border-ink); background-color: var(--bg-canvas);">
            <span class="block text-[11px] font-bold opacity-70 uppercase">MAJOR / FIELD OF STUDY</span>
            <span class="font-extrabold text-sm sm:text-base">${PORTFOLIO_CONFIG.major}</span>
          </div>
          <div class="p-3.5 rounded-md border-3" style="border-color: var(--border-ink); background-color: var(--bg-canvas);">
            <span class="block text-[11px] font-bold opacity-70 uppercase">CITY</span>
            <span class="font-extrabold text-sm sm:text-base">${PORTFOLIO_CONFIG.location}</span>
          </div>
          <div class="p-3.5 rounded-md border-3" style="border-color: var(--border-ink); background-color: var(--bg-canvas);">
            <span class="block text-[11px] font-bold opacity-70 uppercase">UNIVERSITY</span>
            <span class="font-extrabold text-sm sm:text-base">${PORTFOLIO_CONFIG.campus}</span>
          </div>
        </div>

        <!-- Social Links Row -->
        <div class="pt-3 border-t-3 border-dashed flex flex-wrap items-center justify-between gap-3" style="border-color: var(--border-ink);">
          <span class="font-mono-code text-xs font-bold uppercase">CONNECT ON CAMPUS & ONLINE:</span>
          <div class="flex flex-wrap gap-3">
            <a href="${PORTFOLIO_CONFIG.githubUrl}" target="_blank" rel="noopener noreferrer"
               class="px-4 py-1.5 rounded-sm font-mono-code text-xs font-bold border-2 transition-transform hover:-translate-y-0.5"
               style="border-color: var(--border-ink); background-color: var(--bg-canvas); box-shadow: 3px 3px 0px var(--shadow-ink);">
              GITHUB ↗
            </a>
            <a href="${PORTFOLIO_CONFIG.linkedinUrl}" target="_blank" rel="noopener noreferrer"
               class="px-4 py-1.5 rounded-sm font-mono-code text-xs font-bold border-2 transition-transform hover:-translate-y-0.5"
               style="border-color: var(--border-ink); background-color: var(--bg-canvas); box-shadow: 3px 3px 0px var(--shadow-ink);">
              LINKEDIN ↗
            </a>
            <span class="px-4 py-1.5 rounded-sm font-mono-code text-xs font-bold border-2"
                  style="border-color: var(--border-ink); background-color: var(--accent-highlight); color: #09090b;">
              Discord: ${PORTFOLIO_CONFIG.discordUsername}
            </span>
            <a href="https://www.instagram.com/${PORTFOLIO_CONFIG.instagramUsername}/" target="_blank" rel="noopener noreferrer"
               class="px-4 py-1.5 rounded-sm font-mono-code text-xs font-bold border-2 transition-transform hover:-translate-y-0.5"
               style="border-color: var(--border-ink); background-color: var(--accent-highlight); color: #09090b; box-shadow: 3px 3px 0px var(--shadow-ink);">
              Instagram: ${PORTFOLIO_CONFIG.instagramUsername}
            </a>
          </div>
        </div>
      </div>
    `;
  } else if (categoryKey === "hobbies") {
    boardBadge.textContent = "FILE #03 // HOBBIES & VIBES";
    const hobbyCardsHTML = PORTFOLIO_CONFIG.hobbies.map(h => `
      <div class="p-4 rounded-md border-3 transition-transform hover:-translate-y-1"
           style="border-color: var(--border-ink); background-color: var(--bg-canvas); box-shadow: 4px 4px 0px var(--shadow-ink);">
        <div class="flex items-center gap-2.5 mb-1.5">
          <span class="text-2xl">${h.emoji}</span>
          <h3 class="font-comic text-xl sm:text-2xl tracking-wide">${h.title}</h3>
        </div>
        <p class="text-xs sm:text-sm opacity-90 leading-relaxed">${h.note}</p>
      </div>
    `).join("");

    contentContainer.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-comic text-3xl sm:text-5xl uppercase chromatic-text">OFF-DUTY HOBBIES & VIBES</h2>
          <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded-xs border-2 border-black bg-blue-600 text-white">SIDE QUESTS</span>
        </div>
        <p class="text-sm sm:text-base opacity-90">${PORTFOLIO_CONFIG.hobbiesIntro}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          ${hobbyCardsHTML}
        </div>
      </div>
    `;
  } else if (categoryKey === "skills") {
    boardBadge.textContent = "FILE #04 // SKILLS & TOOLKIT";
    contentContainer.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-comic text-3xl sm:text-5xl uppercase chromatic-text">FRESHMAN LAB // LEARNING TOOLKIT</h2>
          <div class="flex flex-wrap gap-1.5" id="board-skill-filters">
            <button type="button" data-filter="all" class="board-skill-btn px-2.5 py-1 rounded-xs font-comic text-base border-2 border-black bg-yellow-300 text-black shadow-[2px_2px_0px_#000] cursor-pointer">ALL</button>
            <button type="button" data-filter="learning" class="board-skill-btn px-2.5 py-1 rounded-xs font-comic text-base border-2 border-black bg-white text-black shadow-[2px_2px_0px_#000] cursor-pointer">LEARNING</button>
            <button type="button" data-filter="exploring" class="board-skill-btn px-2.5 py-1 rounded-xs font-comic text-base border-2 border-black bg-white text-black shadow-[2px_2px_0px_#000] cursor-pointer">EXPLORING</button>
          </div>
        </div>
        <div id="board-skills-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1"></div>
      </div>
    `;
    renderBoardSkills("all");
    setupBoardSkillFilters();
  }
}

function renderBoardSkills(filterCategory) {
  const container = document.getElementById("board-skills-grid");
  if (!container) return;
  container.innerHTML = "";

  const filtered = filterCategory === "all"
    ? PORTFOLIO_CONFIG.skills
    : PORTFOLIO_CONFIG.skills.filter(s => s.category === filterCategory);

  filtered.forEach(skill => {
    const card = document.createElement("div");
    card.className = "p-3.5 rounded-md transition-transform hover:-translate-y-0.5";
    card.style.cssText = `
      background-color: var(--bg-canvas);
      border: 3px solid var(--border-ink);
      box-shadow: 4px 4px 0px var(--shadow-ink);
    `;

    card.innerHTML = `
      <div class="flex justify-between items-center gap-2 mb-1.5">
        <span class="font-comic text-lg sm:text-xl tracking-wide">${skill.name}</span>
        <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded-xs border-2 border-black bg-yellow-300 text-black whitespace-nowrap">
          ${skill.familiarity}
        </span>
      </div>
      <div class="w-full h-3.5 rounded-xs border-2 border-black bg-gray-200 overflow-hidden mb-1.5">
        <div class="h-full transition-all duration-500" style="width: ${skill.progress}%; background-color: var(--accent-primary);"></div>
      </div>
      <span class="font-mono-code text-[10px] font-bold uppercase opacity-75">
        FOCUS: ${skill.badge}
      </span>
    `;
    container.appendChild(card);
  });
}

function setupBoardSkillFilters() {
  const buttons = document.querySelectorAll(".board-skill-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => {
        b.style.backgroundColor = "#ffffff";
        b.style.color = "#09090b";
      });
      btn.style.backgroundColor = "#fde047";
      renderBoardSkills(btn.getAttribute("data-filter"));
    });
  });
}
