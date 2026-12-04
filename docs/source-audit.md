# Source Audit

## 1. Documents analysed

| Document | Used for | Notes |
|---|---|---|
| MCA Structure and Sem I Syllabus.pdf | Primary curriculum reference | Course 105 is on pages 42–44: objectives, CO1–CO4, Units 1–4, practical lists, references. Units 1–3 are covered here. |
| Lab Session1_Lab Setup & Environment Configuration.docx | Lab Session 1 | Objectives, software list, 8 VS Code extensions, table of 19 practical assignments. |
| Lab Session 2_Img&Table.docx | Lab Session 2 | 8 tables (student details, MCA II semesters, departments ×2, layout grid, marks, resources, patients), "Create Class Time Table", and 3 nested-table diagrams. |
| HTML Assignment 3.docx | Assignment 3 | 50 form questions: 20 Basic, 20 Intermediate, 10 Advanced. |
| HTML Assignment 4.docx | Assignment 4 | 50 HTML5 questions: 20 Basic, 20 Intermediate, 10 Advanced. |
| Lab assignments on Java Script Basics.docx | JavaScript Basics | 22 programming questions. |
| Journal Java Program List.docx | **Excluded** | Belongs to *Lab on OOP using Java* (course 104), a different subject. |

## 2. Reference repository (WebTech-Practical-2026-27-main.zip)

Analysed recursively (about 95 source files outside `node_modules`). Used **only** to understand which topics classmates practised and how work was grouped.

| Area in reference repo | Observation | How this portfolio differs |
|---|---|---|
| Root HTML files (`first.html`, `Hyperlink.html`, `Image tag.html`, `List tag.html`…) | Short topic demos with mixed naming and spaces in file names | Kebab-case names, one page per lab task, original content |
| `Table-13_8/` (table1–11, time-table) | Table practice | Lab Session 2 rebuilt from the teacher's sheet with semantic markup |
| `Assignment_3/` and `Assignment_4/` (`basic.html`, `intermediate.html`, `advanced.html`) | All answers of a level combined on one page | 100 separate pages, one per question, with the question text shown |
| `Assignment_5/` | JavaScript questions 1–11 only, several combined in one file | All 22 JavaScript questions, one page and one script each |
| `CSS/` (inline, internal, external, selectors, background) | Basic CSS demos | 14 CSS practicals covering the whole Unit 2 syllabus |
| `Multimedia/`, `08_10_26/` | Copyrighted MP3s and photos | Only original SVG art and FFmpeg-generated media |
| `New folder/Ecom`, `JS/Projects` | Small e-commerce and menu demos | New HTML-only catalogue (Lab 18) and different JS apps |
| `API/Database/` | React + Vite + Supabase project with a **`.env` file and `node_modules`** | **Excluded entirely** (Unit 4 / backend scope). No secrets, keys or dependencies were copied. |

Visual identity of the reference (yellow/orange/cyan backgrounds, Arial, inline styles) was not reused. This portfolio uses its own "lab notebook" design: warm paper background, ink text, monospace labels and one accent colour per unit.

## 3. Excluded on purpose

- Java/OOP journal programs (different course)
- React.js / Vite / Supabase work (Unit 4 and backend — outside this version)
- `node_modules/`, `package-lock.json`, `.env`, API keys, tokens, passwords, caches
- Third-party images, audio and video (copyright); the three nested-table reference diagrams from the lab sheet are described rather than republished

## 4. Coverage gaps found and filled

| Gap | Filled by |
|---|---|
| No CSS assignment supplied, but Unit 2 is a full unit | 14 syllabus-based CSS practicals (labelled as such) |
| Unit 3 practicals "To-do List", "Dynamic Content", "Form Validation Techniques", "Event-driven apps" not covered by the 22 questions | 9 syllabus-based Unit 3 practicals |
| Unit 1 theory (HTTP, rendering, security) and "Browser Developer Tools" practical | Web fundamentals notes page and DevTools practical |
