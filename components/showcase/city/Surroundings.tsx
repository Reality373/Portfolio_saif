'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { BufferGeometry, Color, Float32BufferAttribute, type Group } from 'three';
import { Builder, TONE } from './builder';
import Drawing, { useThemeVersion } from './Drawing';
import { faintLineMaterial, themeColors } from './materials';
import { car, seeded } from './props';
import { coastPoints, drawWorld, landGeometry, ROADS, TOWN_HALF } from './world';

export function Terrain() {
  const version = useThemeVersion();
  const world = useMemo(() => {
    const builder = new Builder();
    drawWorld(builder);
    return builder.build();
  }, []);
  const land = useMemo(() => landGeometry(1), []);
  const shallows = useMemo(() => landGeometry(1.07), []);
  const rings = useMemo(
    () => [1, 1.07, 1.17].map((scale) => new BufferGeometry().setFromPoints(coastPoints(scale, -0.24))),
    [],
  );
  const colors = useMemo(() => {
    void version;
    const theme = themeColors();
    return {
      land: theme.tones[TONE.ground],
      water: theme.tones[TONE.water],
      shallows: `#${new Color(theme.tones[TONE.water]).lerp(new Color(theme.tones[TONE.ground]), 0.5).getHexString()}`,
      ink: theme.ink,
    };
  }, [version]);

  return (
    <group>
      <color attach="background" args={[colors.water]} />
      <mesh geometry={shallows} position={[0, -0.27, 0]}>
        <meshBasicMaterial color={colors.shallows} toneMapped={false} />
      </mesh>
      <mesh geometry={land} position={[0, -0.25, 0]}>
        <meshBasicMaterial color={colors.land} toneMapped={false} />
      </mesh>
      {rings.map((geometry, i) => (
        <lineLoop key={i} geometry={geometry}>
          <lineBasicMaterial color={colors.ink} transparent opacity={[0.9, 0.4, 0.18][i]} />
        </lineLoop>
      ))}
      <Drawing data={world} />
      <GridMarks />
    </group>
  );
}

/** Faint ripples on the water. */
function GridMarks() {
  const ripples = useMemo(() => {
    const rand = seeded(31);
    const builder = new Builder();
    for (let i = 0; i < 160; i += 1) {
      const angle = rand() * Math.PI * 2;
      const radius = TOWN_HALF * 1.75 + rand() * 60;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      builder.line([x, -0.25, z], [x + 1, -0.25, z - 0.35], [x + 2.2, -0.25, z]);
    }
    return builder.build().edges;
  }, []);
  const geometry = useMemo(
    () => new BufferGeometry().setAttribute('position', new Float32BufferAttribute(ripples, 3)),
    [ripples],
  );

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={faintLineMaterial.color} transparent opacity={0.3} />
    </lineSegments>
  );
}

const SPAN = TOWN_HALF * 2;
const wrap = (value: number) => ((((value + TOWN_HALF) % SPAN) + SPAN) % SPAN) - TOWN_HALF;

const CARS = (() => {
  const rand = seeded(11);
  return Array.from({ length: 22 }, (_, i) => {
    const direction = rand() > 0.5 ? 1 : -1;
    return {
      road: ROADS[Math.floor(rand() * ROADS.length)],
      alongX: i % 2 === 0,
      start: (rand() - 0.5) * SPAN,
      speed: direction * (3.5 + rand() * 3),
      tone: rand() > 0.7 ? TONE.dark : rand() > 0.5 ? TONE.roof : TONE.surface,
    };
  });
})();

function drawBlimp(b: Builder) {
  b.ball(0, 0, 0, 2, {}, [2.4, 1, 1]);
  b.ring(0, 0, 0, 4.82, 2.02);
  b.box(0, -2.55, 0, 2.2, 0.65, 0.9, { tone: TONE.roof });
  for (const x of [-0.8, 0.8]) b.line([x, -1.9, 0], [x, -1.9, 0]);
  b.box(-4.4, -0.07, 0, 1.6, 0.14, 3.4, { tone: TONE.mid });
  b.box(-4.5, 0.1, 0, 1.4, 1.9, 0.14, { tone: TONE.mid });
  b.sign('SAIFX.SPACE', 0, -0.2, 2.1, 4.8);
}

/** Cars and the blimp. They only move while the tour is playing. */
export function Traffic({ playing }: { playing: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  const cars = useRef<(Group | null)[]>([]);
  const blimp = useRef<Group>(null);
  const travelled = useRef(0);
  const last = useRef<number | null>(null);

  const drawings = useMemo(
    () =>
      CARS.map((spec) => {
        const builder = new Builder();
        car(builder, 0, 0, 0, { tone: spec.tone });
        return builder.build();
      }),
    [],
  );
  const airship = useMemo(() => {
    const builder = new Builder();
    drawBlimp(builder);
    return builder.build();
  }, []);

  useEffect(() => {
    last.current = null;
    if (playing) invalidate();
  }, [playing, invalidate]);

  useFrame(() => {
    if (!playing) return;
    const now = performance.now();
    const delta = last.current === null ? 0 : Math.min((now - last.current) / 1000, 0.05);
    last.current = now;
    travelled.current += delta;

    CARS.forEach((spec, i) => {
      const group = cars.current[i];
      if (group) group.position[spec.alongX ? 'x' : 'z'] = wrap(spec.start + spec.speed * travelled.current);
    });
    if (blimp.current) blimp.current.position.x = wrap(-20 + travelled.current * 1.4);
    invalidate();
  });

  return (
    <group>
      {CARS.map((spec, i) => {
        // Keep to one side of the road according to the direction of travel.
        const lane = spec.road + (spec.speed > 0 === spec.alongX ? 0.85 : -0.85);
        const heading = spec.alongX ? (spec.speed > 0 ? 0 : Math.PI) : spec.speed > 0 ? -Math.PI / 2 : Math.PI / 2;
        return (
          <group
            key={i}
            ref={(group) => {
              cars.current[i] = group;
            }}
            position={spec.alongX ? [wrap(spec.start), -0.2, lane] : [lane, -0.2, wrap(spec.start)]}
            rotation={[0, heading, 0]}
          >
            <group scale={1.15}>
              <Drawing data={drawings[i]} />
            </group>
          </group>
        );
      })}
      <group ref={blimp} position={[-20, 19, 6]}>
        <Drawing data={airship} />
      </group>
    </group>
  );
}
