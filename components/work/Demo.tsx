import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import type { DemoId } from '@/lib/work';

const DEMOS: Record<DemoId, ComponentType> = {
  budget: dynamic(() => import('@/components/work/demos/Budget')),
};

export default function Demo({ id }: { id: DemoId }) {
  const Part = DEMOS[id];
  return <Part />;
}
