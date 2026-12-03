'use client';

import { useMemo } from 'react';
import { BufferGeometry, Color, Float32BufferAttribute } from 'three';
import { Builder, TONE, type Drawing as DrawingData } from './builder';
import Drawing, { useThemeVersion } from './Drawing';
import { faintLineMaterial, themeColors } from './materials';
import { seeded } from './props';
import { coastPoints, landGeometry, TOWN_HALF } from './world';

export function Terrain({ world }: { world: DrawingData }) {
  const version = useThemeVersion();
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
