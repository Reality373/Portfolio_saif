'use client';

import type { BuildingKind } from '@/lib/showcase';
import { usePalette } from './palette';
import { Block, Cylinder, Lines, Roof, Tree } from './primitives';

type Vec3 = [number, number, number];

/** CAN Firewall: a checkpoint that lets good frames through and stops a spoofed one. */
function Gate() {
  const { accent, trace, line } = usePalette();

  return (
    <group>
      {/* The bus */}
      <Block size={[9.6, 0.05, 2]} position={[0, 0, 1]} color={line} />
      {[-1.6, 1.6].map((z) => (
        <Block key={z} size={[0.7, 3, 0.7]} position={[0, 0, 1 + z]} />
      ))}
      <Block size={[0.9, 0.5, 4]} position={[0, 3, 1]} />
      {/* Boom barrier */}
      <Block size={[0.2, 0.2, 2.5]} position={[0, 1.1, 1]} color={accent} />
      {/* Frames: delivered ones past the gate, a blocked one before it */}
      <Block size={[0.8, 0.5, 0.8]} position={[1.8, 0.05, 1]} color={trace} />
      <Block size={[0.8, 0.5, 0.8]} position={[3.4, 0.05, 1]} color={trace} />
      <Block size={[0.8, 0.5, 0.8]} position={[-1.8, 0.05, 1]} color={accent} />
      {/* Controller board */}
      <Block size={[4, 0.25, 2.6]} position={[-1.5, 0, -3]} color={trace} />
      <Block size={[1.4, 0.4, 1.4]} position={[-2, 0.25, -3]} />
      <Block size={[0.6, 0.3, 1]} position={[-0.4, 0.25, -3]} />
      {/* Guard booth */}
      <Block size={[1.6, 1.6, 1.6]} position={[2.8, 0, -2.8]} />
      <Roof width={1.9} height={0.8} position={[2.8, 1.6, -2.8]} />
    </group>
  );
}

const ovalPoint = (angle: number, rx: number, rz: number): Vec3 => [
  Math.cos(angle) * rx,
  0.08,
  Math.sin(angle) * rz,
];

const TRACK_LINES: Vec3[] = [
  [4.4, 3.4],
  [2.4, 1.5],
].flatMap(([rx, rz]) =>
  Array.from({ length: 48 }, (_, i) => [
    ovalPoint((i / 48) * Math.PI * 2, rx, rz),
    ovalPoint(((i + 1) / 48) * Math.PI * 2, rx, rz),
  ]).flat(),
);

/** Drive-by-wire: a BAJA test track with the car stopped at the line. */
function Track() {
  const { accent, line } = usePalette();

  return (
    <group>
      <Lines points={TRACK_LINES} />
      {/* Braking line */}
      {[-0.4, 0, 0.4].map((x) => (
        <Block key={x} size={[0.18, 0.06, 1.8]} position={[x + 1.6, 0, 2.45]} color={line} />
      ))}
      {/* Car */}
      <group position={[0, 0.2, 2.45]}>
        <Block size={[1.6, 0.45, 0.9]} color={accent} />
        <Block size={[0.7, 0.45, 0.8]} position={[-0.25, 0.45, 0]} />
        {[-0.55, 0.55].flatMap((x) =>
          [-0.55, 0.55].map((z) => (
            <Cylinder
              key={`${x}${z}`}
              radius={0.28}
              height={0.18}
              segments={12}
              position={[x, 0, z - 0.09]}
              rotation={[Math.PI / 2, 0, 0]}
              color={line}
            />
          )),
        )}
      </group>
      {/* Pit building */}
      <Block size={[2.8, 1.1, 1.2]} position={[0, 0, 0]} />
      <Block size={[3.2, 0.15, 1.6]} position={[0, 1.1, 0]} color={accent} />
    </group>
  );
}

const TOWER_HEIGHT = 9;

const TOWER_LINES: Vec3[] = (() => {
  const corner = (level: number, i: number): Vec3 => {
    const half = 1.5 - level * 0.2;
    const [sx, sz] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i % 4];
    return [sx * half, (level * TOWER_HEIGHT) / 6, sz * half];
  };
  const points: Vec3[] = [];
  for (let level = 0; level < 6; level += 1) {
    for (let i = 0; i < 4; i += 1) {
      points.push(corner(level, i), corner(level + 1, i));
      points.push(corner(level, i), corner(level + 1, i + 1));
      points.push(corner(level + 1, i), corner(level + 1, i + 1));
    }
  }
  return points;
})();

const HUTS: [number, number][] = [
  [-3.6, 3.4],
  [3.6, 3.4],
  [3.6, -3.4],
];

const FIBRE_LINES: Vec3[] = HUTS.flatMap(([x, z]): Vec3[] => [
  [0, 0.06, 0],
  [x, 0.06, 0],
  [x, 0.06, 0],
  [x, 0.06, z],
]);

/** FiberOpticCalc: a lattice tower with fibre running out to subscribers. */
function Tower() {
  const { accent, trace } = usePalette();

  return (
    <group>
      <Lines points={TOWER_LINES} />
      <Lines points={FIBRE_LINES} color={accent} />
      <Cylinder radius={0.9} height={0.2} position={[0, TOWER_HEIGHT, 0]} />
      <Cylinder radius={0.08} height={1.4} segments={6} position={[0, TOWER_HEIGHT, 0]} color={accent} />
      <Cylinder radius={0.55} height={0.2} position={[0, 7.4, 0.75]} rotation={[Math.PI / 2, 0, 0]} color={trace} />
      {HUTS.map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <Block size={[1.3, 0.9, 1.3]} />
          <Roof width={1.5} height={0.6} position={[0, 0.9, 0]} />
        </group>
      ))}
    </group>
  );
}

/** CYO Image Search: a small local data centre. */
function DataCenter() {
  const { accent, trace } = usePalette();

  return (
    <group>
      {[-2.8, 0, 2.8].map((z) => (
        <group key={z} position={[-0.8, 0, z]}>
          <Block size={[5.4, 2.4, 1.7]} />
          {[-1.8, -0.6, 0.6, 1.8].map((x) => (
            <Block key={x} size={[0.8, 0.14, 0.06]} position={[x, 1.7, 0.88]} color={trace} />
          ))}
          <Block size={[1, 0.3, 0.8]} position={[1.5, 2.4, 0]} />
        </group>
      ))}
      {/* A stack of indexed photos */}
      {[0, 1, 2].map((i) => (
        <Block key={i} size={[1.6, 0.18, 1.6]} position={[3.4, i * 0.55, 0]} color={i === 2 ? accent : undefined} />
      ))}
    </group>
  );
}

function House({ variant }: { variant: number }) {
  const { accent, trace } = usePalette();
  const width = 3 + (variant % 3) * 0.5;
  const height = 1.8 + ((variant * 7) % 5) * 0.45;
  const doorColor = variant % 2 === 0 ? accent : trace;

  return (
    <group>
      <Block size={[width, height, 3]} />
      {variant % 3 === 2 ? (
        <Block size={[width * 0.45, 0.5, 1.4]} position={[0, height, 0]} />
      ) : (
        <Roof width={width + 0.4} height={1.3} position={[0, height, 0]} />
      )}
      <Block size={[0.7, 1, 0.08]} position={[0, 0, 1.54]} color={doorColor} />
      <Tree position={[-3.4, 0, variant % 2 === 0 ? 3 : -3]} />
      <Tree position={[3.4, 0, variant % 2 === 0 ? -2.4 : 2.8]} />
    </group>
  );
}

export default function Building({ kind, variant }: { kind: BuildingKind; variant: number }) {
  switch (kind) {
    case 'gate':
      return <Gate />;
    case 'track':
      return <Track />;
    case 'tower':
      return <Tower />;
    case 'datacenter':
      return <DataCenter />;
    case 'house':
      return <House variant={variant} />;
  }
}
