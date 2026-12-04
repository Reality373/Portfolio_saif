import SceneLayer from '../SceneLayer';
import Particles, { seeded } from '../Particles';
import { Art, Cloud } from './shapes';

export default function HeroArt() {
  return (
    <>
      <SceneLayer depth={4} className="scene-stars">
        <Art>
          {Array.from({ length: 130 }, (_, i) => (
            <circle key={i} className="f-gold" cx={seeded(i, 6) * 1440} cy={seeded(i, 7) * 460} r={0.8 + seeded(i, 8) * 1.6} />
          ))}
        </Art>
      </SceneLayer>
      <SceneLayer depth={8}>
        <span className="scene-orb" style={{ right: '16%', top: '8%' }} />
        <Art>
          <Cloud x={300} y={150} scale={1.1} />
          <Cloud x={1220} y={110} scale={0.7} />
        </Art>
      </SceneLayer>
      <SceneLayer depth={14} className="scene-soft">
        <Art>
          <path className="f-far" d="M-60 640L40 380L100 350L150 410L220 300L300 330L380 520L500 440L580 570L720 500L800 640Z" />
          <path className="f-far" d="M790 640L900 350L970 320L1020 230L1100 250L1150 380L1240 290L1330 330L1500 640Z" />
        </Art>
      </SceneLayer>
      <SceneLayer depth={24}>
        <Art>
          <path className="f-mid" d="M-60 740L30 490L130 470L180 550L280 590L380 740Z" />
          <path className="f-mid" d="M1090 750L1200 430L1260 390L1340 410L1380 500L1500 480V750Z" />
          <g className="anim-drift">
            <Cloud x={620} y={560} scale={1.6} />
            <Cloud x={1080} y={620} scale={1.1} />
          </g>
        </Art>
      </SceneLayer>
      <SceneLayer depth={36}>
        <Art>
          <path className="f-near" d="M-60 860V690Q220 630 480 720T1010 745T1500 660V860Z" />
          <g className="anim-ribbon">
            <path className="f-ribbon" d="M-60 660C200 560 380 760 640 650S1080 500 1500 580V630C1100 560 900 720 650 700S220 620 -60 725Z" />
          </g>
        </Art>
      </SceneLayer>
      <SceneLayer depth={28}>
        <Particles kind="mote" count={18} />
        <Particles kind="leaf" count={14} />
      </SceneLayer>
      <SceneLayer depth={60} className="scene-near">
        <Art anchor="xMinYMin">
          <g className="anim-bob">
            <path className="f-foliage" d="M-60 -40C150 30 270 40 380 150C240 100 100 110 -60 170Z" />
            {Array.from({ length: 16 }, (_, i) => (
              <path
                key={i}
                className="f-leaf"
                transform={`translate(${20 + seeded(i, 9) * 320} ${20 + seeded(i, 10) * 140}) rotate(${seeded(i, 11) * 360})`}
                d="M0 0q22 -26 48 -3q-18 28 -48 3Z"
              />
            ))}
          </g>
        </Art>
      </SceneLayer>
    </>
  );
}
