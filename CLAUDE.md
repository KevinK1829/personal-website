# Personal Portfolio — Project Guide

## Stack
- React 18 + TypeScript + Vite + Tailwind CSS
- Deployed on Vercel (auto-deploys on push to `main`)
- Live URL: https://personal-website-three-sand-31.vercel.app

## Project Structure
- `src/config.ts` — central config: social links, resume PDF path, password hash
- `src/components/` — Nav, Hero, About, ProjectsTab, PersonalTab, PasswordGate, Footer, ProjectCard
- `src/App.tsx` — root component; manages `activeTab` state ('projects' | 'personal')
- `public/resume.pdf` — resume file served at `/resume.pdf`

## Key Details
- **Password gate**: The Personal tab is locked behind a SHA-256 password hash stored in `config.ts`. To change the password, generate a new hash: `node -e "const{createHash}=require('crypto');console.log(createHash('sha256').update('YOUR_PASSWORD').digest('hex'))"`
- **Resume**: Drop updated PDF into `/public/resume.pdf` — nav Resume button and hero Resume link both point to `/resume.pdf` via `SITE_CONFIG.resumePdf`
- **Projects**: Defined as a static array in `src/components/ProjectsTab.tsx`
- **Personal tab links**: Defined in `PERSONAL_LINKS` in `src/config.ts`

## Deployment
```bash
npm run build   # builds to /dist
git push        # triggers Vercel auto-deploy
```

## Local Dev
```bash
npm install
npm run dev     # runs at http://localhost:5173
```

## What's Been Done
- Initial site built with hero, about, projects, personal (password-gated) tabs, and footer
- Resume PDF fixed: renamed to `resume.pdf` in `/public` to match config path
- Git initialized, pushed to GitHub, deployed to Vercel
- README.md added
