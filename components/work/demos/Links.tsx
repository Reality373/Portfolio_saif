'use client';

import { useState } from 'react';
import { videoKey } from '@/lib/rules';
import styles from './Links.module.css';

// Invented links. A real YouTube id cannot end in 1 or 7, so these point at no video.
const LINKS: [string, string][] = [
  ['In a chat message', 'Look at this https://youtube.com/shorts/Demo0Short1?si=Demo0Code'],
  ['A short link', 'https://youtu.be/Demo0Short1?si=Demo0Code2'],
  ['From a phone browser', 'https://m.youtube.com/watch?v=Demo0Short1&feature=share'],
  ['From a computer', 'https://www.youtube.com/watch?v=Demo0Short1&utm_source=copy_link'],
  ['Looks almost the same', 'https://youtube.com/shorts/Demo0Short7?si=Demo0Code'],
];

// The link cut into the parts the key is made from (site and id) and the parts it ignores.
function cut(text: string) {
  const { key, id, host } = videoKey(text)!;
  const site = text.indexOf(host);
  const at = text.indexOf(id);
  const parts: [string, 'drop' | 'site' | 'id'][] = [
    [text.slice(0, site), 'drop'],
    [host, 'site'],
    [text.slice(site + host.length, at), 'drop'],
    [id, 'id'],
    [text.slice(at + id.length), 'drop'],
  ];
  return { key, parts };
}

export default function Links() {
  // The first view: the first link has already been shared.
  const [{ at, n, saved, again }, setView] = useState({ at: 0, n: 0, saved: [cut(LINKS[0][1]).key], again: false });
  const { key, parts } = cut(LINKS[at][1]);

  const share = (i: number) => setView((v) => {
    const next = cut(LINKS[i][1]).key;
    const known = v.saved.includes(next);
    return { at: i, n: v.n + 1, saved: known ? v.saved : [next, ...v.saved], again: known };
  });

  return (
    <figure>
      <div className={styles.panel}>
        <div className={styles.cols}>
          <div className={styles.links} role="group" aria-labelledby="links-share">
            <p id="links-share">Share a link to PACT:</p>
            {LINKS.map(([name, text], i) => (
              <button key={name} type="button" aria-current={i === at || undefined} onClick={() => share(i)}>
                <b>{name}</b>
                <span>{text}</span>
              </button>
            ))}
          </div>
          <div className={styles.phone}>
            <p key={n} className={n ? styles.cut : `${styles.cut} ${styles.still}`} aria-hidden="true">
              {parts.map(([part, kind], i) => <span key={i} className={styles[kind]}>{part}</span>)}
            </p>
            <div className={styles.result} aria-live="polite" aria-atomic="true">
              <div key={n}>
                <span className={styles.heard}>{LINKS[at][0]}: </span>
                <strong className="big">{again ? 'Already saved' : 'Saved'}</strong>
                <p>{again ? 'Same site and same id, so no new card.' : 'A video it has not seen, so it gets a card.'}</p>
                <span className={styles.heard}> It kept {key}.</span>
              </div>
            </div>
            <ul className={styles.pile} aria-label="Saved in PACT">
              {saved.map((k) => (
                // A new key restarts the nudge.
                <li key={k === key ? `${k} ${n}` : k} className={k === key && n ? (again ? styles.nudge : styles.fresh) : undefined}>{k}</li>
              ))}
              {saved.length < 2 && <li className={styles.empty} aria-hidden="true" />}
            </ul>
          </div>
        </div>
      </div>
      <figcaption>The app’s own link rules for YouTube, run in this page. The links are invented and nothing is opened.</figcaption>
    </figure>
  );
}
