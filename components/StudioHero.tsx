import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { SITE } from '@/lib/constants';

const CONTENTS = [
  { title: 'Protecting the vehicle network', project: 'CAN Firewall', href: '#project-can-firewall' },
  { title: 'A toolkit for the field', project: 'FiberOpticCalc', href: '#project-fiberopticcalc' },
  { title: 'From perception to motion', project: 'Abhyuday Racing', href: '#project-abhyuday-dbw' },
  { title: 'Finding what you remember', project: 'CYO Image Search', href: '#project-cyo-image-search' },
];

export default function StudioHero() {
  return (
    <section id="intro" className="editorial-hero" aria-labelledby="intro-heading">
      <div className="studio-shell">
        <div className="studio-hero-meta studio-kicker">
          <span>{SITE.name}</span>
          <span>Software &amp; embedded systems / Selected work</span>
        </div>
        <h1 id="intro-heading" className="editorial-headline">
          Engineering,<br /><span className="studio-serif">with intent.</span>
        </h1>
        <div className="editorial-introduction">
          <p className="studio-kicker editorial-byline">The portfolio of<br />Saif Shikalgar</p>
          <div>
            <p className="editorial-deck">I build software that reaches beyond the screen — into vehicles, fieldwork, and the way we find information.</p>
            <p className="editorial-bio">From bare-metal firmware to a published Android app, my work connects careful engineering with things people can actually use. These are the projects, decisions, and lessons along the way.</p>
            <div className="studio-hero-actions">
              <a href="#projects" className="studio-text-link">Read selected work <FiArrowDown aria-hidden="true" /></a>
              <a href={`mailto:${SITE.email}`} className="studio-text-link">Get in touch <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <nav className="editorial-contents" aria-label="Selected project index">
          {CONTENTS.map((item, index) => (
            <a key={item.href} href={item.href}>
              <span className="studio-kicker">0{index + 1} / {item.project}</span>
              <span>{item.title}<FiArrowUpRight aria-hidden="true" /></span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
