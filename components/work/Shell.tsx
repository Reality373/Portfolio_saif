'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, PointerEvent, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { HomeRest, HomeRooms } from '@/components/work/Home';
import { ProjectBody, ProjectLead } from '@/components/work/ProjectPage';
import { SITE } from '@/lib/constants';
import type { StageHandle } from '@/lib/stage/stage';
import { PROJECTS, ROOM, TEXTURES, isDark, isStaged, projectFromPath } from '@/lib/work';
import type { StagedId, WorkId } from '@/lib/work';

export type Follow = (e: MouseEvent<HTMLAnchorElement>, cut?: boolean) => void;

const reducedQuery = '(prefers-reduced-motion: reduce)';

export default function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [top, setTop] = useState<StagedId>('car');
  const [past, setPast] = useState<'calm' | 'busy' | 'past'>('calm');
  const [noGL, setNoGL] = useState(false);
  const [ready, setReady] = useState(false);
  const [night, setNight] = useState(false);
  const [dark, setDark] = useState(false);

  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tags = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const handle = useRef<StageHandle | null>(null);
  const seen = useRef(pathname);
  const intent = useRef<{ cut?: boolean; morph?: WorkId } | null>(null);
  const settle = useRef<(() => void) | null>(null);
  const pressed = useRef<[number, number] | null>(null);

  const measure = useCallback(() => {
    const w = wrap.current;
    const hero = w?.querySelector<HTMLElement>('.hero');
    if (!handle.current || !w || !hero) return;
    const base = w.getBoundingClientRect().top;
    const list = Array.from(w.querySelectorAll<HTMLElement>('[data-room]'), (el) => {
      const r = el.getBoundingClientRect();
      return { room: el.dataset.room as StagedId, top: r.top - base, height: r.height };
    });
    handle.current.rooms(list, hero.offsetHeight);
  }, []);

  const track = useCallback(() => {
    if (!handle.current || !wrap.current || !stage.current) return;
    handle.current.scroll(seen.current === '/' ? stage.current.getBoundingClientRect().top - wrap.current.getBoundingClientRect().top : 0);
  }, []);

  const clearNames = useCallback(() => {
    root.current?.querySelectorAll<HTMLElement>('[data-open] .pic').forEach((el) => { el.style.viewTransitionName = ''; });
  }, []);

  // Records how the coming navigation should look; true when it also performs it (card morph).
  const travel = useCallback((href: string, cut?: boolean) => {
    const [path, hash] = href.split('#');
    const other = hash ? undefined : seen.current === '/' ? projectFromPath(path) : path === '/' ? projectFromPath(seen.current) : undefined;
    const morph = other && !isStaged(other.id) && 'startViewTransition' in document && !window.matchMedia(reducedQuery).matches ? other.id : undefined;
    intent.current = { cut, morph };
    if (!morph) return false;
    clearNames();
    const pic = root.current?.querySelector<HTMLElement>(`[data-open="${morph}"] .pic`);
    if (pic) pic.style.viewTransitionName = 'morph';
    const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
      const timer = window.setTimeout(resolve, 1500);
      settle.current = () => { window.clearTimeout(timer); resolve(); };
      router.push(href, { scroll: false });
    }));
    transition.ready.catch(() => {});
    transition.updateCallbackDone.catch(() => {});
    transition.finished.catch(() => {}).finally(clearNames);
    return true;
  }, [router, clearNames]);

  const follow = useCallback<Follow>((e, cut) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = e.currentTarget.getAttribute('href') ?? '/';
    const [path, hash] = href.split('#');
    if (path !== seen.current) {
      if (travel(href, cut)) e.preventDefault();
      return;
    }
    e.preventDefault();
    const behavior = window.matchMedia(reducedQuery).matches ? 'instant' : 'smooth';
    if (hash) document.getElementById(hash)?.scrollIntoView({ block: 'start', behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [travel]);

  const drop = useCallback(() => handle.current?.drop(), []);
  const lights = useCallback(() => {
    if (!handle.current) return;
    handle.current.lights(!night);
    setNight(!night);
  }, [night]);
  const apart = useCallback((amount: number) => handle.current?.apart(amount), []);

  useLayoutEffect(() => {
    const left = seen.current;
    if (left === pathname) return;
    seen.current = pathname;
    const clicked = intent.current;
    const { cut, morph } = clicked ?? {};
    intent.current = null;
    if (range.current) range.current.value = '0';

    const project = projectFromPath(pathname);
    if (pathname === '/') {
      const from = projectFromPath(left);
      const link = from ? root.current?.querySelector<HTMLElement>(`[data-open="${from.id}"]`) : null;
      // Browser back returns to the project just left, even when that address still carries a hash.
      const hash = clicked || !link ? window.location.hash.slice(1) : '';
      const target = hash ? document.getElementById(hash) : null;
      if (target) {
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
        target.querySelector('a')?.focus({ preventScroll: true });
      } else if (link) {
        const room = link.closest('[data-room]');
        (room ?? link).scrollIntoView({ block: room ? 'start' : 'center', behavior: 'instant' });
        link.focus({ preventScroll: true });
      } else {
        window.scrollTo(0, 0);
      }
      const pic = morph ? root.current?.querySelector<HTMLElement>(`[data-open="${morph}"] .pic`) : null;
      if (pic) pic.style.viewTransitionName = 'morph';
    } else {
      window.scrollTo(0, 0);
      root.current?.querySelector<HTMLElement>('h1[tabindex]')?.focus({ preventScroll: true });
    }

    if (pathname === '/') handle.current?.view('home', cut);
    else if (project && isStaged(project.id)) handle.current?.view(project.id, cut);
    measure();
    track();
    settle.current?.();
    settle.current = null;
  }, [pathname, measure, track]);

  useEffect(() => {
    let cancelled = false;
    let made: StageHandle | null = null;
    async function boot() {
      const css = getComputedStyle(root.current!);
      const fonts = {
        big: `${css.getPropertyValue('--font-big').trim()}, 'Arial Narrow', sans-serif`,
        text: `${css.getPropertyValue('--font-text').trim()}, system-ui, sans-serif`,
      };
      await Promise.race([
        // next/font's fallback face is local("Arial"), which rejects where Arial is missing: load only the real family
        Promise.all([`900 100px ${fonts.big.split(',')[0]}`, `700 40px ${fonts.text.split(',')[0]}`].map((f) => document.fonts.load(f).catch(() => []))),
        new Promise((r) => setTimeout(r, 2500)),
      ]);
      const { createStage } = await import('@/lib/stage/stage');
      if (cancelled) return;
      made = createStage({
        canvas: canvas.current!,
        stage: stage.current!,
        tags: tags.current!,
        reduced: window.matchMedia(reducedQuery).matches,
        quiet: seen.current !== '/',
        fonts,
        textures: TEXTURES,
        onTop: (room, state) => { setTop(room); setPast(state); },
        onDark: setDark,
        onLost: () => setNoGL(true),
      });
      handle.current = made;
      const first = projectFromPath(seen.current);
      if (first && isStaged(first.id)) made.view(first.id, true);
      measure();
      track();
      requestAnimationFrame(() => requestAnimationFrame(() => { if (!cancelled) setReady(true); }));
    }
    boot().catch((e: unknown) => {
      if (cancelled) return;
      console.warn('3D unavailable:', e);
      setNoGL(true);
    });
    return () => {
      cancelled = true;
      made?.destroy();
      handle.current = null;
    };
  }, [measure, track]);

  useEffect(() => {
    const restoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const mq = window.matchMedia(reducedQuery);
    const onMotion = () => handle.current?.motion(mq.matches);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || !projectFromPath(seen.current)) return;
      if (!travel('/')) router.push('/', { scroll: false });
    };
    const observer = new ResizeObserver(() => { measure(); track(); });
    observer.observe(root.current!);
    mq.addEventListener('change', onMotion);
    document.addEventListener('keydown', onKey);
    document.addEventListener('scroll', track, { passive: true, capture: true });
    return () => {
      window.history.scrollRestoration = restoration;
      observer.disconnect();
      mq.removeEventListener('change', onMotion);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('scroll', track, { capture: true });
    };
  }, [router, travel, measure, track]);

  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!handle.current) return;
    pressed.current = [e.clientX, e.clientY];
    if (seen.current !== '/') {
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ }
    }
    handle.current.down(e.nativeEvent);
  };
  const tap = (e: MouseEvent<HTMLCanvasElement>) => {
    const at = pressed.current;
    if (at && Math.hypot(e.clientX - at[0], e.clientY - at[1]) < 8) handle.current?.tap(e.nativeEvent);
  };
  const up = () => handle.current?.up();

  const home = pathname === '/';
  const project = projectFromPath(pathname);
  const staged = !!project && isStaged(project.id);
  const current = project ?? PROJECTS[0];
  const next = PROJECTS[(PROJECTS.indexOf(current) + 1) % PROJECTS.length];
  const still = home ? PROJECTS[0].still : current.still;
  const light = (home ? top : current.id) === 'can';
  const style = {
    '--still': still ? `url(${still})` : 'none',
    '--room': ROOM[current.id],
    '--next': ROOM[next.id],
  } as CSSProperties;

  return (
    <main className={`pf${home ? '' : ' page'}${noGL ? ' flat' : ready ? '' : ' boot'}${home && dark && !noGL ? ' dark' : ''}`} style={style} ref={root}>
      <div className="wrap" ref={wrap} style={{ display: home || staged ? 'block' : 'none' }}>
        {/* never conditional or keyed: the same canvas carries the object between views */}
        <div className="stage" ref={stage}>
          <canvas
            ref={canvas}
            role="img"
            aria-label={home ? 'A 3D model of Saif’s race car driving past the word SAIF and stopping by itself in front of a cone' : `A 3D model for ${current.plainName}`}
            onPointerDown={down}
            onPointerMove={(e) => handle.current?.move(e.nativeEvent)}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerLeave={() => handle.current?.leave()}
            onClick={tap}
          />
          <div className="tags" ref={tags} aria-hidden="true"><span /><span /><span /><span /></div>
          <Header home={home} follow={follow} className={`top${light ? ' light' : ''}${home && !noGL ? ` ${past}` : ''}`} />
        </div>
        <div className="over">
          {home && <HomeRooms follow={follow} drop={drop} night={night} lights={lights} />}
          {project && staged && <ProjectLead key={project.id} project={project} apart={apart} range={range} />}
        </div>
      </div>

      {home && <HomeRest follow={follow} />}
      {project && !staged && <Header home={false} follow={follow} className={isDark(project.id) ? 'top light' : 'top'} />}
      {project && <ProjectBody key={project.id} project={project} follow={follow} />}
      {children}
    </main>
  );
}

function Header({ home, follow, className }: { home: boolean; follow: Follow; className: string }) {
  return (
    <header className={className}>
      <Link className="lnk me" href="/" scroll={false} onClick={follow}>{home ? SITE.name : '← All projects'}</Link>
      <nav aria-label="Main">
        <Link className="lnk" href="/#projects" scroll={false} onClick={follow}>Projects</Link>
        <Link className="lnk about" href="/#about" scroll={false} onClick={follow}>About</Link>
        <a className="lnk" href={SITE.resumePath} target="_blank" rel="noopener">Résumé</a>
        <a className="lnk" href={`mailto:${SITE.email}`}>Email</a>
      </nav>
    </header>
  );
}
