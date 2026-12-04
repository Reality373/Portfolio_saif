/** Wavy gold-lined edge that leads a scene into the page below it. */
export default function WaveEdge() {
  return (
    <svg className="wave-edge" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="wave-fill" d="M0 38C180 4 340 4 520 30S880 70 1080 40S1340 6 1440 24V70H0Z" />
      <path className="f-line" vectorEffect="non-scaling-stroke" d="M0 38C180 4 340 4 520 30S880 70 1080 40S1340 6 1440 24" />
    </svg>
  );
}
