import type { MetadataRoute } from 'next';
import { PROJECTS, projectHref } from '@/lib/work';

const SITE_URL = 'https://saifx.space';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...PROJECTS.map((p) => ({ url: SITE_URL + projectHref(p) }))];
}
