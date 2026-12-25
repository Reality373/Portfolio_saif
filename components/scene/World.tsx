'use client';

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import Particles, { seeded } from './Particles';
import { Art, Cloud } from './art/shapes';

/**
 * The painted world behind the whole page. It is fixed to the viewport. As you
 * scroll the camera lifts away from the land: the ridges sink at different rates
 * (smoothed by a spring so wheel steps glide) and the sky turns from morning to night.
 */
const GRADE = ['rgba(255,255,255,0)', 'rgba(255,196,110,0.22)', 'rgba(120,96,170,0.28)', 'rgba(12,28,64,0.34)'];

export default function World() {
  const reduced = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 70, damping: 22, mass: 0.5 });
  const progress = useSpring(scrollYProgress, { stiffness: 40, damping: 20, mass: 0.6 });

  const far = useTransform(smoothY, (v) => (reduced ? 0 : v * 0.05));
  const mid = useTransform(smoothY, (v) => (reduced ? 0 : v * 0.14));
  const near = useTransform(smoothY, (v) => (reduced ? 0 : v * 0.3));
  const clouds = useTransform(smoothY, (v) => (reduced ? 0 : v * 0.1));
  const orb = useTransform(smoothY, (v) => (reduced ? 0 : v * 0.12));

  const gold = useTransform(progress, [0.08, 0.28, 0.5], [0, 1, 0]);
  const dusk = useTransform(progress, [0.4, 0.6, 0.8], [0, 1, 0]);
  const night = useTransform(progress, [0.66, 0.9], [0, 1]);
  const grade = useTransform(progress, [0, 0.3, 0.6, 0.95], GRADE);
  const stars = useTransform(progress, [0.6, 0.9], [0, 1]);

  return (
    <div className="world" aria-hidden="true">
      <div className="world-sky world-sky-day" />
      <motion.div className="world-sky world-sky-gold" style={{ opacity: gold }} />
      <motion.div className="world-sky world-sky-dusk" style={{ opacity: dusk }} />
      <motion.div className="world-sky world-sky-night" style={{ opacity: night }} />

      <motion.div className="world-layer world-stars" style={{ opacity: stars }}>
        <Art viewBox="0 0 1440 800" anchor="xMidYMin">
          {Array.from({ length: 120 }, (_, i) => (
            <circle key={i} className="f-gold" cx={seeded(i, 6) * 1440} cy={seeded(i, 7) * 520} r={0.8 + seeded(i, 8) * 1.7} />
          ))}
        </Art>
      </motion.div>

      <motion.div className="world-layer" style={{ y: orb }}>
        <span className="scene-orb" style={{ right: '14%', top: '9%' }} />
      </motion.div>

      <motion.div className="world-layer world-soft" style={{ y: far }}>
        <Art anchor="xMidYMax">
          <path className="f-far" d="M-60 1100L40 560L100 520L150 580L230 450L310 490L400 700L520 600L600 740L740 650L830 1100Z" />
          <path className="f-far" d="M790 1100L910 520L980 480L1040 360L1120 390L1170 540L1260 440L1350 490L1500 1100Z" />
        </Art>
      </motion.div>

      <motion.div className="world-layer" style={{ y: clouds }}>
        <Art anchor="xMidYMid">
          <g className="anim-drift">
            <Cloud x={300} y={190} scale={1.2} />
            <Cloud x={1160} y={150} scale={0.8} />
            <Cloud x={740} y={380} scale={1.5} />
          </g>
        </Art>
      </motion.div>

      <motion.div className="world-layer" style={{ y: mid }}>
        <Art anchor="xMidYMax">
          <path className="f-mid" d="M-60 1100L30 640L130 620L180 700L280 740L400 1100Z" />
          <path className="f-mid" d="M1020 1100L1160 580L1230 540L1320 570L1370 660L1500 640V1100Z" />
          <g className="anim-ribbon">
            <path className="f-ribbon" d="M-60 740C200 650 380 830 640 740S1080 600 1500 680V730C1100 660 900 810 650 790S220 720 -60 815Z" />
          </g>
        </Art>
      </motion.div>

      <motion.div className="world-layer" style={{ y: near }}>
        <Art anchor="xMidYMax">
          <path className="f-near" d="M-60 1200V800Q220 740 480 820T1010 845T1500 760V1200Z" />
        </Art>
      </motion.div>

      <div className="world-layer">
        <Particles kind="mote" count={16} />
        <Particles kind="leaf" count={10} />
      </div>

      <motion.div className="world-grade" style={{ backgroundColor: grade }} />
    </div>
  );
}
