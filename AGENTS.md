# AGENTS.md

This document provides an overview of the project for AI agents and developers.

## Project Overview

A mobile-friendly daily checklist app for delivery riders. Built with TanStack Start and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (file-based routing) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  components/
    ChecklistApp.tsx       # Main checklist component (sections, progress, reset)
    SurveyForm.tsx         # Legacy survey form (unused by routes)
    ui/
      button.tsx           # Minimal Tailwind Button wrapper
      card.tsx             # Minimal Tailwind Card + CardContent wrappers
      checkbox.tsx         # Minimal Tailwind Checkbox wrapper
  routes/
    __root.tsx             # HTML shell, HeadContent, Scripts
    index.tsx              # Root route "/" — renders ChecklistApp
  router.tsx               # TanStack Router setup
  styles.css               # Tailwind import + base styles
public/
  form-survey.html         # Legacy Netlify Forms detection file (unused)
```

## Key Concepts

### State Persistence
Checklist progress is stored in `localStorage` under the key `rider-checklist-v1`. No server-side persistence — this is a fully client-side app.

### UI Components
`src/components/ui/` contains minimal Tailwind-based wrappers (Button, Card, Checkbox). There is **no Radix UI or shadcn/ui** installed. Keep these simple; add Radix UI only if interactive accessibility primitives are needed.

### Routing
File-based routing via TanStack Router. Only a single route (`/`) exists. Add new routes as files under `src/routes/`.

## Coding Conventions

- **TypeScript strict mode** — no implicit `any`
- **Import alias** — `@/` maps to `src/`
- **Styling** — Tailwind utility classes only; no CSS modules
- **Components** — PascalCase filenames; functional components with typed props
- **No comments** unless the WHY is non-obvious

## Non-obvious Decisions

- UI primitives were hand-rolled instead of installing a component library because the project has no Radix UI dependency. The wrappers accept standard HTML element props so they are easy to extend later.
- The checklist data (`sections` array) lives directly in `ChecklistApp.tsx`. Move it to a separate `data/` file if it grows significantly.
