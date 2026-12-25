# Cutscene redesign: an illustrated 2.5D homepage

Date: 2026-12-04. Branch: `feat/cutscene-redesign` (from `feat/city-showcase`).
Status: direction approved; spec awaiting review.

## Goal

Turn the homepage into a story told in illustrated chapters, inspired by the layered 2.5D story cutscenes in Genshin Impact. Visitors must still be able to read about, and reach, the work as easily as before.

Reference: [The Sad Story of Guizhong and Madame Ping](https://www.youtube.com/watch?v=5LfkVJGk1Dk), reviewed from still frames only.

All art is original. No Genshin characters, logos, interface art or fonts.

## Visual language

| Element | Light: Jade Morning | Dark: Lantern Night |
| --- | --- | --- |
| Sky | `#8fd0e6` → `#d9f2ee` → `#fff3d6` | `#061327` → `#143a58` → `#f1c987` |
| Far / middle / near land | `#a9dcdc` / `#6fb9c2` / `#2f7f93` | `#4a7086` / `#244c66` / `#10304a` |
| Decorative gold (edges, ribbons, particles; never text) | `#e0ad45` | `#ffd27a` |
| Reading panel | `#fffaf0` | `#0d2137` |
| Body text / muted text | `#123f55` / `#3f6270` | `#fff1cf` / `#b9ccd6` |
| Accent text, links and focus ring | `#8a5a0c` | `#ffd27a` |
| Particles | golden leaves | leaves, fireflies, stars |

- Flat shapes with gold outlines, silk ribbons, curling clouds, soft-focus far and near layers, and a static paper grain.
- Cormorant Garamond for headings, Manrope for reading, JetBrains Mono for code and data only. On the homepage, `--font-display` is remapped to Cormorant. Syne stays loaded because `/showcase` uses it. Cormorant runs small, so heading sizes are raised to match.
- Reading surfaces are opaque panels with a thin gold frame. Scenery never sits behind body text.
- Scene colours are CSS variables, so switching theme needs no JavaScript. Text colours must meet WCAG AA in both themes. The text colours above measure at least 5.6:1 on the reading panels.

**Keeping `/showcase` unchanged.** The city page reads the same colour and font variables. New values therefore apply only under `:root:has(.storybook-page)`, where `storybook-page` is the homepage `<main>` class. This also covers dialogs. The existing `:root` values in `fieldbook.css` stay.

## Chapters

Order and section ids stay as they are, so existing links keep working.

| Chapter | Section | Scene | Content treatment |
| --- | --- | --- | --- |
| Prologue | `#intro` | Mountains, ribbons, avatar seen from behind, floating car, phone, chip and board | Name, role, introduction and the two existing links |
| I · The Workshop | `#projects` | Floating islands, one emblem per flagship project | Cover exhibit first, then dossiers as framed scrolls |
| II · The Proving Grounds | `#demos` | A winding road through misty peaks | Framed panel around the demos; simulator internals unchanged |
| III · The Star Chart | `#skills` | Night-blue sky with constellation lines | Six skill cards, one per star group |
| IV · The Archive | `#stories` | Drifting paper and hanging scrolls | Story cards, filters and search restyled |
| Epilogue | `#contact` | Lanterns rising at dusk | Contact copy and links |

Each chapter opens with a scene band carrying its title, and ends in a wavy edge that leads into the next.

Both themes share the same shapes. By day, The Star Chart is a pale sky with gold constellation lines, and stars, fireflies and lanterns become petals and light motes.

**Names.** Header links and the command palette keep their plain names (Work, Playground, Toolkit, Notes, Contact). Chapter titles appear only in the chapter bands, replacing the numbered kickers.

## Structure

New code lives in `components/scene/`:

- `Scene`: a stack of layers with depth. Handles pointer and scroll parallax and pauses when off screen.
- `SceneLayer`: one plane with a `depth` value.
- `Particles`: leaves, fireflies or lanterns, with positions fixed ahead of time so server and client render the same.
- `ChapterBand`: eyebrow, heading and scene for a chapter opening.
- `HeroAvatar`: the stand-in character.
- `art/`: one file of SVG artwork per chapter.

Styles go in `app/styles/storybook.css`, which takes over homepage styling from `fieldbook.css`. Section components keep their current logic and change only markup and styling.

**Avatar swap.** `HeroAvatar` fills a fixed 300 × 460 box and takes no required props. Replacing the stand-in means changing only this component, either with new SVG or with transparent PNG layers (hair, coat, scarf, prop) cut to that box.

## Motion

- Layers animate `transform` and `opacity` only. No animated SVG filters or path morphing.
- Desktop: layers follow the pointer and scroll. Touch: scroll parallax and a slow idle drift.
- `MotionProvider` changes from `reducedMotion="always"` to `"user"`. This also restores Framer Motion movement elsewhere on the site.
- Visitors who ask for reduced motion get a still scene, including no pointer parallax (check `useReducedMotion` in `Scene`).
- A visible "Pause scenery" button stops ambient motion and remembers the choice.
- `docs/REDESIGN.md` gets a note that this spec replaces its "no decorative motion loops" rule.

## Performance

- Art is inline SVG; no new libraries and no image downloads.
- Paper grain is a small tiled image embedded in the CSS, not a live full-screen filter or blend mode.
- Off-screen scenes pause.
- Fewer particles and blurred layers on small screens.
- Headline text renders without waiting for scenery or JavaScript.

## Unchanged

Project data, metrics and story text; the `/showcase` city; the GitHub integration; simulator behaviour. Dialogs (story reader, command palette, recruiter match) pick up the new colours and fonts but keep their layout.

## Build order

Each step leaves the site working and gets its own commit.

1. Colours, fonts, motion setting and scene components.
2. Prologue and header.
3. Chapters I to IV, one at a time.
4. Epilogue, dialogs, and removal of homepage-only fieldbook styles (shared colour values stay).

## Checks

There is no automated test suite. For each step: `npm run lint`, `npm run build`, and screenshots at desktop and phone widths in both themes. At the end, also check keyboard navigation, reduced motion, the pause button, story dialogs, both simulators and resume links.
