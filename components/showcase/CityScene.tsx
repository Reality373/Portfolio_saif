'use client';

import { useEffect, type MutableRefObject, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { OrthographicCamera } from 'three';
import { CITY_DISTRICTS, CITY_PLACES } from '@/lib/showcase';
import Block from './city/Block';
import { drawDistrict } from './city/districts';
import { useThemeVersion } from './city/Drawing';
import { applyTheme, faceMaterial, hullMaterial, lineMaterial } from './city/materials';
import { seeded } from './city/props';
import { Terrain, Traffic } from './city/Surroundings';
import CameraRig, { type CameraApi } from './CameraRig';
import CardAnchor from './CardAnchor';
import Lot from './Lot';

const districtDraws = CITY_DISTRICTS.map((entry) => ({
  ...entry,
  draw: (b: Parameters<typeof drawDistrict>[0]) => drawDistrict(b, entry.district, seeded(entry.seed)),
}));

/** Keeps ink weight and halftone size proportionate to zoom and screen density. */
function Ink() {
  const version = useThemeVersion();
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    applyTheme();
    invalidate();
  }, [version, invalidate]);

  useFrame(({ camera, gl }) => {
    const zoom = (camera as OrthographicCamera).zoom;
    lineMaterial.linewidth = Math.min(2, Math.max(0.55, zoom / 20));
    hullMaterial.uniforms.thickness.value = lineMaterial.linewidth / zoom;
    faceMaterial.uniforms.dotSize.value = 1.5 * gl.getPixelRatio();
    if (process.env.NODE_ENV === 'development') (window as unknown as Record<string, unknown>).__cityInfo = gl.info;
  });

  return null;
}

export interface CitySceneProps {
  apiRef: MutableRefObject<CameraApi | null>;
  cardRef: RefObject<HTMLElement>;
  activeId: string | null;
  playing: boolean;
  reducedMotion: boolean;
  onHover: (projectId: string | null) => void;
  onSelect: (projectId: string | null) => void;
  onTourStop: (projectId: string) => void;
  onUserMove: () => void;
}

export default function CityScene({
  apiRef,
  cardRef,
  activeId,
  playing,
  reducedMotion,
  onHover,
  onSelect,
  onTourStop,
  onUserMove,
}: CitySceneProps) {
  return (
    <Canvas
      orthographic
      flat
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ near: 1, far: 800, zoom: 20, position: [140, 140, 140] }}
      onPointerMissed={() => onSelect(null)}
      aria-hidden="true"
    >
      <Ink />
      <Terrain />
      <Traffic playing={playing} />
      {districtDraws.map((entry) => (
        <Block
          key={entry.position.join()}
          position={entry.position}
          delay={Math.hypot(...entry.position) * 12}
          reducedMotion={reducedMotion}
          draw={entry.draw}
        />
      ))}
      {CITY_PLACES.map((place, order) => (
        <Lot
          key={place.project.id}
          place={place}
          order={order}
          active={activeId === place.project.id}
          reducedMotion={reducedMotion}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
      <CameraRig
        apiRef={apiRef}
        playing={playing}
        reducedMotion={reducedMotion}
        onTourStop={onTourStop}
        onUserMove={onUserMove}
      />
      <CardAnchor cardRef={cardRef} activeId={activeId} />
    </Canvas>
  );
}
