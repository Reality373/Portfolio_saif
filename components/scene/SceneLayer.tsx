export default function SceneLayer({ depth, className = '', children }: { depth: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={`scene-layer ${className}`} style={{ '--depth': depth } as React.CSSProperties}>
      {children}
    </div>
  );
}
