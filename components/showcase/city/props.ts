import { Builder, TONE, type Style, type Tone, type Vec3 } from './builder';

/** Deterministic random numbers, so the town is identical on every visit. */
export function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Random = ReturnType<typeof seeded>;

export function tree(b: Builder, x: number, z: number, rand: Random, scale = 1) {
  const kind = Math.floor(rand() * 3);
  const s = scale * (0.8 + rand() * 0.4);
  b.cylinder(x, 0, z, 0.05 * s, 0.45 * s, { tone: TONE.mid }, 0.05 * s, 5);
  if (kind === 0) {
    b.ball(x, 0.8 * s, z, 0.45 * s, { tone: TONE.roof });
  } else if (kind === 1) {
    b.ball(x, 1 * s, z, 0.3 * s, { tone: TONE.roof }, [1, 2.2, 1]);
  } else {
    b.cone(x, 0.35 * s, z, 0.55 * s, 0.8 * s, { tone: TONE.roof }, 9);
    b.cone(x, 0.8 * s, z, 0.4 * s, 0.75 * s, { tone: TONE.roof }, 9);
  }
}

export function bush(b: Builder, x: number, z: number, radius = 0.22) {
  b.ball(x, radius * 0.8, z, radius, { tone: TONE.roof }, [1, 0.85, 1]);
}

export function person(b: Builder, x: number, z: number, rand: Random) {
  const tone = rand() > 0.6 ? TONE.dark : TONE.mid;
  b.cylinder(x, 0, z, 0.1, 0.28, { tone }, 0.07, 7);
  b.ball(x, 0.37, z, 0.085, { tone });
}

export function lamp(b: Builder, x: number, z: number) {
  b.line([x, 0, z], [x, 1.25, z]);
  b.ball(x, 1.32, z, 0.1);
}

/** Place a car pointing along +X. Cars are movable, so they are only recorded here. */
export function car(b: Builder, x: number, z: number, ry = 0, style: Style = {}) {
  b.vehicle('car', x, z, ry, style.tone ?? TONE.surface);
}

export function carModel(b: Builder, tone: Tone) {
  b.box(0, 0.12, 0, 1.15, 0.26, 0.56, { tone });
  b.box(-0.08, 0.38, 0, 0.6, 0.24, 0.5, { tone: TONE.glass });
  b.box(-0.08, 0.62, 0, 0.62, 0.04, 0.52, { tone });
  for (const wx of [-0.36, 0.36]) {
    for (const wz of [-0.27, 0.27]) {
      b.cylinder(wx, 0.14, wz - 0.05, 0.13, 0.1, { tone: TONE.dark, rx: Math.PI / 2 }, 0.13, 10);
    }
  }
}

/** A BAJA buggy with a roll cage, pointing along +X. */
export function buggyModel(b: Builder) {
  b.box(0, 0.3, 0, 1.5, 0.22, 0.7, { tone: TONE.mid });
  for (const dz of [-0.32, 0.32]) b.line([-0.5, 0.52, dz], [-0.35, 1.15, dz], [0.2, 1.15, dz], [0.6, 0.52, dz]);
  b.line([-0.35, 1.15, -0.32], [-0.35, 1.15, 0.32]);
  b.line([0.2, 1.15, -0.32], [0.2, 1.15, 0.32]);
  b.ball(-0.1, 0.8, 0, 0.17, { tone: TONE.dark });
  for (const wx of [-0.55, 0.55]) {
    for (const wz of [-0.46, 0.46]) {
      b.cylinder(wx, 0.28, wz - 0.1, 0.28, 0.2, { tone: TONE.dark, rx: Math.PI / 2 }, 0.28, 14);
    }
  }
}

export function roofUnit(b: Builder, x: number, y: number, z: number, rand: Random) {
  if (rand() > 0.8) {
    for (const [dx, dz] of [[-0.22, -0.22], [0.22, -0.22], [0.22, 0.22], [-0.22, 0.22]]) {
      b.line([x + dx, y, z + dz], [x + dx, y + 0.4, z + dz]);
    }
    b.cylinder(x, y + 0.4, z, 0.36, 0.6, { tone: TONE.roof }, 0.36, 12);
    b.cone(x, y + 1, z, 0.4, 0.2, { tone: TONE.roof }, 12);
  } else {
    b.box(x, y, z, 0.6, 0.25, 0.45, { tone: TONE.roof });
    b.box(x, y + 0.25, z, 0.3, 0.05, 0.25, { tone: TONE.mid });
  }
}

/** Raised rim around a flat roof. */
export function parapet(b: Builder, x: number, y: number, z: number, w: number, d: number) {
  const t = 0.14;
  b.box(x, y, z - d / 2 + t / 2, w, 0.18, t);
  b.box(x, y, z + d / 2 - t / 2, w, 0.18, t);
  b.box(x - w / 2 + t / 2, y, z, t, 0.18, d - t * 2);
  b.box(x + w / 2 - t / 2, y, z, t, 0.18, d - t * 2);
}

/** A flat-roofed building with windows, parapet, door and rooftop clutter. */
export function office(
  b: Builder,
  x: number,
  z: number,
  w: number,
  h: number,
  d: number,
  rand: Random,
  mode: 'punched' | 'ribbon' = 'punched',
  y = 0,
) {
  b.box(x, y, z, w, h, d, { windows: { mode, height: mode === 'ribbon' ? 0.8 : 0.95 } });
  parapet(b, x, y + h, z, w + 0.12, d + 0.12);
  const units = 1 + Math.floor(rand() * 2.4);
  for (let i = 0; i < units; i += 1) {
    roofUnit(b, x + (rand() - 0.5) * (w - 1.3), y + h, z + (rand() - 0.5) * (d - 1.3), rand);
  }
  if (y === 0) {
    b.box(x, 0, z + d / 2, 0.7, 0.8, 0.08, { tone: TONE.dark });
    b.box(x, 0.85, z + d / 2 + 0.2, 1.1, 0.08, 0.45, { tone: TONE.roof });
  }
}

/** A stepped tower: each tier smaller than the one below. */
export function tower(b: Builder, x: number, z: number, w: number, d: number, tiers: number[], rand: Random) {
  let y = 0;
  tiers.forEach((height, i) => {
    office(b, x, z, w - i * 1.1, height, d - i * 1.1, rand, 'ribbon', y);
    y += height;
  });
  b.line([x, y, z], [x, y + 1.2, z]);
}

/** A house with a pitched roof, chimney, door and windows, facing +Z. */
export function house(b: Builder, x: number, z: number, ry: number, rand: Random, w = 2.5, d = 2) {
  const h = rand() > 0.72 ? 2.3 : 1.35;
  b.at(x, 0, z, ry, () => {
    b.box(0, 0, 0, w, h, d, { windows: { mode: 'punched', width: 0.72, height: 0.95 } });
    b.roof(0, h, 0, w + 0.3, 0.85, d + 0.35, {}, rand() > 0.6 ? 0.55 : 0);
    if (rand() > 0.35) b.box(w * 0.28, h + 0.25, -d * 0.18, 0.26, 0.75, 0.26);
    b.box(-w * 0.1, 0, d / 2, 0.42, 0.68, 0.06, { tone: TONE.mid });
    b.box(-w * 0.1, 0.74, d / 2 + 0.16, 0.7, 0.07, 0.36, { tone: TONE.roof, rx: 0.25 });
  });
}

/** Lamps, young trees, bollards and passers-by along all four kerbs of a block. */
export function kerbside(b: Builder, rand: Random) {
  const edge = 6.72;
  for (let side = 0; side < 4; side += 1) {
    b.at(0, 0, 0, (side * Math.PI) / 2, () => {
      for (let x = -5.4; x <= 5.5; x += 1.8) {
        const pick = rand();
        if (pick < 0.2) lamp(b, x, edge);
        else if (pick < 0.42) tree(b, x, edge - 0.1, rand, 0.55);
        else if (pick < 0.62) person(b, x + (rand() - 0.5), edge - 0.15, rand);
        else if (pick < 0.72) b.cylinder(x, 0, edge, 0.09, 0.3, { tone: TONE.mid }, 0.09, 6);
        else if (pick < 0.78) b.box(x, 0, edge - 0.1, 0.8, 0.2, 0.25, { tone: TONE.roof });
      }
    });
  }
}

/** A row of marked bays along X, most of them occupied. */
export function parking(b: Builder, x: number, z: number, bays: number, rand: Random) {
  const width = 0.95;
  const left = x - (bays * width) / 2;
  b.box(x, 0, z, bays * width + 0.2, 0.015, 1.6, { tone: TONE.road });
  for (let i = 0; i <= bays; i += 1) b.line([left + i * width, 0.03, z - 0.7], [left + i * width, 0.03, z + 0.7]);
  for (let i = 0; i < bays; i += 1) {
    if (rand() > 0.3) {
      const tone = rand() > 0.75 ? TONE.dark : rand() > 0.5 ? TONE.roof : TONE.surface;
      car(b, left + (i + 0.5) * width, z, Math.PI / 2, { tone });
    }
  }
}

export function lawn(b: Builder, x: number, z: number, w: number, d: number, rand: Random, trees = 0) {
  b.box(x, 0, z, w, 0.025, d, { tone: TONE.grass });
  for (let i = 0; i < trees; i += 1) {
    tree(b, x + (rand() - 0.5) * (w - 0.6), z + (rand() - 0.5) * (d - 0.6), rand, 0.85);
  }
}

export function fence(b: Builder, points: Vec3[]) {
  b.line(...points.map(([x, , z]): Vec3 => [x, 0.28, z]));
  for (const [x, , z] of points) b.line([x, 0, z], [x, 0.28, z]);
}
