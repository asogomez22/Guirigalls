# Astro + Tailwind Migration Design

## Context

The current site is a single static `index.html` file for Xaranga Guirigalls. It contains all HTML, CSS, and JavaScript inline. The page is a one-page landing site in Catalan with these sections:

- Header and mobile menu
- Hero
- History timeline
- Services
- Repertoire
- Gallery with lightbox
- Contact form and contact details
- Footer

The goal is to migrate the site to Astro and Tailwind while keeping the current visual identity and content. This is not a redesign.

## Chosen Approach

Use a clean Astro + Tailwind structure.

This keeps the current design and behavior, but separates layout, content data, reusable sections, styles, and browser interactions. It avoids both a monolithic Astro page and over-engineering with too many tiny components.

## Architecture

Create a standard Astro project in the current folder with Tailwind configured.

Core files:

- `package.json` for scripts and dependencies.
- `astro.config.mjs` for Astro and Tailwind integration.
- `tailwind.config.mjs` for theme extensions.
- `src/styles/global.css` for Tailwind imports and small global rules.
- `src/layouts/BaseLayout.astro` for document structure, metadata, font loading, and global assets.
- `src/pages/index.astro` for composing the landing page.

Components:

- `src/components/Header.astro`
- `src/components/Hero.astro`
- `src/components/History.astro`
- `src/components/Services.astro`
- `src/components/Repertoire.astro`
- `src/components/Gallery.astro`
- `src/components/Contact.astro`
- `src/components/Footer.astro`

Shared content:

- `src/data/site.ts` for navigation links, timeline items, services, repertoire items, gallery placeholders, contact details, and social links.

Client behavior:

- `src/scripts/site.ts` for mobile menu, sticky header, scroll spy, reveal animations, lightbox, and form simulation.

## Styling

Tailwind will replace the current inline CSS where practical.

The visual identity stays the same:

- Primary green: `#19c93b`
- Black and white contrast-heavy layout
- Inter font from Google Fonts
- Hero green-to-black gradient
- Rounded buttons and cards
- Timeline layout with responsive mobile behavior
- Dark repertoire section
- Gallery square thumbnails and overlay
- Contact card split between black info panel and white form panel

Tailwind theme extensions will define:

- `primary` and `primary-hover` colors
- `font-sans` using Inter
- Any reusable shadow or spacing values only if Tailwind defaults are not enough

Small global CSS is allowed for behavior that Tailwind does not express cleanly, such as scrollbar styling, reveal animation classes, and lightbox active state transitions.

## Data Flow

`src/pages/index.astro` imports data from `src/data/site.ts` and passes it to section components through props where useful.

Repeating content should be rendered from arrays:

- Navigation links
- Timeline entries
- Service cards
- Repertoire cards
- Gallery items
- Footer links

This keeps future copy/content edits simple and avoids duplicating structure.

## Interactivity

No frontend framework is needed.

Astro will ship a small browser script that runs after the page loads and handles:

- Toggling the mobile menu and body scroll lock
- Applying the scrolled header style after the user scrolls
- Updating active nav links based on the current section
- Revealing elements with `IntersectionObserver`
- Opening and closing the gallery lightbox
- Closing the lightbox with Escape or backdrop click
- Simulating contact form submission and restoring button state

The implementation should avoid inline `onclick` and `onsubmit` handlers. It should use `data-*` attributes and event listeners instead.

## Accessibility And Semantics

Preserve or improve current accessibility basics:

- `lang="ca"` on the HTML document
- Meaningful section landmarks and headings
- `aria-label` on the mobile menu button
- Button state updates for expanded/collapsed mobile menu
- Descriptive image `alt` text for gallery placeholders
- Proper labels and required fields in the contact form

## SEO

Preserve current metadata:

- Title: `Xaranga Guirigalls | Tarragona`
- Description: `Som la Xaranga Guirigalls. Més de 10 anys fent festa pels carrers. Contacta'ns per a la teva festa major, boda o event.`
- Responsive viewport

Astro should output a static site suitable for simple hosting.

## Verification

After implementation:

- Install dependencies with `npm install`.
- Run `npm run build`.
- If available, run a local preview with `npm run dev` or `npm run preview` to spot-check the page.

The build must complete successfully before considering the migration done.

## Scope Boundaries

Included:

- Migrate the existing static page to Astro.
- Use Tailwind for styling.
- Preserve design, content, and behavior.
- Clean up structure into components and data files.

Not included:

- Redesigning the brand or layout.
- Replacing placeholder gallery SVGs with real images.
- Adding a real contact backend.
- Adding a CMS.
- Adding React, Vue, Svelte, or another client framework.
