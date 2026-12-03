'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { Color } from 'three';

export interface CityPalette {
  water: string;
  ground: string;
  lot: string;
  road: string;
  top: string;
  side: string;
  line: string;
  accent: string;
  trace: string;
}

/** Reads the site's `--color-*` triplets so the town follows the active theme. */
function readPalette(): CityPalette {
  const root = document.documentElement;
  const style = getComputedStyle(root);
  const dark = root.classList.contains('dark');
  const css = (name: string) => {
    const [r, g, b] = style.getPropertyValue(`--color-${name}`).trim().split(/\s+/);
    return `rgb(${r}, ${g}, ${b})`;
  };
  const mix = (a: string, b: string, amount: number) =>
    `#${new Color(css(a)).lerp(new Color(css(b)), amount).getHexString()}`;

  return {
    water: dark ? mix('ink-950', 'trace', 0.06) : mix('ink-950', 'trace', 0.12),
    ground: css(dark ? 'ink-900' : 'ink-800'),
    lot: css(dark ? 'ink-800' : 'ink-900'),
    road: css(dark ? 'ink-950' : 'ink-700'),
    top: css(dark ? 'ink-700' : 'ink-900'),
    side: css(dark ? 'ink-600' : 'ink-700'),
    line: mix('paper', 'ink-950', dark ? 0.35 : 0.2),
    accent: css('amber'),
    trace: css('trace'),
  };
}

export function useCityPalette(): CityPalette {
  // Only ever rendered in the browser (the scene is loaded with `ssr: false`).
  const [palette, setPalette] = useState(readPalette);

  useEffect(() => {
    const update = () => setPalette(readPalette());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    update();
    return () => observer.disconnect();
  }, []);

  return palette;
}

export const PaletteContext = createContext<CityPalette | null>(null);

export function usePalette(): CityPalette {
  const palette = useContext(PaletteContext);
  if (!palette) throw new Error('usePalette must be used inside PaletteContext');
  return palette;
}
