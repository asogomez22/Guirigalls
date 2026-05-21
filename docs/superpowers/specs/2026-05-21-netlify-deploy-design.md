# Netlify Deploy Design

## Context

The site is an Astro static project. `package.json` already exposes `npm run build`, and Astro outputs the production site to `dist` by default.

## Chosen Approach

Use Netlify's standard static-site configuration with a root `netlify.toml` file.

## Deployment Settings

- Build command: `npm run build`
- Publish directory: `dist`
- No server functions or SSR adapter are needed.

## Verification

Run `npm run build` locally and confirm Astro completes successfully.
