import { memo } from 'react';
import type { CSSProperties, RefObject } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Clip from '@/components/work/Clip';
import Compare from '@/components/work/Compare';
import Demo from '@/components/work/Demo';
import Name from '@/components/work/Name';
import type { Follow } from '@/components/work/Shell';
import { SITE } from '@/lib/constants';
import { PROJECTS, isDark, isStaged, projectHref } from '@/lib/work';
import type { Picture, Project, Step } from '@/lib/work';

interface LeadProps { project: Project; apart: (amount: number) => void; range: RefObject<HTMLInputElement> }

export const ProjectLead = memo(function ProjectLead({ project, apart, range }: LeadProps) {
  return (
    <section className={isDark(project.id) ? 'lead light' : 'lead'}>
      <div className="inA">
        <h1 className="big" tabIndex={-1}><Name>{project.name}</Name></h1>
        <p className="line">{project.line}</p>
      </div>
      <div className="apart">
        <label htmlFor="apart">Take it apart <i>or drag to turn it</i></label>
        <input id="apart" className="slide" type="range" min="0" max="100" step="1" defaultValue={0} ref={range} onChange={(e) => apart(Number(e.target.value) / 100)} />
      </div>
    </section>
  );
});

function shape({ width, height }: Picture) {
  return height > width * 1.2 ? 'tall' : width > height * 1.6 ? 'widep' : 'flatp';
}

// Matches the width the picture gets in the steps column.
function sizes(layout: NonNullable<Step['layout']>, picture: Picture) {
  if (layout.startsWith('pair')) return '(max-width: 760px) 50vw, 29vw';
  const cap = layout === 'one scr' ? '430px' : shape(picture) === 'tall' ? '560px' : '58vw';
  return `(max-width: 760px) 100vw, ${cap}`;
}

export const ProjectBody = memo(function ProjectBody({ project, follow }: { project: Project; follow: Follow }) {
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const { cover, beside = [], results, learned, links } = project;
  return (
    <article>
      {!isStaged(project.id) && (
        <section className={`flatlead${cover ? '' : ' solo'}${isDark(project.id) ? ' light' : ''}`} style={{ background: 'var(--room)', '--len': Math.max(...project.name.split(/[ -]/).map((w) => w.length)) } as CSSProperties}>
          <div>
            <h1 className="big" tabIndex={-1}><Name>{project.name}</Name></h1>
            <p className="line">{project.line}</p>
          </div>
          {cover && shape(cover) !== 'tall' && (
            <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} sizes="(max-width: 760px) 100vw, 55vw" priority style={{ viewTransitionName: 'morph' }} />
          )}
          {cover && shape(cover) === 'tall' && (
            <div className="phones">
              {[cover, ...beside].map((p, i) => (
                <Image key={p.src} src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(max-width: 760px) 58vw, 320px" priority style={i ? undefined : { viewTransitionName: 'morph' }} />
              ))}
            </div>
          )}
        </section>
      )}
      <section className="brief">
        <dl>
          {project.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
        <p>{project.problem}</p>
      </section>
      <section className="steps">
        {project.steps.map((s) => {
          const layout = s.layout ?? 'one';
          return (
            <div key={s.title} className={s.pictures || s.compare || s.clip || s.demo ? 'stp' : 'stp wide'}>
              <div className="say"><h2 className="big">{s.title}</h2><p>{s.text}</p></div>
              {s.compare && <Compare {...s.compare} />}
              {s.clip && <Clip {...s.clip} />}
              {s.demo && <Demo id={s.demo} />}
              {s.pictures && (
                <div className={layout.endsWith('scr') && isDark(project.id) ? `${layout} light` : layout}>
                  {s.pictures.map((p) => (
                    <figure key={p.src} className={shape(p)}>
                      <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes={sizes(layout, p)} />
                      <figcaption>{p.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>
      {results.length > 0 && (
        <section className={isDark(project.id) ? 'nums light' : 'nums'}>
          <h2>Results</h2>
          {results.map((r) => <div key={r.value}><b className="big">{r.value}</b><p>{r.text}</p></div>)}
        </section>
      )}
      {(learned || links.length > 0) && (
        <section className="last">
          <h2>{learned ? 'What I learned' : 'Take a look'}</h2>
          <div>
            {learned && <p>{learned}</p>}
            {links.length > 0 && <div className="go">{links.map((l) => <a key={l.href} className="btn" href={l.href}>{l.text}</a>)}</div>}
          </div>
        </section>
      )}
      <Link
        className={isDark(next.id) ? 'nextp light' : 'nextp'}
        href={projectHref(next)}
        scroll={false}
        onClick={(e) => follow(e, true)}
      >
        <span>Next project</span>
        <b className="big"><Name>{next.name}</Name></b>
      </Link>
      <footer className={isDark(next.id) ? 'end light' : 'end'}>
        <a className="lnk" href={`mailto:${SITE.email}`}>Email Saif</a>
        <a className="lnk" href={SITE.resumePath} target="_blank" rel="noopener">Résumé</a>
        <a className="lnk" href={SITE.github}>GitHub</a>
        <a className="lnk" href={SITE.linkedin}>LinkedIn</a>
      </footer>
    </article>
  );
});
