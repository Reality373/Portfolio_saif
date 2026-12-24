'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { PICTURES, SEARCHES } from './findScores';
import styles from './Find.module.css';

const ALT: Record<(typeof PICTURES)[number], string> = {
  a07: 'Race car A07 with a driver',
  boxJuly: 'Control box full of wires',
  canDark: 'Circuit board with red lights',
  startLine: 'Race car on a road beside a person',
  dog: 'Drawing of a dog on a beach',
  dumLayers: 'Drawing of a cooking pot and dishes',
  cotton: 'Pixel-art office on a screen',
  map: 'Phone map with a cable route',
  niwasForm: 'Phone screen with a complaint form',
  radar: 'Laptop screen with a radar plot',
  jetson: 'Small computer and parts on a workbench',
  simLka: 'Simulated race car on a road',
};

// Where the picture of a given rank sits, as x, y and width in board units.
// Wide board: 9 by 7 units, best is 6. Narrow board: 6 by 10 units, best is 4.
function wide(rank: number) {
  if (rank === 0) return [0, 0, 6];
  if (rank < 3) return [6, (rank - 1) * 3, 3];
  return [rank - 3, 6, 1];
}

function narrow(rank: number) {
  if (rank === 0) return [0, 0, 4];
  if (rank < 3) return [4, (rank - 1) * 2, 2];
  return [((rank - 3) % 3) * 2, 4 + Math.floor((rank - 3) / 3) * 2, 2];
}

function place(rank: number) {
  const [x, y, w] = wide(rank);
  const [nx, ny, nw] = narrow(rank);
  // Every tile is laid out at the size of the best one, then moved and shrunk.
  return { '--x': x / 6, '--y': y / 6, '--s': w / 6, '--nx': nx / 4, '--ny': ny / 4, '--ns': nw / 4 } as CSSProperties;
}

// How much wider than high the landscape files are: cover-cropping them to a square needs that much more width.
const WIDE: Partial<Record<(typeof PICTURES)[number], number>> = { simLka: 2.14, cotton: 1.8, dumLayers: 1.6, jetson: 1.33 };

// People would expect the start line here, so the result line owns up.
const MISS = 'people at a race';

export default function Find() {
  const [at, setAt] = useState(0);
  const { phrase, scores, order } = SEARCHES[at];
  const [best, next] = order;

  return (
    <figure>
      <div className={styles.panel}>
        <p className={styles.ask}>Pick a search:</p>
        <div className={styles.picks} role="group" aria-label="Choose what to search for">
          {SEARCHES.map((s, i) => (
            <button key={s.phrase} type="button" className={styles.pick} aria-pressed={i === at} onClick={() => setAt(i)}>{s.phrase}</button>
          ))}
        </div>
        <div className={styles.box}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M15 15l6 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span className="big">{phrase}</span>
        </div>
        <p className={styles.result} aria-live="polite">
          <b>Best match: {scores[best].toFixed(3)}</b>, next {scores[next].toFixed(3)}.{' '}
          <span className={styles.heard}>Best picture: {ALT[PICTURES[best]]}. </span>
          {phrase === MISS
            ? 'Not what I meant either: that is a simulated car with no people.'
            : 'Higher is closer. About 0.2 is a good match here.'}
        </p>
        <div className={styles.fit}>
          <div className={styles.board}>
            {PICTURES.map((name, i) => {
              const rank = order.indexOf(i);
              return (
                <div key={name} className={styles.tile} data-rank={Math.min(rank, 3)} style={place(rank)}>
                  <Image src={`/work/${name}.webp`} alt={ALT[name]} fill sizes={`(max-width: 760px) ${Math.ceil(60 * (WIDE[name] ?? 1))}vw, ${Math.ceil(34 * (WIDE[name] ?? 1))}vw`} />
                  <span className="big" aria-hidden="true">{scores[i].toFixed(3)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <figcaption>
        The six searches were run ahead of time with the app’s own model. The real app takes any words. These scores compare only the phrase with the picture; the app also counts object labels and text it reads in a photo. The pictures are photos, drawings, screenshots and a simulator from this site.
      </figcaption>
    </figure>
  );
}
