'use client';

import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import ProjectCard from './ProjectCard';
import FeaturedProject from './FeaturedProject';
import CoverExhibit from './CoverExhibit';
import { projects, OTHER_UTILITIES } from '@/lib/projects';
import { fadeInUp } from '@/lib/animations';

export default function ProjectsSection() {
  const flagship = projects.filter((project) => project.tier === 'flagship');
  const others = projects.filter((project) => project.tier !== 'flagship');

  return (
    <section id="projects" className="studio-work" aria-labelledby="work-heading">
      <div className="studio-shell">
        <div className="studio-section-head">
          <div><p className="studio-kicker">01 / Project dossiers</p><h2 id="work-heading" className="studio-section-title">Built in the field.<br /><span className="studio-serif">Documented here.</span></h2></div>
          <p>Four systems. Four different constraints. Open a dossier to follow the problem, the engineering decisions, and the measured results.</p>
        </div>
        <div className="story-contents">
        <nav className="folio-dossier-index" aria-label="Project dossier index">
          {flagship.map((project, index) => (
            <a key={project.id} href={`#project-${project.id}`}>
              <span className="folio-index-number">0{index + 1}</span>
              <span>{project.title}</span>
              <span className="folio-index-period">{project.period}</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
        <CoverExhibit />
        </div>
        <div className="featured-projects">
          {flagship.map((project, index) => <FeaturedProject key={project.id} project={project} index={index} />)}
        </div>
        <div className="studio-more-heading"><h3>More from the workbench<span> ({others.length.toString().padStart(2, '0')})</span></h3><span className="studio-kicker">Always building</span></div>
        <div className="studio-more-grid">
          {others.map((project) => <motion.div key={project.id} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .1 }}><ProjectCard project={project} /></motion.div>)}
        </div>
        <details className="studio-utilities"><summary className="studio-text-link">Small tools, useful experiments <FiArrowUpRight aria-hidden="true" /></summary><div>{OTHER_UTILITIES.map((utility) => <div key={utility.name}><h4>{utility.name}</h4><p>{utility.description}</p></div>)}</div></details>
      </div>
    </section>
  );
}
