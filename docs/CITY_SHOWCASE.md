# City Showcase (`/showcase`)

An explorable 3D town where each project is a building. Reference for the idea only:
https://www.kyh.io/showcase. All drawings are original.

## Decisions

- A new route. The homepage stays as it is, apart from one navigation link.
- Real 3D: Three.js with `@react-three/fiber` 8 and `drei` 9, loaded only on `/showcase`.
- Calm by default: the town rises once, then stays still. Play starts a flyover and traffic.
- A later, separate experiment may test the city as the whole homepage.

## Town

A dense 6×6 grid of blocks drawn in code (no model files), on an island with a coast, forests,
pier, boats, wind turbines and a lighthouse.

- Monochrome ink style: heavy outlines, three-tone shading with halftone, procedural windows.
  Colour is reserved for the project pins.
- One themed block for every non-minor project; the plan is in `lib/showcase.ts`.
- Scenery districts: downtown, mid-rise, houses, parks, plaza, sports ground.
- Light and dark themes.
- Each block is merged into a few draw calls (`components/showcase/city/builder.ts`).

## Interaction

- Drag to pan, scroll or pinch to zoom, rotate in 90° steps, reset the view.
- Hover or tap shows name, tagline and links. Landmarks also link to their homepage dossier.
- Bottom dock: home, project list, theme.

## Structure

- `app/showcase/page.tsx`: page and metadata.
- `components/showcase/`: page shell, scene, camera, project pins and card, project list.
- `components/showcase/city/`: drawing engine, props, districts, landmarks, surroundings.
- `lib/showcase.ts`: town plan. Project text stays in `lib/projects.ts`.

To add a project drawing, add a function in `city/landmarks.ts`, a pin in `city/pins.ts` and a
cell in the town plan. A new project without these takes over a house block.

## Accessibility and fallbacks

- The project list is real HTML links.
- If WebGL cannot start, the list is shown instead.
- With reduced motion, there is no rise or flyover.

## Not in this version

Live visitor presence, extra ambient set pieces, any homepage replacement.

## Checks

Lint, production build, desktop and mobile screenshots in both themes, and homepage First Load JS
against the baseline of 251 kB.
