'use client';

import { useMemo, type ReactNode } from 'react';
import {
  BoxGeometry,
  BufferGeometry,
  ConeGeometry,
  CylinderGeometry,
  EdgesGeometry,
  Float32BufferAttribute,
} from 'three';
import { usePalette } from './palette';

type Vec3 = [number, number, number];

interface ShapeProps {
  position?: Vec3;
  rotation?: Vec3;
  color?: string;
}

/** A flat-coloured solid with its hard edges drawn as ink lines. */
function Outlined({
  geometry,
  position,
  rotation,
  children,
}: Omit<ShapeProps, 'color'> & { geometry: BufferGeometry; children: ReactNode }) {
  const { line } = usePalette();
  const edges = useMemo(() => new EdgesGeometry(geometry, 25), [geometry]);

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geometry}>{children}</mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={line} />
      </lineSegments>
    </group>
  );
}

/** Box resting on `position`. Top and sides use two tones, like an isometric drawing. */
export function Block({ size, position = [0, 0, 0], rotation, color }: ShapeProps & { size: Vec3 }) {
  const palette = usePalette();
  const [width, height, depth] = size;
  const geometry = useMemo(
    () => new BoxGeometry(width, height, depth).translate(0, height / 2, 0),
    [width, height, depth],
  );

  return (
    <Outlined geometry={geometry} position={position} rotation={rotation}>
      {/* BoxGeometry face order: +x, -x, +y, -y, +z, -z */}
      {[0, 1, 2, 3, 4, 5].map((face) => (
        <meshBasicMaterial
          key={face}
          attach={`material-${face}`}
          color={color ?? (face === 2 ? palette.top : face < 2 ? palette.side : palette.lot)}
          polygonOffset
          polygonOffsetFactor={1}
          polygonOffsetUnits={1}
        />
      ))}
    </Outlined>
  );
}

export function Cylinder({
  radius,
  topRadius = radius,
  height,
  segments = 20,
  position = [0, 0, 0],
  rotation,
  color,
}: ShapeProps & { radius: number; topRadius?: number; height: number; segments?: number }) {
  const palette = usePalette();
  const geometry = useMemo(
    () => new CylinderGeometry(topRadius, radius, height, segments).translate(0, height / 2, 0),
    [radius, topRadius, height, segments],
  );

  return (
    <Outlined geometry={geometry} position={position} rotation={rotation}>
      <meshBasicMaterial color={color ?? palette.side} polygonOffset polygonOffsetFactor={1} />
    </Outlined>
  );
}

export function Roof({ width, height, position }: { width: number; height: number; position: Vec3 }) {
  const palette = usePalette();
  const geometry = useMemo(
    () =>
      new ConeGeometry(width / Math.SQRT2, height, 4)
        .rotateY(Math.PI / 4)
        .translate(0, height / 2, 0),
    [width, height],
  );

  return (
    <Outlined geometry={geometry} position={position}>
      <meshBasicMaterial color={palette.side} polygonOffset polygonOffsetFactor={1} />
    </Outlined>
  );
}

/** Straight ink lines, given as a flat list of point pairs. */
export function Lines({ points, color }: { points: Vec3[]; color?: string }) {
  const { line } = usePalette();
  const geometry = useMemo(() => {
    const buffer = new BufferGeometry();
    buffer.setAttribute('position', new Float32BufferAttribute(points.flat(), 3));
    return buffer;
  }, [points]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={color ?? line} />
    </lineSegments>
  );
}

export function Tree({ position }: { position: Vec3 }) {
  const { trace } = usePalette();
  const [x, y, z] = position;

  return (
    <group position={[x, y, z]}>
      <Cylinder radius={0.1} height={0.5} segments={6} />
      <Cylinder radius={0.55} topRadius={0.02} height={1.3} segments={7} position={[0, 0.5, 0]} color={trace} />
    </group>
  );
}
