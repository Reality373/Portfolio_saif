'use client';

import { useState } from 'react';
import { POINTS, risk, type Severity } from '@/lib/rules';
import styles from './Score.module.css';

// Severity and report title of each finding, as in the script.
const FINDINGS: { label: string; severity: Severity; line: string }[] = [
  { label: 'Antivirus protection is off', severity: 'Critical', line: 'Real-time AV protection disabled' },
  { label: 'Windows stopped asking before changes', severity: 'Critical', line: 'User Account Control (UAC) disabled' },
  { label: 'Firewall is off', severity: 'High', line: 'Firewall disabled on one or more profiles' },
  { label: 'Automatic updates are off', severity: 'High', line: 'Windows automatic updates are disabled' },
  { label: 'Remote control of the screen is on', severity: 'Medium', line: 'Remote Desktop (RDP) is enabled' },
  { label: 'The disk is not encrypted', severity: 'Medium', line: 'BitLocker not enabled on system drive' },
  { label: 'A restart is waiting', severity: 'Low', line: 'System has a pending reboot' },
  { label: 'No record of scripts run', severity: 'Low', line: 'PowerShell Script Block Logging is disabled' },
];

// The first view is the report pictured further down the page: one high finding and two low ones, 23.
const FIRST = [false, false, true, false, false, false, true, true];

function Digit({ value, show }: { value: number; show: boolean }) {
  return (
    <span className={styles.digit} data-show={show}>
      <span style={{ transform: `translateY(${-value}em)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <i key={n}>{n}</i>)}
      </span>
    </span>
  );
}

export default function Score() {
  const [{ on, last }, setView] = useState({ on: FIRST, last: 2 });
  const found = FINDINGS.filter((_, i) => on[i]);
  const { sum, score, level } = risk(found.map((f) => f.severity));
  const count = `${found.length} ${found.length === 1 ? 'finding' : 'findings'}`;
  const text = !found.length
    ? 'Everything on this list is fine.'
    : sum > 100
      ? `${count} add up to ${sum}. The script stops at 100.`
      : level === 'Secure'
        ? `${count}, and the script still says Secure.`
        : `${count}. Higher is worse.`;
  const finding = FINDINGS[last];

  return (
    <figure>
      <div className={styles.panel}>
        <div className={styles.cols}>
          <div>
            <p className={styles.name}>Risk score, higher is worse</p>
            <p className={`big ${styles.number}`} aria-hidden="true">
              <Digit value={Math.floor(score / 100)} show={score >= 100} />
              <Digit value={Math.floor(score / 10) % 10} show={score >= 10} />
              <Digit value={score % 10} show />
              <small>/100</small>
            </p>
            <div className={styles.bar} data-level={level} aria-hidden="true">
              <i style={{ width: `${score}%` }} />
              <b style={{ left: '16%' }} />
              <b style={{ left: '60%' }} />
            </div>
            <p className={styles.ends} aria-hidden="true"><span>0, safer</span><span>100, worse</span></p>
            <div className={styles.result} aria-live="polite" aria-atomic="true">
              <span className={styles.heard}>Score {score} out of 100. </span>
              <strong className="big">{level}</strong>
              <p>{text}</p>
            </div>
            <p className={styles.report}>
              {!found.length
                ? <>The report says: <b>System clean. No configuration issues found.</b></>
                : <>{on[last] ? 'In the report' : 'Gone from the report'}: <b>{finding.severity}, {finding.line}</b></>}
            </p>
          </div>
          <fieldset className={styles.list}>
            <legend>What the check finds</legend>
            {FINDINGS.map((f, i) => (
              <label key={f.line}>
                <span>{f.label}</span>
                <b>+{POINTS[f.severity]}<span className={styles.heard}> points</span></b>
                <input type="checkbox" checked={on[i]} onChange={() => setView({ on: on.map((v, j) => (j === i ? !v : v)), last: i })} />
              </label>
            ))}
          </fieldset>
        </div>
      </div>
      <figcaption>
        The same scoring rules as the script, run in this page on the switches you set. It checks nothing on your computer. The script also looks at more than these eight things.
      </figcaption>
    </figure>
  );
}
