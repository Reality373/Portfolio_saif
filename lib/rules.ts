// Rules copied from two of the projects, kept free of imports so scripts/check-rules.mjs can load them with plain node.

// SecureScan, Hardware/scanner_payload.ps1: points per severity, a cap of 100, and two boundaries.
export const POINTS = { Critical: 30, High: 15, Medium: 8, Low: 4 } as const;
export type Severity = keyof typeof POINTS;
export type Level = 'Secure' | 'Needs Attention' | 'Critical';

export function risk(found: Severity[]): { sum: number; score: number; level: Level } {
  const sum = found.reduce((total, s) => total + POINTS[s], 0);
  const score = Math.min(sum, 100);
  return { sum, score, level: score >= 60 ? 'Critical' : score > 15 ? 'Needs Attention' : 'Secure' };
}

// PACT, core/common/.../link/LinkCanonicalizer.kt: the YouTube rules only, the one site the page shows.
export function videoKey(text: string): { key: string; id: string; host: string } | null {
  const url = text.match(/https?:\/\/[^\s<>"']+/i)?.[0].replace(/[.,)!;:]+$/, '');
  if (!url) return null;
  const rest = url.slice(url.indexOf('://') + 3).split('#')[0];
  const authority = rest.split('/')[0].split('?')[0];
  const host = authority.slice(authority.indexOf('@') + 1).split(':')[0].toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
  const [path, ...after] = rest.slice(authority.length).split('?');
  const segments = path.split('/').filter(Boolean);
  const v = after.join('?').split('&').find((pair) => pair.split('=')[0] === 'v');
  let id: string | undefined;
  if (host === 'youtu.be') id = segments[0];
  else if (host === 'youtube.com' && segments[0] === 'shorts') id = segments[1];
  else if (host === 'youtube.com' && segments[0] === 'watch' && v !== undefined) id = v.slice(2);
  return id === undefined ? null : { key: `youtube:${id}`, id, host };
}
