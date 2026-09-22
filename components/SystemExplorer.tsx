'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiCpu, FiLayers, FiSmartphone } from 'react-icons/fi';

const SYSTEMS = [
  { name: 'Firmware', icon: FiCpu, project: 'CAN Firewall', href: '#project-can-firewall', center: 'STM32', input: 'CAN FRAME', output: 'PROTECTED BUS', top: 'TIMING GATE', bottom: 'ANOMALY GATE', note: 'Two detection gates. One real-time decision.', detail: 'Inspect how incoming vehicle messages pass through timing and anomaly checks before reaching the bus.', number: '5.92 μs', metric: 'per-frame processing · measured project result' },
  { name: 'Mobile', icon: FiSmartphone, project: 'FiberOpticCalc', href: '#project-fiberopticcalc', center: 'KOTLIN', input: 'NETWORK PLAN', output: 'POWER BUDGET', top: 'PON GRAPH', bottom: 'LOCAL STORAGE', note: 'From field measurements to a network plan.', detail: 'Explore an Android app that brings optical calculations, map-based design, and local persistence into the field.', number: '5.73K+', metric: 'total installs · recorded project milestone' },
  { name: 'AI', icon: FiLayers, project: 'CYO Image Search', href: '#project-cyo-image-search', center: 'CLIP', input: 'YOUR IMAGES', output: 'SEMANTIC MATCH', top: 'EMBEDDINGS', bottom: 'LOCAL INDEX', note: 'Find an image by describing what you remember.', detail: 'Follow images into a local vector index, where natural-language queries find visual matches without cloud inference.', number: 'Local-first', metric: 'image search · private by architecture' },
];

export default function SystemExplorer() {
  const [active, setActive] = useState(0);
  const system = SYSTEMS[active];

  return (
    <div className="system-explorer">
      <div className="system-explorer-top studio-kicker"><span>Under the surface</span><span>0{active + 1} / 03</span></div>
      <div className="system-switch" role="group" aria-label="Choose a project architecture">
        {SYSTEMS.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={active === index} aria-controls="system-description" onClick={() => setActive(index)}>
            <item.icon aria-hidden="true" />{item.name}
          </button>
        ))}
      </div>
      <div className="system-drawing" aria-hidden="true">
        <svg viewBox="0 0 440 310" fill="none">
          <circle cx="220" cy="155" r="124" className="system-orbit" />
          <circle cx="220" cy="155" r="91" className="system-orbit" strokeDasharray="2 7" />
          <path d="M22 155H151 M289 155H418 M220 36V101 M220 209V274" className="system-wire" />
          <path d="M22 155H151 M289 155H418 M220 36V101 M220 209V274" className="system-signal" />
          <path d="M125 57H157V87 M315 253H283V223 M117 252V229H142 M323 58V81H298" className="system-wire" />
          <rect x="154" y="102" width="132" height="106" rx="9" className="system-chip-outer" />
          <rect x="166" y="114" width="108" height="82" rx="3" className="system-chip-inner" />
          {[0, 1, 2, 3, 4, 5].map((pin) => (
            <g key={pin} className="system-pins">
              <path d={`M${175 + pin * 18} 94v8 M${175 + pin * 18} 208v8`} />
              <path d={`M146 ${120 + pin * 14}h8 M286 ${120 + pin * 14}h8`} />
            </g>
          ))}
          <text x="220" y="151" textAnchor="middle" className="system-chip-name">{system.center}</text>
          <text x="220" y="172" textAnchor="middle" className="system-chip-label">BUILT BY SAIF</text>
          <rect x="169" y="23" width="102" height="25" rx="3" className="system-node" />
          <text x="220" y="39" textAnchor="middle" className="system-label">{system.top}</text>
          <rect x="159" y="262" width="122" height="25" rx="3" className="system-node" />
          <text x="220" y="278" textAnchor="middle" className="system-label">{system.bottom}</text>
          <circle cx="28" cy="155" r="5" className="system-dot" />
          <circle cx="412" cy="155" r="5" className="system-dot" />
          <text x="21" y="182" className="system-edge-label">{system.input}</text>
          <text x="419" y="139" textAnchor="end" className="system-edge-label">{system.output}</text>
        </svg>
      </div>
      <div id="system-description" className="system-description" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={system.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .15 }}>
            <h2>{system.note}</h2>
            <p>{system.detail}</p>
            <a href={system.href} className="studio-text-link">Explore {system.project}<FiArrowUpRight aria-hidden="true" /></a>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="system-readout"><strong>{system.number}</strong><span>{system.metric}</span></div>
    </div>
  );
}
