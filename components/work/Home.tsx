import { memo } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import About from '@/components/work/About';
import Also from '@/components/work/Also';
import Name from '@/components/work/Name';
import type { Follow } from '@/components/work/Shell';
import Shelf from '@/components/work/Shelf';
import { SITE } from '@/lib/constants';
import { PROJECTS, ROOM, isDark, isStaged, projectHref } from '@/lib/work';

interface RoomsProps { follow: Follow; drop: () => void; night: boolean; lights: () => void }

export const HomeRooms = memo(function HomeRooms({ follow, drop, night, lights }: RoomsProps) {
  return (
    <>
      <section className="hero">
        <div className="hi">
          <h1 className="big"><span className="who">{SITE.name}</span>Software &amp; Embedded Systems Engineer</h1>
          <p>I build systems end to end: firmware on bare metal, the networks inside cars, and apps people use every day.</p>
          <button type="button" className="btn cone" onClick={drop}>Drop a cone</button>
          <button type="button" className="lnk night" onClick={lights}>{night ? 'Lights on' : 'Lights off'}</button>
        </div>
      </section>
      {PROJECTS.filter((p) => isStaged(p.id)).map((p) => (
        <section
          key={p.id}
          id={p.id === 'car' ? 'projects' : undefined}
          className={isDark(p.id) ? 'room light on-dark' : 'room'}
          data-room={p.id}
          style={{ '--room': ROOM[p.id], '--still': `url(${p.still})` } as CSSProperties}
          aria-labelledby={`h-${p.id}`}
        >
          <div>
            <h2 className="big" id={`h-${p.id}`}><Name>{p.name}</Name></h2>
            <p className="line">{p.line}</p>
            {p.stat && <p className="stat"><b className="big">{p.stat.value}</b><span>{p.stat.caption}</span></p>}
            <Link className="btn" href={projectHref(p)} data-open={p.id} scroll={false} onClick={follow}>See the project</Link>
          </div>
        </section>
      ))}
    </>
  );
});

export const HomeRest = memo(function HomeRest({ follow }: { follow: Follow }) {
  return (
    <>
      <section className="more" id="more">
        <h2 className="big">More work</h2>
        <Shelf follow={follow} />
        <Also />
      </section>
      <About follow={follow} />
      <footer className="foot" id="contact">
        <h2 className="big">Need something built, from the board up?</h2>
        <div>
          <a className="btn" href={`mailto:${SITE.email}`}>Email me</a>
          <a className="btn" href={SITE.resumePath} target="_blank" rel="noopener">Résumé</a>
          <a className="lnk" href={SITE.github}>GitHub</a>
          <a className="lnk" href={SITE.linkedin}>LinkedIn</a>
        </div>
      </footer>
    </>
  );
});
