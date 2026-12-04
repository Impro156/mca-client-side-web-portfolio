# Lab Session 2 — Handling Images & Tables

Source: *Lab Session 2_Img&Table.docx* (Subject: Client-Side Web Technologies).
Every table structure from the sheet is implemented with `caption`, `thead`, `tbody`, `th` + `scope`, and wrapped in a scrollable region so it stays readable on phones.

| # | Question (original wording) | File |
|---|---|---|
| Ex 1 | Create following table structure using HTML: Roll No., Name, Course, Semester, Division (students 101–104). | [`ex01-student-details-table.html`](ex01-student-details-table.html) |
| Ex 2 | Create following table structure using HTML: ‘MCA II’ merged down the first column, with Sem III and Sem IV subjects. | [`ex02-semester-subjects-table.html`](ex02-semester-subjects-table.html) |
| Ex 3 | Create following table structure using HTML: Department, Student ID, Student Name, Semester — with Department and Semester cells merged vertically as shown. | [`ex03-department-semester-merged.html`](ex03-department-semester-merged.html) |
| Ex 4 | Create following table structure using HTML: the supplied 4-row layout grid that mixes merged rows (rowspan) and merged columns (colspan). | [`ex04-layout-grid-spans.html`](ex04-layout-grid-spans.html) |
| Ex 5 | Create Class Time Table. | [`ex05-class-timetable.html`](ex05-class-timetable.html) |
| Ex 6 | Create a table representing students grouped according to departments. | [`ex06-students-grouped-by-department.html`](ex06-students-grouped-by-department.html) |
| Ex 7 | Create following table structure using HTML: Student Details (Roll No., Name), Semester I (Theory, Practical) and Semester II (Theory, Practical). | [`ex07-student-marks-table.html`](ex07-student-marks-table.html) |
| Ex 8 | Table with Hyperlinks wherever ‘Visit’ is mentioned. | [`ex08-resource-links-table.html`](ex08-resource-links-table.html) |
| Ex 9 | Create following table structure using HTML: Patient ID, Patient Name, Age, Gender, Doctor, Room No., Status — with the Doctor cell merged for patients under the same doctor. | [`ex09-hospital-patient-table.html`](ex09-hospital-patient-table.html) |
| Ex 10 | Nested Tables: reproduce the supplied diagram (outer 4-column table with “Row 2: Nested Table 1” and “Row 3: Nested Table 2”). | [`ex10-nested-table-1.html`](ex10-nested-table-1.html) |
| Ex 11 | Nested table: reproduce the supplied diagram (3-column outer table whose centre cell holds a 3 × 4 inner table). | [`ex11-nested-table-2.html`](ex11-nested-table-2.html) |
| Ex 12 | Nested table: reproduce the supplied diagram (Table 1 with a merged left cell and an inner, blue-bordered 2 × 2 Table 2). | [`ex12-nested-table-3.html`](ex12-nested-table-3.html) |

### Notes on interpretation
- **Exercise 4:** the sheet contains an empty 4-row layout table with merged cells; it is reproduced on an 8-column grid with letters added so the spans are visible.
- **Exercise 5:** the sheet asks to "Create Class Time Table" without data, so the MCA Semester I courses from the official structure are used.
- **Exercise 9:** in the Word file, *Patient Name* and *Age* used column spans only for spacing; the HTML keeps one column each so headers align, and keeps the Doctor merges (3 + 2 + 1) exactly.
- **Exercises 10–12:** the three nested-table diagrams are rebuilt in HTML; the diagrams themselves are not republished.
