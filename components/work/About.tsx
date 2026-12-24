import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Follow } from '@/components/work/Shell';
import s from '@/components/work/About.module.css';

type Fact = [when: string, what: ReactNode];

// One sentence set large; beside each part, what backs it up.
export default function About({ follow }: { follow: Follow }) {
  const to = (href: string, words: string) => <Link href={href} scroll={false} onClick={follow}>{words}</Link>;
  const said: [ReactNode, Fact[]][] = [
    ['I study computer science in Pune,', [
      ['2023 to 2027', 'Computer Science and Engineering, with a cybersecurity specialisation, at G. H. Raisoni College of Engineering and Management.'],
    ]],
    ['with a focus on security.', [
      ['2026', <>I presented our paper on the {to('/projects/can-firewall', 'CAN firewall')} at the IEEE ICTBIG conference.</>],
    ]],
    [<>Outside class I lead the <span className={s.whole}>drive-by-wire</span> team of a student race car,</>, [
      ['2025 to now', <>Head of {to('/projects/drive-by-wire-race-car', 'drive-by-wire')} at Team Abhyuday Racing. Technical head in 2025, vice captain in 2026.</>],
      ['2026', 'Our team won Autonomous Emergency Braking at aBAJA, a national contest for student-built cars, with full marks. We also won Manufacturing Excellence, and came in the top five overall.'],
      ['2025', 'Our team won Adaptive Cruise Control at the same contest.'],
    ]],
    ['and run a small app studio of my own.', [
      ['2025 to now', <>Founder of AuraByte Studios, which makes {to('/projects/fiberopticcalc', 'FiberOpticCalc')}.</>],
    ]],
  ];
  return (
    <section className={s.about} id="about" aria-labelledby="h-about">
      <h2 className="big" id="h-about">Hello, I’m Saif.</h2>
      <ul>
        {said.map(([words, facts], i) => (
          <li key={i}>
            <p className={`big ${s.said}`}>{words}</p>
            <div>{facts.map(([when, what]) => <p key={when}><b>{when}</b> {what}</p>)}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
