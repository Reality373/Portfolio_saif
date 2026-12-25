import { notFound } from 'next/navigation';

// With two root layouts, unmatched URLs need a route here to get this group's 404.
export default function CatchAll() {
  notFound();
}
