# Engineering Fieldbook

> The homepage now follows `docs/superpowers/specs/2026-12-04-cutscene-redesign-design.md`, which replaces the "no decorative motion loops" rule below.

## Selected direction

The user selected an engineering fieldbook after reviewing the studio and editorial passes: cobalt diagrams, numbered project dossiers, annotated artifacts, and a switchable cover exhibit. Keep editorial readability and restrained motion, but give the work a visual identity based on the actual systems.

The cover introduces Saif by name. Four selectable exhibits represent CAN security, FiberOpticCalc, autonomous vehicle control, and local AI search. Each has its own drawing, conceptual layers, description, and project link. An assemble/separate control changes the diagram; nothing auto-rotates. Drawings are explicitly conceptual, not physical CAD or screenshots.

## Concepts considered

| Concept | Strength | Decision |
| --- | --- | --- |
| Engineering fieldbook | Connects diagrams, project evidence, and engineering notes in one identity | Selected by the user |
| Signal atlas | Reveals connections between projects through a navigable map | Possible future overview; adds navigation complexity |
| Exhibition catalogue | Gives every project a bold visual poster | Better with original hardware photography |

## Research and interpretation

- [Pentagram / Yale Engineering](https://www.pentagram.com/work/yale-engineering): a consistent engineering motif connects typography, diagrams, and motion. Here, numbered layers and registration marks form an original identity around Saif’s systems.
- [Lusion](https://lusion.co/work): an interactive object can carry the introduction. Apply this with lightweight original SVG exhibits and explicit controls.
- [Instrument](https://www.instrument.com/): reference for project-led presentation and clear hierarchy.
- [Syne](https://fonts.google.com/specimen/Syne), [Manrope](https://fonts.google.com/specimen/Manrope), and JetBrains Mono provide display, reading, and annotation roles.
- [Motion accessibility](https://motion.dev/docs/react-accessibility): keep reduced-motion support and touch/keyboard alternatives.

## Design rules

- Paper and charcoal surfaces; cobalt as the central graphic color. Respect saved light/dark preferences.
- Large type gets generous line height, safe responsive sizing, and room for descenders. Do not mask or crop headlines.
- Menus and reading surfaces are opaque. Use supported Tailwind utilities or explicit CSS; `/98` is absent from this project’s default opacity scale.
- Dossiers begin with the question, approach, and measured results. Full technical narratives remain expandable.
- Artifacts are illustrations unless an actual image is supplied. Preserve project metrics from existing repository data.
- Interactions are deliberate: select a project, separate layers, open a dossier, or start a demo. Avoid autoplay and decorative motion loops.

## Reported defects addressed

- Removed the oversized “Engineering, with intent” masthead; the new name layout uses safer sizing and 1.18 line height.
- Replaced unsupported `bg-ink-950/98` with opaque surfaces in the resume menu, mobile navigation, and GitHub preview.
- Resume dropdown opens explicitly on click, exposes expanded state, and supports Escape with focus restoration.
- Resume panels and mobile navigation have viewport-aware scroll limits.

## Verification and branch policy

Work remains on `redesign/engineering-studio` for continuity. Commit focused batches, preserve pre-existing edits, and do not merge.

- ESLint and production build passed for the completed fieldbook, including the dossier index.
- Generated CSS includes the solid menu background; no unsupported `/98` surface classes remain in components.
- Measured text/background contrast: light body 15.22:1, light annotations 5.01:1, dark body 15.67:1, dark annotations 7.00:1, and cobalt annotations 5.30:1.
- Preview command: `npm start -- --hostname 127.0.0.1 --port 3210`.
- Browser control is unavailable in this session. Screenshots, actual glyph rendering, menu interaction, and responsive visual inspection remain unverified. Build and HTML/CSS checks are not substitutes for browser QA.
- Checks run against the working tree, including pre-existing changes. Only this task’s edits are committed.

## Further ideas

- Original hardware photographs with inspectable board annotations.
- A short constraint → decision → result reading path through three projects.
- A fault-injection exercise inside the existing CAN demo, with an explanation for each accepted or rejected message.
