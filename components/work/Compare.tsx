import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { Compare as Pair } from '@/lib/work';

export default function Compare({ before, after, label }: Pair) {
  return (
    <figure>
      <div className="cmp" style={{ '--cut': '50%' } as CSSProperties}>
        {[before, after].map((p) => (
          <Image key={p.src} src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(max-width: 760px) 100vw, 42vw" />
        ))}
        <b aria-hidden="true">
          <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="#1A1408" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 1 1 7l6 6M19 1l6 6-6 6" />
          </svg>
        </b>
        <input type="range" min="0" max="100" step="1" defaultValue={50} aria-label={label} onChange={(e) => e.target.parentElement?.style.setProperty('--cut', `${e.target.value}%`)} />
      </div>
      <div className="ends"><span>{before.caption}</span><span>{after.caption}</span></div>
    </figure>
  );
}
