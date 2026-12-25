# City Showcase (`/showcase`)

An explorable 3D town where each project is a building. Reference for the idea only:
https://www.kyh.io/showcase. All drawings are original.

## Decisions

- A new route. The homepage stays as it is, apart from one navigation link.
- Real 3D: Three.js with `@react-three/fiber` 8 and `drei` 9, loaded only on `/showcase`.
- Alive by default: the town keeps moving until paused. The camera tour is opt-in.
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
- The town is alive by default: traffic, walking residents, the blimp and speech bubbles. Only the
  pause button stops it.
- The guided tour is a separate toggle. Moving the camera holds it for a few seconds, and an open
  card holds it until closed. Nothing switches it off but its button.
- Every car and buggy can be picked up and dropped (drag with a mouse, press and hold on touch);
  on a road it drives off. Tapping one plays a
  trick. Residents and the blimp can be tapped too.
- Popup text lives in `lib/showcaseChatter.ts`. Facts there must match `lib/projects.ts`.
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
- With reduced motion, the town starts paused (play opts in), with no rise, tour or tricks.
- This page departs from the no-autoplay rule in `REDESIGN.md`, by request.

## Not in this version

Live visitor presence, extra ambient set pieces, any homepage replacement.

## Checks

Lint, production build, desktop and mobile screenshots in both themes, and homepage First Load JS
against the baseline of 251 kB.
