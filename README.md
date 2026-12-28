# Hamdhan Mohamed Ameen: portfolio and CV

A personal portfolio site built with React, Vite, Tailwind CSS and Motion. The layout idea comes from the MIT-licensed [judygab/web-dev-projects personal-portfolio](https://github.com/judygab/web-dev-projects/tree/main/personal-portfolio).

## Run

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run cv:pdf     # rebuilds and saves public/Hamdhan-Mohamed-Ameen-CV.pdf
```

## Edit content

All text lives in `src/data/profile.ts`: profile, experience, projects, skills and education. The site and the CV (`/cv.html`) both read from it.

To add a project, copy one entry in `projects`, change the fields, and pick a `tint` (steel, moss, clay, ink, sky or plum). Set `cv: true` to also list it on the CV. Then run `npm run cv:pdf` to refresh the PDF.

## Deploy

Live at https://hamdhan-portfolio-phi.vercel.app. Vercel redeploys on every push to `main` (build `npm run build`, output `dist`).

## LinkedIn

See `linkedin/LINKEDIN.md` for the banner, headline, About text and post drafts.

## Project previews and themes

Screenshots for the project cards live in `public/img/projects/` (WebP, 960 px wide, top of the page down to about 2,400 px). A card scrolls through its screenshot on hover, and the project popup shows it in a scrollable frame. Add a `preview` entry to a project in `profile.ts` to use one.

Light and dark themes follow the visitor's system setting until they pick one with the sun/moon button. The colour tokens for both are at the top of `src/index.css`.
