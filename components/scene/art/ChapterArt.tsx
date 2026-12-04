import SceneLayer from '../SceneLayer';
import Particles, { seeded } from '../Particles';
import { Art, Cloud } from './shapes';

export type ChapterArtKind = 'workshop' | 'grounds' | 'stars' | 'archive' | 'lanterns';

// Artwork sits to the right (x 760-1400) so the title plaque never covers it.
const VIEW = '0 0 1440 480';

function Stars({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <circle key={i} className="f-gold" cx={seeded(i, 12) * 1440} cy={seeded(i, 13) * 380} r={0.8 + seeded(i, 14) * 1.8} />
      ))}
    </>
  );
}

function Island({ x, y, scale, children }: { x: number; y: number; scale: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="f-mid" d="M-120 0L-72 60L-28 52L-4 122L24 62L72 68L120 0Z" />
      <ellipse className="f-near" cx="0" cy="0" rx="124" ry="22" />
      <g fill="#fff3d6" stroke="var(--gold)" strokeWidth="4" strokeLinejoin="round">{children}</g>
    </g>
  );
}

function Workshop() {
  return (
    <>
      <SceneLayer depth={10}>
        <Art viewBox={VIEW} anchor="xMaxYMid">
          <Cloud x={420} y={110} />
          <Cloud x={1250} y={90} scale={0.7} />
        </Art>
      </SceneLayer>
      <SceneLayer depth={22}>
        <Art viewBox={VIEW} anchor="xMaxYMid">
          <g className="anim-bob">
            <Island x={880} y={250} scale={0.75}>
              {/* CAN Firewall */}
              <path d="M0 -118L42 -100V-66C42 -36 0 -16 0 -16S-42 -36 -42 -66V-100Z" />
              <path d="M-17 -68L-3 -55L20 -82" fill="none" />
            </Island>
          </g>
          <g className="anim-bob" style={{ animationDelay: '-3s' }}>
            <Island x={1120} y={170} scale={0.65}>
              {/* FiberOpticCalc */}
              <path d="M0 -20C-30 -58 -40 -74 -40 -92A40 40 0 0 1 40 -92C40 -74 30 -58 0 -20Z" />
              <circle cy="-92" r="13" fill="var(--gold)" />
            </Island>
          </g>
          <g className="anim-bob" style={{ animationDelay: '-5s' }}>
            <Island x={1060} y={360} scale={0.85}>
              {/* Abhyuday: drive-by-wire vehicle */}
              <path d="M-52 -28q4 -20 20 -20l14 -20h40l18 22q16 3 16 18Z" />
              <circle cx="-26" cy="-26" r="10" />
              <circle cx="30" cy="-26" r="10" />
            </Island>
          </g>
          <g className="anim-bob" style={{ animationDelay: '-2s' }}>
            <Island x={1310} y={300} scale={0.6}>
              {/* CYO Image Search */}
              <circle cx="-8" cy="-78" r="34" />
              <path d="M16 -54L42 -22" fill="none" strokeWidth="10" />
            </Island>
          </g>
        </Art>
      </SceneLayer>
    </>
  );
}

function Grounds() {
  return (
    <>
      <SceneLayer depth={10} className="scene-soft">
        <Art viewBox={VIEW}>
          <path className="f-far" d="M-60 420L120 190L200 220L300 400L520 230L640 300L760 170L860 190L980 380L1140 140L1240 170L1360 330L1500 250V520H-60Z" />
        </Art>
      </SceneLayer>
      <SceneLayer depth={18}>
        <Art viewBox={VIEW}>
          <g className="anim-drift">
            <Cloud x={520} y={300} scale={1.4} />
            <Cloud x={1160} y={260} />
          </g>
          <path className="f-mid" d="M-60 520V350Q300 300 640 390T1500 330V520Z" />
        </Art>
      </SceneLayer>
      <SceneLayer depth={30}>
        <Art viewBox={VIEW} anchor="xMaxYMax">
          <path d="M560 520C660 420 900 470 980 400S1020 310 1180 300S1370 270 1420 220" fill="none" stroke="#0d2233" strokeWidth="46" strokeLinecap="round" />
          <path d="M560 520C660 420 900 470 980 400S1020 310 1180 300S1370 270 1420 220" fill="none" stroke="var(--gold)" strokeWidth="3" strokeDasharray="16 18" />
          <g className="anim-bob" transform="translate(1160 303)">
            <path fill="#fff3d6" stroke="var(--gold)" strokeWidth="4" d="M-50 0q4 -22 20 -22l14 -20h38l18 22q16 3 16 20Z" />
            <circle cx="-24" cy="2" r="11" fill="#0d2233" stroke="var(--gold)" strokeWidth="3" />
            <circle cx="30" cy="2" r="11" fill="#0d2233" stroke="var(--gold)" strokeWidth="3" />
            <path className="f-line" d="M66 -44q20 20 0 44M82 -58q34 34 0 72" />
          </g>
        </Art>
      </SceneLayer>
    </>
  );
}

// One constellation for each of the six skill groups.
const CONSTELLATIONS = [
  'M720 120L780 80L840 140L800 200Z',
  'M910 260L960 320L1040 290L1010 230Z',
  'M960 90L1030 130L1110 70L1150 140',
  'M1180 250L1240 200L1300 270L1360 240',
  'M1260 80L1340 60L1380 130L1300 150Z',
  'M760 340L830 380L880 330',
];

function StarChart() {
  return (
    <>
      <SceneLayer depth={6}>
        <Art viewBox={VIEW}>
          <Stars count={110} />
        </Art>
      </SceneLayer>
      <SceneLayer depth={20}>
        <Art viewBox={VIEW} anchor="xMaxYMid">
          <circle cx="1060" cy="210" r="175" className="f-line" opacity=".4" />
          <circle cx="1060" cy="210" r="215" className="f-line" strokeDasharray="3 12" opacity=".6" />
          {CONSTELLATIONS.map((d) => (
            <g key={d}>
              <path className="f-line" d={d} />
              {d.slice(1).replace('Z', '').split('L').map((point) => {
                const [cx, cy] = point.split(' ').map(Number);
                return <path key={point} className="f-gold" transform={`translate(${cx} ${cy})`} d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" />;
              })}
            </g>
          ))}
        </Art>
      </SceneLayer>
      <SceneLayer depth={30}>
        <Particles kind="mote" count={14} />
      </SceneLayer>
    </>
  );
}

function Scroll({ x, length }: { x: number; length: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path className="f-line" d="M0 -40V30" />
      <rect x="-48" y="30" width="96" height={length} fill="#fff3d6" stroke="var(--gold)" strokeWidth="3" />
      <rect x="-60" y="22" width="120" height="14" rx="7" className="f-near" />
      <rect x="-60" y={24 + length} width="120" height="14" rx="7" className="f-near" />
      <path d={`M-20 60V${length}M0 60V${length - 30}M20 60V${length - 10}`} stroke="#b9822c" strokeWidth="4" strokeDasharray="14 9" opacity=".7" />
    </g>
  );
}

function Archive() {
  return (
    <>
      <SceneLayer depth={10}>
        <Art viewBox={VIEW}>
          <Cloud x={400} y={380} scale={1.3} />
          <Cloud x={1180} y={420} scale={1.5} />
        </Art>
      </SceneLayer>
      <SceneLayer depth={20}>
        <Art viewBox={VIEW} anchor="xMaxYMin">
          <g className="anim-bob"><Scroll x={900} length={230} /></g>
          <g className="anim-bob" style={{ animationDelay: '-3s' }}><Scroll x={1090} length={300} /></g>
          <g className="anim-bob" style={{ animationDelay: '-5s' }}><Scroll x={1290} length={200} /></g>
        </Art>
      </SceneLayer>
      <SceneLayer depth={36}>
        <Art viewBox={VIEW} anchor="xMaxYMid">
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i} className="anim-bob" style={{ animationDelay: `-${i}s` }}>
              <rect
                transform={`translate(${700 + seeded(i, 15) * 700} ${60 + seeded(i, 16) * 340}) rotate(${seeded(i, 17) * 70 - 35})`}
                width="34"
                height="44"
                rx="2"
                fill="#fff3d6"
                stroke="var(--gold)"
                strokeWidth="2"
              />
            </g>
          ))}
        </Art>
      </SceneLayer>
    </>
  );
}

function Lanterns() {
  return (
    <>
      <SceneLayer depth={6} className="scene-stars">
        <Art viewBox={VIEW}>
          <Stars count={80} />
        </Art>
      </SceneLayer>
      <SceneLayer depth={14}>
        <span className="scene-orb" style={{ right: '12%', top: '10%' }} />
        <Art viewBox={VIEW}>
          <path className="f-far" d="M-60 520V360L200 270L420 370L700 250L940 380L1180 240L1500 370V520Z" />
          <path className="f-near" d="M-60 520V420Q320 350 700 430T1500 390V520Z" />
        </Art>
      </SceneLayer>
      <SceneLayer depth={28}>
        <Particles kind="lantern" count={18} />
      </SceneLayer>
    </>
  );
}

const SCENES: Record<ChapterArtKind, () => JSX.Element> = {
  workshop: Workshop,
  grounds: Grounds,
  stars: StarChart,
  archive: Archive,
  lanterns: Lanterns,
};

export default function ChapterArt({ kind }: { kind: ChapterArtKind }) {
  const Chapter = SCENES[kind];
  return (
    <>
      <Chapter />
      {(kind === 'workshop' || kind === 'archive') && (
        <SceneLayer depth={30}>
          <Particles kind="leaf" count={8} />
        </SceneLayer>
      )}
    </>
  );
}
