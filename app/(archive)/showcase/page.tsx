import type { Metadata } from 'next';
import ShowcaseClient from '@/components/showcase/ShowcaseClient';
import './showcase.css';

export const metadata: Metadata = {
  title: 'Showcase — Saif Shikalgar',
  description: 'Explore a 3D town where every building is a project by Saif Shikalgar.',
};

export default function ShowcasePage() {
  return <ShowcaseClient />;
}
