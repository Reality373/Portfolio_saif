import type { Metadata } from 'next';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: 'https://saifx.space',
  jobTitle: SITE.role,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'G. H. Raisoni College of Engineering and Management, Pune' },
  sameAs: [SITE.github, SITE.linkedin],
};

// Shell draws every view from the URL; this only tells search engines who the site is about.
export default function HomePage() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />;
}
