# rest-thankful-frontend

A website for **Rest & Be Thankful Cafe**, a cliff-top coffee shop on Marine Drive, on the Great Orme in Llandudno, Wales.

> **This is a learning project.** It is built to learn modern web development, from an empty project to a deployable website. It is **not** a live site for the cafe, and the photos in it are placeholders that must never be published (see [Photos](#photos)).

## What it is

The cafe has no website today. This site is designed to help tourists discover the cafe and plan a visit: what it is, where it is, when it is open and how to get in touch.

It is a single page with these sections:

| Section | What it shows |
|---|---|
| Home (hero) | A large welcoming photo, the cafe name and a "Find us" button |
| About us | A short description of the cafe |
| Gallery | A 3 by 3 grid of photos |
| Opening hours | Open every day 10am to 5pm, closed in January |
| Contact | Phone number (tap to call) |
| Find us | Address and a Google Maps link (a small map is planned) |

## Built with

| Purpose | Tool |
|---|---|
| UI | React 19 |
| Language | TypeScript |
| Build tool | Vite |
| Linting | oxlint |
| Unit tests | Vitest + Testing Library |
| UI and accessibility tests | Playwright + axe |
| Fonts (self-hosted) | Fraunces and Inter, via Fontsource |
| Styling | Plain CSS Modules and CSS variables |

The code is organised **by feature** (a "feature-based architecture"), not by file type, so it stays easy to grow and maintain.

## Getting started

You need [Node.js](https://nodejs.org/) installed. The app lives in the **nested folder** `rest-thankful-frontend/`, so run all npm commands from there.

```bash
cd rest-thankful-frontend
npm install
npm run dev
```

Then open the address it prints, usually `http://localhost:5173`. Press `Ctrl + C` to stop the server.

### Commands

Run these from the `rest-thankful-frontend/` app folder.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Type-check and build the site for production |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with oxlint |
| `npm test` | Run the unit tests (Vitest) |
| `npm run test:e2e` | Build the site and run the browser tests (Playwright), at desktop and phone sizes |

The first time you run the browser tests, install the test browser once:

```bash
npx playwright install chromium
```

The browser tests include an automatic accessibility scan (WCAG 2.2 AA). Before calling a change done, lint, build and both sets of tests should pass.

## Project structure

```
rest-thankful-frontend/             (repo root)
├── README.md, PRD.md, ARCHITECTURE.md, DESIGN.md, FACT.md, CLAUDE.md
├── image/                          Placeholder photos (git-ignored)
└── rest-thankful-frontend/         The app
    ├── e2e/                        Playwright browser tests
    └── src/
        ├── app/                    Page frame, global styles, menu
        ├── features/               One folder per feature
        │   ├── home/  about/  gallery/
        │   └── opening-hours/  location/  contact/
        └── shared/                 Reusable parts (Section, Card, ExternalLink...)
```

Each feature owns its components, data, tests and styles, and other code imports it only through its `index.ts`. The full rules are in [ARCHITECTURE.md](ARCHITECTURE.md).

## Documentation

| File | What is in it |
|---|---|
| [PRD.md](PRD.md) | What the site is for, its features, and the accessibility, performance and security requirements |
| [ARCHITECTURE.md](ARCHITECTURE.md) | How the code is organised and the rules to follow |
| [DESIGN.md](DESIGN.md) | The look and feel: colours, fonts, layout, animation, and accessibility rules that override design |
| [FACT.md](FACT.md) | The confirmed facts about the cafe (name, hours, address, phone) |
| [CLAUDE.md](CLAUDE.md) | Working rules for Claude Code, the AI coding assistant used on this project |

## Goals and principles

- **Accessibility first:** targeting WCAG 2.2 Level AA, with keyboard support, good contrast, alt text on every image and respect for reduced-motion settings. Where design and accessibility conflict, accessibility wins.
- **Security first:** no secrets in the code, minimal dependencies, safe external links, and no forms or user input for now.
- **Mobile first:** designed for small screens first, then larger ones.
- **Light and fast:** a static site with a small code bundle, self-hosted fonts and lazy-loaded images. Flood and abuse protection (rate limiting, caching) has to come from the hosting or CDN when the site is deployed, because a static frontend cannot do it alone.
- **One colour scheme:** light only, with no dark mode.

## Photos

The photos (the hero, About and Gallery images) are **placeholders copied from Google** and are only for learning. They are kept out of git on purpose (see `.gitignore`) and must **not** be published or deployed. Before a real launch they must be replaced with photos the cafe owner provides or has given permission to use.

Because they are not in the repo, a fresh clone still builds and passes its tests, but shows a plain colour block instead of the hero photo, no About photo, and "Photos coming soon." in the gallery. To see photos locally, add them to each feature's `assets/` folder, as described in [ARCHITECTURE.md](ARCHITECTURE.md).

## Status

- Built: all sections above, with unit tests and browser tests.
- Still to do:
  - A small map beside "Find us"
  - The cafe's own About wording and real photos
  - An email address, once the cafe has one
  - Choosing hosting (HTTPS, security headers and rate limiting) and deploying
