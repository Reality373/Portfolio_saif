'use client';

import { useCallback, useEffect, useMemo, type MutableRefObject, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { OrthographicCamera } from 'three';
import { CITY_PLACES } from '@/lib/showcase';
import Block from './city/Block';
import { buildCity } from './city/layout';
import Life from './city/life/Life';
import { useThemeVersion } from './city/Drawing';
import { applyTheme, faceMaterial, hullMaterial, lineMaterial } from './city/materials';
import { Terrain } from './city/Surroundings';
import CameraRig, { type CameraApi } from './CameraRig';
import CardAnchor from './CardAnchor';
import Lot from './Lot';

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
  overlayRef: RefObject<HTMLDivElement>;
  alive: boolean;
  /** A card the visitor opened keeps the tour where it is. */
  held: boolean;
  activeId: string | null;
  touring: boolean;
  reducedMotion: boolean;
  onHover: (projectId: string | null) => void;
  onSelect: (projectId: string | null) => void;
  onTourStop: (projectId: string | null) => void;
}

export default function CityScene({
  apiRef,
  cardRef,
  overlayRef,
  alive,
  held,
  activeId,
  touring,
  reducedMotion,
  onHover,
  onSelect,
  onTourStop,
}: CitySceneProps) {
  const city = useMemo(buildCity, []);
  const clearHover = useCallback(() => onHover(null), [onHover]);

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
      <Terrain world={city.world} />
      <Life
        parked={city.fleet}
        alive={alive}
        reducedMotion={reducedMotion}
        overlayRef={overlayRef}
        cardRef={cardRef}
        onGrab={clearHover}
      />
      {city.scenery.map((block) => (
        <Block
          key={block.position.join()}
          block={block}
          delay={Math.hypot(...block.position) * 12}
          reducedMotion={reducedMotion}
        />
      ))}
      {CITY_PLACES.map((place, order) => (
        <Lot
          key={place.project.id}
          place={place}
          block={city.projects[order]}
          order={order}
          active={activeId === place.project.id}
          reducedMotion={reducedMotion}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
      <CameraRig
        apiRef={apiRef}
        touring={touring}
        held={held}
        reducedMotion={reducedMotion}
        onTourStop={onTourStop}
      />
      <CardAnchor cardRef={cardRef} activeId={activeId} />
    </Canvas>
  );
}
