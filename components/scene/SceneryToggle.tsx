'use client';

import { useEffect, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';

const KEY = 'saif-portfolio-scenery';

export default function SceneryToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      setPaused(localStorage.getItem(KEY) === 'paused');
    } catch {
      // Storage can be unavailable; scenery simply starts moving.
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.scenery = paused ? 'paused' : 'playing';
  }, [paused]);

  const toggle = () => {
    setPaused(!paused);
    try {
      localStorage.setItem(KEY, paused ? 'playing' : 'paused');
    } catch {
      // The choice still applies for this visit.
    }
  };

  return (
    <button type="button" className="scenery-toggle" onClick={toggle}>
      {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
      <span>{paused ? 'Play scenery' : 'Pause scenery'}</span>
    </button>
  );
}
