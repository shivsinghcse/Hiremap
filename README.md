# Hiremap

Get your next job in few clicks.

Hiremap is a job search platform built with React, Vite, and Tailwind CSS.

## Tech stack

- React
- Vite
- Tailwind CSS v4
- Inter (via Fontsource)

## Getting started

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  assets/      images and static files
  App.jsx      root component
  main.jsx     app entry point
  index.css    Tailwind import and theme tokens
public/        favicon and public files
```

## Theming

Colors are defined as CSS variables in `src/index.css` and mapped to Tailwind classes such as `bg-primary` and `text-muted`.