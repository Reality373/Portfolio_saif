import type { Metadata } from 'next';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// Shell draws every view from the URL.
export default function HomePage() {
  return null;
}
