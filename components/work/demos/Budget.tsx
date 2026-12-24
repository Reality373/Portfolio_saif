'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import styles from './Budget.module.css';

// The FiberOpticCalc app's own defaults and splitter table (core EngineeringDefaults).
// Its table stops at 1:64, so the control does too.
const SPLITS = [
  { homes: 2, loss: 4.0 }, { homes: 4, loss: 7.3 }, { homes: 8, loss: 10.5 },
  { homes: 16, loss: 13.8 }, { homes: 32, loss: 17.0 }, { homes: 64, loss: 20.5 },
];
const TX = 10; // dBm
const PER_KM = 0.4; // dB
const JOINT = 0.1; // dB, charged on the way into the splitter and into the house
const LIMIT = -28; // dBm, the weakest light the house can use

// The app's engine rounds to 10 places, which keeps an exact -28.0 from failing on float noise.
const round = (n: number) => Math.round(n * 1e10) / 1e10;

export function budget(split: number, km: number) {
  const entering = round(TX - JOINT);
  const leaving = round(entering - SPLITS[split].loss);
  const cableEnd = round(leaving - km * PER_KM);
  const house = round(cableEnd - JOINT);
  return { entering, leaving, cableEnd, house, spare: round(house - LIMIT) };
}

function verdict(spare: number) {
  if (spare === 0) return 'Just enough light. Nothing to spare.';
  if (spare > 0) return `Enough light. ${spare.toFixed(1)}\u00a0dB to spare.`;
  return `Too dark. The house needs ${(-spare).toFixed(1)}\u00a0dB more.`;
}

// The light's width is the decibels left above the house's limit, not the raw power: raw power
// halves at every doubling and would vanish from sight after the first split. So each dB lost
// narrows it by the same amount, and it reaches nothing where the light becomes too weak.
// Above the limit it never draws thinner than 2.5, so "only just enough" can still be seen.
const width = (dbm: number) => (dbm < LIMIT ? 0 : Math.max(2.5, ((dbm - LIMIT) / (TX - LIMIT)) * 24));

const MID = 130;
const FROM = 128; // where the cable leaves the splitter
const TO = 334; // where it meets the house

function beam(x0: number, x1: number, w0: number, w1: number) {
  return `M${x0} ${MID - w0 / 2}L${x1} ${MID - w1 / 2}L${x1} ${MID + w1 / 2}L${x0} ${MID + w0 / 2}Z`;
}

// Every home but ours: half the branches fan out above the cable, half below.
function fan(homes: number) {
  const others = homes - 1;
  const above = Math.ceil(others / 2);
  return Array.from({ length: others }, (_, i) => {
    const up = i < above;
    const count = up ? above : others - above;
    const step = ((up ? i : i - above) + 0.5) / count;
    const y = Math.round((MID + (up ? -1 : 1) * (30 + step * 94)) * 10) / 10;
    return { y, r: Math.min(5, 40 / count + 0.9) };
  });
}

export default function Budget() {
  const [split, setSplit] = useState(4);
  const [km, setKm] = useState(50);
  const { entering, leaving, cableEnd, house, spare } = budget(split, km);
  const { homes } = SPLITS[split];
  const lit = spare >= 0;
  const number = house.toFixed(1).replace('-', '\u2212');
  const said = `${number} dBm at the house with ${homes} homes and ${km} km of cable. ${verdict(spare)}`;

  // Announced once the control has come to rest, not at every step of a drag.
  const [heard, setHeard] = useState(said);
  useEffect(() => {
    const wait = setTimeout(() => setHeard(said), 500);
    return () => clearTimeout(wait);
  }, [said]);

  // Too dark: the light stops where it falls to the limit, and always visibly short of the house.
  const stop = lit ? TO : FROM + (TO - FROM) * Math.min(0.8, (leaving - LIMIT) / (leaving - cableEnd));
  const run = beam(FROM, stop, width(leaving), lit ? width(cableEnd) : 0);
  const branches = fan(homes);

  return (
    <figure>
      <div className={styles.panel}>
        <svg className={styles.drawing} viewBox="0 0 400 260" aria-hidden="true">
          <path className={styles.fan} d={branches.map((b) => `M${FROM} ${MID}C170 ${MID} 176 ${b.y} 232 ${b.y}`).join('')} />
          {branches.map((b) => <circle key={b.y} cx="232" cy={b.y} r={b.r} />)}
          <path className={styles.sheath} d={`M40 ${MID}H${TO + 4}`} />
          <path className={styles.light} d={beam(40, 104, width(entering), width(entering))} />
          {/* CSS `d` lets the taper glide; the attribute covers browsers without it. */}
          <path className={styles.light} d={run} style={{ d: `path('${run}')` } as CSSProperties} />
          {!lit && [0.75, 0.45, 0.2].map((o, i) => (
            <rect key={o} className={styles.light} x={stop + 3 + i * 9} y={MID - 2} width="5" height="4" rx="2" opacity={o} />
          ))}
          <rect x="4" y={MID - 30} width="46" height="60" rx="8" />
          <circle className={styles.light} cx="27" cy={MID} r="11" />
          <path className={styles.splitter} d={`M98 ${MID - 17}L134 ${MID - 29}V${MID + 29}L98 ${MID + 17}Z`} />
          <path className={styles.walls} d={`M336 ${MID - 14}H390V${MID + 36}H336Z`} />
          <path className={styles.roof} d={`M328 ${MID - 12}L363 ${MID - 45}L398 ${MID - 12}Z`} />
          <rect className={lit ? styles.lit : styles.unlit} x="349" y={MID - 2} width="28" height="24" rx="3" />
        </svg>
        <div className={styles.result}>
          <p className={styles.number}>
            <b className="big">{number}</b>
            <span>dBm, a measure of light, at the house. Higher is brighter: −20 beats −30.</span>
          </p>
          <p className={styles.verdict}>{verdict(spare)}</p>
        </div>
        <p className={styles.heard} aria-live="polite">{heard}</p>
        <div className={styles.controls}>
          <label>
            <span>Homes sharing the light <b>{homes}</b></span>
            <input className="slide" type="range" min="0" max={SPLITS.length - 1} step="1" value={split} aria-valuetext={`${homes} homes`} onChange={(e) => setSplit(Number(e.target.value))} />
          </label>
          <label>
            <span>Cable <b>{km}&nbsp;km</b></span>
            <input className="slide" type="range" min="0" max="60" step="5" value={km} aria-valuetext={`${km} kilometres`} onChange={(e) => setKm(Number(e.target.value))} />
          </label>
        </div>
      </div>
      <figcaption>
        Uses the app’s default figures: a 10&nbsp;dBm transmitter, 0.4&nbsp;dB for each kilometre, 0.1&nbsp;dB for each of two joints, its splitter table and a limit of −28&nbsp;dBm at the house. Simplified to one splitter. The yellow line’s width shows the light left above that limit.
      </figcaption>
    </figure>
  );
}
