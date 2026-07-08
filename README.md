# Peddi RamRaj — Cinematic Engineering Portfolio

A premium, single-page portfolio site — cinematic loader, animated hero, an
interactive career timeline, an orbiting "skills galaxy," an animated
RAG/AI pipeline diagram, project showcase, and a contact section. Pure
HTML5 / CSS3 / vanilla JavaScript. No build step, no framework — deploys
directly to GitHub Pages.

## Tech stack

- HTML5 / CSS3 / vanilla ES5 JavaScript (works from `file://` and from GitHub Pages alike)
- [GSAP](https://gsap.com/) (CDN) — hero entrance animation
- [Typed.js](https://github.com/mattboldt/typed.js/) (CDN) — rotating role titles
- Hand-rolled canvas particles, custom cursor, SVG pipeline animation, and scroll-reveal (`IntersectionObserver`) — no extra dependencies, so the site keeps working even if a CDN is blocked

## Folder structure

```
New_Resume/
├── index.html
├── robots.txt
├── sitemap.xml
├── manifest.json
├── README.md
├── css/
│   ├── variables.css     design tokens (colors, type, spacing, motion)
│   ├── base.css          reset, base typography, containers
│   ├── layout.css        nav, footer, hero, about, contact layout
│   ├── components.css    buttons, cards, loader, cursor, galaxy, pipeline
│   ├── timeline.css      career timeline
│   ├── animations.css    keyframes + scroll-reveal utility classes
│   └── responsive.css    breakpoint fine-tuning + print styles
├── js/
│   ├── loader.js         cinematic progress loader
│   ├── cursor.js         magnetic custom cursor
│   ├── particles.js      hero canvas particle field
│   ├── hero.js            typed role rotation + photo parallax
│   ├── animations.js     nav, mobile menu, theme toggle, reveal, counters
│   ├── timeline.js       timeline reveal + expand/collapse
│   ├── skills.js         skills galaxy node rendering + interaction
│   ├── ai.js              animated AI/RAG pipeline SVG
│   ├── contact.js        copy-to-clipboard email affordance
│   └── app.js            hero entrance orchestration
├── assets/
│   ├── icons/ logos/ projects/  (drop your images here)
│   └── svg/favicon.svg
└── resume/                place your resume PDF here (see below)
```

## Before you deploy — replace these placeholders

1. **Resume PDF** — add your file at `resume/Resume-Peddi-RamRaj.pdf` (the Hero and Contact "Download Resume" buttons already link there).
2. **Profile photo** — drop an image at `assets/profile.png`, then in `index.html` swap the `.hero__photo-placeholder` div for an `<img>` tag (a comment marks the exact spot).
3. **GitHub / LinkedIn URLs** — search `index.html` for `<!-- TODO -->` comments (hero, footer, and contact sections) and replace the `href="#"` placeholders.
4. **Canonical / Open Graph URLs** — once you know your GitHub Pages URL, update `<link rel="canonical">`, the `og:url`/`og:image`, and `sitemap.xml` / `robots.txt`.
5. **og-image** — add `assets/og-image.jpg` (1200×630 recommended) for rich social link previews, or remove the `og:image`/`twitter:image` tags if you'd rather skip it.

## Content notes

- All experience, skills, certifications, and achievements are pulled from your actual resume — nothing fabricated. The **Projects** section uses the four project names you provided; update their descriptions and links with real details/repos when ready.
- The **Achievements** marquee reuses your real recognitions (Hall of Fame, Best Consistent Performer, Extra Mile Award, Pillar of the Month) instead of fabricated testimonials.
- Timeline "Impact" lines are short synthesized summaries of the bullet points already in your resume, not new claims.

## Running locally

No build step needed — just open `index.html` in a browser, or serve the folder for a closer-to-production feel:

```bash
# from inside New_Resume/
python -m http.server 8080
# then visit http://localhost:8080
```

## Deploying to GitHub Pages

1. Push this `New_Resume` folder's contents to the root of a GitHub repository (e.g. `github.com/<you>/<you>.github.io` for a user site, or any repo for a project site).
2. In the repo, go to **Settings → Pages**, set **Source** to the branch/folder containing `index.html` (usually `main` / `root`).
3. Wait a minute for GitHub to build, then visit the published URL.
4. Come back and update the canonical/OG URLs (see above) to match.

## Performance & accessibility

- Respects `prefers-reduced-motion` (disables the AI pipeline packet animation, shortens all CSS transitions).
- Skip-to-content link, semantic landmarks, `aria-label`s throughout, keyboard-operable timeline cards and skill nodes.
- Custom cursor and hover parallax are automatically disabled on touch devices.
- Print stylesheet strips cinematic chrome (loader, cursor, canvas, nav) for a clean printable resume.
