# Hiremap

Get your next job in a few clicks.

**Live:** https://hiremapapp.vercel.app/

Hiremap helps you explore 5,000+ top companies, save the ones you like, and track every application from Applied to Offer, all in one place.

Built with React, Vite, Tailwind CSS and Supabase.

## Features

- **Explore companies** — browse and search 5,000+ companies with lazy loading and shimmer placeholders while data loads
- **Company details** — a dedicated page for every company
- **Favourites** — save companies you like and find them again on your Favourites page
- **Application Tracker** — add, edit and delete applications, change status straight from the table, filter by status, search by company or role, sort, and paginate
- **Tracker stats** — total applications, interviews, offers and response rate at a glance
- **Export to CSV** — download all your applications in one click
- **Careers page** — openings at Hiremap, when we are hiring
- **Auth** — sign up and log in with Supabase Auth, your data stays linked to your account
- **Light and dark theme** — design tokens defined as CSS variables
- **Responsive** — works on phone, tablet and desktop

## Tech stack

| Package | Version | Used for |
| --- | --- | --- |
| React | 19 | UI |
| Vite | 8 | Dev server and build |
| React Router | 8 | Routing |
| Tailwind CSS | 4 | Styling, through the Vite plugin |
| Supabase JS | 2 | Auth and database |
| Lucide React | 1 | Icons |
| Remix Icon | 4 | Icons |
| React Hot Toast | 2 | Notifications |
| Inter Variable | 5 | Font, through Fontsource |

## Getting started

Requirements: Node.js 20 or later, and a Supabase project.

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173.

### Environment variables

Create a `.env` file in the project root:

```bash
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Both values are in your Supabase dashboard under **Project Settings → API**.

`.env` is listed in `.gitignore`. Never commit it.

### Database setup

The SQL for both tables is saved in the `supabase/` folder:

| File | Table | What it stores |
| --- | --- | --- |
| `supabase/favourites.sql` | `favourites` | Companies a user has saved |
| `supabase/applications.sql` | `applications` | Job applications a user is tracking |

Run them in the Supabase SQL Editor on a fresh project. Both tables have Row Level Security enabled, so a user can only read and change their own rows.

Company data comes from the [YC OSS API](https://yc-oss.github.io/api/companies/all.json), so there is no companies table to set up.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  assets/        images and static files
  components/    reusable UI: cards, drawer, modal, shimmers, stats
  lib/           Supabase client
  pages/         Companies, Company Details, Favourites,
                 Application Tracker, Careers, About, Features
  App.jsx        routes and root component
  main.jsx       app entry point
  index.css      Tailwind import and theme tokens
supabase/        SQL for the favourites and applications tables
public/          favicon and public files
```

## Theming

Colors are defined as CSS variables in `src/index.css`, with separate values for light and dark, and mapped to Tailwind classes such as `bg-surface`, `text-muted`, `bg-info` and `border-border`.

Use the token classes instead of raw colors like `bg-white` or `text-gray-600`, otherwise the component will look wrong in one of the themes.

## Branch workflow

- `main` is production and only changes through pull requests from `dev`.
- `dev` is the integration branch where finished work is combined.
- `feature/*`, `fix/*`, `docs/*` and `chore/*` branches hold the work and are merged into `dev` through pull requests.

Commit messages follow Conventional Commits, for example `feat: add application tracker` or `fix: correct navbar spacing`.