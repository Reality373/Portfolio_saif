/**
 * Original hero character, seen from the front. To swap in real artwork,
 * replace the contents of this component and keep the 400 x 724 box (an SVG,
 * or transparent PNG layers for hair, face, coat, cape and prop).
 */
export default function HeroAvatar() {
  const gold = '#e8b54f';
  return (
    <svg className="hero-avatar" viewBox="0 -24 400 724" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="av-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b3347" />
          <stop offset="1" stopColor="#161a27" />
        </linearGradient>
        <linearGradient id="av-cape" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f6f7a" />
          <stop offset="1" stopColor="#123d4f" />
        </linearGradient>
        <linearGradient id="av-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".55" stopColor="#1a2033" />
          <stop offset="1" stopColor="#2aa8a4" />
        </linearGradient>
        <radialGradient id="av-eye" cx=".5" cy=".4" r=".65">
          <stop offset="0" stopColor="#c9fff0" />
          <stop offset=".55" stopColor="#35b9a8" />
          <stop offset="1" stopColor="#14606a" />
        </radialGradient>
        <radialGradient id="av-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#bff7ea" stopOpacity=".95" />
          <stop offset="1" stopColor="#bff7ea" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* back drape of the coat, swaying */}
      <g className="avatar-sway">
        <path fill="#141824" stroke={gold} strokeWidth="2.5" strokeLinejoin="round" d="M138 380C120 470 96 560 70 664C120 648 160 656 200 668C240 656 280 648 330 664C304 560 280 470 262 380Z" />
      </g>

      {/* boots */}
      <g fill="#10131c" stroke={gold} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M150 618L146 676C146 686 156 692 170 692H198V620Z" />
        <path d="M250 618L254 676C254 686 244 692 230 692H202V620Z" />
      </g>

      {/* coat skirts, front */}
      <path fill="url(#av-coat)" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M142 380L132 640C150 654 176 658 200 650C224 658 250 654 268 640L258 380Z" />
      <path fill="none" stroke={gold} strokeWidth="2" opacity=".85" d="M200 392V650M146 560C170 574 186 576 200 570C214 576 230 574 254 560" />

      {/* left sleeve (viewer's right) */}
      <path fill="url(#av-coat)" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M262 222C292 232 306 262 304 306L298 392L268 388L262 300Z" />
      <path fill="none" stroke={gold} strokeWidth="6" strokeLinecap="round" d="M266 372L298 380" />
      {/* right sleeve (viewer's left) */}
      <path fill="url(#av-coat)" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M138 222C108 232 94 262 96 306L102 392L132 388L138 300Z" />
      <path fill="none" stroke={gold} strokeWidth="6" strokeLinecap="round" d="M102 372L134 380" />

      {/* hands */}
      <g fill="#f1c9a5" stroke="#9c6a4a" strokeWidth="2" strokeLinejoin="round">
        <path d="M104 392C96 412 100 428 112 432C124 436 134 424 132 394Z" />
        <path d="M268 390C266 420 276 436 290 432C302 428 304 410 298 390Z" />
      </g>

      {/* torso */}
      <path fill="url(#av-coat)" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M138 218C168 206 232 206 262 218L270 392H130Z" />
      {/* inner shirt, open front */}
      <path fill="#3c8f93" stroke={gold} strokeWidth="2" strokeLinejoin="round" d="M178 214L200 330L222 214Z" />
      <path fill="none" stroke="#bff7ea" strokeWidth="1.6" opacity=".8" d="M200 232V330M190 246H210M192 262H208" />
      {/* coat front panels, crossed */}
      <path fill="#1c2232" stroke={gold} strokeWidth="2.5" strokeLinejoin="round" d="M138 218L178 214L206 392H130ZM262 218L222 214L194 392H270Z" opacity=".0" />
      <path fill="none" stroke={gold} strokeWidth="3" strokeLinecap="round" d="M176 214L206 392M224 214L194 392" />

      {/* circuit-trace emblem on the chest */}
      <g fill="none" stroke="#7de8d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M146 262H164V280H152M146 300H160V318M254 262H236V280H248M254 300H240V318" />
        <circle cx="146" cy="262" r="2.6" fill="#7de8d4" />
        <circle cx="254" cy="262" r="2.6" fill="#7de8d4" />
        <circle cx="152" cy="280" r="2.6" fill="#7de8d4" />
        <circle cx="248" cy="280" r="2.6" fill="#7de8d4" />
      </g>

      {/* belt and sash */}
      <path fill="#0f1320" stroke={gold} strokeWidth="2.5" d="M130 372H270V394H130Z" />
      <rect x="188" y="374" width="24" height="18" rx="3" fill={gold} stroke="#8a5a1c" strokeWidth="2" />

      {/* high collar */}
      <path fill="#202739" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M164 190L176 216L200 226L224 216L236 190L222 178H178Z" />

      {/* cape over the right shoulder (viewer's left) */}
      <g className="avatar-sway">
        <path fill="url(#av-cape)" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M86 236C100 214 140 204 160 214L152 246C146 330 140 430 128 560C112 540 98 548 80 556C84 440 80 330 86 236Z" />
        <path fill="none" stroke="#bff7ea" strokeWidth="1.8" opacity=".75" strokeLinecap="round" strokeLinejoin="round" d="M104 262V330H118V400M132 250V300M104 440V500H120" />
        <path fill="#0f1320" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M84 238C96 214 138 208 160 214L156 232C132 222 102 232 90 256Z" />
      </g>
      {/* shoulder guard, viewer's right */}
      <path fill="#0f1320" stroke={gold} strokeWidth="3" strokeLinejoin="round" d="M262 216C290 214 312 232 310 258C296 244 278 240 262 244Z" />

      {/* neck and head */}
      <path fill="#e0b08c" d="M186 168H214V196C206 204 194 204 186 196Z" />
      <path fill="#f6d3b3" stroke="#9c6a4a" strokeWidth="2" strokeLinejoin="round" d="M148 118C148 76 172 62 200 62C228 62 252 76 252 118C252 150 232 178 200 184C168 178 148 150 148 118Z" />
      <ellipse cx="158" cy="132" rx="6" ry="9" fill="#f6d3b3" stroke="#9c6a4a" strokeWidth="2" />
      <ellipse cx="242" cy="132" rx="6" ry="9" fill="#f6d3b3" stroke="#9c6a4a" strokeWidth="2" />

      {/* back hair, behind the face */}
      <path fill="url(#av-hair)" d="M144 118C132 60 166 28 202 28C240 28 270 62 256 124C254 146 250 164 244 178C246 150 240 110 226 94L174 94C158 110 154 150 156 178C150 164 146 146 144 118Z" transform="translate(0 0)" opacity="0" />

      {/* eyes */}
      <g>
        <path fill="#fff" stroke="#1a2033" strokeWidth="2" d="M168 134C176 124 192 126 194 136C188 146 174 146 168 134Z" />
        <path fill="#fff" stroke="#1a2033" strokeWidth="2" d="M232 134C224 124 208 126 206 136C212 146 226 146 232 134Z" />
        <ellipse cx="181" cy="136" rx="7.5" ry="8.5" fill="url(#av-eye)" />
        <ellipse cx="219" cy="136" rx="7.5" ry="8.5" fill="url(#av-eye)" />
        <circle cx="181" cy="136" r="3.2" fill="#0b2c33" />
        <circle cx="219" cy="136" r="3.2" fill="#0b2c33" />
        <circle cx="184" cy="132.5" r="2.4" fill="#fff" />
        <circle cx="222" cy="132.5" r="2.4" fill="#fff" />
        <path fill="none" stroke="#1a2033" strokeWidth="3" strokeLinecap="round" d="M164 130C172 122 188 122 196 130M236 130C228 122 212 122 204 130" />
        <path fill="none" stroke="#1a2033" strokeWidth="2.6" strokeLinecap="round" d="M166 116C176 110 188 110 196 114M234 116C224 110 212 110 204 114" />
      </g>
      <path fill="none" stroke="#b07a58" strokeWidth="2" strokeLinecap="round" d="M200 142C198 152 196 156 202 158" />
      <path fill="none" stroke="#a5483f" strokeWidth="2.6" strokeLinecap="round" d="M188 166C196 171 204 171 212 166" />
      <path fill="#f09a8a" opacity=".35" d="M168 150C174 146 182 148 184 152C178 156 170 156 168 150ZM232 150C226 146 218 148 216 152C222 156 230 156 232 150Z" />

      {/* hair: back mass, side locks, fringe and tips */}
      <g stroke="#0b0f1b" strokeWidth="2" strokeLinejoin="round">
        <path fill="#1a2033" d="M146 128C126 84 138 30 196 20C262 12 280 76 254 128C250 144 246 150 244 162C240 136 232 112 214 100L184 100C166 112 158 138 156 162C152 152 148 140 146 128Z" />
        <path fill="url(#av-hair)" d="M156 162C148 140 150 112 170 98C170 122 170 142 176 168ZM244 162C252 140 250 112 230 98C230 122 230 142 224 168Z" />
        <path fill="#1a2033" d="M150 118C152 82 176 62 202 62C232 62 250 82 252 118C246 100 232 92 220 100C214 82 198 80 190 98C176 92 160 98 150 118Z" />
        <path fill="url(#av-hair)" d="M190 98C192 118 186 136 178 152C170 134 176 110 190 98ZM220 100C228 112 230 130 224 144C214 130 212 112 220 100Z" />
        <path fill="url(#av-hair)" d="M204 66C220 74 224 88 220 100C210 92 204 80 204 66Z" />
        <path fill="#1a2033" d="M170 40C158 20 164 2 184 -6C182 10 190 20 200 22C196 34 184 40 170 40ZM214 24C222 4 244 -4 262 4C248 12 244 22 246 34C236 32 224 30 214 24Z" />
        <path fill="#2aa8a4" d="M184 -6C182 6 186 14 192 18C192 8 190 2 184 -6ZM262 4C250 8 246 18 247 28C250 18 254 10 262 4Z" />
      </g>

      {/* floating chip held in the left hand */}
      <g className="anim-bob">
        <circle cx="318" cy="392" r="44" fill="url(#av-glow)" />
        <g transform="translate(318 384) rotate(-8)">
          <rect x="-17" y="-17" width="34" height="34" rx="5" fill="#0f2f3a" stroke="#7de8d4" strokeWidth="2.5" />
          <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#7de8d4" />
          <path stroke="#7de8d4" strokeWidth="2.5" strokeLinecap="round" d="M-9 -17v-8M0 -17v-8M9 -17v-8M-9 17v8M0 17v8M9 17v8M-17 -9h-8M-17 0h-8M-17 9h-8M17 -9h8M17 0h8M17 9h8" />
        </g>
      </g>
    </svg>
  );
}
