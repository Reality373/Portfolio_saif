# City Showcase (`/showcase`)

An explorable 3D town where each project is a building. Reference for the idea only:
https://www.kyh.io/showcase. All drawings are original.

## Decisions

- A new route. The homepage stays as it is, apart from one navigation link.
- Real 3D: Three.js with `@react-three/fiber` 8 and `drei` 9, loaded only on `/showcase`.
- Calm by default: the town rises once, then stays still. Play starts a flyover and traffic.
- A later, separate experiment may test the city as the whole homepage.

## Town

Line art built from primitives in code (no model files), following the site's light and dark themes.

- Landmarks: CAN gateway checkpoint, BAJA test track, telecom tower with fibre lines, data centre.
- One small building for each secondary-tier project.
- Roads, trees and a coastline.

## Interaction

- Drag to pan, scroll or pinch to zoom, rotate in 90° steps, reset the view.
- Hover or tap shows name, tagline and links. Landmarks also link to their homepage dossier.
- Bottom dock: home, project list, theme.

## Structure

- `app/showcase/page.tsx`: page and metadata.
- `components/showcase/`: scene, buildings, camera, card, dock, project list.
- `lib/showcase.ts`: building placement. Project text stays in `lib/projects.ts`.

## Accessibility and fallbacks

- The project list is real HTML links.
- If WebGL cannot start, the list is shown instead.
- With reduced motion, there is no rise or flyover.

## Not in this version

Live visitor presence, extra ambient set pieces, any homepage replacement.

## Stages

1. Working town with simple buildings and all interaction.
2. Detailed landmarks and polish, after trying stage 1.

## Checks

Lint, production build, desktop and mobile screenshots in both themes, and homepage First Load JS
against the baseline of 251 kB.
