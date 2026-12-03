'use client';

import { useCallback, useEffect } from 'react';
import { useThree, type ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { BLOCK_SIZE, type CityPlace } from '@/lib/showcase';
import Block from './city/Block';
import type { Builder } from './city/builder';
import { drawLandmark } from './city/landmarks';
import { pinFor } from './city/pins';
import { seeded } from './city/props';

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
  const invalidate = useThree((state) => state.invalidate);
  const canvas = useThree((state) => state.gl.domElement);
  const { project, label, position, pinHeight } = place;
  const { icon: Icon, color } = pinFor(project.id);
  const hitHeight = Math.min(pinHeight, 6);
  const draw = useCallback(
    (b: Builder) => drawLandmark(b, project.id, seeded(order + 1)),
    [project.id, order],
  );

  useEffect(() => invalidate(), [active, invalidate]);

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
    <Block position={position} delay={order * 80} reducedMotion={reducedMotion} draw={draw}>
      {active && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} raycast={() => null}>
          <planeGeometry args={[BLOCK_SIZE - 0.3, BLOCK_SIZE - 0.3]} />
          <meshBasicMaterial color="#4d7cff" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      )}

      {/* A simple volume so thin line work is still easy to point at. */}
      <mesh position={[0, hitHeight / 2, 0]} onPointerOver={over} onPointerOut={out} onClick={click}>
        <boxGeometry args={[BLOCK_SIZE * 0.8, hitHeight, BLOCK_SIZE * 0.8]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      <Html position={[0, pinHeight + 0.6, 0]} center zIndexRange={[20, 0]}>
        {/* Keyboard and screen-reader users use the project list instead. */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          data-project={project.id}
          className={`city-pin${active ? ' is-active' : ''}`}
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
          <span className="city-pin-tile" style={{ background: color }}>
            <Icon />
          </span>
          <span className="city-pin-label">{label}</span>
        </button>
      </Html>
    </Block>
  );
}
