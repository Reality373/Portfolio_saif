import { FiArrowUpRight, FiPlus } from 'react-icons/fi';
import { ProjectData } from '@/types';
import { projectEditorial } from '@/lib/projectEditorial';
import ProjectArtwork from './ProjectArtwork';
import ProjectShowcase from './ProjectShowcase';

export default function FeaturedProject({ project, index }: { project: ProjectData; index: number }) {
  const editorial = projectEditorial[project.id];

  return (
    <article id={`project-${project.id}`} className="featured-project">
      <div className="featured-project-grid">
        <div className={`featured-visual ${project.gallery?.length ? 'featured-visual-app' : ''}`}>
          {project.gallery?.length ? (
            <><span className="project-art-label studio-kicker">A field engineer’s pocket toolkit</span><div className="featured-phone"><ProjectShowcase items={project.gallery} /></div><span className="project-art-caption studio-kicker">Interface illustration / Android</span></>
          ) : <ProjectArtwork kind={project.id} />}
        </div>
        <div className="featured-copy">
          <div className="featured-meta studio-kicker"><span>0{index + 1} / Selected build</span><span>{project.period}</span></div>
          <h3>{project.title}</h3>
          <p className="featured-tagline">{project.tagline}</p>
          {editorial && (
            <dl className="editorial-project-summary">
              <div><dt>The question</dt><dd>{editorial.question}</dd></div>
              <div><dt>My approach</dt><dd>{editorial.approach}</dd></div>
            </dl>
          )}
          <div className="featured-metrics">{project.metrics?.slice(0, 3).map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
          <div className="featured-links">
            {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="studio-text-link" aria-label={`${project.title} source code`}>Source code <FiArrowUpRight aria-hidden="true" /></a>}
            {project.links.playStore && <a href={project.links.playStore} target="_blank" rel="noopener noreferrer" className="studio-text-link">Google Play <FiArrowUpRight aria-hidden="true" /></a>}
            {project.links.live && <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="studio-text-link">Live project <FiArrowUpRight aria-hidden="true" /></a>}
          </div>
        </div>
      </div>
      <details className="featured-details">
        <summary><span><span className="studio-kicker">Behind the build</span><span className="featured-summary-title">The decisions, details &amp; tradeoffs</span><span className="sr-only"> for {project.title}</span></span><FiPlus aria-hidden="true" /></summary>
        <div className="featured-story">
          <div><p className="studio-kicker">My role</p><p className="featured-role">{project.role}</p><p className="studio-kicker">Built with</p><div className="featured-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
          <div className="featured-story-body">{project.description.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>)}<h4>What came out of it</h4><ul>{project.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul></div>
        </div>
      </details>
    </article>
  );
}
