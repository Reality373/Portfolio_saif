import { projects } from '@/lib/projects';
import ProjectLinks from './ProjectLinks';

export default function ProjectList({ id }: { id: string }) {
  return (
    <nav id={id} className="city-list" aria-label="All projects">
      <h2>Projects</h2>
      <ul>
        {projects
          .filter((project) => project.tier !== 'minor')
          .map((project) => (
            <li key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.tagline}</p>
              <ProjectLinks project={project} />
            </li>
          ))}
      </ul>
    </nav>
  );
}
