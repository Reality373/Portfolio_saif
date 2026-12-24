import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS, projectHref } from '@/lib/work';

interface Props { params: { slug: string } }

const find = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = find(params.slug);
  if (!project) return {};
  const { plainName, line: description } = project;
  const url = projectHref(project);
  const title = `${plainName} — Saif Shikalgar`;
  // Made by scripts/share.mjs; run it again when a page's opening changes.
  const images = [{ url: `/share/${project.slug}.jpg`, width: 1200, height: 630, alt: `${plainName}: ${description}` }];
  return {
    title: plainName,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'Saif Shikalgar', type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

// Shell draws the page from the URL; this only rejects unknown slugs.
export default function ProjectRoute({ params }: Props) {
  if (!find(params.slug)) notFound();
  return null;
}
