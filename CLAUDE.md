# CLAUDE.md

Guidance for Claude when working in this repository.

## 1. Project overview

- **Name:** rest-thankful-frontend
- **What it is:** The frontend website for **Rest & Be Thankful Cafe**, a coffee shop in Llandudno, Wales.

## 2. Objective

This is a **personal learning project**. The goal is to learn modern web development by starting from nothing and ending with a deployable website.

- Write every change in the **simplest, easiest-to-understand way** possible. Briefly explain what you did and why, in plain English.
- Simple does not mean sloppy. The site must still follow modern best practice, including:
  - **Security** (safe defaults, no secrets in code, careful with user input and dependencies)
  - **Mobile-friendly design** (responsive, works well on small screens first)
  - **Accessibility** (semantic HTML, keyboard support, sufficient contrast, alt text, ARIA only when needed)

## 3. Tech stack

Start with the basics and add more only when needed.

| Purpose | Tool |
|---|---|
| Code editor | VS Code |
| Runs JS dev tools | Node.js |
| UI components | React |
| Language | TypeScript |
| Build tool | Vite |
| Linting | oxlint |
| Unit tests | Vitest + Testing Library |
| UI and accessibility tests | Playwright + axe |
| Fonts (self-hosted) | Fraunces and Inter, via Fontsource |

- If you think another tool would help (for example routing, styling, forms, or testing libraries), **suggest it with a short reason** and wait for approval. Do not add it on your own.

### Architecture: Feature-Based

Organise code **by feature**, not by file type, so the project stays scalable and easy to maintain.

```
src/
  app/        App-wide setup (routing, providers, global styles)
  features/   One folder per feature, e.g. menu/, contact/, opening-hours/
    <feature>/
      components/   hooks/   types/   tests/   styles
      index.ts      The feature's public entry point
  shared/     Reusable code used by several features (components, hooks, utils)
```

Rules:
- Each feature **owns** its components, hooks, types, tests and styles.
- Other code may only import from a feature through its `index.ts`, never from its internal files.
- Features should not depend on each other's internals.
- `shared/` must **never** import from `features/`.
- Before writing new code, decide which feature it belongs to. If it is used by more than one feature, it goes in `shared/`.
- The project already follows this layout. Copy the pattern in `src/features/home/` when adding a feature.

## 4. Project layout and commands

The Vite app lives in the **nested folder** `rest-thankful-frontend/` inside the repo root. Run all npm commands from there.

```bash
cd rest-thankful-frontend
npm run dev       # start the dev server
npm run build     # type-check (tsc -b) and build for production
npm run lint      # run oxlint
npm run preview   # preview the production build
```

## 5. Before starting any task

1. **Read every `.md` file in the repo first, except `README.md`.** The user is writing design and planning docs before any code, and they are the source of truth.
2. Make sure any new feature or code is **consistent** with those docs.
3. If the docs conflict with each other, are unclear, or do not cover what you need, **ask** before guessing.

## 6. Testing changes

After **every change**:

1. Run all **unit tests**.
2. Run the **UI tests with the Playwright plugin** to check the site in a real browser.
3. Also run `npm run lint` and `npm run build`.
4. Everything must pass before you call the task done.

If you remove or significantly change a test, **explain to the user first**: why it was removed or is no longer needed. Wait for approval.

**How to run the checks** (from the `rest-thankful-frontend/` app folder):

```bash
npm test             # unit tests (Vitest + Testing Library), files named *.test.tsx next to the code
npm run test:e2e     # UI tests (Playwright), files in e2e/. Builds the site, then tests desktop and mobile sizes
npm run lint
npm run build
```

- The UI tests include an automatic accessibility scan (axe, WCAG 2.2 AA). Passing it does not replace manual checks such as keyboard use.
- The Playwright plugin can also be used to open the site and take screenshots to review the look. Do not leave screenshots or `.playwright-mcp/` output in the repo.

## 7. Rules for updating docs

*(Draft defaults, review and edit as you like.)*

- When a change affects behaviour, structure, commands, or decisions, **update the relevant `.md` docs in the same change**.
- Keep docs short, clear, and beginner-friendly.
- Do **not** rewrite or delete docs the user wrote without asking first.
- Keep this `CLAUDE.md` accurate. If the stack, commands, or architecture change, update it.

## 8. What Claude should avoid

*(Draft defaults, review and edit as you like.)*

- Writing real code before the docs have been read (see section 5).
- Adding dependencies or tools without explaining why and getting approval.
- Removing, skipping, or weakening tests without explaining first.
- Committing, pushing, or deploying unless the user asks.
- Putting secrets, API keys, or `.env` contents into code or commits.
- Skipping security, mobile-friendly, or accessibility basics.
- Over-engineering, or writing clever code that is hard for a learner to follow.
- Breaking the feature-based structure, such as importing a feature's internal files from outside it.
