'use client';
import { useEffect, useRef, useState } from 'react';
import css from './Steer.module.css';

// sim:start
// The two limits are from our July 2026 steering code (ESP32BangBangSBW.cpp). Speed, delay and play are made up for this model.
const STOP = 5; // degrees: stop once inside this
const START = { one: STOP, two: 10 }; // one limit starts and stops at 5; two limits start past 10
const SPEED = 60; // degrees per second
const SPIN = 0.03; // seconds for the motor to reach speed
const DELAY = 18; // sensor lag, in steps
const PLAY = 3; // slack in the linkage, degrees
export const DT = 0.01; // the code waits 10 ms between sensor reads
const GIVE_UP = 4; // seconds, ours: one limit would hunt for ever

export type Mode = keyof typeof START;
export interface Sim { motor: number; speed: number; wheel: number; seen: number[]; on: boolean; starts: number; time: number; quiet: number; gaveUp: boolean }

export function rest(angle: number): Sim {
  return { motor: angle, speed: 0, wheel: angle, seen: Array<number>(DELAY).fill(angle), on: false, starts: 0, time: 0, quiet: 0, gaveUp: false };
}

export const done = (s: Sim) => s.quiet >= 0.5;

export function step(s: Sim, target: number, mode: Mode): Sim {
  const error = target - s.seen[0];
  const late = s.time >= GIVE_UP;
  const wanted = Math.abs(error) > (s.on ? STOP : START[mode]);
  const on = wanted && !late;
  const speed = s.speed + ((on ? Math.sign(error) * SPEED : 0) - s.speed) * (DT / SPIN);
  const motor = s.motor + speed * DT;
  // The wheel moves only once the motor has taken up the slack.
  const wheel = Math.min(Math.max(s.wheel, motor - PLAY / 2), motor + PLAY / 2);
  return {
    motor, speed, wheel, on,
    seen: [...s.seen.slice(1), wheel],
    starts: s.starts + (on && !s.on ? 1 : 0),
    time: s.time + DT,
    quiet: on || Math.abs(speed) > 0.5 ? 0 : s.quiet + DT,
    gaveUp: s.gaveUp || (late && wanted),
  };
}

export function run(from: number, target: number, mode: Mode): Sim {
  let s = rest(from);
  while (!done(s)) s = step(s, target, mode);
  return s;
}
// sim:end

const FIRST = 35;
const times = (n: number) => `${n} ${n === 1 ? 'start' : 'starts'}`;

function say(from: number, target: number, mode: Mode) {
  const one = run(from, target, 'one');
  const two = run(from, target, 'two');
  const other = mode === 'one'
    ? `With two limits, the same turn takes ${times(two.starts)}.`
    : `With one limit, the same turn takes ${times(one.starts)}${one.gaveUp ? ' and is still shaking' : ''}.`;
  const now = mode === 'one' ? one : two;
  if (now.starts === 0) return `The turn is within ${START[mode]} degrees, so the motor stays off. ${other}`;
  if (now.gaveUp) return `The wheels kept shaking until the simulation cut the motor. ${other}`;
  return `The wheels moved, then stayed still. ${other}`;
}

function Wheel({ x, angle, ghost }: { x: number; angle: number; ghost: number }) {
  return (
    <g transform={`translate(${x} 110)`}>
      <rect className={css.ghost} x="-35" y="-72" width="70" height="144" rx="22" transform={`rotate(${ghost})`} />
      <g transform={`rotate(${angle})`}>
        <rect x="-27" y="-64" width="54" height="128" rx="16" fill="var(--ink)" />
        {[-44, -28, 28, 44].map((y) => <path key={y} d={`M-27 ${y}l27 8l27 -8`} fill="none" stroke="var(--paper)" strokeWidth="3" strokeLinejoin="round" />)}
        <rect x="-11" y="-17" width="22" height="34" rx="7" fill="var(--orange, #F0692F)" />
      </g>
    </g>
  );
}

export default function Steer() {
  const box = useRef<HTMLElement>(null);
  // The end state is drawn first; the turn plays when the panel is first seen.
  const sim = useRef(run(0, FIRST, 'one'));
  const turn = useRef({ from: 0, target: FIRST, mode: 'one' as Mode });
  const loop = useRef({ frame: 0, seen: false, begun: false, still: false, timer: 0 });
  const [view, setView] = useState(() => ({ sim: sim.current, ...turn.current, text: say(0, FIRST, 'one') }));

  const draw = (finished: boolean) => {
    const { from, target, mode } = turn.current;
    setView({ sim: sim.current, from, target, mode, text: finished ? say(from, target, mode) : '' });
  };

  const animate = () => {
    cancelAnimationFrame(loop.current.frame);
    let last = 0;
    let owed = 0;
    const tick = (now: number) => {
      owed += last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      for (; owed >= DT && !done(sim.current); owed -= DT) sim.current = step(sim.current, turn.current.target, turn.current.mode);
      draw(done(sim.current));
      if (!done(sim.current) && loop.current.seen) loop.current.frame = requestAnimationFrame(tick);
    };
    loop.current.frame = requestAnimationFrame(tick);
  };

  const begin = () => {
    loop.current.begun = true;
    if (loop.current.still) {
      sim.current = run(turn.current.from, turn.current.target, turn.current.mode);
      draw(true);
    } else animate();
  };

  useEffect(() => {
    const state = loop.current;
    state.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const watch = new IntersectionObserver(([entry]) => {
      state.seen = entry.intersectionRatio >= 0.4;
      if (!state.seen) cancelAnimationFrame(state.frame);
      else if (!state.begun) {
        sim.current = rest(turn.current.from);
        begin();
      } else if (!done(sim.current)) animate();
    }, { threshold: [0, 0.4] });
    if (box.current) watch.observe(box.current);
    return () => { watch.disconnect(); cancelAnimationFrame(state.frame); clearTimeout(state.timer); };
    // The observer only reads refs, so it is set up once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A drag or a held arrow key is one turn: the motor starts once the input rests.
  const turnTo = (target: number) => {
    cancelAnimationFrame(loop.current.frame);
    clearTimeout(loop.current.timer);
    turn.current.target = target;
    setView((v) => ({ ...v, target, text: '' }));
    loop.current.timer = window.setTimeout(() => {
      turn.current.from = sim.current.wheel;
      sim.current = rest(turn.current.from);
      begin();
    }, 200);
  };

  const choose = (mode: Mode) => {
    clearTimeout(loop.current.timer);
    turn.current.mode = mode;
    sim.current = rest(turn.current.from);
    begin();
  };

  const { wheel, motor, starts } = view.sim;
  const angle = wheel * 0.6;
  const ghost = view.target * 0.6;

  return (
    <figure ref={box} className={css.steer}>
      <div className={css.panel}>
        <svg viewBox="0 0 460 220" aria-hidden="true">
          <path d="M92 110H368" stroke="var(--violet, #4B3CC4)" strokeWidth="14" strokeLinecap="round" />
          <path d="M92 150H368" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" transform={`translate(${-40 * Math.sin((angle * Math.PI) / 180)} 0)`} />
          <rect x="190" y="78" width="80" height="92" rx="14" fill="var(--violet, #4B3CC4)" />
          <g transform={`translate(230 116) rotate(${motor * 3})`}>
            <circle r="26" fill="var(--orange, #F0692F)" />
            <path d="M0 0V-22" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
          </g>
          <Wheel x={92} angle={angle} ghost={ghost} />
          <Wheel x={368} angle={angle} ghost={ghost} />
        </svg>
        <label className={css.turn}>
          Turn the wheel
          <input className="slide" type="range" min="-60" max="60" step="1" value={view.target} onChange={(e) => turnTo(Number(e.target.value))} aria-valuetext={`${view.target} degrees`} />
        </label>
        <div className={css.pick} role="group" aria-label="How many limits the motor uses">
          {(['one', 'two'] as const).map((m) => (
            <button key={m} type="button" aria-pressed={view.mode === m} onClick={() => choose(m)}>{m === 'one' ? 'One limit' : 'Two limits'}</button>
          ))}
        </div>
        <p className={`big ${css.count}`}>Motor starts: {starts}</p>
        <p className={css.said} aria-live="polite">{view.text}</p>
      </div>
      <figcaption>A simplified simulation, not a recording. One limit: start and stop at 5 degrees. Two limits: start past 10, stop inside 5. Both come from our July 2026 steering code. The motor speed, sensor delay and slack are chosen to show the effect, and the motor is cut after 4 seconds. The dashed outline is where you asked the wheels to go.</figcaption>
    </figure>
  );
}
