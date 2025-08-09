# XCountriesSearch

A simple React app that fetches and displays countries with flags and supports live search.

## Tech
- React 18 + Vite
- Vanilla CSS

## Scripts
- `npm run dev` – start dev server on port 3000
- `npm run build` – build to `dist`
- `npm run preview` – preview production build on port 4173

## Requirements implemented
- Fetches countries on initial render from the given API
- Displays flag `<img>` and country name per card `className="countryCard"`
- Search input filters case-insensitively and resets on clear
- Handles API errors by logging to console

## Deploy (Vercel)
Vercel will detect Vite. This repo includes `vercel.json`:
- build: `npm run build`
- output: `dist`

You can deploy via Vercel CLI (`npx vercel --prod`) or connect the GitHub repo in Vercel Dashboard.


