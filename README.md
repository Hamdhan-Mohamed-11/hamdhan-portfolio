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

Push to GitHub and import the repo in Vercel or Netlify. Build command `npm run build`, output folder `dist`.

## LinkedIn

See `linkedin/LINKEDIN.md` for the banner, headline, About text and post drafts.
