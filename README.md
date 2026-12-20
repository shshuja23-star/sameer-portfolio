# Sameer Saleem — Portfolio (code version)

Public / coding-editor version of Sameer Saleem's portfolio. There is **no Edit button and no admin panel** in this project — it is a normal website you open in VS Code and run yourself.

Built with **Vite + React + TypeScript**. Plain CSS in `src/styles.css`. All content (profile, channels, top reels, services, skills, experience) lives in `src/data.ts` — edit that one file to change text, links, or reels.

## Run it locally

Open this folder in VS Code, open a terminal (Terminal → New Terminal), then:

```bash
npm install
npm run dev
```

Then open in your browser:

```
http://localhost:5173
```

(If port 5173 is busy, Vite will use 5174 or the next free port and print the exact URL in the terminal.)

Stop the server with `Ctrl + C`.

## Build for deploy (public website)

```bash
npm run build
```

This creates a `dist/` folder. Upload / deploy that `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, or your own server). To preview the production build locally:

```bash
npm run preview
```

## Project structure

```
sameer-saleem-portfolio/
├── index.html              # page title + fonts (Archivo / Manrope)
├── package.json            # scripts: dev / build / preview
├── vite.config.ts          # dev server port 5173
├── public/
│   ├── sameer-photo.jpg    # Sameer's photo
│   └── Sameer_Saleem_CV.pdf  # CV downloaded by the Download CV button
└── src/
    ├── main.tsx            # app entry
    ├── App.tsx             # all sections/components
    ├── data.ts             # ALL portfolio content — edit here
    └── styles.css          # all styling (desktop + responsive separate)
```

## Notes

- **Download CV** downloads `public/Sameer_Saleem_CV.pdf`. Replace that file to update the CV (keep the same filename, or change the link in `src/App.tsx`).
- Replace `public/sameer-photo.jpg` to change the photo.
- Desktop Top Reels: 2 reels in the first line, 2 in the second, 2 in the third, tall proper reel height. Tablet/mobile uses its own separate responsive layout in `src/styles.css`.

## 3D animation
Premium CSS-3D effects (no extra library): hero photo tilt with glare and floating chips, animated gold rings/orbs, gentle card tilt on hover, scroll reveal. Respects `prefers-reduced-motion`; touch devices get gentle float only.
