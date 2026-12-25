'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Race.module.css';

// The log program's two times in seconds on the judges' server: the Python reference and the best scored run.
const PYTHON = 32.05;
const RUST = 0.0263;
const RUNS = Math.floor(PYTHON / RUST); // 1,218

export const runs = (t: number) => Math.min(RUNS, Math.floor(t / RUST));
export const percent = (t: number) => Math.min(100, Math.floor((t / PYTHON) * 100));

const START = 'Both started. One Python run takes 32 seconds.';
const END = `Rust finished ${RUNS.toLocaleString('en-GB')} times. Python finished once.`;

// One dashed line per row, so 1,218 squares stay two paths. A square is 7 units, the gap 3.
function rows(n: number, cols: number) {
  let d = '';
  for (let r = 0; r * cols < n; r += 1) d += `M0 ${r * 10 + 3.5}h${Math.min(cols, n - r * cols) * 10 - 3}`;
  return d;
}

// 1,218 is both 58 × 21 and 42 × 29, so neither shape has a part row.
function Field({ cols, done, className }: { cols: number; done: number; className: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${cols * 10 - 3} ${(RUNS / cols) * 10 - 3}`} aria-hidden="true">
      <path className={styles.todo} d={rows(RUNS, cols)} />
      <path d={rows(done, cols)} />
    </svg>
  );
}

export default function Race() {
  const panel = useRef<HTMLDivElement>(null);
  const started = useRef(0);
  // The end state is the first view.
  const [t, setT] = useState(PYTHON);
  const [running, setRunning] = useState(false);
  const [heard, setHeard] = useState('');

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    // Time comes from the clock, so a paused or slow tab is still right when it returns.
    const tick = () => {
      const now = (performance.now() - started.current) / 1000;
      setT(Math.min(now, PYTHON));
      if (now < PYTHON) frame = requestAnimationFrame(tick);
      else {
        setRunning(false);
        setHeard(END);
      }
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    if (panel.current) watch.observe(panel.current);
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  }, [running]);

  const press = () => {
    if (running) {
      setT(PYTHON);
      setHeard(END);
    } else {
      started.current = performance.now();
      setT(0);
      setHeard(START);
    }
    setRunning(!running);
  };

  const ended = t >= PYTHON;
  const done = runs(t);

  return (
    <figure>
      <div className={styles.panel} ref={panel}>
        <p className={styles.name}>Python, one run</p>
        <div className={styles.bar} aria-hidden="true"><i style={{ transform: `scaleX(${t / PYTHON})` }} /></div>
        <p className={styles.count}>
          <b className="big">{done.toLocaleString('en-GB')}</b>
          <span className={styles.name}>runs of Rust</span>
        </p>
        <Field cols={58} done={done} className={styles.wide} />
        <Field cols={42} done={done} className={styles.narrow} />
        {/* While it runs, screen readers get the start sentence and not every change. */}
        <p className={styles.said} aria-hidden={running}>{ended ? END : `Python is ${percent(t)}% through its first run.`}</p>
        <p className={styles.heard} aria-live="polite">{heard}</p>
        <button type="button" className={`btn ${styles.run}`} onClick={press}>
          {running ? 'Skip to the end' : heard ? 'Run again' : 'Run both'}
        </button>
      </div>
      <figcaption>
        Drawn in real time from two measured times, not a live run. Each square is one run of my program at its best time, 0.0263&nbsp;seconds. Python took 32.05&nbsp;seconds. Both times are single runs on the judges’ server.
      </figcaption>
    </figure>
  );
}
