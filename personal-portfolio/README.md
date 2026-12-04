# Gaurav Waghmode Portfolio

A responsive, static portfolio for Gaurav Bheemrao Waghmode. It uses semantic HTML, CSS and small vanilla JavaScript modules, so it needs no build step or backend and can be hosted on Vercel, GitHub Pages or any static host.

## Run locally

Open `index.html` in a browser, or serve the directory with any static file server, for example:

```sh
npx serve .
```

## Update content

Edit `content.js` to change the name, contact information, projects, skills or education. Project cards with no verified repository/demo URL intentionally show project details only. Add a real URL in the data and implement a corresponding link when one is available.

Edit `index.html` for section copy and `styles.css` for the design system. Replace `assets/Gaurav_Waghmode_Resume.docx` when publishing an updated resume. The source resume is provided as DOCX because PDF conversion was unavailable in this environment. Contact links are populated from `content.js`; the footer year updates automatically.

## Structure

- `index.html` — page structure and SEO metadata
- `styles.css` — responsive visual system, motion and reduced-motion behavior
- `script.js` — data rendering, menu, project details, copy-email and active navigation
- `content.js` — central editable portfolio data
- `assets/` — favicon and downloadable resume (DOCX)

## Deploy

Deploy this folder as a static site. Vercel's framework preset can be **Other** with no build command and the output directory set to `.`. Connect the repository's main branch for automatic production deployments. No environment variables are needed.
