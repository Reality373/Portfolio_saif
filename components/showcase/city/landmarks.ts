import { Builder, TONE, type Vec3 } from './builder';
import { wing } from './districts';
import { bush, car, fence, house, lamp, lawn, office, parking, person, roofUnit, tree, type Random } from './props';

type Landmark = (b: Builder, rand: Random) => void;

function crowd(b: Builder, rand: Random, count: number, z = 5.6, spread = 11) {
  for (let i = 0; i < count; i += 1) person(b, (rand() - 0.5) * spread, z + rand() * 0.7, rand);
}

/** A vertical disc facing +Z, for dishes, clock faces, reels and wheels. */
function disc(b: Builder, x: number, y: number, z: number, radius: number, depth = 0.2, tone: 0 | 3 | 4 | 5 | 10 = 0) {
  b.cylinder(x, y, z - depth / 2, radius, depth, { tone, rx: Math.PI / 2 }, radius, 28);
}

function columns(b: Builder, y: number, z: number, from: number, to: number, count: number, h: number) {
  for (let i = 0; i < count; i += 1) {
    b.cylinder(from + ((to - from) * i) / (count - 1), y, z, 0.18, h, {}, 0.15, 10);
  }
}

/** CAN Firewall: a gatehouse that lets traffic through and stops an intruder. */
const canFirewall: Landmark = (b, rand) => {
  // The bus road
  b.box(0, 0, 1.6, 13, 0.04, 2.6, { tone: TONE.road });
  for (let x = -6; x <= 6; x += 1.2) b.line([x, 0.06, 1.6], [x + 0.6, 0.06, 1.6]);
  // Gate arch
  for (const z of [-0.1, 3.3]) wing(b, [0.2, 0, z], [1.1, 2.9, 0.8]);
  b.box(0.2, 2.9, 1.6, 1.4, 0.75, 4.5, {});
  b.sign('CAN FIREWALL', 0.93, 3.28, 1.6, 3.8, Math.PI / 2);
  // Boom barrier with stripes
  b.cylinder(-0.7, 0, 0.35, 0.12, 0.9, { tone: TONE.dark });
  for (let i = 0; i < 6; i += 1) b.box(-0.7, 0.85, 0.6 + i * 0.4, 0.14, 0.14, 0.4, { tone: i % 2 ? TONE.dark : TONE.surface });
  car(b, -2.4, 1.2, 0, { tone: TONE.dark });
  car(b, -4.3, 1.2);
  car(b, 2.6, 2.2, Math.PI);
  car(b, 4.6, 2.2, Math.PI);
  // A giant controller board with its chip
  b.box(-2.4, 0, -3.4, 6.4, 0.3, 4.4, { tone: TONE.roof });
  b.box(-2.4, 0.3, -3.4, 2.1, 0.5, 2.1, { tone: TONE.dark });
  for (let i = -3; i <= 3; i += 1) {
    b.box(-2.4 + i * 0.28, 0.3, -2.2, 0.1, 0.08, 0.35);
    b.box(-1.2, 0.3, -3.4 + i * 0.28, 0.35, 0.08, 0.1);
    b.line([-2.4 + i * 0.28, 0.32, -2], [-2.4 + i * 0.5, 0.32, -1.35]);
  }
  for (const x of [-5, -4.3]) b.cylinder(x, 0.3, -4.8, 0.28, 0.6, { tone: TONE.mid });
  b.box(-4.7, 0.3, -2.4, 1, 0.35, 1);
  // Guard house
  wing(b, [3.9, 0, -3.2], [3.4, 2.2, 3]);
  b.line([3.9, 2.4, -3.2], [3.9, 3.9, -3.2]);
  disc(b, 3.9, 3.7, -3.2, 0.45);
  crowd(b, rand, 4);
  for (const x of [-5.5, -3, 3, 5.5]) lamp(b, x, 4.2);
};

/** FiberOpticCalc: a telecom exchange, a lattice mast and fibre to the homes. */
const fiber: Landmark = (b, rand) => {
  const height = 11;
  const corner = (level: number, i: number): Vec3 => {
    const half = 1.5 - level * 0.18;
    const [sx, sz] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i % 4];
    return [-2.6 + sx * half, (level * height) / 7, -2.6 + sz * half];
  };
  for (let level = 0; level < 7; level += 1) {
    for (let i = 0; i < 4; i += 1) {
      b.line(corner(level, i), corner(level + 1, i), corner(level, i + 1));
      b.line(corner(level + 1, i), corner(level + 1, i + 1));
    }
  }
  b.cylinder(-2.6, height, -2.6, 0.75, 0.2, { tone: TONE.roof });
  b.line([-2.6, height, -2.6], [-2.6, height + 2.2, -2.6]);
  b.ball(-2.6, height + 2.2, -2.6, 0.16, { tone: TONE.dark });
  disc(b, -2.6, 8.2, -1.6, 0.7, 0.3);
  disc(b, -2.6, 6.6, -1.35, 0.4, 0.25, TONE.mid);
  wing(b, [2.4, 0, -3], [6, 2.4, 4], 'ribbon');
  b.sign('FIBEROPTICCALC', 2.4, 1.95, -0.92, 4.6);
  for (const x of [1, 2.6]) roofUnit(b, x, 2.4, -3.4, rand);
  disc(b, 4.4, 3.2, -3, 0.65, 0.2);
  // Subscribers, joined by fibre on poles
  for (const x of [-4.6, -1.5, 1.6, 4.7]) house(b, x, 3.7, 0, rand, 2.1, 1.8);
  const poles = [-6.1, -3.1, 0.1, 3.2, 6.1];
  for (const x of poles) {
    b.line([x, 0, 1.6], [x, 2.5, 1.6]);
    b.line([x - 0.3, 2.35, 1.6], [x + 0.3, 2.35, 1.6]);
  }
  for (let i = 0; i < poles.length - 1; i += 1) {
    const mid = (poles[i] + poles[i + 1]) / 2;
    b.line([poles[i], 2.45, 1.6], [mid, 2.15, 1.6], [poles[i + 1], 2.45, 1.6]);
    b.line([mid, 2.15, 1.6], [mid, 1.7, 2.8]);
  }
  b.line([-1, 1.2, -1], [-1, 2.45, 1.6]);
  car(b, 4.6, 0, 0.3);
  crowd(b, rand, 3);
};

/** Drive-by-wire: a BAJA dirt track with buggies, a podium and a pit garage. */
const dbw: Landmark = (b, rand) => {
  b.cylinder(0, 0, 0.8, 5.9, 0.04, { tone: TONE.road }, 5.9, 48);
  b.cylinder(0, 0.04, 0.8, 3.4, 0.03, { tone: TONE.grass }, 3.4, 40);
  b.ring(0, 0.08, 0.8, 4.65);
  // Start line and gantry
  for (let i = 0; i < 6; i += 1) {
    for (let j = 0; j < 2; j += 1) {
      b.box(-0.3 + j * 0.3, 0.07, 4.4 + i * 0.37, 0.3, 0.01, 0.37, { tone: (i + j) % 2 ? TONE.dark : TONE.surface });
    }
  }
  for (const z of [4.1, 6.7]) b.box(0, 0, z, 0.25, 2.6, 0.25);
  b.box(0, 2.6, 5.4, 0.3, 0.7, 2.9);
  b.sign('ABHYUDAY', 0.2, 2.95, 5.4, 2.5, Math.PI / 2);
  // Buggies with roll cages
  for (const [x, z, ry] of [[-2, 5.4, 0], [4.5, 0.4, Math.PI / 2], [-3.9, -1.6, -1.1]]) {
    b.at(x, 0, z, ry, () => {
      b.box(0, 0.3, 0, 1.5, 0.22, 0.7, { tone: TONE.mid });
      for (const dz of [-0.32, 0.32]) b.line([-0.5, 0.52, dz], [-0.35, 1.15, dz], [0.2, 1.15, dz], [0.6, 0.52, dz]);
      b.line([-0.35, 1.15, -0.32], [-0.35, 1.15, 0.32]);
      b.line([0.2, 1.15, -0.32], [0.2, 1.15, 0.32]);
      b.ball(-0.1, 0.8, 0, 0.17, { tone: TONE.dark });
      for (const wx of [-0.55, 0.55]) {
        for (const wz of [-0.46, 0.46]) disc(b, wx, 0.28, wz, 0.28, 0.2, TONE.dark);
      }
    });
  }
  // Infield: podium, trophy and cones
  [[-0.9, 0.6], [0, 1], [0.9, 0.4]].forEach(([x, h]) => b.box(x, 0.07, 0.8, 0.9, h, 0.9));
  b.cylinder(0, 1.07, 0.8, 0.12, 0.3, { tone: TONE.dark });
  b.cylinder(0, 1.37, 0.8, 0.15, 0.4, { tone: TONE.mid }, 0.35);
  for (let i = 0; i < 7; i += 1) b.cone(-2 + i * 0.65, 0.07, 2.8, 0.13, 0.35, { tone: TONE.dark }, 8);
  wing(b, [-3.2, 0, -5.2], [5.2, 1.8, 2]);
  for (const x of [-4.8, -3.2, -1.6]) b.box(x, 0, -4.2, 1.2, 1.2, 0.06, { tone: TONE.dark });
  for (let i = 0; i < 4; i += 1) b.box(3.6, 0, -5.8 + i * 0.5, 4, 1.2 - i * 0.28, 0.5);
  crowd(b, rand, 6, -4.4, 6);
};

/** CYO Image Search: a local data centre watched over by a giant camera. */
const cyo: Landmark = (b, rand) => {
  for (const z of [-4.4, -1.6]) {
    wing(b, [-2.2, 0, z], [7.6, 2.2, 2], 'ribbon');
    for (let i = 0; i < 4; i += 1) b.box(-4.8 + i * 1.7, 2.2, z, 1, 0.3, 1.2, { tone: TONE.roof });
  }
  // Camera body, lens and flash
  b.box(3.8, 0, -2.6, 3.6, 0.35, 2.2, { tone: TONE.roof });
  b.box(3.8, 0.35, -2.6, 3.3, 2.1, 1.5);
  b.box(3.2, 2.45, -2.6, 1.2, 0.5, 1.1, { tone: TONE.roof });
  b.box(4.9, 2.45, -2.6, 0.5, 0.25, 0.5, { tone: TONE.dark });
  disc(b, 3.8, 1.4, -1.6, 0.85, 0.5, TONE.roof);
  disc(b, 3.8, 1.4, -1.25, 0.6, 0.3, TONE.dark);
  disc(b, 3.8, 1.4, -1.07, 0.28, 0.1, TONE.glass);
  // A wall of indexed photos
  for (let i = 0; i < 4; i += 1) {
    const x = -3.9 + i * 2.2;
    b.box(x, 0.35, 2.3, 1.8, 1.4, 0.12);
    b.box(x, 0.5, 2.38, 1.55, 1.1, 0.03, { tone: TONE.glass });
    b.line([x - 0.75, 0.6, 2.41], [x - 0.2, 1.25, 2.41], [x + 0.2, 0.85, 2.41], [x + 0.45, 1.05, 2.41], [x + 0.75, 0.6, 2.41]);
    b.ring(x + 0.35, 1.38, 2.41, 0.12, 0);
    b.line([x - 0.6, 0, 2.3], [x - 0.6, 0.35, 2.3]);
    b.line([x + 0.6, 0, 2.3], [x + 0.6, 0.35, 2.3]);
  }
  b.sign('CYO IMAGE SEARCH', 0, 0.55, 5, 5.4);
  for (const x of [-5.4, 5.4]) tree(b, x, 4.4, rand);
  crowd(b, rand, 4, 3.4);
};

/** Speed Demon: a drag strip with start lights and a grandstand. */
const speed: Landmark = (b, rand) => {
  b.box(0, 0, 0.8, 13, 0.04, 3.6, { tone: TONE.road });
  b.line([-6.5, 0.07, 0.8], [6.5, 0.07, 0.8]);
  for (const z of [-0.1, 1.7]) car(b, -3.6 + z, z, 0, { tone: z > 1 ? TONE.dark : TONE.surface });
  for (const z of [-1.2, 2.8]) b.line([-2, 0, z], [-2, 2.8, z]);
  b.box(-2, 2.6, 0.8, 0.3, 0.55, 4.2, { tone: TONE.dark });
  for (let i = 0; i < 5; i += 1) b.ball(-1.78, 2.87, -0.4 + i * 0.6, 0.17);
  for (let i = 0; i < 5; i += 1) b.box(0.5, 0, -2.2 - i * 0.65, 9, 0.35 * (i + 1), 0.65);
  b.box(0.5, 3, -4.9, 9.4, 0.14, 2.2, { tone: TONE.roof });
  for (const x of [-4, 0.5, 5]) b.line([x, 0, -5.6], [x, 3, -5.6]);
  crowd(b, rand, 8, -2.4, 8);
  b.sign('SPEED DEMON', 1.8, 1, 4.6, 4.6);
  for (let i = 0; i < 9; i += 1) disc(b, -5.5 + i * 0.55, 0.22, 3.2, 0.22, 0.25, TONE.dark);
};

/** LockedIN: a clock tower counting down. */
const lockedin: Landmark = (b, rand) => {
  b.box(0, 0, -1.2, 3.6, 0.5, 3.6, { tone: TONE.roof });
  b.box(0, 0.5, -1.2, 2.8, 6.2, 2.8, { windows: { mode: 'punched', width: 1, height: 1.4 } });
  b.box(0, 6.7, -1.2, 3.3, 2.3, 3.3);
  for (const [dx, dz, ry] of [[0, 1.72, 0], [1.72, 0, Math.PI / 2]]) {
    b.at(dx, 7.85, -1.2 + dz, ry, () => {
      disc(b, 0, 0, 0, 0.95, 0.14);
      b.line([0, 0, 0.09], [0, 0.65, 0.09]);
      b.line([0, 0, 0.09], [0.45, -0.2, 0.09]);
      for (let i = 0; i < 12; i += 1) {
        const a = (i / 12) * Math.PI * 2;
        b.line([Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0.09], [Math.cos(a) * 0.88, Math.sin(a) * 0.88, 0.09]);
      }
    });
  }
  b.roof(0, 9, -1.2, 3.7, 1.9, 3.7, {}, 1.8);
  b.line([0, 10.9, -1.2], [0, 11.8, -1.2]);
  b.box(3.6, 0.7, 1.4, 1.7, 3.1, 0.25, { tone: TONE.dark });
  b.box(3.6, 0.95, 1.54, 1.45, 2.6, 0.03, { tone: TONE.glass });
  b.ring(3.6, 1, 1.57, 0.35, 0);
  b.line([3.1, 2.9, 1.57], [4.1, 2.9, 1.57]);
  b.line([3.3, 2.5, 1.57], [3.9, 2.5, 1.57]);
  b.sign('LOCKEDIN', -2.6, 0.8, 4.4, 3.6);
  for (const [x, z] of [[-4.6, -4], [4.6, -4], [-4.6, 1], [-1.4, -5]]) tree(b, x, z, rand, 1.2);
  for (const x of [-3, 0, 3]) b.box(x, 0, 3.2, 1.5, 0.3, 0.4, { tone: TONE.roof });
  crowd(b, rand, 5);
};

/** BillStudio: a corner shop printing a very long receipt. */
const billstudio: Landmark = (b, rand) => {
  wing(b, [-1, 0, -2], [7, 2.8, 5]);
  b.box(-1, 1.5, 0.9, 7, 0.14, 1, { tone: TONE.dark, rx: 0.3 });
  for (const x of [-3.2, -1, 1.2]) b.box(x, 0, 0.52, 1.6, 1.3, 0.06, { tone: TONE.glass });
  b.sign('BILLSTUDIO', -1, 2.35, 0.6, 4.4);
  b.box(3.9, 0, -2.4, 2.2, 0.5, 1.4, { tone: TONE.roof });
  b.cylinder(2.85, 5.2, -2.4, 0.35, 2.1, { tone: TONE.mid, rz: -Math.PI / 2 });
  b.box(3.9, 0.5, -2.4, 1.8, 4.7, 0.1);
  for (let i = 0; i < 11; i += 1) {
    const y = 1.1 + i * 0.36;
    b.line([3.2, y, -2.33], [3.2 + (i % 3 === 0 ? 1.4 : 0.9), y, -2.33]);
    b.line([4.45, y, -2.33], [4.65, y, -2.33]);
  }
  for (let i = 0; i < 4; i += 1) b.box(-4.6 + (i % 2) * 0.9, Math.floor(i / 2) * 0.7, 2.6, 0.85, 0.7, 0.85, { tone: TONE.roof });
  car(b, 3.2, 3, 0, { tone: TONE.mid });
  for (const x of [-5.5, 5.5]) lamp(b, x, 5);
  crowd(b, rand, 5, 4);
};

/** Dum: a biryani house with a great sealed pot on the fire. */
const dum: Landmark = (b, rand) => {
  wing(b, [-2.6, 0, -3], [6, 2.2, 4]);
  b.roof(-2.6, 2.4, -3, 6.4, 1.2, 4.4, {}, 1.2);
  b.sign('DUM BIRYANI', -2.6, 1.8, -0.92, 4.4);
  b.cylinder(2.6, 0, 0.6, 2.2, 0.3, { tone: TONE.roof });
  for (let i = 0; i < 7; i += 1) {
    const a = (i / 7) * Math.PI * 2;
    b.cone(2.6 + Math.cos(a) * 1.55, 0.3, 0.6 + Math.sin(a) * 1.55, 0.22, 0.65, { tone: TONE.dark }, 6);
  }
  b.ball(2.6, 2, 0.6, 1.75, {}, [1, 0.88, 1]);
  b.cylinder(2.6, 3.2, 0.6, 1.2, 0.35, { tone: TONE.roof });
  b.cylinder(2.6, 3.55, 0.6, 1.4, 0.18, { tone: TONE.mid });
  b.ball(2.6, 3.9, 0.6, 0.65, {}, [1, 0.4, 1]);
  b.ball(2.6, 4.3, 0.6, 0.18, { tone: TONE.dark });
  [[2.6, 5, 0.3], [3, 5.7, 0.42], [2.5, 6.6, 0.55]].forEach(([x, y, r]) => b.ball(x, y, 0.6, r));
  for (const x of [-4.4, -1.8]) {
    b.cylinder(x, 0, 3, 0.7, 0.07, { tone: TONE.roof });
    b.line([x, 0, 3], [x, 1.7, 3]);
    b.cone(x, 1.6, 3, 1, 0.45, { tone: TONE.roof }, 8);
    person(b, x - 0.8, 3, rand);
    person(b, x + 0.8, 3.2, rand);
  }
  crowd(b, rand, 4);
};

/** PACT: a cinema for the reels you saved, with a to-do you actually finish. */
const pact: Landmark = (b, rand) => {
  wing(b, [-0.6, 0, -2.6], [8, 3.6, 4.6]);
  b.box(-0.6, 1.9, 0.1, 6, 0.75, 1, {});
  b.sign('PACT', -0.6, 2.28, 0.68, 2.8);
  for (let i = 0; i < 13; i += 1) b.ball(-3.4 + i * 0.47, 1.86, 0.62, 0.09);
  for (const x of [-2.2, -0.6, 1]) b.box(x, 0, -0.28, 1.1, 1.5, 0.06, { tone: TONE.dark });
  disc(b, -2.4, 5.1, -2.6, 1.35, 0.4, TONE.roof);
  disc(b, 0.7, 5.3, -2.6, 1.55, 0.4, TONE.roof);
  for (const [cx, cy, r] of [[-2.4, 5.1, 0.7], [0.7, 5.3, 0.85]]) {
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      disc(b, cx + Math.cos(a) * r, cy + Math.sin(a) * r, -2.36, 0.27, 0.1, TONE.dark);
    }
  }
  b.box(4.9, 0.4, 0.4, 0.2, 3, 2.3);
  for (let i = 0; i < 3; i += 1) {
    const y = 2.7 - i * 0.75;
    b.line([5.02, y, 1.35], [5.02, y - 0.2, 1.15], [5.02, y + 0.25, 0.85]);
    b.line([5.02, y, 0.55], [5.02, y, -0.5]);
  }
  for (let i = 0; i < 5; i += 1) person(b, -3.4 + i * 0.5, 2.2 + i * 0.3, rand);
  fence(b, [[-4.4, 0, 1.4], [-3.8, 0, 2.4], [-2, 0, 3.8]]);
  for (const x of [-5.4, 3, 5.4]) lamp(b, x, 4.8);
  crowd(b, rand, 3);
};

/** Suraksha360: a walled security post with watchtowers and radar. */
const suraksha: Landmark = (b, rand) => {
  for (const [x, z, w, d] of [[0, -5, 10, 0.5], [-5, 0, 0.5, 10], [5, 0, 0.5, 10], [-3.2, 5, 3.6, 0.5], [3.2, 5, 3.6, 0.5]]) {
    b.box(x, 0, z, w, 1, d);
  }
  for (const [x, z] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) {
    b.cylinder(x, 0, z, 0.65, 2.4, {}, 0.65, 14);
    b.cylinder(x, 2.4, z, 0.8, 0.25, { tone: TONE.roof }, 0.8, 14);
    b.cone(x, 2.65, z, 0.85, 0.9, { tone: TONE.roof }, 14);
  }
  wing(b, [0, 0, -1], [5.4, 2.6, 4]);
  b.sign('SURAKSHA360', 0, 2, 1.08, 4.2);
  b.cylinder(0, 2.6, -1, 1.5, 0.3, { tone: TONE.roof });
  b.ball(0, 3.7, -1, 1.2);
  b.ring(0, 3.7, -1, 1.22);
  b.line([2, 2.6, 0.4], [2, 4.2, 0.4]);
  disc(b, 2, 4.2, 0.4, 0.55, 0.15);
  for (const x of [-1.2, 1.2]) person(b, x, 5.2, rand);
  car(b, -2.4, 2.8, 0, { tone: TONE.dark });
  crowd(b, rand, 3, 3.4, 6);
};

/** CottonX: a chain of agent blocks linked on-chain. */
const cottonx: Landmark = (b, rand) => {
  const blocks: Vec3[] = [[-3.6, 0, -2.8], [0.4, 0, -3.6], [3.6, 0, -0.8], [-0.4, 0, 1]];
  blocks.forEach(([x, , z], i) => {
    const h = 1.6 + i * 0.55;
    b.box(x, 0, z, 2.5, 0.25, 2.5, { tone: TONE.roof });
    b.box(x, 0.25, z, 2.1, h, 2.1, { windows: { mode: 'punched', width: 0.65, height: 0.65 } });
    b.box(x, 0.25 + h, z, 2.3, 0.25, 2.3, { tone: TONE.roof });
    b.ball(x, h + 1.2, z, 0.5, { tone: TONE.surface });
    b.ball(x - 0.18, h + 1.25, z + 0.43, 0.09, { tone: TONE.dark });
    b.ball(x + 0.22, h + 1.25, z + 0.4, 0.09, { tone: TONE.dark });
    b.line([x, h + 1.65, z], [x, h + 2.1, z]);
  });
  for (let i = 0; i < 4; i += 1) {
    const [x1, , z1] = blocks[i];
    const [x2, , z2] = blocks[(i + 1) % 4];
    for (const dy of [0.9, 1.15]) b.line([x1, dy, z1], [x2, dy, z2]);
  }
  b.sign('COTTONX', 1.8, 0.9, 4.6, 3.8);
  for (const x of [-5.4, -4, 5.4]) bush(b, x, 4.4, 0.45);
  crowd(b, rand, 4);
};

/** Expert Advisors: an exchange with a candlestick board. */
const advisors: Landmark = (b, rand) => {
  wing(b, [0, 0, -3.6], [9, 3, 3]);
  for (let i = 0; i < 3; i += 1) b.box(0, i * 0.18, -1.4 - i * 0.28, 8.6 - i * 0.3, 0.18, 1.5);
  columns(b, 0.54, -1.6, -3.8, 3.8, 7, 2.3);
  b.box(0, 2.84, -1.7, 8.8, 0.5, 1.3);
  b.sign('EXPERT ADVISORS', 0, 3.09, -1.02, 5);
  b.roof(0, 3.34, -1.7, 8.8, 1.1, 1.5);
  b.box(0.4, 0.7, 2.8, 8, 3.2, 0.3, { tone: TONE.dark });
  for (const x of [-3, 3.8]) b.box(x, 0, 2.8, 0.2, 0.7, 0.2);
  [1.1, 1.5, 1.2, 1.9, 2.3, 1.9, 2.5, 2.9, 2.6, 3.2].forEach((y, i) => {
    const x = -3 + i * 0.75;
    b.line([x, y - 0.3, 2.97], [x, y + 0.5, 2.97]);
    b.box(x, y - 0.1, 2.98, 0.35, 0.4, 0.04, { tone: i % 3 === 2 ? TONE.roof : TONE.surface });
  });
  for (const x of [-5.6, 5.6]) tree(b, x, 4.6, rand);
  crowd(b, rand, 6, 4.4);
};

/** ChainPilot: a hangar, control tower and an aircraft on the apron. */
const chainpilot: Landmark = (b, rand) => {
  b.box(0, 0, 3.2, 13, 0.04, 3.4, { tone: TONE.road });
  for (let x = -6; x <= 6; x += 1.6) b.line([x, 0.07, 3.2], [x + 0.9, 0.07, 3.2]);
  b.cylinder(-1.6, -1.9, -4.9, 2.9, 4.4, { tone: TONE.roof, rx: Math.PI / 2 }, 2.9, 24);
  b.box(-1.6, 0, -0.5, 3.8, 1.9, 0.1, { tone: TONE.dark });
  b.sign('CHAINPILOT', -1.6, 2.35, -0.4, 3.4);
  b.cylinder(4.2, 0, -3.4, 0.7, 5, {}, 0.55, 12);
  b.cylinder(4.2, 5, -3.4, 0.9, 1, { tone: TONE.glass }, 1.35, 8);
  b.cylinder(4.2, 6, -3.4, 1.45, 0.2, { tone: TONE.roof }, 1.45, 8);
  b.line([4.2, 6.2, -3.4], [4.2, 7.4, -3.4]);
  b.cylinder(-1.6, 0.8, 3.2, 0.42, 3.6, { rz: -Math.PI / 2 }, 0.42, 14);
  b.ball(2, 0.8, 3.2, 0.42);
  b.ball(-1.6, 0.8, 3.2, 0.42);
  b.box(0.2, 0.7, 3.2, 1, 0.1, 5);
  b.box(-1.5, 0.8, 3.2, 0.55, 0.08, 1.9);
  b.box(-1.5, 0.9, 3.2, 0.6, 1.1, 0.08, { tone: TONE.mid });
  for (const z of [1.9, 4.5]) disc(b, 0.4, 0.45, z, 0.22, 0.6, TONE.mid);
  crowd(b, rand, 4, 0.6, 8);
};

/** Floating Translator: a language kiosk under two speech bubbles. */
const translator: Landmark = (b, rand) => {
  wing(b, [0, 0, -1.6], [6, 2.2, 3.6], 'ribbon');
  b.sign('TRANSLATOR', 0, 1.75, 0.28, 3.8);
  const bubble = (x: number, y: number, z: number, tone: 0 | 3) => {
    b.box(x, y, z, 3.2, 1.9, 0.45, { tone });
    b.cone(x - 0.8, y, z, 0.35, 0.7, { tone, rz: Math.PI }, 4);
  };
  bubble(-1.6, 3.4, -1.8, 0);
  bubble(1.8, 5.2, -1.4, 3);
  b.line([-2.5, 3.9, -1.55], [-2, 4.9, -1.55], [-1.5, 3.9, -1.55]);
  b.line([-2.3, 4.25, -1.55], [-1.7, 4.25, -1.55]);
  b.line([-1.2, 4.7, -1.55], [-0.4, 4.7, -1.55]);
  for (const y of [6.55, 6.1, 5.65]) b.line([0.9, y, -1.15], [2.7, y, -1.15]);
  b.line([1.8, 6.8, -1.15], [1.8, 5.65, -1.15]);
  for (const [x, z] of [[-4.6, -4], [4.6, -4], [-4.6, 2.2], [4.6, 2.2]]) tree(b, x, z, rand, 1.1);
  for (const x of [-2, 0, 2]) {
    b.box(x, 0, 2.8, 0.9, 0.5, 0.5, { tone: TONE.roof });
    person(b, x, 3.4, rand);
  }
  crowd(b, rand, 3);
};

/** Fallback for a project added later without its own drawing. */
const generic: Landmark = (b, rand) => {
  wing(b, [-1, 0, -2], [6, 3.4, 4.4]);
  wing(b, [3.6, 0, -1], [2.8, 2, 3]);
  for (const x of [-4, 0, 4]) tree(b, x, 3.6, rand);
  crowd(b, rand, 4);
};

/** Ordinary neighbours and ground detail around each landmark, clear of its centrepiece. */
const SURROUNDS: Record<string, Landmark> = {
  'can-firewall': (b, rand) => {
    parking(b, -2.6, 5.4, 6, rand);
    lawn(b, 3.7, 5.2, 4.2, 1.6, rand, 4);
    lawn(b, 1.5, -3.4, 1, 4.4, rand, 3);
    office(b, -2.2, -5.9, 5.4, 2.4, 1.2, rand);
  },
  fiberopticcalc: (b, rand) => {
    lawn(b, 0, 5.5, 12, 1.1, rand, 7);
    office(b, 4.6, -5.8, 2.8, 5.2, 1.3, rand);
  },
  'abhyuday-dbw': (b, rand) => {
    tree(b, -5.8, 5.6, rand);
    tree(b, 5.8, 5.6, rand);
    parking(b, 5.1, -3.2, 2, rand);
  },
  'cyo-image-search': (b, rand) => {
    lawn(b, -3.9, 4.3, 3.8, 1, rand, 3);
    lawn(b, 3.9, 4.3, 3.8, 1, rand, 3);
    parking(b, 3.2, 0.5, 5, rand);
    office(b, -4.2, 0.4, 3.4, 1.8, 1.8, rand);
  },
  'speed-demon': (b, rand) => {
    office(b, -5.3, -3.4, 1.6, 3.4, 3.6, rand);
    parking(b, -3, 5.4, 6, rand);
  },
  lockedin: (b, rand) => {
    office(b, -4.3, -2.2, 3.2, 3.4, 3.6, rand);
    office(b, 4.4, -2.6, 3, 5.2, 3.4, rand, 'ribbon');
    office(b, 0, -5.4, 5.4, 2.6, 1.8, rand);
    lawn(b, -2.6, 1.6, 4.4, 2, rand, 5);
    parking(b, 2.8, 5.2, 5, rand);
  },
  billstudio: (b, rand) => {
    office(b, -2.8, -5.6, 4.6, 4.2, 1.6, rand);
    office(b, 2.4, -5.6, 4.4, 2.8, 1.6, rand, 'ribbon');
    parking(b, -1.2, 4.6, 6, rand);
    lawn(b, -5.3, -1.6, 1.2, 4.4, rand, 3);
  },
  'dum-biryani': (b, rand) => {
    office(b, 3.6, -4.4, 3.8, 3.2, 2.6, rand);
    lawn(b, -3.1, 0.4, 4.4, 1.6, rand, 4);
    parking(b, 2.4, 5.2, 6, rand);
  },
  pact: (b, rand) => {
    office(b, -5.5, -2.2, 1.4, 4.6, 4.4, rand);
    parking(b, 2.4, 3.2, 5, rand);
    lawn(b, -5, 4.6, 2.2, 2.2, rand, 4);
  },
  suraksha360: (b, rand) => {
    lawn(b, 3.4, -2.4, 2, 3.8, rand, 3);
    office(b, -3.8, -2.8, 1.4, 1.8, 3, rand);
    parking(b, 1.9, 2.9, 4, rand);
  },
  cottonx: (b, rand) => {
    office(b, -4.4, 2.8, 3, 2, 2.8, rand);
    office(b, 4.4, -4.8, 2.8, 4.4, 2.4, rand, 'ribbon');
    lawn(b, 4.2, 2.8, 3.4, 2.8, rand, 6);
    parking(b, -2.6, 5.4, 5, rand);
    for (const x of [0.6, 1.6, 2.6]) b.cylinder(x, 0, -1.2, 0.4, 0.9, { tone: TONE.roof }, 0.4, 12);
  },
  'expert-advisors': (b, rand) => {
    lawn(b, -3.2, 0.7, 4.6, 1.8, rand, 4);
    lawn(b, 3.6, 0.7, 4, 1.8, rand, 4);
    parking(b, 0, 5.4, 7, rand);
  },
  chainpilot: (b, rand) => {
    for (const z of [-4.8, -2.6]) {
      b.cylinder(-5.6, 0, z, 0.8, 1.3, {}, 0.8, 16);
      b.ball(-5.6, 1.3, z, 0.8, { tone: TONE.roof }, [1, 0.35, 1]);
    }
    for (let i = 0; i < 5; i += 1) b.box(2.2 + (i % 3) * 0.75, i > 2 ? 0.6 : 0, -0.6, 0.65, 0.6, 0.65, { tone: TONE.roof });
    parking(b, -2.4, 5.9, 6, rand);
  },
  'floating-translator': (b, rand) => {
    office(b, -4.8, -1.4, 2.2, 3.6, 3.4, rand);
    office(b, 4.8, -1.4, 2.2, 2.4, 3.4, rand);
    lawn(b, -3.8, 4.6, 3.6, 2, rand, 4);
    parking(b, 2.4, 5, 5, rand);
  },
};

const LANDMARKS: Record<string, Landmark> = {
  'can-firewall': canFirewall,
  fiberopticcalc: fiber,
  'abhyuday-dbw': dbw,
  'cyo-image-search': cyo,
  'speed-demon': speed,
  lockedin,
  billstudio,
  'dum-biryani': dum,
  pact,
  suraksha360: suraksha,
  cottonx,
  'expert-advisors': advisors,
  chainpilot,
  'floating-translator': translator,
};

export function drawLandmark(b: Builder, projectId: string, rand: Random) {
  (LANDMARKS[projectId] ?? generic)(b, rand);
  SURROUNDS[projectId]?.(b, rand);
}
