# Footer Credit Hero Placeholder Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add TarracoWebs credit in the footer and replace the hero gradient with a placeholder image background.

**Architecture:** Modify only the existing Astro components that own the footer and hero sections. Keep data flow and scripts unchanged because this is presentational/content-only.

**Tech Stack:** Astro, Tailwind CSS.

---

## File Structure

- Modify `src/components/Footer.astro`: replace the current handmade-code footer text with a linked TarracoWebs credit.
- Modify `src/components/Hero.astro`: use an inline SVG data URI placeholder image as the hero background and keep a dark overlay for text contrast.

## Tasks

### Task 1: Footer Credit

**Files:**
- Modify: `src/components/Footer.astro`

- [ ] **Step 1: Replace the right footer note**

Change the second footer bottom paragraph to:

```astro
<p>
  Desenvolupada per
  <a href="https://tarracowebs.com" target="_blank" rel="noopener noreferrer" class="font-semibold text-white transition-colors hover:text-primary">TarracoWebs</a>
</p>
```

### Task 2: Hero Placeholder Image

**Files:**
- Modify: `src/components/Hero.astro`

- [ ] **Step 1: Replace gradient background classes**

Update the opening `<section>` to remove the green gradient background and use an image-style placeholder background:

```astro
<section id="inici" class="relative flex min-h-[600px] h-screen items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat" style="background-image: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%221920%22 height=%221080%22 viewBox=%220 0 1920 1080%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 x2=%221%22 y1=%220%22 y2=%221%22%3E%3Cstop stop-color=%22%2319c93b%22/%3E%3Cstop offset=%221%22 stop-color=%22%23000000%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%221920%22 height=%221080%22 fill=%22url(%23g)%22/%3E%3Ccircle cx=%22480%22 cy=%22540%22 r=%22280%22 fill=%22%23ffffff%22 opacity=%220.08%22/%3E%3Ccircle cx=%221440%22 cy=%22380%22 r=%22340%22 fill=%22%23000000%22 opacity=%220.22%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-family=%22Inter, Arial, sans-serif%22 font-size=%2272%22 font-weight=%22900%22 fill=%22%23ffffff%22 opacity=%220.88%22%3EImatge Hero Guirigalls%3C/text%3E%3C/svg%3E')">
```

- [ ] **Step 2: Strengthen overlay for readability**

Replace the decorative overlay immediately inside the section with:

```astro
<div class="absolute inset-0 z-[1] bg-black/45"></div>
```

### Task 3: Verify

**Files:**
- Verify: all modified files

- [ ] **Step 1: Build**

Run: `npm run build`

Expected: Astro build completes successfully and generates `dist/index.html`.

## Self-Review

- Spec coverage: footer credit and hero placeholder are both covered.
- Placeholder scan: The hero uses an explicit temporary placeholder image, which is the requested content, not an unresolved implementation placeholder.
- Type consistency: No TypeScript APIs changed.
