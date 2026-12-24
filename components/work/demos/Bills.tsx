'use client';

import { useState } from 'react';
import Image from 'next/image';
import { preload, useSwap } from './useSwap';
import styles from './Bills.module.css';

// Names and descriptions follow the app's list of bill styles (bill_styles.dart).
const STYLES = [
  ['classic', 'Classic', 'A plain header and a ruled table.'],
  ['modern', 'Modern', 'A band of colour across the header.'],
  ['bold', 'Bold', 'A big title and sharp corner shapes.'],
  ['elegant', 'Elegant', 'A serif letterhead inside a fine frame.'],
  ['ledger', 'Ledger', 'Fully boxed, for formal business bills.'],
  ['wave', 'Wave', 'Soft curves across the top.'],
  ['thermal', 'Thermal', 'An 80 mm receipt roll for counter printers.'],
] as const;

const file = (id: string) => `/work/bill-${id}.webp`;
const roll = file('thermal');

export default function Bills() {
  const [at, setAt] = useState<(typeof STYLES)[number]>(STYLES[1]);
  const stack = useSwap(file(at[0]));

  return (
    <figure>
      <div className={styles.panel}>
        <div className={styles.picks} role="group" aria-label="Choose a bill style">
          {STYLES.map((s) => (
            <button key={s[0]} type="button" aria-pressed={at === s} onClick={() => setAt(s)} onPointerEnter={() => preload(file(s[0]))} onFocus={() => preload(file(s[0]))}>{s[1]}</button>
          ))}
        </div>
        <p className={styles.result} aria-live="polite"><b>{at[1]}:</b> {at[2]}</p>
        <div className={styles.table} aria-hidden="true">
          {stack.map((p, i) => {
            const thermal = p.src === roll;
            const classes = [styles.sheet, thermal && styles.roll, p.n % 2 > 0 && styles.odd, p.n > 0 && styles.new, stack.slice(i + 1).some((q) => q.src === roll) && styles.gone];
            return (
              <div key={p.n} className={classes.filter(Boolean).join(' ')}>
                <Image src={p.src} alt="" width={900} height={thermal ? 1521 : 1273} unoptimized loading={p.n ? 'eager' : 'lazy'} />
              </div>
            );
          })}
        </div>
      </div>
      <figcaption>
        The same invoice, drawn by the app’s own bill code on a computer. The shop and customer are invented and the tax number is a sample. Full pages are cut off below the signature.
      </figcaption>
    </figure>
  );
}
