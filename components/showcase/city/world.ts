import { BufferGeometry, Shape, ShapeGeometry, Vector3 } from 'three';
import { BLOCK_PITCH, BLOCK_SIZE, GRID_SIZE } from '@/lib/showcase';
import { Builder, TONE, type Vec3 } from './builder';
import { car, house, person, seeded, tree } from './props';

export const ROAD_WIDTH = BLOCK_PITCH - BLOCK_SIZE;
/** Half the width of the paved town, including its outer ring road. */
export const TOWN_HALF = (GRID_SIZE * BLOCK_PITCH) / 2 + ROAD_WIDTH / 2;
export const ROADS = Array.from({ length: GRID_SIZE + 1 }, (_, i) => (i - GRID_SIZE / 2) * BLOCK_PITCH);

const COAST_RADIUS = TOWN_HALF + 17;

/** An irregular, roughly square coastline. */
export const COAST = Array.from({ length: 140 }, (_, i) => {
  const angle = (i / 140) * Math.PI * 2;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const squareness = 1 / Math.pow(cos ** 4 + sin ** 4, 0.25);
  const radius = (COAST_RADIUS + Math.sin(angle * 5) * 3 + Math.sin(angle * 3 + 1) * 2.4) * squareness;
  return [cos * radius, sin * radius] as const;
});

export const coastPoints = (scale: number, y: number) =>
  COAST.map(([x, z]) => new Vector3(x * scale, y, z * scale));

export function landGeometry(scale: number): BufferGeometry {
  const shape = new Shape();
  // The shape is drawn in XY and laid flat, which negates Y into Z.
  COAST.forEach(([x, z], i) =>
    i === 0 ? shape.moveTo(x * scale, -z * scale) : shape.lineTo(x * scale, -z * scale),
  );
  return new ShapeGeometry(shape).rotateX(-Math.PI / 2);
}

/** Roads, crossings, forests, shoreline details: everything outside the blocks. */
export function drawWorld(b: Builder) {
  const rand = seeded(7);
  const span = TOWN_HALF * 2;

  for (const road of ROADS) {
    b.box(road, -0.2, 0, ROAD_WIDTH, 0.04, span, { tone: TONE.road, noEdges: true });
    b.box(0, -0.205, road, span, 0.04, ROAD_WIDTH, { tone: TONE.road, noEdges: true });
  }

  const y = -0.14;
  for (const road of ROADS) {
    for (let block = 0; block < GRID_SIZE; block += 1) {
      const start = ROADS[block] + ROAD_WIDTH / 2;
      // Lane dashes between junctions
      for (let at = start + 1.6; at < start + BLOCK_SIZE - 1.6; at += 1.8) {
        b.box(road, y - 0.02, at + 0.45, 0.1, 0.01, 0.9, { tone: TONE.walk, noEdges: true });
        b.box(at + 0.45, y - 0.02, road, 0.9, 0.01, 0.1, { tone: TONE.walk, noEdges: true });
      }
      // Zebra crossings at both ends
      for (const at of [start + 0.65, start + BLOCK_SIZE - 0.65]) {
        for (let stripe = -1.2; stripe <= 1.2; stripe += 0.48) {
          b.box(road + stripe, y - 0.015, at, 0.24, 0.01, 0.9, { tone: TONE.surface, noEdges: true });
          b.box(at, y - 0.015, road + stripe, 0.9, 0.01, 0.24, { tone: TONE.surface, noEdges: true });
        }
      }
    }
  }

  // Parked cars along the kerbs
  for (const road of ROADS) {
    for (let i = 0; i < GRID_SIZE; i += 1) {
      const at = ROADS[i] + ROAD_WIDTH / 2 + 3 + rand() * 8;
      if (rand() > 0.55) car(b, road + 1.1, at, Math.PI / 2, { tone: rand() > 0.7 ? TONE.dark : TONE.surface });
    }
  }

  // Forest clusters between the town and the shore
  const ring = TOWN_HALF + 7;
  const clusters: [number, number, number][] = [
    [-ring, -30, 26], [-ring, 14, 18], [-ring, 40, 14], [-26, ring, 22], [8, ring, 10], [38, ring, 20],
    [ring, 30, 14], [ring, -8, 20], [ring, -42, 16], [28, -ring, 14], [-8, -ring, 24], [-42, -ring, 16],
    [-ring, -ring, 18], [ring, ring, 8],
  ];
  for (const [cx, cz, count] of clusters) {
    for (let i = 0; i < count; i += 1) {
      tree(b, cx + (rand() - 0.5) * 9, cz + (rand() - 0.5) * 9, rand, 1.25);
    }
  }
  for (let i = 0; i < 90; i += 1) {
    const along = (rand() - 0.5) * span;
    const out = TOWN_HALF + 2 + rand() * 11;
    const side = Math.floor(rand() * 4);
    tree(b, side < 2 ? along : side === 2 ? out : -out, side < 2 ? (side ? out : -out) : along, rand);
  }

  // Farmhouses outside the town
  for (const [x, z, ry] of [[-ring - 1, -6, 1.57], [20, ring + 1, 0], [ring, 12, -1.57], [-34, ring, 0]]) {
    house(b, x, z, ry, rand, 3, 2.2);
    person(b, x + 2.4, z + 1.6, rand);
  }

  // Lighthouse
  const lx = ring + 6;
  const lz = ring + 4;
  b.cylinder(lx, 0, lz, 2.2, 0.5, { tone: TONE.roof }, 2, 16);
  for (let i = 0; i < 5; i += 1) {
    b.cylinder(lx, 0.5 + i * 1.3, lz, 1.2 - i * 0.12, 1.3, { tone: i % 2 ? TONE.dark : TONE.surface }, 1.08 - i * 0.12, 16);
  }
  b.cylinder(lx, 7, lz, 0.95, 0.15, { tone: TONE.roof });
  b.cylinder(lx, 7.15, lz, 0.55, 0.8, { tone: TONE.glass });
  b.cone(lx, 7.95, lz, 0.75, 0.7, { tone: TONE.dark });

  // Wind turbines
  for (const [x, z] of [[-ring - 5, -48], [-ring - 6, -38], [-ring - 4, -58]]) {
    b.cylinder(x, 0, z, 0.35, 9, {}, 0.18, 10);
    b.ball(x, 9, z + 0.2, 0.35);
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * Math.PI * 2 + x;
      const tip: Vec3 = [x + Math.cos(a) * 3.8, 9 + Math.sin(a) * 3.8, z + 0.3];
      b.line([x, 9, z + 0.3], tip, [x + Math.cos(a + 0.18) * 1.2, 9 + Math.sin(a + 0.18) * 1.2, z + 0.3], [x, 9, z + 0.3]);
    }
  }

  // Pier and boats
  const shore = COAST_RADIUS;
  b.box(-14, -0.1, shore + 3, 3, 0.3, 14);
  for (let z = shore - 3; z < shore + 10; z += 2) {
    b.line([-15.4, 0.2, z], [-15.4, 0.8, z], [-15.4, 0.8, z + 2]);
    b.line([-12.6, 0.2, z], [-12.6, 0.8, z], [-12.6, 0.8, z + 2]);
  }
  house(b, -14, shore + 8, 0, rand, 2.2, 1.8);
  for (const [x, z, ry] of [[-8, shore + 9, 0.4], [18, shore + 12, -0.2], [shore + 12, -10, 1.7], [-shore - 11, 18, 1.4]]) {
    b.at(x, -0.15, z, ry, () => {
      b.box(0, 0, 0, 3, 0.45, 1.1, { tone: TONE.roof });
      b.cone(1.9, 0, 0, 0.55, 0.8, { tone: TONE.roof, rz: -Math.PI / 2 }, 4);
      b.line([0, 0.45, 0], [0, 3, 0], [1.4, 0.8, 0], [0, 0.8, 0]);
    });
  }
}
