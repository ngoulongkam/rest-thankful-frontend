# DESIGN.md

Design direction for the Rest & Be Thankful Cafe website.

> **Status:** a first direction, not final. Items marked **TBC** need a decision. This file describes *look and feel*. What the site does is in `PRD.md`, and how code is organised is in `ARCHITECTURE.md`.
>
> The direction was shaped by example sites the owner likes. It takes **general ideas only**. Never copy another site's code, images, text, logos or paid fonts.

## 0. Priority rule: accessibility comes before design

`PRD.md` requires **WCAG 2.2 Level AA**. If a design idea conflicts with an accessibility requirement, **accessibility wins** and the design is adjusted. The rules in section 4 are the agreed fixes. Do not weaken them for visual effect without asking the owner first.

## 1. Design principles

These are the ideas we want from the examples the owner likes:

1. **One big, confident headline** that sets the mood straight away.
2. **Very limited colour:** one or two main colours plus one accent.
3. **A small, deliberate set of fonts** (one headline font and one body font), not many.
4. **Lots of empty space** so each section can breathe.
5. **Large, high-quality photos** with rounded or carefully cropped edges.
6. **Short, human copy.**
7. **Simple navigation** with very few links.
8. **Friendly, warm and unhurried**, not corporate.

## 2. Direction for the cafe (suggested, TBC)

The cafe is a cliff-top stop on the Great Orme, at the end of a long uphill walk. The feeling should be **warm, welcoming and a relief**: calm, earthy and friendly.

- Warm light background, deep brown text, one earthy accent.
- Elegant serif headlines with a clean sans-serif body.
- Big rounded photos, pill-shaped buttons and calm spacing.
- Friendly, short headlines.
- One oversized headline with the cafe name on the homepage, set in normal sentence or title case (not all caps).
- A small amount of gentle animation that respects the user's reduced-motion setting (see section 3.6).
- One consistent colour scheme (light only, no dark mode).
- A large, welcoming photo on the homepage (see section 3.4).

## 3. Style guide

### 3.1 Colour
Final colours must be tested for contrast before use.

| Role | Colour | Use |
|---|---|---|
| Background | `#FBF7EE` (warm cream) | Page background |
| Text | `#1F1410` (deep brown) | Headings and body |
| Accent | `#8A4F3A` (terracotta) | Buttons, links, small labels |
| Accent text | `#FFFFFF` | Text on the accent colour |

**Decided (used on the homepage).** Measured contrast: text on background 16.9:1, accent on background 6.0:1, white on accent 6.4:1. WCAG AA needs 4.5:1 for normal text. Any new colour pair must be checked the same way.

Store colours as **CSS variables** in `app/styles/` (see `ARCHITECTURE.md`, section 7), never as repeated hard-coded values.

### 3.2 Typography
- **Headlines:** **Fraunces**, an elegant serif (decided).
- **Body and UI:** **Inter**, a clean, readable sans-serif (decided).
- Both are free, open-licence fonts, installed through npm (`@fontsource-variable/...`) and **self-hosted**, so no visitor data goes to third parties (see security in `PRD.md`). System fonts show first, then the web fonts swap in.
- Big headlines that scale smoothly between mobile and desktop (for example CSS `clamp()`).
- Body text is **at least 16px**.

### 3.3 Layout and shape
- **Mobile first.** One column on phones, two columns (text and image) on larger screens.
- Lots of white space. Sections separated by space, not heavy lines.
- **Rounded corners** on images and **pill-shaped** buttons.
- Simple navigation with few links, such as About, Gallery, Hours, Find Us. A floating or sticky bar is optional.

### 3.4 Imagery
- **Homepage hero (decided):** one large, welcoming photo on the homepage. It is the first thing visitors see. It must have useful `alt` text, be correctly sized and compressed (it is the biggest image on the page), and **not** be lazy-loaded since it is visible straight away. Any text on top of it needs a solid or semi-solid background panel (see section 4).
- Other photos: large photos with natural, warm light. The cliff-top view and the cafe itself are the stars.
- Every image needs useful `alt` text, and should be sized and lazy-loaded for speed (see `PRD.md`).
- The images in `image/` are **placeholders for learning only** (see `PRD.md`, section 3.4).

### 3.5 Tone of voice
Warm, short and friendly, like the cafe itself (for example, "a welcome stop at the top"). Avoid corporate wording.

### 3.6 Wordmark, colour scheme and animation (decided)

**Wordmark**
- The cafe has no logo. The site uses a **text wordmark**: "R & BT", the short name the cafe is known by.
- Set it in the headline serif font, in the text or accent colour, as real text (not an image).
- Because "R & BT" is not clear to everyone, the full name **Rest & Be Thankful Cafe** must also be available as text, for example as the page title, in the homepage heading or hero, in visually hidden text for screen readers, and in the footer.
- A real logo may come later. Replace this section if so.

**One colour scheme, no dark mode**
- The site is **light only** and looks the same for everyone. No dark mode and no theme switch.
- Set `color-scheme: light` so browsers do not auto-darken the page.
- Fewer colour pairs means less contrast testing.

**Animation: small and gentle**
- Allowed: subtle effects such as a soft fade or a small slide-up as sections appear, and gentle hover and focus transitions.
- Keep it short (roughly 150-500ms), and animate only `opacity` and `transform` so it stays smooth on phones.
- **Content must never depend on animation.** Everything is visible and usable if animation is off or fails.
- **Always respect `prefers-reduced-motion`:** when set, turn animation off or reduce it to a simple fade.
- No parallax, auto-playing video, flashing, spinning or looping effects. Nothing may flash more than 3 times a second.
- No animation that blocks interaction or delays the page loading (no preloader).
- If anything moves for more than 5 seconds, it needs a pause control (see section 4).
- Test animations on a real phone, not only a desktop browser.

## 4. Accessibility rules that override design

Some popular design styles would fail `PRD.md`. These are the rules we follow instead. Each one lists the style it replaces.

| Popular style | Problem | Rule we follow instead |
|---|---|---|
| **Very small text**, such as tiny captions | Hard to read, fails user text-resize needs | Body text at least **16px**. Captions and labels at least **14px**. Use `rem` units so text respects the user's browser settings. |
| **All-caps and condensed type** for large text | Harder to read, and screen readers can spell out some capitals | Use normal case for headings and body. All caps only for very short labels, and write them in normal case in the HTML, styling them with CSS `text-transform`. |
| **Low-contrast or light-on-dark text** | Fails contrast | Normal text **4.5:1**, large text **3:1**, and interface parts such as buttons and borders **3:1**. Check every colour pair. |
| **Heavy motion and long loading animations** | Can cause discomfort and delay access to content | **No preloader or loading screen.** Content must be readable straight away. Keep animation small and optional, and **always respect `prefers-reduced-motion`**. Anything that moves for more than 5 seconds must have a pause control. |
| **Hidden, vertical or icon-only menus** | Keyboard and screen-reader users may not find them | Navigation is a real `<nav>` with visible text links, reachable by keyboard, with a clear focus outline. No menu that only works on hover. Include a "Skip to main content" link. |
| **Text hidden or invisible while loading** | Content is unreadable until scripts run | Text is real HTML, visible immediately, with a system fallback font while web fonts load. |
| **Colour alone to show meaning or links** | Fails for colour-blind users | Links are underlined or otherwise clearly marked, and status is shown with text or an icon as well as colour. |
| **Text over photos** | Contrast varies across the image | Put text on a solid or semi-solid background panel, or keep it off the photo. Check contrast against the worst part of the image. |
| **Oversized or cropped headlines** | Can overflow or clip when zoomed | Headlines must wrap and stay readable at **200% zoom** and on narrow phones, with no horizontal scrolling. |
| **Tiny tap targets** | Hard to press on a phone | Buttons and links at least **44 x 44px** where possible (24 x 24px is the WCAG 2.2 minimum). |

Also:
- Design tokens (colours, sizes, spacing) live in one place, so an accessibility fix is made once.

## 5. Design decisions

**Decided**
- [x] Logo: none. Use the text wordmark "R & BT", with the full name always available as text (section 3.6)
- [x] Dark mode: no. One consistent light colour scheme (section 3.6)
- [x] Animation: a small amount, accessible and mobile friendly (section 3.6)
- [x] Large photos: a large, welcoming photo on the homepage (section 3.4)

- [x] Colour palette (checked for contrast) and fonts (Fraunces and Inter), see sections 3.1 and 3.2

**Still to decide (TBC)**
- [ ] Whether other sections (About, Gallery, Find Us) also get large photos

## 6. Keeping this document up to date

When a TBC item is decided, replace it with the decision. Update this file in the same change as any design change (see `CLAUDE.md`, section 7).
