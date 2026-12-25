import {
  Euler,
  InstancedMesh,
  Matrix4,
  Quaternion,
  Vector3,
  type InterleavedBufferAttribute,
} from 'three';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { Builder, type Drawing, type VehicleSpot } from '../builder';
import { faceMaterial, hullMaterial, lineMaterial } from '../materials';
import { buggyModel, carModel, seeded } from '../props';
import { LANE, roadsAt, surfaceHeight, wrap } from './ground';

const SCALE = 1.05;

export type Egg = 'hop' | 'donut' | 'turbo' | 'float' | 'party' | 'brake';

const EGG_SECONDS: Record<Egg, number> = { hop: 0.9, donut: 1.3, turbo: 2.4, float: 3, party: 1.2, brake: 2 };

export interface Vehicle {
  kind: VehicleSpot['kind'];
  x: number;
  y: number;
  z: number;
  heading: number;
  /** Zero while parked. */
  speed: number;
  alongX: boolean;
  held: boolean;
  egg: { type: Egg; age: number } | null;
  dirty: boolean;
}

/** Heading of a car travelling along an axis: models point along +X. */
const headingFor = (alongX: boolean, direction: number) =>
  alongX ? (direction > 0 ? 0 : Math.PI) : direction > 0 ? -Math.PI / 2 : Math.PI / 2;

const laneFor = (alongX: boolean, direction: number, road: number) =>
  road + (direction > 0 === alongX ? LANE : -LANE);

/** Cars that start out already driving along the roads. */
export function trafficSpots(roads: number[], span: number) {
  const rand = seeded(11);
  return Array.from({ length: 22 }, (_, i) => {
    const alongX = i % 2 === 0;
    const direction = rand() > 0.5 ? 1 : -1;
    const road = roads[Math.floor(rand() * roads.length)];
    const along = (rand() - 0.5) * span;
    const across = laneFor(alongX, direction, road);
    return {
      kind: 'car' as const,
      x: alongX ? along : across,
      z: alongX ? across : along,
      ry: headingFor(alongX, direction),
      tone: (rand() > 0.7 ? 4 : rand() > 0.5 ? 3 : 0) as VehicleSpot['tone'],
      speed: 3.5 + rand() * 3,
      alongX,
    };
  });
}

type Spot = VehicleSpot & { speed?: number; alongX?: boolean };

/**
 * Every vehicle in town, drawn with a handful of draw calls: one instanced mesh
 * per model for faces and wheel outlines, and one shared set of ink edges.
 */
export class Fleet {
  readonly vehicles: Vehicle[];
  readonly objects: (InstancedMesh | LineSegments2)[] = [];
  private slots: { meshes: InstancedMesh[]; index: number; edges: number[]; offset: number }[] = [];
  private lines: LineSegments2;
  private matrix = new Matrix4();
  private quaternion = new Quaternion();
  private euler = new Euler();
  private position = new Vector3();
  private scale = new Vector3(SCALE, SCALE, SCALE);

  constructor(spots: Spot[]) {
    this.vehicles = spots.map((spot) => ({
      kind: spot.kind,
      x: spot.x,
      y: surfaceHeight(spot.x, spot.z),
      z: spot.z,
      heading: spot.ry,
      speed: spot.speed ?? 0,
      alongX: spot.alongX ?? Math.abs(Math.cos(spot.ry)) > 0.7,
      held: false,
      egg: null,
      dirty: true,
    }));

    const groups = new Map<string, number[]>();
    spots.forEach((spot, i) => {
      const key = spot.kind === 'buggy' ? 'buggy' : `car-${spot.tone}`;
      groups.set(key, [...(groups.get(key) ?? []), i]);
    });

    let floats = 0;
    for (const members of Array.from(groups.values())) {
      const model = this.model(spots[members[0]]);
      const meshes = [new InstancedMesh(model.faces, faceMaterial, members.length)];
      if (model.hull) meshes.push(new InstancedMesh(model.hull, hullMaterial, members.length));
      for (const mesh of meshes) {
        mesh.frustumCulled = false;
        mesh.raycast = () => null;
        this.objects.push(mesh);
      }
      members.forEach((vehicle, index) => {
        this.slots[vehicle] = { meshes, index, edges: model.edges, offset: floats };
        floats += model.edges.length;
      });
    }

    const geometry = new LineSegmentsGeometry();
    geometry.setPositions(new Float32Array(floats));
    this.lines = new LineSegments2(geometry, lineMaterial);
    this.lines.frustumCulled = false;
    this.lines.raycast = () => null;
    this.objects.push(this.lines);
    this.sync();
  }

  private model(spot: Spot): Drawing {
    const builder = new Builder();
    if (spot.kind === 'buggy') buggyModel(builder);
    else carModel(builder, spot.tone);
    return builder.build();
  }

  /** Pick the vehicle up, move it, then let it settle. */
  hold(i: number, x: number, z: number) {
    Object.assign(this.vehicles[i], { held: true, x, z, y: 1.3, egg: null, dirty: true });
  }

  /** Set it down. On a road it drives off along that road; elsewhere it stays parked. */
  drop(i: number) {
    const vehicle = this.vehicles[i];
    const roads = roadsAt(vehicle.x, vehicle.z);
    const alongX = roads.alongX !== null && (roads.alongZ === null || vehicle.alongX);
    const road = alongX ? roads.alongX : roads.alongZ;
    vehicle.held = false;
    vehicle.dirty = true;
    vehicle.y = surfaceHeight(vehicle.x, vehicle.z);

    if (road === null) {
      vehicle.speed = 0;
      return;
    }
    const side = Math.sign((alongX ? vehicle.z : vehicle.x) - road) || 1;
    const direction = alongX ? side : -side;
    vehicle.alongX = alongX;
    vehicle.heading = headingFor(alongX, direction);
    vehicle.speed = vehicle.speed || 4.5;
    vehicle[alongX ? 'z' : 'x'] = laneFor(alongX, direction, road);
  }

  play(i: number, type: Egg) {
    this.vehicles[i].egg = { type, age: 0 };
    this.vehicles[i].dirty = true;
  }

  /** Advance traffic and any running tricks. Returns whether tricks are still playing. */
  step(delta: number, driving: boolean) {
    let busy = false;
    for (const vehicle of this.vehicles) {
      const { egg } = vehicle;
      if (egg) {
        egg.age += delta;
        busy = true;
        vehicle.dirty = true;
        if (egg.age >= EGG_SECONDS[egg.type]) vehicle.egg = null;
      }
      if (!driving || vehicle.held || !vehicle.speed) continue;
      const boost = egg?.type === 'turbo' ? 4 : egg?.type === 'brake' ? Math.max(0, 1 - egg.age * 3) : egg ? 0 : 1;
      const way = vehicle.alongX ? Math.cos(vehicle.heading) : -Math.sin(vehicle.heading);
      const key = vehicle.alongX ? 'x' : 'z';
      vehicle[key] = wrap(vehicle[key] + Math.sign(way) * vehicle.speed * boost * delta);
      vehicle.dirty = true;
    }
    return busy;
  }

  /** Write the transforms of everything that has moved. */
  sync() {
    const start = this.lines.geometry.getAttribute('instanceStart') as InterleavedBufferAttribute;
    const buffer = start.data.array as Float32Array;
    let changed = false;

    this.vehicles.forEach((vehicle, i) => {
      if (!vehicle.dirty) return;
      vehicle.dirty = false;
      changed = true;

      let { y, heading } = vehicle;
      let pitch = 0;
      let roll = 0;
      const { egg } = vehicle;
      if (egg) {
        const t = egg.age / EGG_SECONDS[egg.type];
        const arc = Math.sin(Math.min(1, t) * Math.PI);
        if (egg.type === 'hop') {
          y += arc * 2.2;
          roll = t * Math.PI * 2;
        } else if (egg.type === 'donut') {
          heading += t * Math.PI * 4;
        } else if (egg.type === 'float') {
          y += arc * 4;
          roll = Math.sin(egg.age * 5) * 0.2;
        } else if (egg.type === 'turbo') {
          pitch = arc * 0.25;
        } else if (egg.type === 'brake') {
          pitch = -Math.sin(Math.min(1, egg.age * 3) * Math.PI) * 0.3;
        } else {
          y += Math.abs(Math.sin(t * Math.PI * 4)) * 0.5;
        }
      }

      this.quaternion.setFromEuler(this.euler.set(roll, heading, pitch, 'YZX'));
      this.matrix.compose(this.position.set(vehicle.x, y, vehicle.z), this.quaternion, this.scale);

      const slot = this.slots[i];
      for (const mesh of slot.meshes) {
        mesh.setMatrixAt(slot.index, this.matrix);
        mesh.instanceMatrix.needsUpdate = true;
      }
      for (let at = 0; at < slot.edges.length; at += 3) {
        this.position.set(slot.edges[at], slot.edges[at + 1], slot.edges[at + 2]).applyMatrix4(this.matrix);
        this.position.toArray(buffer, slot.offset + at);
      }
    });

    if (changed) start.data.needsUpdate = true;
  }

  dispose() {
    for (const object of this.objects) object.geometry.dispose();
  }
}
