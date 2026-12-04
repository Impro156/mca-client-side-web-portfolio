# Completion Report

Generated: 19 November 2026 · Scope: Units 1–3 of Course 105 (Client-Side Web Development)

## 1. What is complete

| Source | Required | Implemented | Notes |
|---|---:|---:|---|
| Lab Session 1 — practical assignments | 19 | 19 | Lab 1 includes setup guide + first project folder; Labs 16–19 are HTML-only multi-page sites (Lab 17: 4 pages, Lab 18: 2, Lab 19: 6) |
| Lab Session 2 — tables | 12 | 12 | 8 supplied tables, timetable, 3 nested-table diagrams |
| HTML Assignment 3 — Forms | 50 (20 B / 20 I / 10 A) | 50 | One page per question; 11 helper scripts in `js/` |
| HTML Assignment 4 — HTML5 | 50 (20 B / 20 I / 10 A) | 50 | All SVG/Canvas questions draw live; 10 canvas/date scripts in `js/` |
| JavaScript Basics lab assignments | 22 | 22 | Q16 uses two pages as required |
| Unit 1 syllabus-based | — | 2 | Web fundamentals notes; Browser DevTools practical |
| Unit 2 syllabus-based (CSS) | — | 14 | Each with `index.html` + `style.css`; P14 adds before/after pages |
| Unit 3 syllabus-based (JS) | — | 9 | Includes to-do list app and event-driven quiz |
| **Total exercise pages** | | **178** | (+1 second page for JS Q16) |

All 22 JavaScript questions, all 50 Assignment 3 questions and all 50 Assignment 4 questions are accounted for in [question-to-file-mapping.md](question-to-file-mapping.md). The question text on every page is copied from the teacher's document.

## 2. Quality assurance performed

| Check | Method | Result |
|---|---|---|
| Internal links, images, scripts, stylesheets, media, iframes, CSS `url()` | Script parsed all 207 HTML files and 18 CSS files; 2,412 relative references resolved on disk, including `#fragment` targets | **0 broken** |
| Required metadata (`lang`, `charset`, viewport, `<title>`, description) | Same script, every HTML file | **0 missing** |
| Duplicate `id`s and unbalanced tags | Same script | **0** |
| File/folder naming | kebab-case check on every path | **0 violations** |
| Browser console | Every page loaded in headless Chrome over HTTP | See §2.1 |
| JavaScript behaviour | Automated interaction tests in Chromium: JS Q4, Q5–Q9, Q13, Q14, Q16–Q22; A3 B13, I9, I13, I16, I17, A3, A6, A7, A8; A4 canvas I15, I17, A6, A10; Unit 3 P1, P3, P4, P5, P7, P8, P9 | All produced the expected output (e.g. 25 primes, 20! = 2432902008176640000, Fibonacci 0…34, max-10 limit enforced, red background + alert on invalid input, to-do list persists across reload and shows typed HTML as plain text, quiz scores 6/6) |
| Form validation | `required`, `pattern`, `min/max`, custom validity checked via `requestSubmit()` | Invalid forms are blocked; valid ones print their data |
| Responsive layout | 9 representative pages rendered at 375 px | No page-level horizontal scrolling; wide tables scroll inside their own box |
| External embeds | YouTube ID verified (`UB1O30fR-EE` → "HTML Crash Course For Absolute Beginners", Traversy Media) | OK (needs internet) |

### 2.1 Console scan

All 207 HTML pages were loaded one by one in headless Google Chrome over a local HTTP server.

- **JavaScript errors / uncaught exceptions: 0**
- **Failed local resource loads: 0**
- **Informational messages: 6 pages** — Chrome's autofill hints (`[DOM] Password forms should have (optionally hidden) username fields…` / `Input elements should have autocomplete attributes`) on A3 Basic Q2, Intermediate Q13, Advanced Q1, Advanced Q2, and Lab 9. These are suggestions, not errors; the password-only forms are left exactly as the questions require.
- Third-party frames (Google Maps, YouTube, example.com) were excluded from the scan because their messages are outside this repository's control.

## 3. Assumptions and interpretation decisions

1. **Lab Session 2, "Create Class Time Table"** — no data was supplied, so the official MCA Semester I courses (101–109) are used.
2. **Lab Session 2, empty layout table** — reproduced exactly on an 8-column grid; letters A–N were added so merged areas are visible.
3. **Lab Session 2, patient table** — the Word file widened *Patient Name*/*Age* with column spans for spacing; HTML keeps one column each so headings align, and keeps the Doctor merges (3 + 2 + 1).
4. **Lab Session 2, department table** — both versions on the sheet are implemented (merged Semester cells and plain).
5. **Nested-table diagrams** — rebuilt in HTML; the original diagrams (one carries a third-party logo) are not republished.
6. **Assignment 3** — forms cannot submit to a server on GitHub Pages, so a shared script prints the submitted data after HTML5 validation passes.
7. **Assignment 4 B9 ("today's date")** — a two-line script fills `<time>` with the real current date.
8. **JS Q21** — replaces lowercase `m` only, exactly as worded.
9. **JS Q22** — "change the background colour to red" is applied to the page background and to the text box.
10. **Labs 16–19** — "HTML only" is honoured: no CSS; obsolete presentational attributes were avoided.
11. **Unit 2 and Unit 3 extras** — clearly labelled *syllabus-based*; no teacher CSS assignment was supplied, and none was invented.
12. **Media** — audio/video were generated (FFmpeg) and images are hand-written SVG to avoid copyright problems.
13. **Animations** (A4 A8 bouncing ball, A10 dashboard) start paused or show the final frame when the user has *reduce motion* switched on.

## 4. Requires student input

| Item | Where |
|---|---|
| `[STUDENT NAME]`, `[ROLL NUMBER]`, `[MCA DIVISION]` | Home page, footer of hub pages, README, Lab 7 fee receipt, Lab 15 meta author, Lab 16 portfolio, Assignment 4 B1/B10/B16, Unit 2 P13 |
| `[GITHUB USERNAME]`, `[REPOSITORY NAME]`, live URL | README, home page |
| About-me text and personal reflections | `index.html`, `pages/learning-outcomes.html` |
| Lab 16 personal details (education, graduation college, scores) | `lab-sessions/lab-session-01-environment-and-html/lab-16-portfolio-html-only/index.html` |
| Group project details | `projects/group-project/` (README + index) — **not started; placeholder only** |
| Assignments 1 and 2, any CSS assignment, Unit 4 (React) | Not supplied / out of scope for this version |

## 5. Known limitations

- Google Maps, YouTube and `example.com` iframes need an internet connection; some sites refuse to be framed by design.
- Sample data (marks, fees, products, prices, companies, addresses) is illustrative and fictional.
- The reference repository was used only to understand coverage; no code was copied.
