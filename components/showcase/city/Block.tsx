'use client';

import { useRef, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { Group } from 'three';
import { BLOCK_SIZE } from '@/lib/showcase';
import { Builder, TONE } from './builder';
import Drawing from './Drawing';
import type { CityBlock } from './layout';
import { kerbside, seeded } from './props';

const RISE_MS = 700;

/** The kerbed pavement every block stands on, with its top at y = 0. */
export function pavement(b: Builder, seed: number) {
  b.box(0, -0.2, 0, BLOCK_SIZE, 0.2, BLOCK_SIZE, { tone: TONE.walk });
  const inner = BLOCK_SIZE / 2 - 0.55;
  b.line([-inner, 0.01, -inner], [inner, 0.01, -inner], [inner, 0.01, inner], [-inner, 0.01, inner], [-inner, 0.01, -inner]);
  kerbside(b, seeded(seed));
}

interface BlockProps {
  block: CityBlock;
  /** Milliseconds before this block starts to rise. */
  delay: number;
  reducedMotion: boolean;
  children?: ReactNode;
}

export default function Block({ block, delay, reducedMotion, children }: BlockProps) {
  const { position, ground, content } = block;
  const invalidate = useThree((state) => state.invalidate);
  const rising = useRef<Group>(null);
  const startedAt = useRef<number | null>(null);
  // The town rises once, then stays still.
  useFrame(() => {
    const group = rising.current;
    if (!group || reducedMotion || group.userData.risen) return;
    startedAt.current ??= performance.now() + delay;
    const t = Math.min(1, Math.max(0, (performance.now() - startedAt.current) / RISE_MS));
    group.scale.y = Math.max(0.001, 1 - (1 - t) ** 3);
    group.userData.risen = t === 1;
    invalidate();
  });

  return (
    <group position={[position[0], 0, position[1]]}>
      <Drawing data={ground} />
      <group ref={rising} scale={[1, reducedMotion ? 1 : 0.001, 1]}>
        <Drawing data={content} />
      </group>
      {children}
    </group>
  );
}
