import { Builder, TONE, type Vec3 } from './builder';
import { bush, car, fence, house, lamp, office, parapet, person, tower, tree, type Random } from './props';

export type District = 'houses' | 'midrise' | 'downtown' | 'park' | 'plaza' | 'sports';

function houses(b: Builder, rand: Random) {
  // Lot lines dividing the yards.
  b.line([-6, 0.02, 0], [6, 0.02, 0]);
  for (const x of [-2, 2]) b.line([x, 0.02, -6], [x, 0.02, 6]);

  for (const x of [-4.1, 0, 4.1]) {
    for (const z of [-3.9, 3.9]) {
      house(b, x + (rand() - 0.5) * 0.4, z, z > 0 ? 0 : Math.PI, rand);
      if (rand() > 0.45) tree(b, x + (rand() - 0.5) * 2.4, z > 0 ? 1.2 : -1.2, rand, 0.8);
      if (rand() > 0.4) bush(b, x + 1.6, z + (rand() - 0.5) * 2);
    }
  }
  // A middle row, turned to face the side streets.
  house(b, -4.4, 0, -Math.PI / 2, rand, 2.2, 1.9);
  house(b, 0, 0, 0, rand, 2.2, 1.7);
  house(b, 4.4, 0, Math.PI / 2, rand, 2.2, 1.9);
  for (const z of [-1.9, 1.9]) {
    fence(b, [[-5.8, 0, z], [-4, 0, z], [-2, 0, z]]);
    fence(b, [[2, 0, z], [4, 0, z], [5.8, 0, z]]);
    bush(b, -1.8, z * 0.4);
    tree(b, 2.1, z * 0.3, rand, 0.75);
  }
  for (let i = 0; i < 3; i += 1) person(b, (rand() - 0.5) * 10, 6 - rand() * 0.4, rand);
}

function midrise(b: Builder, rand: Random) {
  if (rand() > 0.5) {
    office(b, -0.3, -2.9, 11, 4 + rand() * 2.5, 4.4, rand, 'ribbon');
    office(b, -2.9, 3, 5.4, 3 + rand() * 3, 4.6, rand);
    office(b, 3.3, 3, 4.6, 2.2 + rand() * 2, 4.6, rand);
  } else {
    for (const x of [-3.1, 3.1]) {
      for (const z of [-3.1, 3.1]) office(b, x, z, 4.8, 2.8 + rand() * 4, 4.8, rand);
    }
  }
  for (const x of [-4, 0, 4]) lamp(b, x, 6.2);
  for (let i = 0; i < 4; i += 1) person(b, (rand() - 0.5) * 12, rand() > 0.5 ? 6 : 0.1, rand);
}

function downtown(b: Builder, rand: Random) {
  tower(b, -2.6, -2.4, 6, 6, [5 + rand() * 3, 3 + rand() * 2, 2], rand);
  office(b, 3.6, -3, 4.2, 7 + rand() * 5, 4.8, rand, 'ribbon');
  office(b, -1.5, 3.6, 8.2, 3.2 + rand() * 1.6, 3.8, rand, 'ribbon');
  office(b, 4.3, 3.2, 3.2, 5 + rand() * 3, 4.4, rand);
  for (const x of [-5, -1, 3]) lamp(b, x, 6.3);
  for (let i = 0; i < 5; i += 1) person(b, (rand() - 0.5) * 12, 6.1 - rand() * 0.3, rand);
}

function park(b: Builder, rand: Random) {
  b.box(0, 0, 0, 12.4, 0.03, 12.4, { tone: TONE.grass });
  b.box(0, 0.03, 0, 1.1, 0.02, 12.4, { tone: TONE.walk, noEdges: true });
  b.line([-0.55, 0.06, -6.2], [-0.55, 0.06, 6.2]);
  b.line([0.55, 0.06, -6.2], [0.55, 0.06, 6.2]);
  // Pond
  b.cylinder(-3.2, 0.03, 2.4, 2, 0.05, { tone: TONE.water }, 2, 28);
  b.ring(-3.2, 0.09, 2.4, 1.4);
  for (let i = 0; i < 22; i += 1) {
    const x = (rand() - 0.5) * 11.4;
    const z = (rand() - 0.5) * 11.4;
    const onPath = Math.abs(x) < 1.1;
    const inPond = Math.hypot(x + 3.2, z - 2.4) < 2.4;
    if (!onPath && !inPond) tree(b, x, z, rand);
  }
  for (const z of [-3, 1, 4]) {
    b.box(0.95, 0.03, z, 0.25, 0.22, 0.9, { tone: TONE.roof });
    person(b, 0.1, z + 0.8, rand);
  }
}

function plaza(b: Builder, rand: Random) {
  for (const radius of [2.6, 4.2, 5.7]) b.ring(0, 0.02, 0, radius);
  b.cylinder(0, 0, 0, 1.9, 0.35, { tone: TONE.surface }, 1.9, 28);
  b.cylinder(0, 0.35, 0, 1.55, 0.06, { tone: TONE.water }, 1.55, 28);
  b.cylinder(0, 0.35, 0, 0.28, 0.9, {}, 0.2, 12);
  b.cylinder(0, 1.25, 0, 0.7, 0.14, {}, 0.8, 20);
  b.ball(0, 1.65, 0, 0.2);
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    lamp(b, Math.cos(angle) * 4.2, Math.sin(angle) * 4.2);
  }
  // Market stalls
  for (const [x, z, ry] of [[-4.6, -4.6, 0.5], [4.7, -4.4, -0.5], [-4.8, 4.4, -0.5]]) {
    b.at(x, 0, z, ry, () => {
      b.box(0, 0, 0, 1.8, 0.7, 1.1);
      for (const dx of [-0.85, 0.85]) b.line([dx, 0.7, 0.5], [dx, 1.3, 0.5]);
      b.roof(0, 1.3, 0, 2.1, 0.4, 1.5, { tone: TONE.dark });
    });
  }
  for (const [x, z] of [[-5.6, 0], [5.6, 0], [0, -5.7], [0, 5.7], [5.2, 5.2]]) tree(b, x, z, rand, 1.1);
  for (const radius of [3.4, 4.9]) {
    for (let i = 0; i < 6; i += 1) bush(b, Math.cos(i + radius) * radius, Math.sin(i + radius) * radius);
  }
  for (let i = 0; i < 12; i += 1) {
    const angle = rand() * Math.PI * 2;
    const radius = 2.5 + rand() * 3;
    person(b, Math.cos(angle) * radius, Math.sin(angle) * radius, rand);
  }
}

function sports(b: Builder, rand: Random) {
  b.box(0, 0, -1.6, 10, 0.04, 6.4, { tone: TONE.roof });
  const y = 0.07;
  b.line([-4.6, y, -4.4], [4.6, y, -4.4], [4.6, y, 1.2], [-4.6, y, 1.2], [-4.6, y, -4.4]);
  b.line([0, y, -4.4], [0, y, 1.2]);
  b.ring(0, y, -1.6, 1.1);
  for (const x of [-4.6, 4.6]) {
    b.line([x, 0, -2.4], [x, 1.1, -2.4], [x, 1.1, -0.8], [x, 0, -0.8]);
  }
  // Bleachers
  for (let i = 0; i < 4; i += 1) b.box(0, 0, 2.9 + i * 0.55, 9, 0.28 * (i + 1), 0.55);
  for (let i = 0; i < 9; i += 1) person(b, (rand() - 0.5) * 8, (rand() - 0.5) * 4.5 - 1.6, rand);
  for (const x of [-5.6, 5.6]) tree(b, x, 4.6, rand);
  car(b, -3.5, -5.5);
  car(b, -1.8, -5.5, 0, { tone: TONE.dark });
}

const DISTRICTS: Record<District, (b: Builder, rand: Random) => void> = {
  houses,
  midrise,
  downtown,
  park,
  plaza,
  sports,
};

export function drawDistrict(b: Builder, district: District, rand: Random) {
  const quarterTurns = district === 'park' ? Math.floor(rand() * 4) : 0;
  b.at(0, 0, 0, (quarterTurns * Math.PI) / 2, () => DISTRICTS[district](b, rand));
}

/** Shared helper for landmarks that need an ordinary flat-roofed wing. */
export function wing(b: Builder, position: Vec3, size: Vec3, windows: 'punched' | 'ribbon' = 'punched') {
  const [x, y, z] = position;
  const [w, h, d] = size;
  b.box(x, y, z, w, h, d, { windows: { mode: windows } });
  parapet(b, x, y + h, z, w + 0.12, d + 0.12);
}
