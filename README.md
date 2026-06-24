# Kevin Kirby — Personal Portfolio

Personal portfolio site built with React, TypeScript, Vite, and Tailwind CSS. Live at [personal-website-three-sand-31.vercel.app](https://personal-website-three-sand-31.vercel.app).

## Stack

- **React 18** + **TypeScript**
- **Vite** — build tool & dev server
- **Tailwind CSS** — styling
- **Vercel** — hosting & deployment

## Features

- Hero section with animated fade-in transitions
- About section
- Projects tab showcasing Residence Apex, Finance Tracker, and Fitness Tracker
- Password-gated Personal tab for private dashboards
- Resume PDF download via nav button
- Fully responsive

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output goes to `/dist`.

## Configuration

Edit `src/config.ts` to update links and settings:

```ts
export const SITE_CONFIG = {
  github: '...',
  email: '...',
  linkedin: '...',
  resumePdf: '/resume.pdf',
};
```

Drop your resume PDF into `/public/resume.pdf` to update the resume download.

## Deployment

Deployed on Vercel. Any push to `main` triggers an automatic redeploy.
