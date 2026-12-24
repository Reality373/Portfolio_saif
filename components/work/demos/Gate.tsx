'use client';

import { useRef, useState } from 'react';
import styles from './Gate.module.css';

// A port of gate1_check() in the firmware (Core/Src/gate1_statistical.c), shipped defaults only.
// Rows are from Core/Inc/gate1_policy.h; times are in microseconds.
export const RULES: Record<number, { name: string; length: number; every: number; min: number }> = {
  0x316: { name: 'engine speed', length: 8, every: 10002, min: 6786 },
  0x43f: { name: 'gear', length: 8, every: 10000, min: 7360 },
};

export interface Frame { id: number; length: number; time: number }
export type Seen = Record<string, { last: number; due?: number }>;
export type Reason = 'unknown' | 'length' | 'early' | null;

// The firmware's order: known type, direction, length, fixed bytes, timing. Every shipped row allows
// both directions, and no button changes a message's bytes, so those two checks are left out here.
export function check(seen: Seen, { id, length, time }: Frame, way: 1 | 2 = 1): { reason: Reason; seen: Seen } {
  const rule = RULES[id];
  if (!rule) return { reason: 'unknown', seen };
  if (length !== rule.length) return { reason: 'length', seen };
  const key = `${id}:${way}`;
  const before = seen[key];
  let due: number | undefined;
  if (before) {
    // Never sooner than half the minimum gap, and never more than one period ahead of schedule.
    const tooSoon = time - before.last < Math.floor((rule.min * 50) / 100);
    const tooMany = before.due !== undefined && time - before.due + rule.every < 0;
    if (tooSoon || tooMany) return { reason: 'early', seen };
    due = (before.due === undefined || time > before.due ? time : before.due) + rule.every;
  }
  return { reason: null, seen: { ...seen, [key]: { last: time, due } } };
}

export type Kind = 'real' | 'unknown' | 'short' | 'flood' | 'copy';

// The median gap between injected messages measured in the recorded attacks was 499 microseconds.
const FLOOD_GAP = 500;

export function frames(kind: Kind, time: number, gear: boolean): Frame[] {
  if (kind === 'unknown') return [{ id: 0x000, length: 8, time }];
  if (kind === 'short') return [{ id: 0x43f, length: 4, time }];
  if (kind === 'flood') return Array.from({ length: 10 }, (_, i) => ({ id: 0x316, length: 8, time: time + i * FLOOD_GAP }));
  return [{ id: kind === 'real' && gear ? 0x43f : 0x316, length: 8, time }];
}

interface Action { n: number; kind: Kind; pills: { label: string; pass: boolean }[]; word: string; text: string }

export function act(seen: Seen, kind: Kind, n: number, gear = false): { action: Action; seen: Seen } {
  // Simulated clock: presses are 50 ms apart, so one press never affects the timing of the next.
  const sent = frames(kind, n * 50000, gear);
  let next = seen;
  const reasons = sent.map((f) => {
    const r = check(next, f);
    next = r.seen;
    return r.reason;
  });
  const pills = sent.map((f, i) => ({
    label: kind === 'unknown' ? 'unknown type' : kind === 'short' ? 'gear, short' : kind === 'flood' ? 'flood' : RULES[f.id].name,
    pass: !reasons[i],
  }));
  const stopped = reasons.filter(Boolean).length;
  let word = stopped ? 'Stopped' : 'Let through';
  let text = `The firewall knows ${RULES[sent[0].id]?.name}, and its length and timing are right.`;
  if (kind === 'copy' && !stopped) text = 'It looks exactly like a real one, and this check cannot tell.';
  if (reasons[0] === 'unknown') text = 'The firewall does not know this message type.';
  if (reasons[0] === 'length') text = `A gear message always carries ${RULES[0x43f].length} bytes of data. This one carries ${sent[0].length}.`;
  if (kind === 'flood') {
    word = `${stopped} stopped`;
    text = `Too many, too fast. Only ${sent.length - stopped} of ${sent.length} were far enough apart to get through.`;
  }
  return { action: { n, kind, pills, word, text }, seen: next };
}

const BUTTONS: [Kind, string][] = [
  ['real', 'A real one'],
  ['unknown', 'An unknown type'],
  ['short', 'The wrong length'],
  ['flood', 'A flood'],
  ['copy', 'A perfect copy'],
];

// The first view: one real message has already passed.
const FIRST = act({}, 'real', 0);

export default function Gate() {
  const memory = useRef({ seen: FIRST.seen, n: 0, gear: false });
  const [view, setView] = useState({ now: FIRST.action, said: FIRST.action, waiting: [] as Action[], busy: false });

  const send = (kind: Kind) => {
    if (view.waiting.length > 3) return;
    const m = memory.current;
    if (kind === 'real') m.gear = !m.gear;
    m.n += 1;
    const { action, seen } = act(m.seen, kind, m.n, m.gear);
    m.seen = seen;
    // With reduced motion the page switches animations off, so no animation end would ever arrive.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setView({ now: action, said: action, waiting: [], busy: false });
      return;
    }
    setView((v) => (v.busy ? { ...v, waiting: [...v.waiting, action] } : { ...v, now: action, busy: true }));
  };

  const arrived = () => setView((v) => {
    const [next, ...waiting] = v.waiting;
    return next ? { now: next, said: v.now, waiting, busy: true } : { ...v, said: v.now, busy: false };
  });

  const { now, said } = view;
  const piled = [0, 0];
  return (
    <figure>
      <div className={styles.panel}>
        <div className={styles.ends}>
          <span>Untrusted side</span>
          <span>Engine, brakes, steering</span>
        </div>
        <div className={styles.stage} aria-hidden="true">
          <i className={styles.wire} />
          {now.pills.map((p, i) => (
            <span
              key={`${now.n}-${i}`}
              className={[styles.pill, p.pass ? styles.pass : styles.stop, now.n === 0 ? styles.still : '', ['unknown', 'short', 'flood'].includes(now.kind) ? styles.fake : ''].join(' ')}
              style={{ animationDelay: `${i * 110}ms`, '--pile': piled[p.pass ? 1 : 0]++ } as React.CSSProperties}
              onAnimationEnd={i === now.pills.length - 1 ? arrived : undefined}
            >
              {now.kind === 'copy' && <em>fake copy</em>}
              {p.label}
            </span>
          ))}
          <div className={styles.gate}>
            <i key={said.n} className={said.pills.some((p) => !p.pass) ? styles.lit : undefined} />
            <b />
          </div>
        </div>
        <div className={styles.result} aria-live="polite">
          <div key={said.n}>
            <strong className="big">{said.word}</strong>
            <p>{said.text}</p>
          </div>
        </div>
        <div className={styles.send} role="group" aria-labelledby="gate-send">
          <p id="gate-send">Send a message:</p>
          {BUTTONS.map(([kind, label]) => (
            <button key={kind} type="button" className="btn" onClick={() => send(kind)}>{label}</button>
          ))}
        </div>
      </div>
      <figcaption>
        A small model of the rule check in this page, with rules from the firmware; the real one runs on the chip. The flood here is an exact copy of a real message. The fakes in the replay test below were not: they also broke a rule about fixed bytes, which this model leaves out. The firewall never sees the word “fake”.
      </figcaption>
    </figure>
  );
}
