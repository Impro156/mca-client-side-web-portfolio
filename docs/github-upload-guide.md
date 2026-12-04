# Uploading to GitHub and Publishing with GitHub Pages

## Before you upload
1. Replace the placeholders. In VS Code press `Ctrl+Shift+H` (Replace in Files) and replace:
   - `[STUDENT NAME]`, `[ROLL NUMBER]`, `[MCA DIVISION]`, `[GITHUB USERNAME]`, `[REPOSITORY NAME]`
2. Open `index.html` with Live Server and click through a few pages to check everything works.

## Option A — GitHub website (no Git installation needed)
1. Sign in at <https://github.com> → **New repository**.
2. Name it, for example, `client-side-web-portfolio`. Keep it **Public** (required for free GitHub Pages). Do **not** add a README (this repository already has one). Click **Create repository**.
3. On the empty repository page click **uploading an existing file**.
4. Open the unzipped `mca-client-side-web-portfolio` folder, select **everything inside it** (including the `.gitignore`, `.nojekyll` and `.vscode` items — enable "show hidden files" if needed) and drag it into the browser. GitHub keeps the folder structure.
   - The web uploader accepts up to 100 files per batch. If it refuses, upload the top-level folders in several batches (e.g. `assets` + `pages` + root files, then `lab-sessions`, then `assignments`, then `units` + `projects` + `docs`).
5. Write a commit message such as `Add Client-Side Web Development e-portfolio` → **Commit changes**.

## Option B — Git command line
```bash
cd mca-client-side-web-portfolio
git init
git add .
git commit -m "Add Client-Side Web Development e-portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/client-side-web-portfolio.git
git push -u origin main
```

## Option C — VS Code
1. Open the folder in VS Code → **Source Control** (`Ctrl+Shift+G`) → **Publish to GitHub**.
2. Choose **public repository** and confirm.

## Turn on GitHub Pages
1. In the repository go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Choose branch **main** and folder **/ (root)** → **Save**.
4. Wait 1–2 minutes. The site appears at `https://<your-username>.github.io/client-side-web-portfolio/`.
5. Put that link in `README.md` (the "Live site" line) and in the repository's **About** box.

## Why it works on GitHub Pages
- Every link and asset path is relative, so the site works inside the `/<repository-name>/` sub-path.
- File names are lowercase kebab-case, which matters because GitHub Pages is case-sensitive.
- `.nojekyll` tells GitHub Pages to serve files as they are, with no Jekyll processing.
- There is no build step, server code or dependency.

## Updating later
Edit files locally, then upload again (Option A: **Add file → Upload files**) or run:
```bash
git add .
git commit -m "Describe the change"
git push
```
