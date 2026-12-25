'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform, useVelocity } from 'framer-motion';

const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * A parchment scroll. It stays rolled up until it comes into view, then opens
 * as one eased animation with a rod sweeping across (blurred by its speed).
 * Scrolls that are away from the middle of the screen soften and dim, so the
 * one being read is in focus.
 */
export default function ScrollPaper({
  children,
  axis = 'y',
  className = '',
  id,
  label,
}: {
  children: React.ReactNode;
  axis?: 'x' | 'y';
  className?: string;
  id?: string;
  label?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const open = useMotionValue(1);
  const [focused, setFocused] = useState(true);
  const horizontal = axis === 'x';

  useBeforePaint(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced) {
      open.set(1);
      return;
    }
    open.set(0);

    let started = false;
    const play = (fast: boolean) => {
      if (started && !fast) return;
      started = true;
      const seconds = fast ? 0.01 : Math.min(1.9, 0.95 + node.offsetHeight / 2600);
      animate(open, 1, { duration: seconds, ease: [0.22, 0.8, 0.2, 1] });
    };

    const arrival = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play(false);
          arrival.disconnect();
        }
      },
      { rootMargin: '0px 0px -16% 0px', threshold: 0.04 },
    );
    arrival.observe(node);

    const band = new IntersectionObserver(([entry]) => setFocused(entry.isIntersecting), {
      rootMargin: '-28% 0px -28% 0px',
      threshold: 0,
    });
    band.observe(node);

    // A hidden Tab stop would be unreachable, so keyboard focus opens the scroll at once.
    const onFocus = () => play(true);
    node.addEventListener('focusin', onFocus);
    return () => {
      arrival.disconnect();
      band.disconnect();
      node.removeEventListener('focusin', onFocus);
    };
  }, [reduced, open]);

  const clip = useTransform(open, (v) =>
    v >= 0.999 ? 'none' : horizontal ? `inset(0 ${(1 - v) * 100}% 0 0)` : `inset(0 0 ${(1 - v) * 100}% 0)`,
  );
  const edge = useTransform(open, (v) => `${v * 100}%`);
  const speed = useVelocity(open);
  const blur = useTransform(speed, (v) => `blur(${Math.min(5, Math.abs(v) * 1.5).toFixed(1)}px)`);

  return (
    <section
      ref={ref}
      id={id}
      aria-label={label}
      className={`scroll-wrap ${horizontal ? 'scroll-x' : 'scroll-y'} ${className}`}
      data-focus={focused ? 'true' : 'false'}
    >
      <div className="scroll-rod scroll-rod-start" />
      <motion.div className="scroll-paper" style={{ clipPath: clip }}>
        <div className="scroll-body">{children}</div>
      </motion.div>
      <motion.div
        className="scroll-rod scroll-rod-end"
        style={horizontal ? { left: edge, filter: blur } : { top: edge, filter: blur }}
      />
    </section>
  );
}
