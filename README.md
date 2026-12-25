# Saif Shikalgar's portfolio

A home page with a small 3D race car that brakes for a cone, and a page for each of 15 projects. It belongs at [saifx.space](https://saifx.space).

![The home page: the name SAIF in large 3D letters, a race car and a cone on yellow](<app/(portfolio)/opengraph-image.jpg>)

## Things to try

- Drive the race car and try to hit a cone. It brakes by itself. Or turn the lights off.
- Take the race car, the CAN firewall, the fibre app or the photo search apart with the slider on its page.
- Send a fake message to the CAN firewall.
- Race Python against Rust on the Speed Demon page.
- Set a risk score on the SecureScan page, using the script's own rules.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # the check to run before a commit, with npm run lint
```

No keys or settings are needed.

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/work.ts` | Every project: text, pictures, steps and colours. Start here to change words. |
| `components/work/` | The pages. `demos/` holds the parts you can play with. |
| `lib/stage/` | The 3D scene, drawn with three.js in one canvas that all pages share. |
| `app/(portfolio)/` | Routes, styles and the not-found page. |
| `app/(archive)/showcase` | An earlier design, kept for reference. |
| `scripts/look.mjs` | Opens a page in a hidden Chrome, acts on it and takes pictures. |
| `scripts/share.mjs` | Makes the link preview picture for each project. |
| `scripts/check-rules.mjs` | Checks the scoring and link rules copied from two projects. |
| `scripts/check-car.mjs` | Checks that the car always stops before a cone. |

To add a project, add an entry and a colour in `lib/work.ts`, put its pictures in `public/work/`, then run `scripts/share.mjs`.

The site works without 3D, with reduced motion and with a keyboard alone.

Built with Next.js, React, TypeScript and three.js.
