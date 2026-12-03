'use client';

import { useEffect, useMemo, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { CanvasTexture, SRGBColorSpace } from 'three';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import type { Drawing as DrawingData, Sign } from './builder';
import { faceMaterial, hullMaterial, lineMaterial, themeColors } from './materials';

/** Picking uses simple volumes instead, so the artwork is never ray-tested. */
const ignore = () => null;

export function useThemeVersion() {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const observer = new MutationObserver(() => setVersion((v) => v + 1));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  return version;
}

function SignBoard({ sign }: { sign: Sign }) {
  const version = useThemeVersion();
  const invalidate = useThree((state) => state.invalidate);
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 86;
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    result.anisotropy = 8;
    return result;
  }, []);

  useEffect(() => {
    const paint = () => {
      const canvas = texture.image as HTMLCanvasElement;
      const context = canvas.getContext('2d') as CanvasRenderingContext2D;
      const theme = themeColors();
      const family = getComputedStyle(document.documentElement).getPropertyValue('--font-mono') || 'monospace';
      context.fillStyle = theme.signBg;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = theme.signText;
      context.font = `600 52px ${family}, monospace`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(sign.text, canvas.width / 2, canvas.height / 2 + 3, canvas.width - 24);
      texture.needsUpdate = true;
      invalidate();
    };
    paint();
    document.fonts.ready.then(paint);
  }, [texture, sign.text, version, invalidate]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh position={sign.position} rotation={[0, sign.ry, 0]} raycast={ignore}>
      <planeGeometry args={[sign.width, sign.width / 6]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

export default function Drawing({ data }: { data: DrawingData }) {
  const lines = useMemo(() => {
    if (!data.edges.length) return null;
    const geometry = new LineSegmentsGeometry();
    geometry.setPositions(data.edges);
    const result = new LineSegments2(geometry, lineMaterial);
    result.raycast = ignore;
    return result;
  }, [data]);

  useEffect(
    () => () => {
      data.faces.dispose();
      data.hull?.dispose();
      lines?.geometry.dispose();
    },
    [data, lines],
  );

  return (
    <group>
      <mesh geometry={data.faces} material={faceMaterial} raycast={ignore} />
      {data.hull && <mesh geometry={data.hull} material={hullMaterial} raycast={ignore} />}
      {lines && <primitive object={lines} />}
      {data.signs.map((sign) => (
        <SignBoard key={`${sign.text}${sign.position.join()}`} sign={sign} />
      ))}
    </group>
  );
}
