# Riziki Ngama Dieuvainqueur — Portfolio

A responsive React + TypeScript portfolio built with Vite and custom CSS.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open a terminal in it.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown by Vite.

## Customize before publishing
- In `src/App.tsx`, update the email address and replace the generic GitHub/LinkedIn links with your profile URLs.
- Add verified repository/demo links to the project cards (`link` values are currently empty).
- Add a CV PDF to `public/` and link it from the page if desired.
- Review project statuses and descriptions so they accurately reflect what is public and complete.
- Add a professional photo if you want one; the current hero uses a CSS illustration.

## Build
Run `npm run build`. The production site is generated in `dist/`.

## Deploy
Import the project into GitHub and connect the repository to Vercel. Vercel will detect Vite; use `npm run build` as the build command and `dist` as the output directory.
