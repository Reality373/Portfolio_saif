import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { SITE } from '@/lib/constants';
import CoverExhibit from './CoverExhibit';

export default function StudioHero() {
  return (
    <section id="intro" className="folio-cover" aria-labelledby="intro-heading">
      <div className="studio-shell">
        <div className="folio-edition"><span>FIELD / WORK</span><span>A collection of builds &amp; the thinking behind them</span><span>VOL. 01 — 2026</span></div>
        <div className="folio-cover-grid">
          <div className="folio-cover-copy">
            <p className="folio-eyebrow">Software &amp; embedded systems engineer</p>
            <h1 id="intro-heading"><span>Saif</span><span>Shikalgar<span className="folio-dot">.</span></span></h1>
            <div className="folio-caption-rule"><span>01—04</span><span>From the screen<br />to the physical world.</span></div>
            <p className="folio-cover-intro">Vehicle networks. Tools for the field. Local AI. I build across the places where software meets the real world.</p>
            <p className="folio-cover-note">This is my working collection: the systems I’ve shipped, the constraints I worked through, and what I learned along the way.</p>
            <div className="folio-cover-links"><a href="#projects">Open the fieldbook <FiArrowDown aria-hidden="true" /></a><a href={`mailto:${SITE.email}`}>Say hello <FiArrowUpRight aria-hidden="true" /></a></div>
            <div className="folio-margin-note"><span aria-hidden="true">↳</span><p>Start with an object.<br />Follow it into the engineering.</p></div>
          </div>
          <CoverExhibit />
        </div>
        <div className="folio-cover-footer"><span>FIRMWARE / MOBILE / ROBOTICS / AI</span><span>Selected work, documented below <FiArrowDown aria-hidden="true" /></span></div>
      </div>
    </section>
  );
}
