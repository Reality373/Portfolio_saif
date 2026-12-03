import Link from 'next/link';
import type { ProjectData } from '@/types';

export default function ProjectLinks({ project }: { project: ProjectData }) {
  const external = [
    { label: 'GitHub', href: project.links.github },
    { label: 'Live', href: project.links.live },
    { label: 'Google Play', href: project.links.playStore },
    { label: 'Article', href: project.links.article },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <div className="city-links">
      {/* Only flagship projects have a dossier on the homepage. */}
      {project.tier === 'flagship' && <Link href={`/#project-${project.id}`}>Read dossier</Link>}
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
