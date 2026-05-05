# Delivery Rider Checklist

A mobile-friendly daily checklist app for delivery riders, built with TanStack Start and deployed on Netlify.

## Features

- Sectioned checklist covering the full delivery workday (Start of Day through End of Day)
- Visual priority indicators: urgent sections (🔥) in red, normal sections (📌) in blue
- Progress tracker with a percentage bar
- Check state persisted to `localStorage` so progress survives page refreshes
- One-tap reset to start a fresh shift

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (file-based routing) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev        # starts dev server at http://localhost:3000
```

### Build for production

```bash
npm run build
```
