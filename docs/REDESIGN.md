# Editorial Portfolio Redesign

## Direction

The selected direction is editorial: oversized typography, strong project storytelling, and restrained motion. A warm paper default, charcoal type, fine rules, and generous whitespace frame the work. Saved theme preferences remain respected. The hero introduces the engineer and indexes four case studies; each opens with its question and approach before measured outcomes. Interactive diagrams and simulations are optional companions inside the demos section.

## References and decisions

- [Bruno Simon](https://bruno-simon.com/): make the interaction express the engineer’s specialty. Apply this through a lightweight system explorer connected to real projects.
- [React Bits](https://www.reactbits.dev/get-started/index): references for spotlight cards, text entrances, and hover feedback. Build small original components with the existing Framer Motion dependency.
- [Syne](https://fonts.google.com/specimen/Syne) + [Manrope](https://fonts.google.com/specimen/Manrope): expressive display typography paired with quieter body copy. Retain JetBrains Mono for annotations.
- [Cabinet Grotesk](https://www.fontshare.com/fonts/cabinet-grotesk): an alternative display direction for a softer, editorial iteration.
- [Motion accessibility](https://motion.dev/docs/react-accessibility): respect reduced motion, keep keyboard focus visible, and make essential interactions available by touch.

## First implementation

1. Establish shared color, typography, spacing, focus, and motion foundations.
2. Introduce a broad typographic masthead, personal introduction, and a four-project reading index.
3. Lead with project questions, engineering decisions, measured outcomes, and expandable technical narratives. Keep illustrative figures quiet and remove hover-driven preview switching.
4. Restyle section headings and contact area while retaining stories, simulators, resume downloads, theme controls, and recruiter tools.

## Ideas for subsequent iterations

- A guided “60-second tour” linking three engineering decisions to their outcomes.
- A fault-injection challenge in the existing CAN simulator, with an explanation of why each frame passes or fails.
- Original hardware photography with annotated board hotspots, once suitable photographs are available.
- A case-study comparison view: constraint, decision, tradeoff, measured result.

## Validation and branch policy

Work on `redesign/engineering-studio` in focused commits. Leave the branch unmerged. Preserve pre-existing uncommitted changes and stage redesign files explicitly. Run ESLint and a production build; check responsive layouts, keyboard operation, theme contrast, and reduced motion in a browser when one is available. Project metrics remain sourced from existing repository data.

## Initial studio-pass verification

- `npm run lint`: passed without warnings.
- `npm run build`: passed, including TypeScript validation and static page generation. Font downloads required network access.
- Production HTTP checks: homepage returned 200; one main heading; 13 unique element IDs; all 10 rendered section links resolved; all four flagship projects present.
- All 12 public resume PDFs returned valid PDF responses.
- Preview: `npm start -- --hostname 127.0.0.1 --port 3210`.
- Checks ran against the working tree, including the contributor’s pre-existing changes. Those changes remain uncommitted; only redesign changes were staged.
- Browser automation was unavailable. Desktop/mobile screenshots, touch interactions, keyboard flows, and visual theme/reduced-motion checks still need browser review. Responsive CSS, native disclosure controls, keyboard preview handling, and reduced-motion settings are implemented; they have not been visually verified.


## Editorial refinement

The user selected the editorial direction after the initial studio pass. The hero is now static and typographic; the project index replaces the dashboard. New visitors start in light mode, while saved dark/system settings remain intact. MotionConfig disables transform/layout animation; fades and deliberate preview controls remain. Demos start closed and mount their simulation on request. Case-study summaries are drawn from `lib/projects.ts` and stored in `lib/projectEditorial.ts`.

Keep the existing `redesign/engineering-studio` branch name for continuity. Continue focused commits and leave it unmerged. The browser-review limitation above still applies.
