import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import type { DemoId } from '@/lib/work';

const DEMOS: Record<DemoId, ComponentType> = {
  gate: dynamic(() => import('@/components/work/demos/Gate')),
  budget: dynamic(() => import('@/components/work/demos/Budget')),
  find: dynamic(() => import('@/components/work/demos/Find')),
  steer: dynamic(() => import('@/components/work/demos/Steer')),
  race: dynamic(() => import('@/components/work/demos/Race')),
  times: dynamic(() => import('@/components/work/demos/Times')),
  themes: dynamic(() => import('@/components/work/demos/Themes')),
  bills: dynamic(() => import('@/components/work/demos/Bills')),
  score: dynamic(() => import('@/components/work/demos/Score')),
  links: dynamic(() => import('@/components/work/demos/Links')),
};

export default function Demo({ id }: { id: DemoId }) {
  const Part = DEMOS[id];
  return <Part />;
}
