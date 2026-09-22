'use client';

import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { SITE, STATS } from '@/lib/constants';
import SystemExplorer from './SystemExplorer';

export default function StudioHero() {
  return (
    <section id="intro" className="studio-hero" aria-labelledby="intro-heading">
      <div className="studio-shell">
        <div className="studio-hero-meta studio-kicker"><span>Saif Shikalgar / Independent builder</span><span>Software × Embedded systems</span></div>
        <div className="studio-hero-grid">
          <div className="studio-intro-copy">
            <p className="studio-kicker studio-hello"><span aria-hidden="true" />An engineer. A maker. Always curious.</p>
            <motion.h1 id="intro-heading" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
              Code meets<br />the <span className="studio-serif">real</span><br /><span className="studio-world">world<span className="studio-period">.</span></span>
            </motion.h1>
            <p className="studio-intro-description">I’m Saif. I build the software you use and the systems you don’t see — from vehicle firmware to apps in thousands of hands.</p>
            <div className="studio-hero-actions">
              <a href="#projects" className="studio-button studio-button-primary">Explore my work <FiArrowUpRight aria-hidden="true" /></a>
              <a href={`mailto:${SITE.email}`} className="studio-text-link">Let’s talk <FiArrowUpRight aria-hidden="true" /></a>
            </div>
            <a href="#demos" className="studio-lab-link"><span className="studio-lab-symbol" aria-hidden="true">↳</span><span>Prefer to get hands-on?<br /><strong>Take a system for a test drive <span aria-hidden="true">↗</span></strong></span></a>
          </div>
          <SystemExplorer />
        </div>
        <div className="studio-proof-strip">
          <a href="#projects" className="studio-scroll-cue studio-kicker"><FiArrowDown aria-hidden="true" /><span>Scroll to<br />discover</span></a>
          {STATS.slice(0, 3).map((stat) => <div key={stat.label} className="studio-proof"><strong>{stat.value}<span>{stat.suffix}</span></strong><span className="studio-kicker">{stat.label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
