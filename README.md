# NGUYEN TUAN VU | Portfolio

A comic-book, Spider-Man themed personal portfolio, built with HTML, CSS and JavaScript. I'm a first-year student at Asia University in Ho Chi Minh City, and this site collects my story, skills and projects.

## Features

- **Three views:** Home, About Me and Works
- **Two themes:** Earth-616 (classic) and Spider-Verse (neon). Your choice is remembered in the browser.
- **About Me boards:** Spider-Man drops in with Origin Story, Achievement, Profile, Hobbies and Skills
- **Project gallery:** filter by category and click a card for details, the live demo and the source code
- **Extras:** click-to-reveal profile photo, copy-email button and "Shoot Web" animation

## Built with

- HTML5, CSS3 and plain JavaScript
- [Tailwind CSS](https://tailwindcss.com) (loaded from its CDN)
- Google Fonts: Bangers, Space Grotesk and JetBrains Mono

There is nothing to install or build. An internet connection is needed for Tailwind and the fonts.

## Projects shown

| Project | About | Links |
|---|---|---|
| UniPlan | Front-end study planner for courses, classes, tasks and notes | [Demo](https://ntvu0301-ctrl.github.io/UniPlan/) · [Code](https://github.com/ntvu0301-ctrl/UniPlan) |
| PyStart | Bilingual site for beginners learning Python | [Demo](https://ntvu0301-ctrl.github.io/PyStart/) · [Code](https://github.com/ntvu0301-ctrl/PyStart) |

## Folder structure

```
.
├── index.html                    page layout
├── nguyen-tuan-vu-profile.jpg    profile photo (add your own)
├── css/                          styles and themes
├── data/                         text and content
└── js/                           page behaviour
```

## Run it on your computer

1. Download or clone this repository.
2. Open `index.html` in a browser.

## How to edit the content

| What to change | File |
|---|---|
| Name, email, headline, photo, footer | `data/config.js` |
| Origin story | `data/origin.js` |
| Achievements | `data/achievements.js` |
| Profile and social links | `data/profile.js` |
| Hobbies | `data/hobbies.js` |
| Skills | `data/skills.js` |
| Projects | `data/projects.js` |
| Colours and themes | `css/theme.css` |

### Add a project

In `data/projects.js`, add a comma after the last project, then paste this inside the `projects` list:

```js
{
  id: "my-project",
  issue: "SHORT LABEL",
  category: "personal", // "coursework", "personal" or "concept"
  title: "My Project",
  sfx: "BOOM!",
  emoji: "🚀",
  summary: "One sentence shown on the card.",
  fullDescription: "Longer text shown in the popup.",
  tech: ["HTML5", "CSS3"],
  liveUrl: "https://example.com",
  repoUrl: "https://github.com/ntvu0301-ctrl/my-project"
}
```

### Add a skill

In `data/skills.js`, add an entry to the `skills` list. `progress` is a number from 0 to 100, and `category` is `"learning"` or `"exploring"`.

```js
{ name: "SQL", familiarity: "IN PROCESS", progress: 10, category: "learning", badge: "DATABASES" }
```

## Troubleshooting

- **Old version still showing:** hard refresh with Ctrl + Shift + R (Cmd + Shift + R on Mac).
- **Page has no style or content:** check that `css/`, `data/` and `js/` were uploaded as folders.
- **Photo missing:** the file name must match `profileImageUrl` exactly, including capital letters.
- **Content disappeared after an edit:** look for a missing comma or quotation mark in the file you changed.

## Contact

- Email: ntvu0301@gmail.com
- GitHub: [ntvu0301-ctrl](https://github.com/ntvu0301-ctrl)
- Instagram: [nguyen_vu_christ](https://www.instagram.com/nguyen_vu_christ/)
