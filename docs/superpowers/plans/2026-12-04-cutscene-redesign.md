# Cutscene Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the homepage into illustrated 2.5D chapters, per `docs/superpowers/specs/2026-12-04-cutscene-redesign-design.md`.

**Architecture:** Existing components already read shared colour variables, so a scoped override under `:root:has(.storybook-page)` retints the homepage and its dialogs without touching `/showcase`. A small `components/scene/` kit renders SVG layers moved by CSS variables; sections keep their logic.

**Tech Stack:** Next.js 14, React 18, inline SVG, CSS, Framer Motion (existing). No new dependencies.

This is a compact plan, executed inline by its author: it fixes files, interfaces and checks, and leaves the code to the commits. There is no test framework, so every task ends with `npm run lint`, `npm run build` and a commit.

## Interfaces

- `Scene({ className?, children })`: client. Sets `--px`, `--py` (-0.5..0.5) and `--sy` on its element; sets `data-offscreen` when not visible; no parallax under reduced motion or when paused.
- `SceneLayer({ depth, className?, children })`: one absolute plane shifted by `depth` pixels.
- `Particles({ kind: 'leaf' | 'mote' | 'lantern', count })`: deterministic CSS-animated particles.
- `ChapterBand({ art, chapter, title, lede, headingId? })` with `art: 'workshop' | 'grounds' | 'stars' | 'archive' | 'lanterns'`.
- `HeroAvatar()`: no props, 300 × 460 box.
- `SceneryToggle()`: sets `html[data-scenery="paused"]`, stored in `localStorage` key `saif-portfolio-scenery`.

### Task 1: Theme, fonts, motion, scene kit
- [ ] Create `app/styles/storybook.css` (tokens, scene variables, layers, frames, band) and import it after `fieldbook.css` in `app/layout.tsx`.
- [ ] Add Cormorant Garamond as `--font-cutscene` in `app/layout.tsx`.
- [ ] `components/MotionProvider.tsx`: `reducedMotion="user"`.
- [ ] Create `components/scene/{Scene,SceneLayer,Particles,SceneryToggle}.tsx`.
- [ ] `app/page.tsx`: `fieldbook-page` becomes `storybook-page`; render `SceneryToggle`.

### Task 2: Prologue and header
- [ ] Create `components/scene/HeroAvatar.tsx` and `components/scene/art/HeroArt.tsx`.
- [ ] Rewrite `components/StudioHero.tsx` with the same copy and links.
- [ ] Move `CoverExhibit` into `ProjectsSection` and recolour its drawing.

### Task 3: Chapters I to IV
- [ ] Create `components/scene/ChapterBand.tsx` and `components/scene/art/ChapterArt.tsx`.
- [ ] Use the band in `ProjectsSection`, `InteractiveDemos`, `SkillsSection`, `StoriesSection`; frame their panels. One commit per chapter group.

### Task 4: Epilogue and cleanup
- [ ] `components/Footer.tsx`: lantern band and framed contact panel.
- [ ] Remove dead `.folio-cover*` and `.fieldbook-page` rules from `fieldbook.css`; keep its `:root` values.
- [ ] Add the note to `docs/REDESIGN.md`.

### Task 5: Verify
- [ ] Screenshots at 1440px and 390px in both themes; no horizontal overflow; no console errors.
- [ ] Check keyboard focus, reduced motion, pause button, story dialog, both simulators, resume links, and that `/showcase` looks as before.
