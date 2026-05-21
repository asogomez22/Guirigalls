# Netlify Deploy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Configure the Astro static site so Netlify builds and publishes it correctly.

**Architecture:** Add a root Netlify configuration file. The project remains a static Astro site that builds with `npm run build` and publishes Astro's default `dist` output directory.

**Tech Stack:** Astro, Netlify, npm.

---

## File Structure

- Create: `netlify.toml` for Netlify build and publish settings.

### Task 1: Netlify Configuration

**Files:**
- Create: `netlify.toml`

- [ ] **Step 1: Confirm no Netlify config exists**

Run: `Test-Path -LiteralPath "netlify.toml"`

Expected: `False`

- [ ] **Step 2: Create Netlify config**

Create `netlify.toml` with this content:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

- [ ] **Step 3: Run production build**

Run: `npm run build`

Expected: Astro finishes successfully and writes the static site to `dist`.

### Task 2: Deployment Notes

**Files:**
- Modify: `docs/superpowers/specs/2026-05-21-netlify-deploy-design.md`

- [ ] **Step 1: Confirm spec documents final settings**

Verify the spec includes:

```markdown
- Build command: `npm run build`
- Publish directory: `dist`
- No server functions or SSR adapter are needed.
```

- [ ] **Step 2: Commit if repository support exists**

Run: `git status`

Expected: If this directory is a git repository, stage and commit `netlify.toml`, this plan, and the spec. If it is not a git repository, skip the commit.
