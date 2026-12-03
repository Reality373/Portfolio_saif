'use client';

import type { MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { CITY_PLACES } from '@/lib/showcase';
import { PaletteContext, useCityPalette } from './palette';
import { Terrain, Traffic } from './Terrain';
import CameraRig, { type CameraApi } from './CameraRig';
import Lot from './Lot';

export interface CitySceneProps {
  apiRef: MutableRefObject<CameraApi | null>;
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
  activeId,
  playing,
  reducedMotion,
  onHover,
  onSelect,
  onTourStop,
  onUserMove,
}: CitySceneProps) {
  const palette = useCityPalette();

  return (
    <Canvas
      orthographic
      flat
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ near: 0.1, far: 600, zoom: 16, position: [70, 70, 70] }}
      onPointerMissed={() => onSelect(null)}
      aria-hidden="true"
    >
      <color attach="background" args={[palette.water]} />
      {/* Provided inside the Canvas: React context does not cross into the 3D renderer. */}
      <PaletteContext.Provider value={palette}>
        <Terrain />
        <Traffic playing={playing} />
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
      </PaletteContext.Provider>
      <CameraRig
        apiRef={apiRef}
        playing={playing}
        reducedMotion={reducedMotion}
        onTourStop={onTourStop}
        onUserMove={onUserMove}
      />
    </Canvas>
  );
}
