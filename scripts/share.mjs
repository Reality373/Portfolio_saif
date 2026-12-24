// Photographs each project page's opening for link previews: public/share/<slug>.jpg, 1200x630.
// Usage: node scripts/share.mjs http://127.0.0.1:3000   (a running build; needs ImageMagick)
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const base = process.argv[2] ?? 'http://127.0.0.1:3000';
const slugs = [...(await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/projects\/([a-z0-9-]+)/g)].map((m) => m[1]);
const hide = `document.head.insertAdjacentHTML('beforeend', '<style>.top,.apart,nextjs-portal{display:none!important}.pf .line{font-size:26px!important}</style>')`;
const out = mkdtempSync(join(tmpdir(), 'share-'));
mkdirSync('public/share', { recursive: true });
for (const slug of slugs) {
  const steps = [['ready'], ['eval', hide], ['wait', 1800], ['shot', slug]];
  execFileSync('node', ['scripts/look.mjs', `/projects/${slug}`, '--base', base, '--w', '1200', '--h', '630', '--dpr', '1', '--reduced', '--out', `${out}/`, '--steps', JSON.stringify(steps)]);
  execFileSync('magick', [`${out}/${slug}.png`, '-strip', '-quality', '84', `public/share/${slug}.jpg`]);
  console.log(slug);
}
