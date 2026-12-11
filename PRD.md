# PRD: Product Requirements Document

Project: **rest-thankful-frontend**

> This is a first version. Items marked **TBC** (to be confirmed) are unknown for now. Do not guess them when building.

## 1. Product overview

### What is it?
The frontend website for **Rest & Be Thankful Cafe**, a coffee shop in Llandudno, Wales.

### About the cafe
> "The cliff top cafe with a heart of gold. A walk around the Marine Drive on the Great Orme is a fascinating experience, with a wealth of archaeology, geology and biology on view. But it's a thirsty walk, and all uphill. Half way round, at the highest point, there's a great surprise in store."
>
> Source: visitconwy.org.uk

**Key selling points**
- Located on the Great Orme's Marine Drive, at the highest point of the walk.
- A welcome stop for refreshments halfway round a long, uphill walk.
- The location itself is a tourist attraction.

### Cafe facts
Source of truth: `FACT.md`.

| Item | Fact |
|---|---|
| Business name | Rest & Be Thankful Cafe |
| Opening hours | Every day, 10am - 5pm |
| Seasonal changes | Closed in January. Usually reopens from February. |
| Address | Marine Drive, Llandudno, LL30 2XD |
| Contact number | 01492 870 004 |

### The problem
The cafe does not have a website today. Tourists cannot easily find out about it online, especially where it is. Regular customers already know the cafe, so they are not the main audience.

### The solution
This website will be the cafe's **main online presence**, helping tourists discover the cafe and plan a visit.

### Target audience
| Audience | Priority |
|---|---|
| Tourists and walkers visiting the Great Orme | Primary |
| Regular and local customers | Secondary |

### Goal
A visitor should be able to quickly learn **what the cafe is**, **where it is**, **when it is open**, and **how to contact it**.

## 2. Features

Each feature should become its own folder under `src/features/` (see the feature-based architecture in `CLAUDE.md`).

| Feature | Description | Priority |
|---|---|---|
| **Homepage** | First impression: cafe name, a short welcome, and links to the other sections. | Must have |
| **About us** | The cafe's story and what makes it special. | Must have |
| **Photo gallery** | Photos of the cafe, food, drinks and views, in a 3 by 3 grid (9 photos). The photo used in the homepage hero is not repeated. Every image needs useful alt text. | Must have |
| **Opening hours** | Open every day, 10am - 5pm. Closed in January, usually reopening from February. | Must have |
| **Location** | Marine Drive, Llandudno, LL30 2XD, with a link to Google Maps. | Must have |
| **Contact information** | Phone (01492 870 004) and address, shown as text. Email to be added when available. | Must have |

**Notes**
- Contact information is **display only**. There is no contact form for now. This keeps the site simple and reduces security risks. A form could be added later.
- **Out of scope for now:** online ordering, table bookings, user accounts, payments, and a content management system.
- **Maybe later (to decide):** a menu page.

## 3. Requirements

### 3.1 Accessibility
The website must be usable by as many people as possible.

- Target **WCAG 2.2 Level AA**. This includes everything in WCAG 2.0, which is what was originally asked for. Newer versions are backward-compatible, and WCAG 2.1 AA is the UK public-sector standard. *(To confirm.)*
- Use semantic HTML (proper headings, landmarks, lists, buttons and links).
- Everything must work with a **keyboard** alone, with a clearly visible focus indicator.
- Text must have enough **colour contrast** and be readable when zoomed or resized.
- All meaningful images need **alt text**. Decorative images should be hidden from screen readers.
- Check with a screen reader and an automated tool (for example axe or Lighthouse).

### 3.2 Performance and resilience
Few concurrent users are expected, but the site should not be easy to flood or abuse.

- Build as a **static site**, so there is no server code to overload.
- **Rate limiting, caching and DDoS protection** cannot be done in the frontend code. They must come from the **hosting or CDN layer** (for example Cloudflare or the host's built-in features). Choose this at deployment time. *(TBC)*
- Optimise images (right size, modern formats, lazy loading).
- Keep the code bundle small and avoid unnecessary third-party scripts.
- Target a Lighthouse performance score of **90+**, on mobile too.
- Mobile-first, responsive design.

### 3.3 Security (security comes first)
Security must be considered from the start of every change.

- Serve the site over **HTTPS only**.
- Set **security headers** at the host: Content-Security-Policy, X-Content-Type-Options, frame protection and Referrer-Policy.
- Never put **secrets or API keys** in the frontend code.
- Keep **dependencies minimal** and check them regularly (for example `npm audit`).
- The site has **no user input** for now, which keeps the attack surface small.
- External links use `rel="noopener noreferrer"`.
- Show Google Maps as a **link**, not an embedded map, at first. This limits third-party tracking and scripts.

### 3.4 Images (learning use only)
This website is built **for learning only**. It is not a live site for the cafe.

- The `image/` folder (in the repo root) holds **10 `.webp` images copied from Google**. They are used as **placeholders** while learning and building the photo gallery.
- These images are **not owned by this project** and we do not have permission to publish them.
- They must **never be deployed to a live site**. Do not publish, host or share them publicly, including through a public git repository.
- Before any real deployment, **remove them and replace them** with photos the cafe owner provides or has given permission to use, or with properly licensed images.
- Claude should treat them as placeholders: use them for development and testing only, and remind the user of this restriction before any deployment step.

## 4. Open questions (TBC)

- [x] Cafe address, opening hours (including seasonal changes) and phone number (see `FACT.md`)
- [ ] Email address (not available yet, so left out for now)
- [ ] Real photos for the live site: who provides them, and permission to use them (the current images are placeholders, see section 3.4)
- [x] The visitconwy.org.uk text is **not used on the website**. The "About us" section has its own draft wording, written from the facts in this document. The visitconwy quote above stays here as background only. Ask the owner to review or replace the About wording.
- [ ] Domain name and hosting provider
- [ ] Confirm WCAG version (2.0 vs 2.2 AA)
- [ ] Whether to add a menu page

## 5. Not covered yet

User journeys, visual design and branding, deployment plan, and detailed test plan. These can become separate docs later.
