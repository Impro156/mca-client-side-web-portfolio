# Client-Side Web Development — MCA e-Portfolio

**Course:** Client-Side Web Development (Course Code **105**) · **MCA Semester I** · Academic year 2026–27
**Institution:** Bharati Vidyapeeth (Deemed to be University), Institute of Management and Entrepreneurship Development, Pune
**Student:** `[STUDENT NAME]` · Roll No. `[ROLL NUMBER]` · Division `[MCA DIVISION]`
**Live site:** `https://[GITHUB USERNAME].github.io/[REPOSITORY NAME]/`

This repository is my practical e-portfolio for Client-Side Web Development. It covers **Unit 1 (Web Fundamentals, HTML5 & Web Forms)**, **Unit 2 (CSS3 & Responsive Web Design)** and **Unit 3 (JavaScript Programming & DOM Manipulation)**. Unit 4 (React.js) is not part of this version.

Every lab-session task and teacher-issued assignment question is solved on **its own page**, with the original question shown above the working solution. The home page ([`index.html`](index.html)) links to everything.

## At a glance

| Section | Source | Items | Folder |
|---|---|---:|---|
| Lab Session 1 — Lab Setup & Environment Configuration | Teacher document | 19 | [`lab-sessions/lab-session-01-environment-and-html/`](lab-sessions/lab-session-01-environment-and-html/) |
| Lab Session 2 — Handling Images & Tables | Teacher document | 12 | [`lab-sessions/lab-session-02-images-and-tables/`](lab-sessions/lab-session-02-images-and-tables/) |
| HTML Assignment 3 — Forms | Teacher document | 50 | [`assignments/html-assignment-03-forms/`](assignments/html-assignment-03-forms/) |
| HTML Assignment 4 — HTML5 | Teacher document | 50 | [`assignments/html-assignment-04-html5/`](assignments/html-assignment-04-html5/) |
| Lab Assignments on JavaScript Basics | Teacher document | 22 | [`assignments/javascript-basics/`](assignments/javascript-basics/) |
| Unit 1 notes & DevTools practical | Syllabus-based | 2 | [`units/unit-1-html/`](units/unit-1-html/) |
| Unit 2 CSS & responsive practicals | Syllabus-based | 14 | [`units/unit-2-css/`](units/unit-2-css/) |
| Unit 3 JavaScript practicals | Syllabus-based | 9 | [`units/unit-3-javascript/`](units/unit-3-javascript/) |
| **Total** | | **178** | |

"Syllabus-based" means the exercise was written from the official syllabus because no teacher question was supplied for that topic. Those pages are labelled *Practice brief · Syllabus-based practice exercise*.

## Repository structure

```text
mca-client-side-web-portfolio/
├── index.html                         # Portfolio home (entry point for everything)
├── README.md
├── .gitignore
├── .nojekyll                          # serve files exactly as they are on GitHub Pages
├── assets/
│   ├── css/portfolio.css              # home + hub pages
│   ├── css/exercise.css               # shared "lab sheet" frame for every exercise
│   ├── js/exercise.js                 # prints submitted form data (no server needed)
│   ├── img/                           # original SVG illustrations + favicon
│   └── media/                         # generated audio/video + captions
├── pages/
│   ├── syllabus.html                  # syllabus + syllabus-to-practical mapping
│   └── learning-outcomes.html
├── lab-sessions/
│   ├── lab-session-01-environment-and-html/   # 19 labs (16–19 are folders)
│   └── lab-session-02-images-and-tables/      # 12 table exercises
├── assignments/
│   ├── html-assignment-03-forms/{basic,intermediate,advanced,js}/    # 50 questions
│   ├── html-assignment-04-html5/{basic,intermediate,advanced,js}/    # 50 questions
│   └── javascript-basics/ (+ js/)                                    # 22 programs
├── units/
│   ├── unit-1-html/practicals/        # web fundamentals notes, DevTools
│   ├── unit-2-css/practicals/         # 14 CSS practicals (index.html + style.css)
│   └── unit-3-javascript/practicals/  # 9 JS practicals (index.html + script.js)
├── projects/
│   ├── index.html                     # mini projects
│   └── group-project/                 # placeholder for the future group project
└── docs/
    ├── source-audit.md
    ├── syllabus-mapping.md
    ├── question-to-file-mapping.md
    ├── completion-report.md
    └── github-upload-guide.md
```

## How to run locally

No installation or build step is needed — it is plain HTML, CSS and JavaScript.

1. **Easiest:** double-click `index.html` to open it in Chrome, Edge or Firefox.
2. **Recommended (VS Code):** open the folder in VS Code, install the *Live Server* extension (VS Code will suggest the recommended extensions from `.vscode/extensions.json`), right-click `index.html` → **Open with Live Server**.
3. **Any terminal with Python:** run `python -m http.server 8000` in this folder and open <http://localhost:8000/>.

A few demos need an internet connection: the Google Maps and YouTube embeds (Labs 8, 13, 17, 19) and the external links.

## Technologies

- **HTML5** — semantic elements, forms and constraint validation, tables, multimedia, SVG, Canvas
- **CSS3** — selectors, box model, positioning, Flexbox, Grid (for galleries), media queries, custom properties
- **JavaScript (ES2020+, vanilla)** — DOM, events, timers, Constraint Validation API, `localStorage`, Canvas 2D
- No frameworks, libraries, package managers or build tools

## Conventions

- File and folder names use **kebab-case**; every folder's entry page is `index.html`.
- All links and asset paths are **relative**, so the site works from a local folder and on GitHub Pages.
- Every HTML page declares `lang="en"`, `charset="UTF-8"`, the viewport meta tag, a title and a description.
- Exercise pages share one frame stylesheet (`assets/css/exercise.css`); the solution area keeps near-default styling so each exercise shows what its own code does. Labs 16–19 are *HTML only* and use no CSS, as the lab requires.
- Forms marked `data-demo` show the submitted data on the page instead of sending it to a server.

## Documentation

- [Source audit](docs/source-audit.md) — what was analysed and what was excluded
- [Syllabus-to-practical mapping](docs/syllabus-mapping.md)
- [Question-to-file mapping](docs/question-to-file-mapping.md) — every teacher question and its file
- [Completion report](docs/completion-report.md) — QA results, assumptions and items needing my input
- [GitHub upload & Pages deployment guide](docs/github-upload-guide.md)

## Still to personalise

Search the repository for `[STUDENT NAME]`, `[ROLL NUMBER]`, `[MCA DIVISION]`, `[GITHUB USERNAME]` and `[REPOSITORY NAME]` and replace them. The group project section ([`projects/group-project/`](projects/group-project/)) is a placeholder until the project is assigned.

## Academic integrity

The structure of a classmate's reference repository was reviewed only to understand topic coverage. All code, text, images, audio and video here are original to this portfolio (images are hand-written SVG; media were generated with FFmpeg). Teacher-provided questions are reproduced word for word so each solution can be checked against its question.
