'use client';
import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Compare from '@/components/work/Compare';
import type { Follow } from '@/components/work/Shell';
import { BOX, PORTRAIT } from '@/lib/work';
import s from '@/components/work/About.module.css';

// How each letter sits while rough: degrees, em. Fixed, so server and browser agree.
const BENT = [[-9, 0.05], [7, -0.04], [-5, -0.06], [-8, 0.03], [7, -0.02], [6, 0.07], [-7, 0.02], [9, -0.06], [-4, 0.04]];
const SOFT = 4; // letters moving at once
let played = false; // the glide runs once, even after a visit to a project page

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// value is the slider's: 100 is all July, 0 all September. "Good" is good from the middle on, where the glide stops.
function paint(root: Element, value: number) {
  const p = clamp((100 - value) / 50);
  const letters = root.querySelectorAll<HTMLElement>(`.${s.good} i`);
  letters.forEach((letter, i) => letter.style.setProperty('--k', String(clamp((p * (letters.length - 1 + SOFT) - i) / SOFT))));
}

function Line({ text, good }: { text: string; good?: boolean }) {
  let n = 0;
  return (
    <span className={good ? `${s.line} ${s.good}` : s.line}>
      <span className={s.sr}>{text} </span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className={s.word}>
              {Array.from(word, (letter, i) => {
                const [turn, drop] = BENT[n++ % BENT.length];
                return <i key={i} style={{ '--turn': `${turn}deg`, '--drop': `${drop}em` } as CSSProperties}>{letter}</i>;
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

export default function About({ follow }: { follow: Follow }) {
  const idea = useRef<HTMLDivElement>(null);
  const to = (href: string, words: string) => <Link href={href} scroll={false} onClick={follow}>{words}</Link>;

  useEffect(() => {
    const root = idea.current;
    const input = root?.querySelector('input');
    const box = input?.parentElement;
    if (!root || !input || !box) return undefined;
    const set = (value: number) => {
      input.value = String(value);
      box.style.setProperty('--cut', `${value}%`);
      paint(root, value);
    };
    let frame = 0;
    const halt = () => cancelAnimationFrame(frame);
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      seen.disconnect();
      played = true;
      let start = 0;
      const glide = (now: number) => {
        start ||= now;
        const t = clamp((now - start) / 1800);
        set(100 - 50 * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2));
        if (t < 1) frame = requestAnimationFrame(glide);
      };
      frame = requestAnimationFrame(glide);
    }, { threshold: 0.5 });
    const take = () => {
      halt();
      seen.disconnect();
      played = true;
      paint(root, Number(input.value));
    };
    // A touch that only scrolls past must not cancel a glide that has not begun.
    input.addEventListener('pointerdown', halt);
    input.addEventListener('keydown', halt);
    input.addEventListener('input', take);
    if (played || matchMedia('(prefers-reduced-motion: reduce)').matches) set(50);
    else {
      set(100);
      seen.observe(box);
    }
    return () => {
      halt();
      seen.disconnect();
      input.removeEventListener('pointerdown', halt);
      input.removeEventListener('keydown', halt);
      input.removeEventListener('input', take);
    };
  }, []);

  return (
    <section className={s.about} id="about" aria-labelledby="h-about">
      <div className={s.open}>
        <h2 className="big" id="h-about">Hello, <br />I’m Saif.</h2>
        <div className={s.person}>
          {PORTRAIT ? (
            <Image src={PORTRAIT.src} width={PORTRAIT.width} height={PORTRAIT.height} alt={PORTRAIT.alt} sizes="(max-width: 760px) 80vw, 40vw" />
          ) : (
            <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Photo goes here">
              <path fill="currentColor" d="M200 44c-37 0-62 29-62 70 0 28 9 50 24 64v22c0 15-17 23-46 32-46 14-69 40-76 92L20 500h360l-20-176c-7-52-30-78-76-92-29-9-46-17-46-32v-22c15-14 24-36 24-64 0-41-25-70-62-70Z" />
              <text x="200" y="340" textAnchor="middle">Photo goes here</text>
            </svg>
          )}
        </div>
      </div>

      <div className={s.idea} ref={idea}>
        <h3 className="big"><Line text="I make it exist first." /><Line text="Then I make it good." good /></h3>
        <div className={s.box}>
          <Compare {...BOX} />
          <p>The control box of our race car, six weeks apart. The first one only had to work. {to('/projects/drive-by-wire-race-car', 'See the car')}</p>
        </div>
      </div>

      <div className={s.story}>
        <h3 className="big">One night, <br />one new board.</h3>
        <p>A week before our 2025 inspection, the car’s main control board burned out. We had no spare. I designed and soldered a new one overnight, in eight hours. We tested it the next day, and passed.</p>
      </div>

      <dl className={s.facts}>
        <div><dt>Degree</dt><dd>Computer Science and Engineering, with a cybersecurity specialisation, at G. H. Raisoni College of Engineering and Management, Pune. 2023 to 2027.</dd></div>
        <div><dt>Race team</dt><dd>Head of {to('/projects/drive-by-wire-race-car', 'drive-by-wire')} at Team Abhyuday Racing since 2025. Technical head in 2025, vice captain in 2026.</dd></div>
        <div>
          <dt>Wins</dt>
          <dd>
            With our team at aBAJA, a national contest for student-built cars:
            <ul>
              <li>First in Autonomous Emergency Braking, with full marks, 2026</li>
              <li>Manufacturing Excellence award, 2026</li>
              <li>Top five overall, 2026</li>
              <li>First in Adaptive Cruise Control, 2025</li>
            </ul>
          </dd>
        </div>
        <div><dt>Paper</dt><dd>I presented our paper on the {to('/projects/can-firewall', 'CAN firewall')} at the IEEE ICTBIG conference in 2026.</dd></div>
        <div><dt>App studio</dt><dd>I founded AuraByte Studios, which makes {to('/projects/fiberopticcalc', 'FiberOpticCalc')}.</dd></div>
      </dl>
    </section>
  );
}
