// node scripts/check-rules.mjs
import assert from 'node:assert/strict';
import { risk, videoKey } from '../lib/rules.ts';

const C = 'Critical';
const H = 'High';
const M = 'Medium';
const L = 'Low';
// Severities as in scanner_payload.ps1; 23 is the report pictured on the SecureScan page.
for (const [found, score, level] of [
  [[], 0, 'Secure'],
  [[L], 4, 'Secure'],
  [[H], 15, 'Secure'],
  [[M, M], 16, 'Needs Attention'],
  [[H, L, L], 23, 'Needs Attention'],
  [[C], 30, 'Needs Attention'],
  [[C, H, M, L], 57, 'Needs Attention'],
  [[C, C], 60, 'Critical'],
  [[C, C, H, H, M, M, L, L], 100, 'Critical'],
]) {
  const r = risk(found);
  assert.deepEqual([r.score, r.level], [score, level], found.join());
}

// The YouTube and plain-text cases of LinkCanonicalizerTest.kt, then the links on the PACT page.
for (const [text, key] of [
  ['https://youtube.com/shorts/aBcD1234xyz?si=QwErTy', 'youtube:aBcD1234xyz'],
  ['https://youtu.be/aBcD1234xyz?si=1', 'youtube:aBcD1234xyz'],
  ['https://m.youtube.com/watch?v=aBcD1234xyz&feature=share', 'youtube:aBcD1234xyz'],
  ['https://youtu.be/aBcD1234xyz', 'youtube:aBcD1234xyz'],
  ['see https://youtu.be/abc123.', 'youtube:abc123'],
  ['(https://youtu.be/abc123)', 'youtube:abc123'],
  ['no link here', null],
  ['Look at this https://youtube.com/shorts/Demo0Short1?si=Demo0Code', 'youtube:Demo0Short1'],
  ['https://youtu.be/Demo0Short1?si=Demo0Code2', 'youtube:Demo0Short1'],
  ['https://www.youtube.com/watch?v=Demo0Short1&utm_source=copy_link', 'youtube:Demo0Short1'],
  ['https://youtube.com/shorts/Demo0Short7?si=Demo0Code', 'youtube:Demo0Short7'],
]) assert.equal(videoKey(text)?.key ?? null, key, text);

console.log('rules ok');
