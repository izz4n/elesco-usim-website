# ELESCO FKAB USIM website

Official website of the Electrical & Electronic Student Council (ELESCO), Faculty of Engineering & Built Environment (FKAB), Universiti Sains Islam Malaysia.

Built with [Hugo](https://gohugo.io/) and the [Popular](https://popular.mariatta.ca/) theme, deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Local preview

```powershell
# Production-equivalent build (subpath baseURL)
hugo --minify

# Local server at http://127.0.0.1:1313/elesco-usim-website/
hugo server --environment production --baseURL http://127.0.0.1:1313/elesco-usim-website/

# Preview draft/sample content locally only
hugo server -D --environment production --baseURL http://127.0.0.1:1313/elesco-usim-website/
```

## Content and configuration

- **Appearance**: set `[params.appearance]` (`palette` = `gold` or `blueprint`, `defaultTheme` = `light` or `dark`) in `hugo.toml`. Visitors can still switch light/dark; the choice is stored under `elescotheme`.
- **Contact email**: set `contactEmail = "council@example.com"` under `[params]` in `hugo.toml` to show a `mailto:` button on the homepage. Leave empty to keep Instagram/TikTok/FKAB as the contact routes.
- **Sample data**: fictional programmes, announcements, gallery albums and GISO editions are marked `draft = true` + `sample = true` and are excluded from normal builds. Sample leadership rosters and partner entries live in `data/` with `sample: true` and are hidden while `[params] showSampleData = false`. Set `showSampleData = true` only for local demos.
- **Programmes and announcements**: add Markdown files under `content/programs/` or `content/announcements/`. Real images go in `static/` (for example `static/images/`); if `poster` or `banner` is missing or points at `/images/placeholders/`, cards render a typographic fallback instead of a placeholder graphic.
- **Leadership**: add or edit sessions in `data/leadership/<session>.yml`. Leave `photo` empty (or omit it) to render text-only member cards; real portrait images can be added later.
- **Gallery**: add albums under `content/gallery/` with real photos and descriptive `alt` text. Do not add placeholder photos to public albums.
- **URLs**: keep existing routes and slugs (for example `/programs/`). Visible copy uses UK English ("programmes", "organisation", "recognise"), but the section directory remains `programs`.
- **Do not edit `themes/popular/`**; override in `layouts/`, `assets/`, `static/` and `hugo.toml` instead.
- **Back links and hover hints**: interior page heroes render a back link in `layouts/partials/page-hero.html`; detail templates pass a contextual `backHref`/`backLabel`, and other pages default to "Back to home". Icon-only controls can opt into the shared hover tooltip with `data-tooltip="Label"` (keep `aria-label` too); the tooltip script lives in `assets/js/elesc.js`.
- **Calendar timeline**: `/calendar/` (content at `content/calendar/_index.md`, layout at `layouts/calendar/list.html`) lists every dated page outside the calendar itself, grouped by month (newest first) and day, with optional type filters. A month-grid calendar panel above the timeline is built from the same rendered day markup (progressive enhancement; hidden without JS) and lets visitors step through months with entries and click an event day to jump to that day in the timeline. Any displayed date links to `#day-YYYY-MM-DD` through `layouts/partials/date-link.html`; add dates to new content as normal and they appear on the timeline automatically. The date-link partial adds the `e-date-link` class and keeps `<time datetime>`.
- **Navigation**: main menu and footer links live in `hugo.toml`. The Calendar link is a dedicated icon button beside the light/dark toggle in `layouts/partials/header.html` (with tooltip and active state), while the footer keeps a text link. The site collapses the header menu into the hamburger drawer at 1100px and below (see `assets/css/elesc.css`); the drawer closes on Escape, outside click and link selection.
- **Carousel**: `layouts/partials/carousel.html` renders the carousel markup only. Include `carousel-assets.html` once after the last carousel on the page (already wired in the home gallery, gallery single template and carousel shortcode) so the lightbox, CSS and JS are re-emitted on every render, including `hugo server` live reloads.

## Deployment

Push to `main` and let GitHub Actions build with `hugo --minify` and deploy to GitHub Pages. The site is served from the `/elesco-usim-website/` subpath, so use the repository's `rel-href.html` and `rel-src.html` partials for internal/static URLs in templates.
