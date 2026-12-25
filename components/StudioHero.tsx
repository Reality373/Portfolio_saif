'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { SITE } from '@/lib/constants';
import HeroAvatar from './scene/HeroAvatar';
import { seeded } from './scene/Particles';

const SPRING = { stiffness: 70, damping: 22, mass: 0.5 };

export default function StudioHero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scroll = useSpring(scrollY, SPRING);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const mouseX = useSpring(pointerX, { stiffness: 50, damping: 18 });
  const mouseY = useSpring(pointerY, { stiffness: 50, damping: 18 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced, pointerX, pointerY]);

  // The camera pulls away from the hero: the figure recedes and softens, the foliage rushes past.
  const figureY = useTransform(scroll, (v) => (reduced ? 0 : v * 0.2));
  const figureScale = useTransform(scroll, [0, 800], [1, reduced ? 1 : 0.9]);
  const figureBlur = useTransform(scroll, [200, 760], ['blur(0px)', reduced ? 'blur(0px)' : 'blur(7px)']);
  const figureX = useTransform(mouseX, (v) => v * 22);
  const haloX = useTransform(mouseX, (v) => v * -16);
  const haloY = useTransform(mouseY, (v) => v * -10);
  const copyY = useTransform(scroll, (v) => (reduced ? 0 : v * -0.1));
  const copyOpacity = useTransform(scroll, [180, 640], [1, reduced ? 1 : 0]);
  const leavesY = useTransform(scroll, (v) => (reduced ? 0 : v * -0.55));
  const leavesX = useTransform(mouseX, (v) => v * -46);
  const leavesBlur = useTransform(scroll, [0, 700], ['blur(2px)', reduced ? 'blur(2px)' : 'blur(9px)']);

  return (
    <section id="intro" className="story-hero" aria-labelledby="intro-heading">
      <motion.div className="story-hero-leaves" aria-hidden="true" style={{ y: leavesY, x: leavesX, filter: leavesBlur }}>
        <svg viewBox="0 0 1440 800" preserveAspectRatio="xMinYMin slice" focusable="false">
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
          <g className="anim-bob" style={{ animationDelay: '-4s' }}>
            <path className="f-foliage" d="M1500 360C1340 420 1260 520 1210 640C1300 590 1400 600 1500 640Z" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                className="f-leaf"
                transform={`translate(${1230 + seeded(i, 19) * 230} ${420 + seeded(i, 20) * 210}) rotate(${seeded(i, 21) * 360})`}
                d="M0 0q22 -26 48 -3q-18 28 -48 3Z"
              />
            ))}
          </g>
        </svg>
      </motion.div>

      <div className="studio-shell story-hero-grid">
        <motion.div className="story-hero-copy" style={{ y: copyY, opacity: copyOpacity }}>
          <p className="studio-kicker story-eyebrow">Prologue · Software &amp; embedded systems engineer</p>
          <h1 id="intro-heading"><span>Saif</span> <span>Shikalgar</span></h1>
          <p className="story-hero-line">From the screen to the physical world.</p>
          <p className="story-hero-intro">Vehicle networks. Tools for the field. Local AI. I build across the places where software meets the real world.</p>
          <p className="story-hero-note">This is my working collection: the systems I’ve shipped, the constraints I worked through, and what I learned along the way.</p>
          <div className="story-hero-links">
            <a href="#projects">Open the fieldbook <FiArrowDown aria-hidden="true" /></a>
            <a href={`mailto:${SITE.email}`}>Say hello <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </motion.div>

        <motion.div className="story-hero-figure" style={{ y: figureY, scale: figureScale, filter: figureBlur }}>
          <motion.div className="story-hero-halo" aria-hidden="true" style={{ x: haloX, y: haloY }}>
            <svg viewBox="0 0 600 600" focusable="false">
              <circle className="f-line halo-ring" cx="300" cy="300" r="270" strokeDasharray="4 14" />
              <circle className="f-line halo-ring halo-ring-back" cx="300" cy="300" r="226" opacity=".6" />
              <circle className="f-line" cx="300" cy="300" r="180" opacity=".35" />
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} className="f-gold" transform={`translate(${300 + 270 * Math.cos((i * Math.PI) / 4)} ${300 + 270 * Math.sin((i * Math.PI) / 4)})`} d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z" />
              ))}
            </svg>
          </motion.div>
          <motion.div style={{ x: figureX }}>
            <HeroAvatar />
          </motion.div>
        </motion.div>
      </div>

      <a className="story-hero-cue" href="#projects" aria-label="Scroll to the first chapter">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
