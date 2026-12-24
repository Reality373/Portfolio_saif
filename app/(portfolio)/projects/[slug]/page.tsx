import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS, projectHref } from '@/lib/work';

interface Props { params: { slug: string } }

const find = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const project = find(params.slug);
  if (!project) return {};
  const { plainName, line: description } = project;
  const url = projectHref(project);
  const title = `${plainName} — Saif Shikalgar`;
  // A page's openGraph replaces the layout's, so carry the share picture over.
  const images = (await parent).openGraph?.images ?? [];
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
