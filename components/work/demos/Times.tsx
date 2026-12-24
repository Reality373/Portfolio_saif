import styles from './Times.module.css';

// The log program's run time in ms on the judges' server (the contest repo's track-a/PERF.md).
const VERSIONS: [string, number][] = [
  ['First Rust version', 357],
  ['Reads in blocks', 302],
  ['Maps the file into memory', 193],
  ['Checks 32 characters at a time', 144],
  ['Cheaper address lookup', 123],
  ['Writes output in parallel', 70],
  ['Reads the log once', 26],
];

export default function Times() {
  return (
    <figure>
      <div className={styles.panel}>
        <ol className={styles.list} role="list">
          {VERSIONS.map(([name, ms]) => (
            <li key={name}>
              <span>{name}<span className={styles.hidden}>: </span></span>
              <span className={styles.row}>
                <i aria-hidden="true" style={{ width: `calc((100% - 4.5em) * ${ms / VERSIONS[0][1]})` }} />
                <b>{ms}&nbsp;ms</b>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption>Selected versions up to my best scored run. Python reference: 32,050&nbsp;ms, off the chart. Some later versions were slower.</figcaption>
    </figure>
  );
}
