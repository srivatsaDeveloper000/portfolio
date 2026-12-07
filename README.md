# Srivatsa C S — Portfolio

Personal portfolio built with React 19, TypeScript and Vite, following the team's
React.js Folder Structure Standard.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Edit the content

All text lives in `src/constants/content.ts` (profile, experience, products, skills,
education and contact links). Change it there; the components only render it.
Section links in the header come from `src/constants/navigation.ts`.

## Structure

```
src/
├── components/
│   ├── common/        # ComponentTree, ProductArt, GlowCursor, Marquee, Reveal, CountUp, SectionHeading, Tag
│   └── layouts/       # Header, Footer, MainLayout
├── constants/         # content.ts, navigation.ts
├── pages/
│   ├── home/          # HomePage + sections/ (Hero, About, Experience, Work, Skills, Contact)
│   └── error/         # 404 page
├── routes/            # AppRoutes.tsx
├── seo/               # Seo.tsx (react-helmet-async)
├── styles/            # global.scss, sass/_variables.scss
├── types/             # index.ts
├── App.tsx
└── main.tsx
```

`api/`, `store/` and `logs/` are left out because a static portfolio does not need them.

## Deploy

Any static host works (Vercel, Netlify, GitHub Pages, Nginx). The app uses
`BrowserRouter`, so configure the host to serve `index.html` for unknown paths.
