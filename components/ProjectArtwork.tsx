export default function ProjectArtwork({ kind }: { kind: string }) {
  return (
    <div className={`project-artwork project-artwork-${kind}`} aria-hidden="true">
      <span className="project-art-label studio-kicker">{kind === 'can-firewall' ? 'Inspect. Decide. Protect.' : kind === 'abhyuday-dbw' ? 'Perception → Action' : 'An index of possibilities'}</span>
      <svg viewBox="0 0 460 300" fill="none">
        {kind === 'can-firewall' ? (
          <>
            {[70, 110, 150, 190, 230].map((y, i) => <g key={y}><path d={`M25 ${y}H150L190 150`} className="art-wire" /><rect x={45 + i * 12} y={y - 5} width="23" height="10" rx="2" className={i === 1 || i === 3 ? 'art-rejected' : 'art-packet'} /></g>)}
            <path d="M266 150H323L360 90H430 M266 150H430 M266 150H323L360 210H430" className="art-wire" />
            <path d="M230 78L282 99V150C282 191 230 219 230 219S178 191 178 150V99L230 78Z" className="art-shield" />
            <path d="M211 148L226 163L251 135" className="art-check" />
            <circle cx="402" cy="90" r="5" className="art-packet" /><circle cx="375" cy="150" r="5" className="art-packet" /><circle cx="402" cy="210" r="5" className="art-packet" />
            <text x="230" y="253" textAnchor="middle" className="art-annotation">DUAL-GATE INTRUSION PREVENTION</text>
          </>
        ) : kind === 'abhyuday-dbw' ? (
          <>
            <path d="M24 222C124 220 113 100 221 111S326 202 440 68" className="art-road" />
            <path d="M24 222C124 220 113 100 221 111S326 202 440 68" className="art-lane" />
            <g transform="translate(208 121) rotate(12)"><rect x="-37" y="-21" width="74" height="42" rx="12" className="art-vehicle" /><rect x="-18" y="-16" width="36" height="32" rx="7" className="art-glass" /><rect x="-28" y="-26" width="18" height="7" rx="2" className="art-wheel" /><rect x="16" y="-26" width="18" height="7" rx="2" className="art-wheel" /><rect x="-28" y="19" width="18" height="7" rx="2" className="art-wheel" /><rect x="16" y="19" width="18" height="7" rx="2" className="art-wheel" /></g>
            <path d="M265 105Q289 137 265 169 M282 92Q324 136 282 183 M300 78Q360 137 300 198" className="art-radar" />
            <path d="M204 98V53H105 M206 151V252H338" className="art-wire" strokeDasharray="3 4" />
            <text x="43" y="48" className="art-annotation">STEER / BRAKE / THROTTLE</text><text x="238" y="272" className="art-annotation">3 CONNECTED ECUs</text>
          </>
        ) : (
          <>
            {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${60 + (i % 3) * 118} ${55 + Math.floor(i / 3) * 100})`}><rect width="98" height="79" rx="6" className={`art-image art-image-${i}`} /><circle cx="70" cy="21" r="7" className="art-landscape" /><path d="M8 68L32 34L50 53L66 39L90 68Z" className="art-landscape" /></g>)}
            <rect x="86" y="126" width="289" height="44" rx="22" className="art-query" /><circle cx="110" cy="146" r="6" className="art-search" /><path d="M114 151L119 156" className="art-search" /><text x="133" y="153" className="art-query-text">“mountains in the evening”</text>
            <text x="230" y="274" textAnchor="middle" className="art-annotation">NATURAL LANGUAGE → VISUAL MATCH</text>
          </>
        )}
      </svg>
      <span className="project-art-caption studio-kicker">Architecture illustration / {kind === 'can-firewall' ? '01' : kind === 'abhyuday-dbw' ? '02' : '03'}</span>
    </div>
  );
}
