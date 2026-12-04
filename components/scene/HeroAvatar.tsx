/**
 * Stand-in character, seen from behind. To swap in real artwork, replace the
 * contents of this component and keep the 300 x 460 box (SVG, or transparent
 * PNG layers for hair, coat, scarf and prop).
 */
export default function HeroAvatar() {
  return (
    <svg className="hero-avatar" viewBox="0 0 300 460" aria-hidden="true" focusable="false">
      <g className="anim-bob">
        <path className="avatar-sway" fill="#c8553d" stroke="var(--gold)" strokeWidth="3" d="M138 150C190 128 214 166 292 134C262 170 288 190 244 200C206 208 188 176 144 178Z" />
        <path fill="#0d2233" stroke="var(--gold)" strokeWidth="2.5" d="M118 330L112 438h30l10 -100ZM168 330L178 438h30l-12 -108Z" />
        <g className="avatar-sway">
          <path fill="#1b4a60" stroke="var(--gold)" strokeWidth="3" strokeLinejoin="round" d="M112 152Q150 134 190 154C205 220 214 300 262 388C226 372 214 392 190 400C176 350 164 330 150 300C140 350 128 382 100 404C86 380 62 386 42 392C86 320 94 226 112 152Z" />
          <path fill="none" stroke="var(--gold)" strokeWidth="2" opacity=".75" d="M150 160V296M118 190C112 260 96 320 66 376M184 190C192 262 212 322 242 370" />
        </g>
        <path fill="#245d74" stroke="var(--gold)" strokeWidth="2.5" d="M118 160C86 188 76 214 62 232l16 14C96 232 112 216 130 192ZM184 160C212 196 214 236 218 272l-20 4C190 240 182 214 170 192Z" />
        <circle cx="66" cy="244" r="9" fill="#d9a57c" />
        <circle cx="52" cy="222" r="30" fill="#ffe29a" opacity=".35" />
        <g transform="translate(52 222) rotate(45)">
          <rect x="-12" y="-12" width="24" height="24" rx="3" fill="#ffd36b" stroke="#8a5a1c" strokeWidth="2.5" />
          <path stroke="#ffd36b" strokeWidth="2.5" d="M-6 -12v-8M6 -12v-8M-6 12v8M6 12v8M-12 -6h-8M-12 6h-8M12 -6h8M12 6h8" />
        </g>
        <g className="avatar-sway">
          <path fill="#22252f" stroke="var(--gold)" strokeWidth="3" strokeLinejoin="round" d="M110 100C104 52 132 36 156 38C190 40 204 70 196 108C214 112 232 104 250 92C232 130 210 132 192 130L202 160Q182 150 176 158Q150 178 130 156Q118 160 108 150L112 132C98 134 86 128 76 118C96 120 106 114 110 100Z" />
          <path fill="none" stroke="#59627a" strokeWidth="3" d="M128 62C118 92 122 124 118 148M154 48C150 90 158 124 146 164M172 58C190 88 182 124 190 150" />
        </g>
        <path fill="none" stroke="var(--gold)" strokeWidth="8" d="M108 96C108 26 196 26 198 96" />
        <g fill="#12384c" stroke="var(--gold)" strokeWidth="3">
          <rect x="97" y="86" width="20" height="38" rx="9" />
          <rect x="189" y="86" width="20" height="38" rx="9" />
        </g>
        <path fill="#df6a4b" stroke="var(--gold)" strokeWidth="3" d="M114 150Q152 176 190 150L194 170Q152 198 110 170Z" />
      </g>
      <g fill="#fff3d6" stroke="#b9822c" strokeWidth="2.5">
        <g className="anim-bob" style={{ animationDuration: '6s' }}>
          <path d="M8 100q4 -18 18 -18l8 -14h28l10 14q14 2 14 18Z" />
          <circle cx="26" cy="102" r="7" />
          <circle cx="70" cy="102" r="7" />
        </g>
        <g className="anim-bob" style={{ animationDelay: '-3s' }}>
          <rect x="238" y="42" width="34" height="58" rx="6" />
          <path fill="none" d="M248 50h14M246 84l8 -16 7 10 5 -7" />
        </g>
        <g className="anim-bob" style={{ animationDelay: '-5s', animationDuration: '7s' }}>
          <rect x="236" y="264" width="52" height="40" rx="5" />
          <rect x="252" y="275" width="18" height="18" fill="#e8b55a" />
          <path fill="none" d="M244 272v24M244 284h8M270 284h10v-10" />
        </g>
      </g>
    </svg>
  );
}
