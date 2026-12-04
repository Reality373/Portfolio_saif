/** Fixed pseudo-random value in [0, 1), so server and client render alike. */
export function seeded(index: number, salt: number) {
  const value = Math.sin((index + 1) * 127.1 + salt * 311.7) * 43758.5453;
  return Math.round((value - Math.floor(value)) * 1000) / 1000;
}

const DURATION = { leaf: 11, mote: 7, lantern: 14 };

export default function Particles({ kind, count }: { kind: 'leaf' | 'mote' | 'lantern'; count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const duration = DURATION[kind] + seeded(i, 3) * 8;
        return (
          <span
            key={i}
            className={`particle particle-${kind}`}
            style={{
              left: `${(seeded(i, 1) * 100).toFixed(1)}%`,
              top: `${(kind === 'leaf' ? seeded(i, 2) * 40 : 20 + seeded(i, 2) * 70).toFixed(1)}%`,
              animationDuration: `${duration.toFixed(1)}s`,
              animationDelay: `-${(seeded(i, 4) * duration).toFixed(1)}s`,
              scale: (0.55 + seeded(i, 5) * 0.8).toFixed(2),
            }}
          />
        );
      })}
    </>
  );
}
