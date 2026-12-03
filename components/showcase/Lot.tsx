'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type { Group } from 'three';
import { LOT_SIZE, type CityPlace } from '@/lib/showcase';
import { usePalette } from './palette';
import { Block } from './primitives';
import Building from './Buildings';

const RISE_MS = 700;
const STAGGER_MS = 70;
/** Pointer travel in pixels above which a click is treated as the end of a drag. */
const DRAG_SLOP = 6;

interface LotProps {
  place: CityPlace;
  order: number;
  active: boolean;
  reducedMotion: boolean;
  onHover: (projectId: string | null) => void;
  onSelect: (projectId: string) => void;
}

export default function Lot({ place, order, active, reducedMotion, onHover, onSelect }: LotProps) {
  const palette = usePalette();
  const invalidate = useThree((state) => state.invalidate);
  const canvas = useThree((state) => state.gl.domElement);
  const rising = useRef<Group>(null);
  const startedAt = useRef<number | null>(null);
  const { project, kind, label, position, pinHeight, variant } = place;
  const [x, z] = position;
  const hitHeight = Math.min(pinHeight, 5);

  useEffect(() => invalidate(), [active, palette, invalidate]);

  // The town rises once, then stays still.
  useFrame(() => {
    const group = rising.current;
    if (!group || reducedMotion || group.userData.risen) return;
    startedAt.current ??= performance.now() + order * STAGGER_MS;
    const t = Math.min(1, Math.max(0, (performance.now() - startedAt.current) / RISE_MS));
    group.scale.y = Math.max(0.001, 1 - (1 - t) ** 3);
    group.userData.risen = t === 1;
    invalidate();
  });

  const over = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    canvas.style.cursor = 'pointer';
    onHover(project.id);
  };

  const out = () => {
    canvas.style.cursor = '';
    onHover(null);
  };

  const click = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta <= DRAG_SLOP) onSelect(project.id);
  };

  return (
    <group position={[x, 0, z]} onPointerOver={over} onPointerOut={out} onClick={click}>
      <Block
        size={[LOT_SIZE, 0.15, LOT_SIZE]}
        position={[0, -0.15, 0]}
        color={active ? palette.accent : palette.lot}
      />
      {active && <Block size={[LOT_SIZE - 0.6, 0.02, LOT_SIZE - 0.6]} color={palette.lot} />}

      <group ref={rising} scale={[1, reducedMotion ? 1 : 0.001, 1]}>
        <Building kind={kind} variant={variant} />
      </group>

      {/* A simple volume so thin line work is still easy to point at. */}
      <mesh position={[0, hitHeight / 2, 0]}>
        <boxGeometry args={[LOT_SIZE * 0.7, hitHeight, LOT_SIZE * 0.7]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      <Html position={[0, pinHeight, 0]} center zIndexRange={[20, 0]}>
        {/* Keyboard and screen-reader users use the project list instead. */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={`city-pin${kind === 'house' ? ' city-pin-small' : ''}${active ? ' is-active' : ''}`}
          onPointerEnter={() => onHover(project.id)}
          onPointerLeave={() => onHover(null)}
          // The pin sits inside the canvas wrapper: stop these reaching the camera controls
          // (which would capture the pointer) and the scene (which would see a missed click).
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(project.id);
          }}
        >
          <span>{label}</span>
        </button>
      </Html>
    </group>
  );
}
