import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { SITE } from '@/lib/constants';
import Scene from './scene/Scene';
import HeroArt from './scene/art/HeroArt';
import HeroAvatar from './scene/HeroAvatar';
import WaveEdge from './scene/WaveEdge';

export default function StudioHero() {
  return (
    <section id="intro" className="story-hero" aria-labelledby="intro-heading">
      <Scene>
        <HeroArt />
      </Scene>
      <div className="studio-shell story-hero-grid">
        <div className="story-frame story-hero-copy">
          <p className="studio-kicker story-eyebrow">Prologue · Software &amp; embedded systems engineer</p>
          <h1 id="intro-heading"><span>Saif</span> <span>Shikalgar</span></h1>
          <p className="story-hero-line">From the screen to the physical world.</p>
          <p className="story-hero-intro">Vehicle networks. Tools for the field. Local AI. I build across the places where software meets the real world.</p>
          <p className="story-hero-note">This is my working collection: the systems I’ve shipped, the constraints I worked through, and what I learned along the way.</p>
          <div className="story-hero-links">
            <a href="#projects">Open the fieldbook <FiArrowDown aria-hidden="true" /></a>
            <a href={`mailto:${SITE.email}`}>Say hello <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="story-hero-figure">
          <HeroAvatar />
        </div>
      </div>
      <WaveEdge />
    </section>
  );
}
