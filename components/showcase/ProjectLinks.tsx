import Link from 'next/link';
import type { ProjectData } from '@/types';

export default function ProjectLinks({ project }: { project: ProjectData }) {
  const external = [
    { label: 'GitHub', href: project.links.github },
    { label: 'Live', href: project.links.live },
    { label: 'Google Play', href: project.links.playStore },
    { label: 'Article', href: project.links.article },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  // Every flagship project has its own page; only the race car's address differs from its id.
  const pageSlug = project.id === 'abhyuday-dbw' ? 'drive-by-wire-race-car' : project.id;

  return (
    <div className="city-links">
      {project.tier === 'flagship' && <Link href={`/projects/${pageSlug}`}>Read dossier</Link>}
      {external.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label}: ${project.title}`}
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  );
}
