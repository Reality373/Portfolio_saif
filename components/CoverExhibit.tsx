'use client';

import { useState } from 'react';
import { FiArrowUpRight, FiLayers } from 'react-icons/fi';

const EXHIBITS = [
  {
    id: 'can-firewall', title: 'CAN Firewall', category: 'Embedded security',
    caption: 'A message arrives. Two gates decide whether it belongs.',
    layers: ['Policy checks', 'Anomaly detection', 'Protected CAN bus'],
    note: 'A policy gate, with an optional anomaly gate, runs on an STM32 before vehicle messages are forwarded.',
    metric: '14.2 μs', metricLabel: 'largest observed two-gate cost',
  },
  {
    id: 'fiberopticcalc', title: 'FiberOpticCalc', category: 'Published Android app',
    caption: 'A network plan, from the map to the last optical connection.',
    layers: ['Network design', 'Power-budget engine', 'Local persistence'],
    note: 'Map-based design, recursive optical calculations, and atomic persistence form the application’s core.',
    metric: '6.29K', metricLabel: 'total app installs, Sept 2026',
  },
  {
    id: 'abhyuday-dbw', title: 'Abhyuday Racing', category: 'Autonomous systems',
    caption: 'Perception becomes a decision. A decision becomes motion.',
    layers: ['Jetson compute', 'CAN communication', 'Three control ECUs'],
    note: 'The vehicle links onboard compute with steering, brake, and throttle control over CAN.',
    metric: '2 seasons', metricLabel: 'of development and fieldwork',
  },
  {
    id: 'cyo-image-search', title: 'CYO Image Search', category: 'Local-first AI',
    caption: 'A collection of images becomes something you can ask.',
    layers: ['Natural-language query', 'Vision models', 'Local vector index'],
    note: 'Vision models and a local vector index make personal image libraries searchable by description.',
    metric: 'Zero', metricLabel: 'cloud dependency for inference',
  },
];

export default function CoverExhibit() {
  const [active, setActive] = useState(0);
  const [separated, setSeparated] = useState(true);
  const exhibit = EXHIBITS[active];

  return (
    <div className="folio-exhibit">
      <div className="folio-exhibit-toolbar">
        <span>FIG. 0{active + 1} / SYSTEM STUDY</span>
        <button type="button" onClick={() => setSeparated(!separated)} aria-pressed={separated}>
          <FiLayers aria-hidden="true" />{separated ? 'Assemble' : 'Separate layers'}
        </button>
      </div>
      <div className="folio-drawing" aria-hidden="true">
        <span className="folio-registration folio-registration-top">+</span>
        <span className="folio-registration folio-registration-bottom">+</span>
        <svg viewBox="0 0 520 360" fill="none">
          <ellipse cx="242" cy="289" rx="164" ry="26" fill="#082778" opacity=".35" />
          <path d="M76 254L241 338L449 234 M76 254V243 M449 234V223" stroke="white" opacity=".35" />
          <text x="255" y="345" className="folio-svg-note">CONCEPTUAL LAYERS / NOT TO SCALE</text>
          {[2, 1, 0].map((layer) => (
            <g key={layer} transform={`translate(0 ${separated ? (layer - 1) * 66 : (layer - 1) * 13})`}>
              <path d="M77 174L231 94L420 183L265 270Z" fill={layer === 0 ? '#edf2ff' : layer === 1 ? '#5379e3' : '#14368d'} stroke="#b7caff" strokeWidth="1.2" />
              <path d="M77 174V184L265 280L420 193V183M265 270V280" stroke="#b7caff" strokeWidth="1.2" />
              <path d="M109 174L232 113L384 184L264 249Z" stroke={layer === 0 ? '#224ebf' : '#b7caff'} opacity=".6" />
              {active === 0 ? (
                <g stroke={layer === 0 ? '#224ebf' : '#b7caff'}>
                  <path d="M177 170L230 143L304 179L251 208Z" fill={layer === 0 ? '#c0cff2' : '#224ebf'} />
                  {[0, 1, 2, 3].map((pin) => <path key={pin} d={`M${190 + pin * 17} ${163 - pin * 8}l-18 -9 M${264 + pin * 13} ${201 - pin * 7}l20 10`} />)}
                  <path d="M134 175L179 198L206 184 M284 151L321 169L351 155 M262 217L291 231" />
                </g>
              ) : active === 1 ? (
                <g stroke={layer === 0 ? '#224ebf' : '#b7caff'}>
                  <path d="M145 182L231 139L314 179L261 208L334 219 M231 139L218 188L261 208" strokeWidth="2" />
                  {[[145,182],[231,139],[314,179],[261,208],[334,219]].map(([x,y]) => <ellipse key={x} cx={x} cy={y} rx="9" ry="5" fill={layer === 0 ? '#224ebf' : '#b7caff'} />)}
                </g>
              ) : active === 2 ? (
                <g stroke={layer === 0 ? '#224ebf' : '#b7caff'}>
                  <path d="M157 186L229 150L338 202 M212 164L287 201 M196 196L268 160" strokeWidth="2" />
                  {[0,1,2].map((ecu) => <path key={ecu} d={`M${157 + ecu * 53} ${183 + ecu * 9}l20 -10l29 14l-20 10Z`} fill={layer === 0 ? '#224ebf' : '#b7caff'} />)}
                </g>
              ) : (
                <g stroke={layer === 0 ? '#224ebf' : '#b7caff'}>
                  {[0,1,2].map((row) => [0,1,2,3].map((col) => <path key={`${row}-${col}`} d={`M${158 + col * 27 + row * 25} ${170 - col * 14 + row * 13}l17 -8l19 9l-17 8Z`} fill={(row + col) % 3 === 0 ? '#7194ee' : 'none'} />))}
                </g>
              )}
              <circle cx="104" cy="173" r="3" fill={layer === 0 ? '#224ebf' : '#b7caff'} />
              <circle cx="265" cy="251" r="3" fill={layer === 0 ? '#224ebf' : '#b7caff'} />
            </g>
          ))}
          <path d="M426 119H472 M426 185H472 M426 251H472" stroke="white" opacity=".6" />
          {[1,2,3].map((number) => <text key={number} x="483" y={number * 66 + 57} className="folio-svg-number">0{number}</text>)}
        </svg>
      </div>
      <div className="folio-exhibit-description" aria-live="polite" aria-atomic="true">
        <p className="folio-exhibit-category">{exhibit.category}</p>
        <h2>{exhibit.title}</h2>
        <p>{exhibit.caption}</p>
        <ol className="folio-layer-key">{exhibit.layers.map((layer, index) => <li key={layer}><span>0{index + 1}</span>{layer}</li>)}</ol>
        <p className="folio-exhibit-note">{exhibit.note}</p>
        <div className="folio-exhibit-result"><strong>{exhibit.metric}</strong><span>{exhibit.metricLabel}</span><a href={`#project-${exhibit.id}`} aria-label={`Read ${exhibit.title} case study`}><FiArrowUpRight aria-hidden="true" /></a></div>
      </div>
      <div className="folio-exhibit-select" role="group" aria-label="Choose a cover project">
        {EXHIBITS.map((item, index) => <button key={item.id} type="button" onClick={() => setActive(index)} aria-pressed={active === index} aria-label={`Show ${item.title}`}><span>0{index + 1}</span><span>{['Firmware', 'Mobile', 'Robotics', 'AI'][index]}</span></button>)}
      </div>
    </div>
  );
}
