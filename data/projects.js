// Works page: Projects
Object.assign(PORTFOLIO_CONFIG, {
  // 8. Works Page -> Student Builds & Labs
  // category must be "coursework", "personal", or "concept"
  projects: [
    {
      id: "uniplan",
      issue: "STUDENT PLANNER",
      category: "coursework",
      title: "UniPlan",
      sfx: "PLAN!",
      emoji: "📚",
      summary: "A front-end study planner for organizing courses, class sessions, tasks, and notes.",
      fullDescription: "UniPlan is a study-planner prototype with sample course and schedule data. It is a front-end demo and does not connect to a real university system or provide production-secure authentication.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://ntvu0301-ctrl.github.io/UniPlan/",
      repoUrl: "https://github.com/ntvu0301-ctrl/UniPlan"
    },
    {
      id: "pystart",
      issue: "PYTHON LEARNING",
      category: "coursework",
      title: "PyStart",
      sfx: "RUN!",
      emoji: "🐍",
      summary: "A bilingual site that helps beginners learn Python through short lessons, runnable code, and checked exercises.",
      fullDescription: "PyStart is a free beginner-friendly Python learning site with nine lessons, an in-browser code runner, interactive exercises, and math problem-solving activities. It supports English and Vietnamese and helps beginners practice without installing Python.",
      tech: ["HTML5", "CSS3", "JavaScript", "Skulpt"],
      liveUrl: "https://ntvu0301-ctrl.github.io/PyStart/",
      repoUrl: "https://github.com/ntvu0301-ctrl/PyStart"
    }
  ]
});
