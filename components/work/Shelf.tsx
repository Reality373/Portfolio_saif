'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Name from '@/components/work/Name';
import type { Follow } from '@/components/work/Shell';
import { PROJECTS, ROOM, isDark, isStaged, projectHref } from '@/lib/work';
import s from '@/components/work/Shelf.module.css';

const ITEMS = PROJECTS.filter((p) => !isStaged(p.id));

// Outlives the component, so coming back opens the slab that was left without gliding to it.
let last = 0;

export default function Shelf({ follow }: { follow: Follow }) {
  const [open, setOpen] = useState(last);
  const rest = useRef(0);
  useEffect(() => () => window.clearTimeout(rest.current), []);

  const show = (i: number) => {
    window.clearTimeout(rest.current);
    last = i;
    setOpen(i);
  };
  // Opens only once the mouse has stopped, so crossing the shelf stays calm.
  const wait = (e: PointerEvent, i: number) => {
    window.clearTimeout(rest.current);
    if (e.pointerType === 'mouse' && i !== last) rest.current = window.setTimeout(show, 60, i);
  };

  return (
    <div className={s.shelf}>
      <ul style={{ '--n': ITEMS.length } as CSSProperties}>
        {ITEMS.map((p, i) => {
          const pic = p.cover;
          const phone = pic && pic.height > pic.width * 1.2;
          const words = pic ? [p.name] : p.name.split(' ');
          return (
            <li
              key={p.id}
              className={[i === open && s.open, isDark(p.id) && s.dark, !pic && s.bare].filter(Boolean).join(' ')}
              style={{ '--c': ROOM[p.id], '--len': Math.max(...words.map((w) => w.length)) } as CSSProperties}
            >
              <Link href={projectHref(p)} data-open={p.id} scroll={false} onClick={follow} onFocus={() => show(i)} onPointerMove={(e) => wait(e, i)} onPointerLeave={() => window.clearTimeout(rest.current)}>
                <span className={`big ${s.spine}`} aria-hidden="true">{p.name}</span>
                <span className={s.body}>
                  {/* eager: a closed slab clips its picture, so lazy loading would leave it to pop in on opening */}
                  {pic && (
                    <span className={s.stand}>
                      <span className={`pic ${phone ? s.phone : ''}`} style={{ '--r': pic.width / pic.height } as CSSProperties}>
                        <Image loading="eager" fetchPriority="low" src={pic.src} width={pic.width} height={pic.height} alt="" sizes={phone ? '(max-width: 899px) 38vw, 260px' : '(max-width: 899px) 60vw, 700px'} />
                      </span>
                    </span>
                  )}
                  <span className={s.words}>
                    <span className={`big ${s.name}`}><Name>{p.name}</Name></span>
                    <span className={s.line}>{p.line}{p.note && <> <small>{p.note}</small></>}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
