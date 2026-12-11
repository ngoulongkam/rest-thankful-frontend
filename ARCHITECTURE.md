# ARCHITECTURE.md

How the code in **rest-thankful-frontend** is organised, and the rules every new piece of code should follow.

Read this together with `CLAUDE.md` (working rules) and `PRD.md` (what we are building).

> **Status:** the project follows this structure. All six features exist: `home` (hero), `about`, `gallery`, `opening-hours`, `location` and `contact`. They are shown as sections of **one page**, put together in `src/app/App.tsx`.
>
> **Photos:** the photos are placeholders copied from Google, kept in each feature's `assets/` folder (`home/assets/hero.webp`, `about/assets/about.webp`, `gallery/assets/gallery-02.webp` to `gallery-10.webp`, 9 photos). The pattern `rest-thankful-frontend/src/features/*/assets/` is in the root `.gitignore`, so they are never published (see `PRD.md`, section 3.4). A fresh clone will not have them, but the build and tests still work: the hero shows a plain colour block (`src/features/home/placeholder-hero.svg`, which is committed), the About section drops its photo, and the gallery shows "Photos coming soon." Each feature finds its photos with `import.meta.glob`, which returns nothing when a file is missing.
>
> **Shared building blocks added:** `Section` (labelled section with an `<h2>` and link id), `Card`, `ExternalLink`, `Wordmark`, and `config/cafe.ts` (the facts from `FACT.md`).

## 1. The big idea: Feature-Based architecture

There are two common ways to organise a React project.

**By file type (the beginner default):** all components together, all hooks together, and so on.
```
src/components/   Gallery.tsx  OpeningHours.tsx  ContactCard.tsx
src/hooks/        useGallery.ts  useOpeningHours.ts
src/styles/       ...
```
This gets messy as the site grows. To change "opening hours" you hunt through many folders.

**By feature (what we use):** everything for one part of the site lives in one folder.
```
src/features/opening-hours/   component, hook, types, styles, tests
```
To work on opening hours, you open one folder. To delete a feature, you delete one folder.

**Why this suits us**
- **Easy to find things.** The folder names match the features in `PRD.md`.
- **Easy to change safely.** A feature's insides are hidden behind one entry file, so changing them does not break the rest of the site.
- **Scales.** Adding a feature means adding a folder, not editing many places.
- **Good for learning.** You can understand one feature at a time.

## 2. Folder structure

The app lives in the nested folder `rest-thankful-frontend/` (see `CLAUDE.md`). Paths below are relative to it.

```
rest-thankful-frontend/
├── index.html              The single HTML page the browser loads
├── public/                 Files served as-is (favicon, robots.txt)
├── e2e/                    Playwright UI tests (whole-site tests)
└── src/
    ├── main.tsx            Entry point: starts React (keep tiny)
    ├── app/                App-wide setup
    │   ├── App.tsx         Puts the page together from features
    │   ├── providers/      App-wide React context providers (only if needed)
    │   └── styles/         Global CSS: reset, design tokens, fonts
    ├── features/           One folder per feature (see section 3)
    │   ├── home/
    │   ├── about/
    │   ├── gallery/
    │   ├── opening-hours/
    │   ├── location/
    │   └── contact/
    └── shared/             Code used by 2+ features (see section 4)
        ├── components/     Generic UI: Button, Section, Container, Image
        ├── hooks/
        ├── utils/
        ├── types/
        └── config/         Site-wide constants (cafe name, links)
```

### Where the PRD features live
| PRD feature | Folder |
|---|---|
| Homepage | `src/features/home/` |
| About us | `src/features/about/` |
| Photo gallery | `src/features/gallery/` |
| Opening hours | `src/features/opening-hours/` |
| Location (Google Maps link) | `src/features/location/` |
| Contact information | `src/features/contact/` |

Folder names are lowercase `kebab-case`.

## 3. Anatomy of a feature

```
src/features/gallery/
├── components/        React components used only by this feature
│   ├── GalleryGrid.tsx
│   └── GalleryGrid.module.css
├── hooks/             Hooks used only by this feature (add only if needed)
├── data/              Feature content, e.g. the list of photos and alt text
├── types/             TypeScript types for this feature
├── GalleryGrid.test.tsx   Unit tests, next to the code they test
└── index.ts           PUBLIC ENTRY POINT
```

- Create only the sub-folders you actually need. A small feature may be one component and an `index.ts`.
- **`index.ts` is the front door.** It exports only what other code is allowed to use, for example the main component.

```ts
// src/features/gallery/index.ts
export { GalleryGrid } from './components/GalleryGrid'
```

- Everything not exported from `index.ts` is **private** to the feature.

## 4. The `app/` and `shared/` folders

### `app/` (the glue)
- Assembles the page from features. It is the **only** place that imports many features together.
- Holds app-wide setup such as global styles and providers.
- Contains no feature logic. If it is about opening hours, it belongs in `features/opening-hours/`.

### `shared/` (the toolbox)
- Holds code that is **generic** and used by **two or more** features: a `Button`, a `Section` wrapper, a date helper.
- Must know nothing about specific features.
- **Do not move code to `shared/` too early.** Wait until a second feature genuinely needs it. Duplicating a few lines once is fine.

## 5. Dependency rules

Arrows mean "is allowed to import from".

```
main.tsx  →  app  →  features  →  shared
```

| Code in... | May import from... | Must NOT import from... |
|---|---|---|
| `app/` | `features/*` (via `index.ts`), `shared/` | |
| `features/x/` | its own files, `shared/` | other features' internals; `app/` |
| `shared/` | `shared/` only | `features/`, `app/` |

**The rules**
1. Import another feature **only through its `index.ts`**, never its inner files.
   - Good: `import { GalleryGrid } from '../gallery'`
   - Bad: `import { GalleryGrid } from '../gallery/components/GalleryGrid'`
2. **Features should not depend on each other.** If two features need the same thing, move it to `shared/`. If a feature really must use another, ask first.
3. `shared/` never imports from `features/` or `app/`.
4. No circular imports (A imports B which imports A).
5. **Deciding where new code goes:**
   - Used by one feature? Put it in that feature.
   - Used by several features and is generic? Put it in `shared/`.
   - Page-wide wiring or global setup? Put it in `app/`.
   - Not sure? Ask.

*Suggestion for later:* these rules can be checked automatically with lint rules (for example restricting imports) so mistakes are caught early. Propose this to the user before adding it.

## 6. Code conventions

| Thing | Convention | Example |
|---|---|---|
| Component files | `PascalCase.tsx` | `GalleryGrid.tsx` |
| Hooks | `useCamelCase.ts` | `useOpeningStatus.ts` |
| Other files, folders | `camelCase.ts` / `kebab-case` | `formatTime.ts`, `opening-hours/` |
| Types | `PascalCase` | `OpeningDay` |
| Tests | `Name.test.tsx` beside the code | `GalleryGrid.test.tsx` |

- **One component per file**, named like the file. Prefer small components.
- **Named exports**, not default exports (except where a tool requires it). They are easier to search and rename.
- **Components are functions** with typed props. Avoid `any`. Use `unknown` and narrow it if the type is truly unknown.
- **Project TypeScript settings to remember:** `erasableSyntaxOnly` is on, so do not use `enum`, `namespace`, or constructor parameter properties. Use union types (`'open' | 'closed'`) and plain objects instead.
- **Content is separate from layout.** Cafe details (hours, address, photo list) live in a `data/` file or `shared/config/`, not buried inside JSX. This makes updates easy and avoids typos.
- Keep components simple. Add comments for the "why", not the "what". Remember the learner audience (`CLAUDE.md`).

## 7. Styling

- **Decision to make (TBC):** a styling approach has not been chosen. Start with **plain CSS Modules** (`Component.module.css`), which Vite supports with nothing extra to install. Each file's styles are scoped to its component, matching the feature-based idea.
- **Global styles** (reset, fonts, colours, spacing) live in `app/styles/` as **CSS variables** ("design tokens"), so the look is changed in one place.
- **Mobile first:** write the small-screen styles first, then add `min-width` media queries for larger screens.
- Respect user preferences, for example `prefers-reduced-motion`.
- Do not add a CSS framework or library without suggesting it and getting approval.

## 8. Navigation and routing

- **Decided:** the site is **one page with sections** and in-page anchor links (`#about`, `#gallery`, `#opening-hours`, `#location`, `#contact`). The menu in `app/App.tsx` lists them, and every link is always visible (no hidden menu). No routing library is used.
- If separate pages are wanted later, suggest a router (such as React Router) to the user first. Route setup would live in `app/`, and each page would be built from feature components.

## 9. Data and state

- The site is **static content**. There is no backend, database or login.
- Use local component state (`useState`) first. Reach for context or a state library only when a real need appears, and suggest it first.
- No `fetch` calls to external APIs for now. If this changes, update this document and review security (see `PRD.md`).

## 10. Accessibility, security and performance in the structure

These requirements from `PRD.md` apply to **every** feature.

**Accessibility**
- Shared building blocks in `shared/components/` should bake in good practice (semantic HTML, focus styles), so features inherit it.
- Page structure: one `<h1>`, ordered headings, and landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`). `app/App.tsx` owns the landmarks. Each feature renders a `<section>` with its own heading.
- Images always have an `alt` (empty `alt=""` only for decorative ones).

**Security**
- No secrets or API keys in `src/`. Everything in a Vite app is visible to anyone.
- Do not use `dangerouslySetInnerHTML`.
- Add `rel="noopener noreferrer"` to external links. A shared `ExternalLink` component in `shared/components/` is a good place to do this once.
- Security headers, rate limiting and DDoS protection are configured on the **host/CDN**, not in this code.

**Performance**
- Optimise images and use `loading="lazy"` for gallery images below the fold.
- Keep dependencies few. Check bundle size when adding one.

## 11. Testing structure

- **Unit tests:** next to the code they test, inside the feature (`GalleryGrid.test.tsx`). They test one feature's behaviour in isolation.
- **UI/end-to-end tests (Playwright):** in the top-level `e2e/` folder. They load the real site in a browser and check whole-page behaviour, for example "the opening hours section is visible on mobile".
- Test what a **visitor sees and does**, not how the code is written inside.
- Rules for running tests and removing tests are in `CLAUDE.md`, section 6.
- **Decided and set up:** **Vitest** with Testing Library (unit tests) and **Playwright** with axe (UI and accessibility tests). Commands are in `CLAUDE.md`, section 6.

## 12. Migrating from the Vite boilerplate

**Done.** The Vite demo files were removed and `src/` now uses `app/`, `features/` and `shared/`. When adding the next feature, copy the pattern in `src/features/home/`.

## 13. Future decisions (suggest first, do not add on your own)

| Topic | Suggestion | When |
|---|---|---|
| Import aliases | e.g. `@/shared/...` (needs Vite and tsconfig changes) | If relative imports get messy |
| Import-rule linting | Enforce section 5 automatically | After the first few features |
| Routing | React Router | Only if multi-page is needed |
| Hosting/CDN | Host with HTTPS, headers, rate limiting | Before deployment |

## 14. Keeping this document up to date

If the structure, rules or decisions here change, update this file in the same change (see `CLAUDE.md`, section 7). When a TBC item is decided, replace the TBC with the decision.
