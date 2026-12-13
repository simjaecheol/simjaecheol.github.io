# Jae-cheol Sim — Interactive Portfolio

Personal interactive portfolio website hosted on GitHub Pages at [simjaecheol.github.io](https://simjaecheol.github.io/).

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Highlights

- **Bilingual (EN / KO) & Dark/Light Theme** toggle
- **Interactive Career Timeline**: Domain filters, expandable engineering cards, and 2026 global rollout coverage (KR, UK, US, CA) across 8+ years at Samsung Electronics (AX Development Group → Samsung Research → Global AI Center → Robot Center)
- **Projects, Research & Credentials**: Interactive project deep-dive modal, one-click BibTeX copy, skill matrix, and recent milestones
- **Interactive Portfolio AI Assistant**: Floating grounded Q&A widget in EN & KO

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Pushing to `main` automatically builds and deploys `dist/` to the `gh-pages` branch via GitHub Actions (`.github/workflows/deploy.yml`).
