/** Small shared pieces for the chapter artwork. */

export function Art({ children, viewBox = '0 0 1440 800', anchor = 'xMidYMax' }: { children: React.ReactNode; viewBox?: string; anchor?: string }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio={`${anchor} slice`} focusable="false">
      {children}
    </svg>
  );
}

export function Cloud({ x, y, scale = 1, className = 'f-mist cloud' }: { x: number; y: number; scale?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        className={className}
        d="M-190 20C-120 -10 -80 40 -20 10C0 -40 70 -40 70 0C70 28 30 30 28 8C28 -4 44 -6 46 6L40 12C60 30 110 -10 220 8C150 18 130 50 40 38C-40 28 -100 48 -190 20Z"
      />
    </g>
  );
}
