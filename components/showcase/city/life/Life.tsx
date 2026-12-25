'use client';

import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Plane, Raycaster, Vector2, Vector3, type Group, type OrthographicCamera } from 'three';
import { BLIMP_LINES, BUGGY_LINES, CAR_LINES, DISTRICT_CHATTER, PROJECT_CHATTER } from '@/lib/showcaseChatter';
import { CITY_DISTRICTS, CITY_PLACES } from '@/lib/showcase';
import { Builder, TONE, type VehicleSpot } from '../builder';
import Drawing from '../Drawing';
import { ROADS, TOWN_HALF } from '../world';
import { Bubbles, MAX_BUBBLES } from './bubbles';
import { cellOf, wrap } from './ground';
import { Fleet, trafficSpots, type Egg } from './vehicles';
import { Crowd, type Walker } from './walkers';

const DRAG_SLOP = 6;
/** How long a finger rests on a vehicle before it is picked up. */
const HOLD_MS = 260;
const DROP_LIMIT = 58;
const CHATTER_EVERY_MS = 2200;
const CAR_TRICKS: Egg[] = ['hop', 'donut', 'turbo', 'float', 'party'];

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

const cellKey = (x: number, z: number) => `${cellOf(x)},${cellOf(z)}`;

/** What stands on each block, for deciding what residents talk about. */
const NEIGHBOURHOODS = new Map<string, string[]>([
  ...CITY_PLACES.map(
    ({ position, project }) => [cellKey(...position), PROJECT_CHATTER[project.id]?.people ?? []] as const,
  ),
  ...CITY_DISTRICTS.map(
    ({ position, district }) => [cellKey(...position), DISTRICT_CHATTER[district] ?? []] as const,
  ),
]);

function drawBlimp() {
  const b = new Builder();
  b.ball(0, 0, 0, 2, {}, [2.4, 1, 1]);
  b.ring(0, 0, 0, 4.82, 2.02);
  b.box(0, -2.55, 0, 2.2, 0.65, 0.9, { tone: TONE.roof });
  b.box(-4.4, -0.07, 0, 1.6, 0.14, 3.4, { tone: TONE.mid });
  b.box(-4.5, 0.1, 0, 1.4, 1.9, 0.14, { tone: TONE.mid });
  b.sign('SAIFX.SPACE', 0, -0.2, 2.1, 4.8);
  return b.build();
}

type Target =
  | { type: 'vehicle'; index: number }
  | { type: 'walker'; walker: Walker; index: number }
  | { type: 'blimp' };

interface LifeProps {
  parked: VehicleSpot[];
  alive: boolean;
  reducedMotion: boolean;
  overlayRef: RefObject<HTMLDivElement>;
  cardRef: RefObject<HTMLElement>;
  /** The pointer is on something that can be picked up, not on a building. */
  onGrab: () => void;
}

/** Everything that moves, and everything you can poke. */
export default function Life({ parked, alive, reducedMotion, overlayRef, cardRef, onGrab }: LifeProps) {
  const camera = useThree((state) => state.camera) as OrthographicCamera;
  const size = useThree((state) => state.size);
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);

  const fleet = useMemo(() => new Fleet([...trafficSpots(ROADS, TOWN_HALF * 2), ...parked]), [parked]);
  const crowd = useMemo(() => new Crowd(), []);
  const airship = useMemo(drawBlimp, []);
  const blimp = useRef<Group>(null);
  const bubbles = useRef<Bubbles | null>(null);
  const last = useRef(0);
  const nextChatter = useRef(0);
  // The camera controls, switched off while a finger is carrying something.
  const controls = useRef<{ enabled: boolean } | null>(null);
  const defaultControls = useThree((state) => state.controls);
  controls.current = defaultControls as unknown as { enabled: boolean } | null;
  const flown = useRef(0);

  // The pointer handlers outlive renders, so they read the latest values from here.
  const live = useRef({ alive, reducedMotion, size });
  live.current = { alive, reducedMotion, size };

  useEffect(() => () => fleet.dispose(), [fleet]);
  useEffect(() => () => crowd.dispose(), [crowd]);

  useEffect(() => {
    if (!overlayRef.current) return;
    const layer = new Bubbles(overlayRef.current);
    bubbles.current = layer;
    return () => layer.clear();
  }, [overlayRef]);

  useEffect(() => {
    last.current = 0;
    nextChatter.current = performance.now() + 1500;
    invalidate();
  }, [alive, size, invalidate]);

  const api = useMemo(() => {
    const point = new Vector3();

    const toScreen = (x: number, y: number, z: number) => {
      point.set(x, y, z).project(camera);
      const { width, height } = live.current.size;
      return { x: ((point.x + 1) / 2) * width, y: ((1 - point.y) / 2) * height };
    };

    const speak = (key: string, text: string, anchor: () => { x: number; y: number }, projectId?: string) => {
      const lifetime = bubbles.current?.say(key, text, anchor, projectId);
      // While paused nothing else asks for frames, so ask for the one that removes it.
      if (lifetime) window.setTimeout(() => invalidate(), lifetime + 50);
      invalidate();
    };

    const walkerSays = (walker: Walker, index: number) => {
      const lines = NEIGHBOURHOODS.get(`${walker.column},${walker.row}`);
      if (!lines?.length) return false;
      speak(`walker-${index}`, pick(lines), () => toScreen(walker.x, 0.9, walker.z));
      return true;
    };

    /** An unprompted remark from a resident or a building that is in view. */
    const chatter = (source?: 'building' | 'walker') => {
      const layer = bubbles.current;
      if (!layer) return false;
      const card = cardRef.current?.getBoundingClientRect();
      const { width, height } = live.current.size;
      const side = Math.min(130, width * 0.28);
      const free = (at: { x: number; y: number }) =>
        at.x > side &&
        at.x < width - side &&
        at.y > 100 &&
        at.y < height - 110 &&
        !layer.crowded(at.x, at.y) &&
        !(card && at.x > card.left - 130 && at.x < card.right + 130 && at.y > card.top - 10 && at.y < card.bottom + 60);

      if (source === 'building' || (!source && Math.random() < 0.45)) {
        const options = CITY_PLACES.map((place) => ({
          place,
          anchor: () => toScreen(place.position[0], place.pinHeight + 2.4, place.position[1]),
        })).filter(
          ({ place, anchor }) => PROJECT_CHATTER[place.project.id] && !layer.has(place.project.id) && free(anchor()),
        );
        if (!options.length) return false;
        const { place, anchor } = pick(options);
        const { id } = place.project;
        speak(id, pick(PROJECT_CHATTER[id].building), anchor, id);
        return true;
      }

      const options = crowd.walkers
        .map((walker, index) => ({ walker, index }))
        .filter(({ walker }) => free(toScreen(walker.x, 0.9, walker.z)));
      if (!options.length) return false;
      const { walker, index } = pick(options);
      return walkerSays(walker, index);
    };

    const poke = (target: Target, clientX: number, clientY: number) => {
      const box = gl.domElement.getBoundingClientRect();
      // Pressing play is an opt-in to movement, even with reduced motion set.
      const calm = live.current.reducedMotion && !live.current.alive;
      if (target.type === 'walker') {
        walkerSays(target.walker, target.index);
        return;
      }
      if (target.type === 'blimp') {
        if (!calm) bubbles.current?.confetti(clientX - box.left, clientY - box.top);
        speak('blimp', pick(BLIMP_LINES), () => toScreen(blimp.current?.position.x ?? 0, 24, -22));
        return;
      }

      const vehicle = fleet.vehicles[target.index];
      const buggy = vehicle.kind === 'buggy';
      const trick: Egg = buggy ? 'brake' : pick(CAR_TRICKS);
      if (!calm) {
        fleet.play(target.index, trick);
        if (trick === 'party') bubbles.current?.confetti(clientX - box.left, clientY - box.top);
      }
      speak(
        `vehicle-${target.index}`,
        pick(buggy ? BUGGY_LINES : CAR_LINES),
        () => toScreen(vehicle.x, vehicle.y + 1.6, vehicle.z),
        buggy ? 'abhyuday-dbw' : undefined,
      );
    };

    /** The vehicle, resident or blimp nearest the pointer, if one is close enough. */
    const find = (clientX: number, clientY: number, touch: boolean): Target | null => {
      const box = gl.domElement.getBoundingClientRect();
      const px = clientX - box.left;
      const py = clientY - box.top;
      const near = (x: number, y: number, z: number) => {
        const at = toScreen(x, y, z);
        return Math.hypot(at.x - px, at.y - py);
      };

      if (blimp.current && near(blimp.current.position.x, 21, -22) < camera.zoom * 3) return { type: 'blimp' };

      let best: Target | null = null;
      let distance = Math.max(touch ? 16 : 13, camera.zoom * (touch ? 0.5 : 0.6));
      fleet.vehicles.forEach((vehicle, index) => {
        const d = near(vehicle.x, vehicle.y + 0.35, vehicle.z);
        if (d < distance) {
          distance = d;
          best = { type: 'vehicle', index };
        }
      });
      if (best) return best;
      distance = Math.max(touch ? 12 : 9, camera.zoom * 0.35);
      crowd.walkers.forEach((walker, index) => {
        const d = near(walker.x, 0.35, walker.z);
        if (d < distance) {
          distance = d;
          best = { type: 'walker', walker, index };
        }
      });
      return best;
    };

    return { toScreen, chatter, find, poke };
  }, [camera, cardRef, crowd, fleet, gl, invalidate]);

  // Picking up and poking, listened for in the capture phase. A mouse press on a vehicle is
  // claimed outright. On touch a swipe must always pan, so a vehicle is picked up only after a
  // short hold. People and the blimp only react to taps and never block the camera.
  useEffect(() => {
    const canvas = gl.domElement;
    const wrapper = canvas.closest<HTMLElement>('.city-canvas');
    if (!wrapper) return;
    const ray = new Raycaster();
    const ground = new Plane(new Vector3(0, 1, 0), 0);
    const hit = new Vector3();
    const ndc = new Vector2();
    let gesture: {
      target: Target;
      id: number;
      x: number;
      y: number;
      slop: number;
      moved: boolean;
      grabbed: boolean;
      timer: number;
    } | null = null;
    /** The click that follows belongs to us, not to the building behind. */
    let claimed = false;

    const lift = () => {
      if (!gesture || gesture.target.type !== 'vehicle') return;
      gesture.grabbed = true;
      if (controls.current) controls.current.enabled = false;
      const vehicle = fleet.vehicles[gesture.target.index];
      fleet.hold(gesture.target.index, vehicle.x, vehicle.z);
      wrapper.classList.add('is-holding');
      onGrab();
      invalidate();
    };

    const end = () => {
      if (gesture) window.clearTimeout(gesture.timer);
      gesture = null;
      if (controls.current) controls.current.enabled = true;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
      wrapper.classList.remove('is-holding');
    };

    const move = (event: PointerEvent) => {
      if (!gesture || event.pointerId !== gesture.id) return;
      gesture.moved ||= Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > gesture.slop;
      if (!gesture.moved) return;
      if (!gesture.grabbed) {
        // The visitor is panning.
        window.clearTimeout(gesture.timer);
        return;
      }
      if (gesture.target.type !== 'vehicle') return;
      const box = canvas.getBoundingClientRect();
      ndc.set(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (!ray.ray.intersectPlane(ground, hit)) return;
      const clamp = (value: number) => Math.min(DROP_LIMIT, Math.max(-DROP_LIMIT, value));
      fleet.hold(gesture.target.index, clamp(hit.x), clamp(hit.z));
      invalidate();
    };

    const finish = (event: PointerEvent) => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const { target, moved, grabbed } = gesture;
      const lifted = grabbed && target.type === 'vehicle' && fleet.vehicles[target.index].held;
      const tapped = !moved && event.type === 'pointerup';
      end();
      claimed = grabbed || tapped;
      if (lifted) fleet.drop(target.index);
      // A mouse press and release in place is a click, not a pick-up.
      if (tapped && !lifted) api.poke(target, event.clientX, event.clientY);
      invalidate();
    };

    const down = (event: PointerEvent) => {
      if (event.target !== canvas) return;
      claimed = false;
      if (!event.isPrimary) {
        // A second finger means a pinch: abandon a pick-up that has not happened yet.
        if (gesture && !gesture.grabbed) end();
        return;
      }
      if (event.button !== 0 || gesture) return;
      const touch = event.pointerType === 'touch';
      const target = api.find(event.clientX, event.clientY, touch);
      if (!target) return;
      const grabbed = !touch && target.type === 'vehicle';
      gesture = {
        target,
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        slop: touch ? DRAG_SLOP * 1.6 : DRAG_SLOP,
        moved: false,
        grabbed,
        timer: touch && target.type === 'vehicle' ? window.setTimeout(lift, HOLD_MS) : 0,
      };
      if (grabbed) {
        claimed = true;
        event.stopPropagation();
        event.preventDefault();
      }
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', finish);
      window.addEventListener('pointercancel', finish);
    };

    // A mouse pick-up lifts the car only once the pointer actually moves.
    const dragStart = (event: PointerEvent) => {
      if (!gesture?.grabbed || event.pointerId !== gesture.id || wrapper.classList.contains('is-holding')) return;
      if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) <= gesture.slop) return;
      wrapper.classList.add('is-holding');
      onGrab();
    };

    const click = (event: MouseEvent) => {
      if (claimed) event.stopPropagation();
      claimed = false;
    };

    // Touch screens open a context menu on long press, which would interrupt the pick-up.
    const menu = (event: Event) => event.preventDefault();

    const hover = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.buttons) return;
      const target = event.target === canvas ? api.find(event.clientX, event.clientY, false) : null;
      wrapper.classList.toggle('can-grab', target?.type === 'vehicle');
      if (target?.type === 'vehicle') onGrab();
    };

    wrapper.addEventListener('pointerdown', down, true);
    wrapper.addEventListener('click', click, true);
    wrapper.addEventListener('contextmenu', menu);
    wrapper.addEventListener('pointermove', hover);
    window.addEventListener('pointermove', dragStart);
    return () => {
      wrapper.removeEventListener('pointerdown', down, true);
      wrapper.removeEventListener('click', click, true);
      wrapper.removeEventListener('contextmenu', menu);
      wrapper.removeEventListener('pointermove', hover);
      window.removeEventListener('pointermove', dragStart);
      end();
    };
  }, [api, camera, controls, fleet, gl, invalidate, onGrab]);

  // A handle for browser tests, in development only.
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;
    (window as unknown as Record<string, unknown>).__city = {
      vehicles: () =>
        fleet.vehicles.map((v, i) => ({
          i,
          x: v.x,
          z: v.z,
          speed: v.speed,
          kind: v.kind,
          egg: v.egg?.type ?? null,
          screen: api.toScreen(v.x, v.y + 0.35, v.z),
        })),
      walkers: () => crowd.walkers.map((w) => ({ x: w.x, z: w.z, screen: api.toScreen(w.x, 0.35, w.z) })),
      say: (source: 'building' | 'walker') => api.chatter(source),
      hit: (x: number, y: number, touch: boolean) => {
        const box = gl.domElement.getBoundingClientRect();
        return api.find(x + box.left, y + box.top, touch)?.type ?? null;
      },
      view: () => ({ position: camera.position.toArray(), zoom: camera.zoom }),
    };
  }, [api, camera, crowd, fleet, gl]);

  useFrame(() => {
    const now = performance.now();
    const delta = last.current ? Math.min((now - last.current) / 1000, 0.05) : 0;
    last.current = now;

    if (alive) {
      crowd.step(delta);
      flown.current += delta;
      if (blimp.current) blimp.current.position.x = wrap(6 + flown.current * 1.4);
      if (now > nextChatter.current && camera.zoom >= 11 && (bubbles.current?.count ?? 0) < MAX_BUBBLES) {
        // Try again soon if nothing suitable was in view.
        nextChatter.current = now + (api.chatter() ? CHATTER_EVERY_MS : 500);
      }
    }
    const busy = fleet.step(delta, alive);
    fleet.sync();
    bubbles.current?.update();

    // The single place that keeps frames coming while something is moving.
    if (alive || busy) invalidate();
    else last.current = 0;
  });

  return (
    <group>
      {fleet.objects.map((object) => (
        <primitive key={object.uuid} object={object} />
      ))}
      {crowd.objects.map((object) => (
        <primitive key={object.uuid} object={object} />
      ))}
      <group ref={blimp} position={[6, 21, -22]}>
        <Drawing data={airship} />
      </group>
    </group>
  );
}
