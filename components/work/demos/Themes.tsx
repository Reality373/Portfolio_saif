'use client';

import { useState } from 'react';
import Image from 'next/image';
import { preload, useSwap } from './useSwap';
import styles from './Themes.module.css';

// The app's own names, in the app's order. The file name is the app's id for the theme.
const THEMES = [
  ['cyberpunk', 'Neon Signal'], ['synthwave', 'Outrun'], ['terminal', 'Terminal'], ['aurora', 'Aurora'], ['tactical', 'Tactical HUD'], ['space', 'Nebula'],
  ['brutalist', 'Brutalist'], ['minimal', 'Swiss'], ['paper', 'Swiss Paper'], ['dots', 'Dots'], ['orbit', 'Orbit'], ['contour', 'Contour'],
  ['blueprint', 'Blueprint'], ['solstice', 'Solstice'], ['mosaic', 'Mosaic'], ['zen-ink', 'Zen Ink'], ['prism', 'Prism'], ['eclipse', 'Eclipse'],
  ['ripple', 'Ripple'], ['circuit', 'Circuit'], ['alpine', 'Alpine'], ['tidal', 'Tidal'], ['bauhaus', 'Bauhaus'], ['halftone', 'Halftone'],
  ['linen', 'Linen'], ['nocturne', 'Nocturne'], ['celestial', 'Celestial Map'], ['art-deco', 'Art Deco'], ['chromatic', 'Chromatic'], ['hourglass', 'Hourglass'],
] as const;

// A swatch shows the bottom of its wallpaper, where the art is. These are told apart by the middle.
const MIDDLE = ['cyberpunk', 'terminal', 'tactical', 'brutalist', 'dots'];

const file = (id: string) => `/work/theme-${id}.webp`;

export default function Themes() {
  const [at, setAt] = useState<(typeof THEMES)[number]>(THEMES[1]);
  const stack = useSwap(file(at[0]));

  return (
    <figure>
      <div className={styles.panel}>
        <div className={styles.fit}>
          <div className={styles.layout}>
            <p className={`big ${styles.name}`} aria-live="polite">{at[1]}</p>
            <div className={styles.screen} aria-hidden="true">
              {stack.map((p) => (
                <Image key={p.n} src={p.src} alt="" width={540} height={1200} unoptimized loading={p.n ? 'eager' : 'lazy'} className={p.n ? styles.new : undefined} />
              ))}
            </div>
            <fieldset className={styles.swatches}>
              <legend>Choose a theme</legend>
              {THEMES.map((theme) => {
                const [id, name] = theme;
                return (
                  <label key={id} title={name} onPointerEnter={() => preload(file(id))}>
                    <input type="radio" name="theme" value={id} aria-label={name} checked={at === theme} onChange={() => setAt(theme)} onFocus={() => preload(file(id))} />
                    <Image src={file(id)} alt="" fill sizes="64px" className={MIDDLE.includes(id) ? styles.middle : undefined} style={{ objectPosition: MIDDLE.includes(id) ? '50% 40%' : '50% 100%' }} />
                  </label>
                );
              })}
            </fieldset>
          </div>
        </div>
      </div>
      <figcaption>
        Drawn by the app’s own wallpaper code on a computer, not captured from a phone. The goal, “Final exams”, is a sample.
      </figcaption>
    </figure>
  );
}
