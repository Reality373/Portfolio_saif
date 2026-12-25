'use client';
import { useEffect, useRef, useState } from 'react';
import type { Clip as ClipProps } from '@/lib/work';
import css from './Clip.module.css';

export default function Clip({ src, poster, width, height, label, caption }: ClipProps) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // the person pressed Pause
  const [playing, setPlaying] = useState(false);

  // A refused play() leaves the video paused, so the button keeps saying Play.
  const play = () => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  };

  useEffect(() => {
    const v = video.current;
    if (!v) return undefined;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) v.pause();
      else if (!still.matches && !stopped.current) play();
    }, { threshold: [0, 0.5] });
    seen.observe(v);
    const calm = () => { if (still.matches) v.pause(); };
    still.addEventListener('change', calm);
    return () => { seen.disconnect(); still.removeEventListener('change', calm); };
  }, []);

  return (
    <figure className={css.clip} style={{ maxWidth: width }}>
      <div>
        <video ref={video} src={src} poster={poster} width={width} height={height} aria-label={label} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <button
          type="button"
          onClick={() => {
            stopped.current = playing;
            if (playing) video.current?.pause();
            else play();
          }}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
