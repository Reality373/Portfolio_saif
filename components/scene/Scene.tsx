'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Illustrated backdrop. Layers read --px, --py and --sy to create depth. */
export default function Scene({ className = '', children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const scene = ref.current;
    const host = scene?.parentElement;
    if (!scene || !host) return;

    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      scene.toggleAttribute('data-offscreen', !visible);
    });
    observer.observe(scene);

    const still = () => reduced || !visible || document.documentElement.dataset.scenery === 'paused';
    let frame = 0;
    const set = (values: Record<string, number>) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const [name, value] of Object.entries(values)) scene.style.setProperty(name, value.toFixed(3));
      });
    };

    const onPointer = (event: PointerEvent) => {
      if (still() || event.pointerType !== 'mouse') return;
      const box = host.getBoundingClientRect();
      set({ '--px': (event.clientX - box.left) / box.width - 0.5, '--py': (event.clientY - box.top) / box.height - 0.5 });
    };
    const onScroll = () => {
      if (still()) return;
      const box = host.getBoundingClientRect();
      const progress = (window.innerHeight / 2 - (box.top + box.height / 2)) / window.innerHeight;
      scene.style.setProperty('--sy', Math.max(-1, Math.min(1, progress)).toFixed(3));
    };

    host.addEventListener('pointermove', onPointer);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return (
    <div ref={ref} className={`scene ${className}`} aria-hidden="true">
      {children}
    </div>
  );
}
