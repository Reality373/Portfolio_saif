'use client';

import { useEffect, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3 } from 'three';
import { CITY_PLACES } from '@/lib/showcase';

const MARGIN = 12;
const GAP = 34;
const point = new Vector3();

/** Keeps the HTML project card beside its pin as the camera moves. */
export default function CardAnchor({ cardRef, activeId }: { cardRef: RefObject<HTMLElement>; activeId: string | null }) {
  const invalidate = useThree((state) => state.invalidate);

  // The card is committed by a different React renderer: draw once more after it exists.
  useEffect(() => {
    const frame = requestAnimationFrame(() => invalidate());
    return () => cancelAnimationFrame(frame);
  }, [activeId, invalidate]);

  useFrame(({ camera, size }) => {
    const card = cardRef.current;
    const place = CITY_PLACES.find((candidate) => candidate.project.id === activeId);
    if (!card || !place) return;

    point.set(place.position[0], place.pinHeight + 0.6, place.position[1]).project(camera);
    const x = ((point.x + 1) / 2) * size.width;
    const y = ((1 - point.y) / 2) * size.height;
    const width = card.offsetWidth;
    const height = card.offsetHeight;
    // Prefer the right of the pin, flipping to the left near the edge.
    const left = x + GAP + width + MARGIN > size.width ? x - GAP - width : x + GAP;
    const clamp = (value: number, max: number) => Math.min(Math.max(value, MARGIN), Math.max(MARGIN, max));
    card.style.transform = `translate(${Math.round(clamp(left, size.width - width - MARGIN))}px, ${Math.round(
      clamp(y - 24, size.height - height - MARGIN),
    )}px)`;
    card.style.visibility = 'visible';
  });

  return null;
}
