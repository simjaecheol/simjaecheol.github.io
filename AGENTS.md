# Agent Guidelines for simjaecheol.github.io

Interactive personal portfolio built with **React 19 + TypeScript + Vite + Tailwind CSS + Framer Motion**, deployed to GitHub Pages (`gh-pages` branch).

## Essential Commands

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Type-check and build production bundle
npm run build

# Format source files
npm run format
```

## Key Files

- `src/data/portfolio.ts` — Single source of truth for all bilingual (EN/KO) profile, 2026 global rollout, career timeline, projects, research, news, skills, and certifications data
- `src/components/` — Modular interactive UI sections (`Navbar`, `HeroSection`, `ExperienceTimeline`, `ProjectsSection`, `ResearchAndCredentials`, `PortfolioAssistant`)
- `public/` — Static assets (`prof_pic_color.png`, `Jaecheol_Sim_CV.pdf`, `.nojekyll`)
- `.github/workflows/deploy.yml` — Automated Vite build and deployment to `gh-pages`
