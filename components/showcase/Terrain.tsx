'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { BufferGeometry, Group, Shape, ShapeGeometry, Vector3 } from 'three';
import { LOT_PITCH, LOT_SIZE, PARK_LOTS } from '@/lib/showcase';
import { usePalette } from './palette';
import { Block, Lines, Tree } from './primitives';

type Vec3 = [number, number, number];

const ROAD_EXTENT = 28;

/** An irregular, roughly square coastline. */
const COAST = Array.from({ length: 96 }, (_, i) => {
  const angle = (i / 96) * Math.PI * 2;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const squareness = 1 / Math.pow(cos ** 4 + sin ** 4, 0.25);
  const radius = (37 + Math.sin(angle * 5) * 1.6 + Math.sin(angle * 3 + 1) * 1.2) * squareness;
  return [cos * radius, sin * radius] as const;
});

const coastLine = (scale: number, y: number) =>
  new BufferGeometry().setFromPoints(
    COAST.map(([x, z]) => new Vector3(x * scale, y, z * scale)),
  );

const DASHES: Vec3[] = [-LOT_PITCH, 0, LOT_PITCH].flatMap((road) =>
  Array.from({ length: 28 }, (_, i) => -ROAD_EXTENT + i * 2).flatMap((at): Vec3[] => [
    [road, 0, at + 0.4],
    [road, 0, at + 1.4],
    [at + 0.4, 0, road],
    [at + 1.4, 0, road],
  ]),
).map(([x, , z]): Vec3 => [x, -0.13, z]);

const SHORE_TREES: Vec3[] = [
  [-33, 0, -18], [-32, 0, -12], [-34, 0, -8], [-31, 0, 4], [-33, 0, 10], [-32, 0, 20],
  [-18, 0, 32], [-10, 0, 34], [12, 0, 33], [18, 0, 31], [32, 0, 16], [34, 0, -2],
  [31, 0, -20], [16, 0, -33], [2, 0, -34], [-14, 0, -32], [-24, 0, -32], [31, 0, 28],
];

const PARK_TREES: [number, number][] = [
  [-3, -2.5], [-1.5, 2], [2.5, -3], [3, 1.5], [0.5, -0.5], [-3.5, 3.2],
];

export function Terrain() {
  const palette = usePalette();
  const land = useMemo(() => {
    const shape = new Shape();
    // The shape is drawn in XY and laid flat, which negates Y into Z.
    COAST.forEach(([x, z], i) => (i === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)));
    return new ShapeGeometry(shape).rotateX(-Math.PI / 2);
  }, []);
  const shore = useMemo(() => coastLine(1, -0.29), []);
  const surf = useMemo(() => coastLine(1.07, -0.3), []);

  return (
    <group>
      <mesh geometry={land} position={[0, -0.3, 0]}>
        <meshBasicMaterial color={palette.ground} />
      </mesh>
      <lineLoop geometry={shore}>
        <lineBasicMaterial color={palette.line} />
      </lineLoop>
      <lineLoop geometry={surf}>
        <lineBasicMaterial color={palette.line} transparent opacity={0.3} />
      </lineLoop>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.16, 0]}>
        <planeGeometry args={[ROAD_EXTENT * 2, ROAD_EXTENT * 2]} />
        <meshBasicMaterial color={palette.road} />
      </mesh>
      <Lines points={DASHES} />

      {PARK_LOTS.map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <Block size={[LOT_SIZE, 0.15, LOT_SIZE]} position={[0, -0.15, 0]} color={palette.lot} />
          {PARK_TREES.map(([tx, tz]) => (
            <Tree key={`${tx}${tz}`} position={[tx, 0, tz]} />
          ))}
        </group>
      ))}

      {SHORE_TREES.map((position) => (
        <Tree key={position.join()} position={position} />
      ))}
    </group>
  );
}

/** Vehicles on the roads. They only move while the tour is playing. */
const CARS = [
  { road: 0, alongX: true, start: -20, speed: 5 },
  { road: 0, alongX: false, start: 12, speed: -4 },
  { road: LOT_PITCH, alongX: true, start: 6, speed: -6 },
  { road: LOT_PITCH, alongX: false, start: -8, speed: 4.5 },
  { road: -LOT_PITCH, alongX: true, start: 18, speed: 4 },
  { road: -LOT_PITCH, alongX: false, start: -22, speed: -5.5 },
];

export function Traffic({ playing }: { playing: boolean }) {
  const palette = usePalette();
  const invalidate = useThree((state) => state.invalidate);
  const cars = useRef<(Group | null)[]>([]);
  const offsets = useRef(CARS.map((car) => car.start));
  const last = useRef<number | null>(null);

  useEffect(() => {
    last.current = null;
    if (playing) invalidate();
  }, [playing, invalidate]);

  useFrame(() => {
    if (!playing) return;
    const now = performance.now();
    const delta = last.current === null ? 0 : Math.min((now - last.current) / 1000, 0.05);
    last.current = now;

    CARS.forEach((car, i) => {
      const span = ROAD_EXTENT * 2;
      const next = offsets.current[i] + car.speed * delta;
      offsets.current[i] = ((((next + ROAD_EXTENT) % span) + span) % span) - ROAD_EXTENT;
      const group = cars.current[i];
      if (group) group.position[car.alongX ? 'x' : 'z'] = offsets.current[i];
    });
    invalidate();
  });

  return (
    <group>
      {CARS.map((car, i) => {
        // Keep to one side of the road according to the direction of travel.
        const lane = car.road + (car.speed > 0 === car.alongX ? 0.9 : -0.9);
        return (
          <group
            key={i}
            ref={(group) => {
              cars.current[i] = group;
            }}
            position={car.alongX ? [offsets.current[i], -0.1, lane] : [lane, -0.1, offsets.current[i]]}
            rotation={[0, car.alongX ? 0 : Math.PI / 2, 0]}
          >
            <Block size={[1.6, 0.5, 0.85]} color={i % 2 === 0 ? palette.accent : palette.trace} />
            <Block size={[0.7, 0.4, 0.75]} position={[-0.2, 0.5, 0]} />
          </group>
        );
      })}
    </group>
  );
}
