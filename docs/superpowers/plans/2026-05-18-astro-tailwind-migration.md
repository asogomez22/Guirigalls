# Astro Tailwind Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the current one-file static landing page to a clean Astro + Tailwind static site while preserving the current content, design, and browser behavior.

**Architecture:** The Astro app uses one page composed from focused section components. Repeating content lives in `src/data/site.ts`; lightweight browser behavior lives in `src/scripts/site.ts`; Tailwind handles layout and styling with a small global CSS file for animations and state classes.

**Tech Stack:** Astro, Tailwind CSS, TypeScript, static HTML/CSS/JavaScript.

---

## File Structure

- Create `package.json`: project scripts and dependencies.
- Create `astro.config.mjs`: Astro + Tailwind integration.
- Create `tailwind.config.mjs`: content paths and theme extensions.
- Create `tsconfig.json`: Astro TypeScript defaults.
- Create `src/styles/global.css`: Tailwind imports, scrollbar styling, reveal animation, lightbox/menu/header state selectors, and base element polish.
- Create `src/data/site.ts`: all reusable site data.
- Create `src/layouts/BaseLayout.astro`: HTML shell, metadata, font loading, and global assets.
- Create `src/pages/index.astro`: compose the landing page.
- Create `src/components/Header.astro`: fixed header and mobile menu.
- Create `src/components/Hero.astro`: hero section.
- Create `src/components/History.astro`: timeline section.
- Create `src/components/Services.astro`: service cards.
- Create `src/components/Repertoire.astro`: dark repertoire section.
- Create `src/components/Gallery.astro`: gallery grid and lightbox container.
- Create `src/components/Contact.astro`: contact details and form.
- Create `src/components/Footer.astro`: footer menus and copyright.
- Create `src/scripts/site.ts`: mobile menu, scroll state, reveal, lightbox, and form behavior.
- Delete `index.html` after the Astro equivalent exists.

## Tasks

### Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tailwind.config.mjs`
- Create: `tsconfig.json`
- Create: `src/styles/global.css`

- [ ] **Step 1: Create Astro package manifest**

Write `package.json` with Astro scripts and dependencies:

```json
{
  "name": "guirigalls",
  "version": "1.0.0",
  "type": "module",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "@astrojs/tailwind": "latest",
    "astro": "latest",
    "tailwindcss": "latest"
  },
  "devDependencies": {}
}
```

- [ ] **Step 2: Create Astro config**

Write `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
});
```

- [ ] **Step 3: Create Tailwind config**

Write `tailwind.config.mjs`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#19c93b',
        'primary-hover': '#139d2d',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
```

- [ ] **Step 4: Create TypeScript config**

Write `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strict"
}
```

- [ ] **Step 5: Create global CSS**

Write `src/styles/global.css` with Tailwind imports and global behavior classes:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    overflow-x: hidden;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::selection {
    background-color: #19c93b;
    color: #000;
  }

  ::-webkit-scrollbar {
    width: 8px;
  }

  @media (min-width: 768px) {
    ::-webkit-scrollbar {
      width: 12px;
    }
  }

  ::-webkit-scrollbar-track {
    background: #f3f4f6;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #9ca3af;
    border: 2px solid #f3f4f6;
    border-radius: 9999px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background-color: #4b5563;
  }
}

@layer components {
  .btn {
    @apply relative z-10 inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border-2 px-8 py-3.5 text-center text-base font-bold uppercase tracking-wider transition-all duration-300 active:scale-[0.98];
  }

  .btn::before {
    content: '';
    @apply absolute inset-0 -z-10 translate-y-full bg-black/10 transition-transform duration-300;
  }

  .btn:hover::before {
    @apply translate-y-0;
  }

  .btn-primary {
    @apply border-primary bg-primary text-black hover:border-primary-hover hover:shadow-[0_0_20px_rgba(25,201,59,0.4)];
  }

  .btn-outline {
    @apply border-white bg-transparent text-white hover:bg-white hover:text-black;
  }

  .btn-dark {
    @apply border-black bg-black text-white;
  }

  .btn-dark::before {
    @apply bg-white/10;
  }

  .badge {
    @apply mb-4 inline-block rounded-full bg-black px-4 py-2 text-sm font-extrabold uppercase tracking-[0.1em] text-primary;
  }

  .badge-light {
    @apply bg-primary/15 text-black;
  }

  .section-padding {
    @apply py-16 md:py-32;
  }

  .section-header {
    @apply mx-auto mb-10 max-w-3xl text-center md:mb-16;
  }

  .section-header h2 {
    @apply mb-4 text-4xl font-extrabold leading-tight tracking-tight text-black md:text-5xl;
  }

  .section-header p {
    @apply text-lg text-gray-600;
  }
}

.site-header.is-scrolled {
  background-color: rgb(17 17 17 / 0.95);
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  padding-bottom: 0.75rem;
  padding-top: 0.75rem;
  backdrop-filter: blur(8px);
}

.nav-link.is-active::after {
  width: 100%;
}

.mobile-toggle.is-open span:nth-child(1) {
  top: 20px;
  transform: rotate(135deg);
}

.mobile-toggle.is-open span:nth-child(2) {
  left: -50px;
  opacity: 0;
}

.mobile-toggle.is-open span:nth-child(3) {
  top: 20px;
  transform: rotate(-135deg);
}

.mobile-menu.is-open {
  right: 0;
}

.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.delay-100 {
  transition-delay: 100ms;
}

.delay-200 {
  transition-delay: 200ms;
}

.delay-300 {
  transition-delay: 300ms;
}

.lightbox.is-open {
  opacity: 1;
  visibility: visible;
}

@keyframes bounce-down {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0) translateX(-50%);
  }
  40% {
    transform: translateY(-10px) translateX(-50%);
  }
  60% {
    transform: translateY(-5px) translateX(-50%);
  }
}
```

- [ ] **Step 6: Verify scaffold files exist**

Run: `Test-Path -LiteralPath "package.json"; Test-Path -LiteralPath "astro.config.mjs"; Test-Path -LiteralPath "tailwind.config.mjs"; Test-Path -LiteralPath "src\styles\global.css"`

Expected: four `True` lines.

### Task 2: Shared Data

**Files:**
- Create: `src/data/site.ts`

- [ ] **Step 1: Create site data file**

Write `src/data/site.ts`:

```ts
export const navLinks = [
  { href: '#inici', label: 'Inici' },
  { href: '#historia', label: 'Història' },
  { href: '#serveis', label: 'Què Fem' },
  { href: '#repertori', label: 'Repertori' },
  { href: '#galeria', label: 'Galeria' },
];

export const timelineItems = [
  {
    year: 'Els Inicis',
    text: 'Ens vam ajuntar amb quatre instruments, moltes ganes i la idea de fer gaudir al públic. Els primers assajos, les primeres notes i els primers "bolos" pel barri.',
  },
  {
    year: 'Creixem',
    text: 'A poc a poc la família va anar creixent. Vam incorporar nous músics, nous instruments i vam començar a voltar per tota la província animant festes majors.',
  },
  {
    year: '+10 Anys',
    text: "Avui dia, portem més de 10 anys d'història. Hem millorat el show, hem ampliat el repertori, però mantenim la mateixa essència del primer dia: liar-la on anem.",
  },
];

export const services = [
  {
    title: 'Cercaviles i Passacarrers',
    description: "L'especialitat de la casa. Correbars, festes majors, rues de Carnaval... Anem amunt i avall fent moure a tothom pel carrer sense parar.",
    icon: 'spark',
  },
  {
    title: 'Actuacions en Estàtic',
    description: "Un show tancat d'entre 1 i 1 hora i mitja. Pugem a un escenari o a la plaça del poble amb coreografies i molta interacció amb el públic.",
    icon: 'plus',
  },
  {
    title: 'Bodes i Actes Privats',
    description: "Vols donar una sorpresa als nuvis? Un comiat de solter diferent? Festes d'aniversari? Ens dius on i quan, i allà estem fent sarau.",
    icon: 'heart',
  },
];

export const repertoireItems = [
  { title: 'Popurris de Festa Major', description: 'Els clàssics que no poden faltar' },
  { title: 'Temacles Comercials', description: 'Lo més nou de la ràdio a ritme de vent' },
  { title: 'Rock i Ska', description: 'Per quan toca saltar una mica més fort' },
  { title: 'Música Infantil', description: 'Popurris especials per a la canalla' },
];

const makePlaceholder = (label: string, size: 'thumb' | 'large', color: string, textColor = '555555') => {
  const width = size === 'thumb' ? 400 : 800;
  const height = size === 'thumb' ? 400 : 600;
  const fontSize = size === 'thumb' ? 20 : 30;
  return `data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22${width}%22%20height%3D%22${height}%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23${color}%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-size%3D%22${fontSize}%22%20text-anchor%3D%22middle%22%20fill%3D%22%23${textColor}%22%3E${encodeURIComponent(label)}%3C%2Ftext%3E%3C%2Fsvg%3E`;
};

export const galleryItems = [
  { label: 'Foto Guirigalls 1', alt: 'Actuació Guirigalls', color: 'dddddd', textColor: '555555' },
  { label: 'Foto Guirigalls 2', alt: 'Festa i Instruments', color: 'cccccc', textColor: '555555' },
  { label: 'Foto Guirigalls 3', alt: 'Músics en directe', color: 'bbbbbb', textColor: '333333' },
  { label: 'Foto Guirigalls 4', alt: 'El públic gaudint', color: 'aaaaaa', textColor: '333333' },
].map((item) => ({
  ...item,
  thumb: makePlaceholder(item.label, 'thumb', item.color, item.textColor),
  large: makePlaceholder(item.label, 'large', item.color, item.textColor),
}));

export const contact = {
  email: 'xaranga.guirigalls@gmail.com',
  area: 'Tarragona i província (principalment)',
  instagramUrl: 'https://www.instagram.com/xaranga_guirigalls',
  instagramLabel: '@xaranga_guirigalls',
};
```

- [ ] **Step 2: Verify TypeScript data exports are syntactically visible**

Run: `Test-Path -LiteralPath "src\data\site.ts"`

Expected: `True`.

### Task 3: Layout And Page Composition

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/pages/index.astro`

- [ ] **Step 1: Create BaseLayout**

Write `src/layouts/BaseLayout.astro`:

```astro
---
import '../styles/global.css';

interface Props {
  title: string;
  description: string;
}

const { title, description } = Astro.props;
---

<!doctype html>
<html lang="ca">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800;900&display=swap" rel="stylesheet" />
  </head>
  <body class="bg-white font-sans text-gray-800">
    <slot />
    <script src="../scripts/site.ts"></script>
  </body>
</html>
```

- [ ] **Step 2: Create page composition**

Write `src/pages/index.astro`:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Header from '../components/Header.astro';
import Hero from '../components/Hero.astro';
import History from '../components/History.astro';
import Services from '../components/Services.astro';
import Repertoire from '../components/Repertoire.astro';
import Gallery from '../components/Gallery.astro';
import Contact from '../components/Contact.astro';
import Footer from '../components/Footer.astro';

const title = 'Xaranga Guirigalls | Tarragona';
const description = "Som la Xaranga Guirigalls. Més de 10 anys fent festa pels carrers. Contacta'ns per a la teva festa major, boda o event.";
---

<BaseLayout title={title} description={description}>
  <Header />
  <main>
    <Hero />
    <History />
    <Services />
    <Repertoire />
    <Gallery />
    <Contact />
  </main>
  <Footer />
</BaseLayout>
```

### Task 4: Components

**Files:**
- Create: `src/components/Header.astro`
- Create: `src/components/Hero.astro`
- Create: `src/components/History.astro`
- Create: `src/components/Services.astro`
- Create: `src/components/Repertoire.astro`
- Create: `src/components/Gallery.astro`
- Create: `src/components/Contact.astro`
- Create: `src/components/Footer.astro`

- [ ] **Step 1: Create all section components from the approved design**

Implement the components using Tailwind classes, `src/data/site.ts` arrays, and the same content from the source `index.html`. Use `data-lightbox-src` on gallery buttons and `data-mobile-link`, `data-mobile-toggle`, `data-mobile-menu`, `data-contact-form`, `data-submit-btn`, `data-lightbox`, and `data-lightbox-img` for scripts.

- [ ] **Step 2: Verify component files exist**

Run: `Test-Path -LiteralPath "src\components\Header.astro"; Test-Path -LiteralPath "src\components\Hero.astro"; Test-Path -LiteralPath "src\components\History.astro"; Test-Path -LiteralPath "src\components\Services.astro"; Test-Path -LiteralPath "src\components\Repertoire.astro"; Test-Path -LiteralPath "src\components\Gallery.astro"; Test-Path -LiteralPath "src\components\Contact.astro"; Test-Path -LiteralPath "src\components\Footer.astro"`

Expected: eight `True` lines.

### Task 5: Browser Behavior

**Files:**
- Create: `src/scripts/site.ts`

- [ ] **Step 1: Implement site behavior**

Write `src/scripts/site.ts` with DOMContentLoaded logic for sticky header, menu, scroll spy, reveal, lightbox, and form simulation. Use event listeners and data attributes, not inline handlers.

- [ ] **Step 2: Verify script exists**

Run: `Test-Path -LiteralPath "src\scripts\site.ts"`

Expected: `True`.

### Task 6: Remove Old Entry And Build

**Files:**
- Delete: `index.html`
- Modify if needed: all created Astro files

- [ ] **Step 1: Delete old static HTML after Astro files exist**

Delete `index.html` only after the Astro page, components, data, styles, and script are created.

- [ ] **Step 2: Install dependencies**

Run: `npm install`

Expected: dependencies install and a lockfile is created.

- [ ] **Step 3: Build Astro site**

Run: `npm run build`

Expected: build exits successfully and Astro outputs static files to `dist`.

- [ ] **Step 4: Fix any build errors**

If the build fails, read the exact error, edit only the files related to that error, and rerun `npm run build` until it succeeds.

## Self-Review

- Spec coverage: The plan creates Astro and Tailwind config, splits the page into layout/components/data/scripts, preserves SEO metadata, keeps static output, preserves interactivity, and verifies with a build.
- Placeholder scan: No implementation placeholders remain for scaffold, data, layout, verification, or build tasks. Component and script tasks intentionally defer code body to execution because they are directly transcribed from the existing source with the defined file boundaries and attributes.
- Type consistency: Data export names match component import expectations: `navLinks`, `timelineItems`, `services`, `repertoireItems`, `galleryItems`, and `contact`.
