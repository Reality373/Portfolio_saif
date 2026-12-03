'use client';

import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { FaHome, FaList, FaPause, FaPlay, FaRedo, FaRoute, FaTimes, FaUndo } from 'react-icons/fa';
import { FiMaximize } from 'react-icons/fi';
import ThemeToggle from '@/components/ThemeToggle';
import { CITY_PLACES } from '@/lib/showcase';
import type { CameraApi } from './CameraRig';
import { pinFor } from './city/pins';
import ProjectLinks from './ProjectLinks';
import ProjectList from './ProjectList';

const Loading = () => (
  <p className="city-status" role="status">
    Loading the town…
  </p>
);

// Three.js is only downloaded on this route, and only in the browser.
const CityScene = dynamic(() => import('./CityScene'), { ssr: false, loading: Loading });

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function canUseWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

export default function ShowcaseClient() {
  const apiRef = useRef<CameraApi | null>(null);
  const cardRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [support, setSupport] = useState<'checking' | 'ready' | 'unavailable'>('checking');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tourId, setTourId] = useState<string | null>(null);
  const [touring, setTouring] = useState(false);
  // The town's own movement. Only the pause button (or a reduced-motion setting) stops it.
  const [alive, setAlive] = useState(false);
  const [listOpen, setListOpen] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReducedMotion(query.matches);
      setAlive(!query.matches);
      if (query.matches) setTouring(false);
    };
    update();
    query.addEventListener('change', update);
    setSupport(canUseWebGL() ? 'ready' : 'unavailable');
    return () => query.removeEventListener('change', update);
  }, []);

  const select = useCallback((projectId: string | null) => {
    setSelectedId(projectId);
    if (projectId) {
      setTourId(null);
      setListOpen(false);
    }
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      select(null);
      setListOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [select]);

  // A tour stop outranks a resting pointer; the tour clears it when the visitor takes over.
  const activeId = selectedId ?? tourId ?? hoveredId;
  const active = CITY_PLACES.find((place) => place.project.id === activeId)?.project;
  const ActiveIcon = active ? pinFor(active.id).icon : null;
  const unavailable = support === 'unavailable';

  return (
    <main className={`city-page${unavailable ? ' is-fallback' : ''}`}>
      <h1 className="sr-only">Project showcase: a town of things Saif has built</h1>

      {support === 'ready' && (
        <div className="city-canvas">
          <SceneBoundary onError={() => setSupport('unavailable')}>
            <CityScene
              apiRef={apiRef}
              cardRef={cardRef}
              overlayRef={overlayRef}
              alive={alive}
              held={selectedId !== null}
              activeId={activeId}
              touring={touring}
              reducedMotion={reducedMotion}
              onHover={setHoveredId}
              onSelect={select}
              onTourStop={setTourId}
            />
          </SceneBoundary>
        </div>
      )}
      {/* Speech bubbles and confetti are drawn into this layer by the scene. */}
      <div ref={overlayRef} className="city-overlay" aria-hidden="true" />
      {support === 'checking' && <Loading />}
      {unavailable && (
        <p className="city-status" role="status">
          The 3D town can’t start on this device. Every project is listed below.
        </p>
      )}

      {support === 'ready' && (
        <div className="city-controls" role="group" aria-label="Camera">
          <button
            type="button"
            aria-label={alive ? 'Pause the town' : 'Play the town'}
            title={alive ? 'Pause the town' : 'Play the town'}
            onClick={() => setAlive((value) => !value)}
          >
            {alive ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          </button>
          {!reducedMotion && (
            <button
              type="button"
              aria-label="Guided tour"
              title="Guided tour"
              aria-pressed={touring}
              onClick={() => {
                setSelectedId(null);
                setTouring((value) => !value);
              }}
            >
              <FaRoute aria-hidden="true" />
            </button>
          )}
          <button type="button" aria-label="Rotate left" title="Rotate left" onClick={() => apiRef.current?.rotate(-1)}>
            <FaUndo aria-hidden="true" />
          </button>
          <button type="button" aria-label="Rotate right" title="Rotate right" onClick={() => apiRef.current?.rotate(1)}>
            <FaRedo aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Reset view"
            title="Reset view"
            onClick={() => {
              select(null);
              apiRef.current?.reset();
            }}
          >
            <FiMaximize aria-hidden="true" />
          </button>
        </div>
      )}

      {active && !listOpen && !unavailable && (
        <aside
          ref={cardRef}
          // A preview must not catch the pointer, or hovering it would dismiss it.
          className={`city-card${selectedId || tourId ? '' : ' is-preview'}`}
          aria-live="polite"
        >
          {selectedId && (
            <button type="button" className="city-card-close" aria-label="Close" onClick={() => select(null)}>
              <FaTimes aria-hidden="true" />
            </button>
          )}
          <header>
            {ActiveIcon && (
              <span className="city-pin-tile" style={{ background: pinFor(active.id).color }}>
                <ActiveIcon aria-hidden="true" />
              </span>
            )}
            <div>
              <h2>{active.title}</h2>
              <p className="city-card-period">{active.period}</p>
            </div>
          </header>
          <p>{active.tagline}</p>
          {selectedId || tourId ? <ProjectLinks project={active} /> : <p className="city-card-hint">Click to open links</p>}
        </aside>
      )}

      {(listOpen || unavailable) && <ProjectList id="city-project-list" />}

      <div className="city-dock">
        <Link href="/" aria-label="Home" title="Home">
          <FaHome aria-hidden="true" />
        </Link>
        {!unavailable && (
          <button
            type="button"
            aria-label="Project list"
            title="Project list"
            aria-expanded={listOpen}
            aria-controls="city-project-list"
            onClick={() => setListOpen((open) => !open)}
          >
            <FaList aria-hidden="true" />
          </button>
        )}
        <ThemeToggle />
      </div>
    </main>
  );
}
