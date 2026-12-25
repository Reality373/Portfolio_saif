'use client';

import { useCallback, useEffect, useImperativeHandle, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MapControls } from '@react-three/drei';
import { MOUSE, TOUCH, Vector3, type OrthographicCamera } from 'three';
import type { MapControls as MapControlsImpl } from 'three-stdlib';
import { CITY_PLACES } from '@/lib/showcase';

export interface CameraApi {
  rotate: (direction: 1 | -1) => void;
  reset: () => void;
}

const DISTANCE = 240;
/** How far from the centre the view may be panned. */
const PAN_LIMIT = 66;
const ELEVATION = Math.atan(Math.SQRT1_2);
const HOME_AZIMUTH = Math.PI / 4;
/** Aimed a little behind the centre, so the tall buildings are in the opening view. */
const HOME_TARGET = new Vector3(2.5, 0, 0.5);
const TOUR_STEP_MS = 4500;
/** Quiet time after the visitor moves the camera before the tour carries on. */
const RESUME_MS = 4000;

const homeZoom = (width: number) => Math.min(36, Math.max(11, width <= 640 ? width / 64 : width / 50));

interface Goal {
  target: Vector3;
  zoom: number;
  azimuth: number;
}

interface CameraRigProps {
  apiRef: MutableRefObject<CameraApi | null>;
  touring: boolean;
  held: boolean;
  reducedMotion: boolean;
  onTourStop: (projectId: string | null) => void;
}

export default function CameraRig({ apiRef, touring, held, reducedMotion, onTourStop }: CameraRigProps) {
  const camera = useThree((state) => state.camera) as OrthographicCamera;
  const width = useThree((state) => state.size.width);
  const invalidate = useThree((state) => state.invalidate);
  const controls = useRef<MapControlsImpl>(null);
  const goal = useRef<Goal | null>(null);
  const tourIndex = useRef(0);
  const gesturing = useRef(false);
  const resumeAt = useRef(0);
  const nextStopAt = useRef(0);
  const heldRef = useRef(held);
  heldRef.current = held;

  const azimuthNow = useCallback(() => {
    const target = controls.current?.target ?? new Vector3();
    return Math.atan2(camera.position.x - target.x, camera.position.z - target.z);
  }, [camera]);

  const place = useCallback(
    ({ target, zoom, azimuth }: Goal) => {
      const flat = Math.cos(ELEVATION) * DISTANCE;
      camera.position.set(
        target.x + Math.sin(azimuth) * flat,
        target.y + Math.sin(ELEVATION) * DISTANCE,
        target.z + Math.cos(azimuth) * flat,
      );
      camera.zoom = zoom;
      camera.lookAt(target);
      camera.updateProjectionMatrix();
      controls.current?.target.copy(target);
      controls.current?.update();
    },
    [camera],
  );

  const moveTo = useCallback(
    (next: Goal) => {
      if (reducedMotion) {
        goal.current = null;
        place(next);
      } else {
        goal.current = next;
      }
      invalidate();
    },
    [place, reducedMotion, invalidate],
  );

  // Initial framing.
  useEffect(() => {
    place({ target: HOME_TARGET.clone(), zoom: homeZoom(width), azimuth: HOME_AZIMUTH });
    invalidate();
    // Only on mount: resizing must not undo the visitor's own framing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Let the visitor look around; the tour picks up again afterwards. */
  const yieldTour = useCallback(() => {
    resumeAt.current = performance.now() + RESUME_MS;
    nextStopAt.current = 0;
    onTourStop(null);
  }, [onTourStop]);

  useImperativeHandle(
    apiRef,
    () => ({
      rotate: (direction) => {
        yieldTour();
        const from = goal.current ?? {
          target: controls.current?.target.clone() ?? new Vector3(),
          zoom: camera.zoom,
          azimuth: azimuthNow(),
        };
        moveTo({ ...from, azimuth: from.azimuth + (direction * Math.PI) / 2 });
      },
      reset: () => {
        yieldTour();
        const turn = Math.PI * 2;
        const now = azimuthNow();
        // Return to the home angle the short way round.
        const azimuth = HOME_AZIMUTH + Math.round((now - HOME_AZIMUTH) / turn) * turn;
        moveTo({ target: HOME_TARGET.clone(), zoom: homeZoom(width), azimuth });
      },
    }),
    [azimuthNow, camera, moveTo, width, yieldTour],
  );

  useEffect(() => {
    if (!touring) return;
    nextStopAt.current = 0;
    resumeAt.current = 0;

    const tick = () => {
      const now = performance.now();
      if (gesturing.current || heldRef.current || now < resumeAt.current || now < nextStopAt.current) return;
      const stop = CITY_PLACES[tourIndex.current % CITY_PLACES.length];
      tourIndex.current += 1;
      nextStopAt.current = now + TOUR_STEP_MS;
      const [x, z] = stop.position;
      onTourStop(stop.project.id);
      moveTo({
        target: new Vector3(x, 0, z),
        zoom: homeZoom(width) * 1.15,
        azimuth: goal.current?.azimuth ?? azimuthNow(),
      });
    };

    tick();
    const timer = window.setInterval(tick, 250);
    return () => {
      window.clearInterval(timer);
      goal.current = null;
      onTourStop(null);
    };
  }, [touring, width, moveTo, azimuthNow, onTourStop]);

  useFrame((_, delta) => {
    const next = goal.current;
    const orbit = controls.current;
    if (!next || !orbit) return;

    const ease = 1 - Math.exp(-4 * Math.min(delta, 0.05));
    const now = azimuthNow();
    const turn = Math.PI * 2;
    // atan2 wraps at ±π, so express the current angle near the goal.
    const unwrapped = now + Math.round((next.azimuth - now) / turn) * turn;
    const frame: Goal = {
      target: orbit.target.clone().lerp(next.target, ease),
      zoom: camera.zoom + (next.zoom - camera.zoom) * ease,
      azimuth: unwrapped + (next.azimuth - unwrapped) * ease,
    };
    const done =
      frame.target.distanceTo(next.target) < 0.02 &&
      Math.abs(frame.zoom - next.zoom) < 0.02 &&
      Math.abs(frame.azimuth - next.azimuth) < 0.002;

    place(done ? next : frame);
    if (done) goal.current = null;
    invalidate();
  });

  // Both handlers must keep their identity: drei reconnects the controls when they change,
  // which would cut off a drag as soon as it passed over a building.
  const keepInTown = useCallback(() => {
    const orbit = controls.current;
    if (!orbit) return;
    // Pan back inside the town, moving the camera with the target.
    const { x, z } = orbit.target;
    const dx = Math.min(PAN_LIMIT, Math.max(-PAN_LIMIT, x)) - x;
    const dz = Math.min(PAN_LIMIT, Math.max(-PAN_LIMIT, z)) - z;
    if (dx || dz) {
      orbit.target.x += dx;
      orbit.target.z += dz;
      camera.position.x += dx;
      camera.position.z += dz;
    }
  }, [camera]);

  const takeOver = useCallback(() => {
    goal.current = null;
    gesturing.current = true;
    yieldTour();
  }, [yieldTour]);

  const release = useCallback(() => {
    gesturing.current = false;
    resumeAt.current = performance.now() + RESUME_MS;
  }, []);

  return (
    <MapControls
      ref={controls}
      makeDefault
      enableRotate={false}
      screenSpacePanning
      zoomToCursor
      minZoom={6}
      maxZoom={70}
      mouseButtons={{ LEFT: MOUSE.PAN, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.PAN }}
      touches={{ ONE: TOUCH.PAN, TWO: TOUCH.DOLLY_PAN }}
      onChange={keepInTown}
      onStart={takeOver}
      onEnd={release}
    />
  );
}
