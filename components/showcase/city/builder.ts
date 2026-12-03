import {
  BoxGeometry,
  BufferGeometry,
  ConeGeometry,
  CylinderGeometry,
  EdgesGeometry,
  Euler,
  Float32BufferAttribute,
  IcosahedronGeometry,
  Matrix3,
  Matrix4,
  Quaternion,
  Vector3,
} from 'three';

/** Colour slots, resolved by the active theme in the shader. */
export const TONE = {
  surface: 0,
  ground: 1,
  road: 2,
  roof: 3,
  dark: 4,
  glass: 5,
  water: 6,
  walk: 7,
  grass: 8,
  accent: 9,
  mid: 10,
} as const;

export type Tone = (typeof TONE)[keyof typeof TONE];

export type Vec3 = [number, number, number];

/** Procedural windows: punched openings, or continuous glazing bands. */
export interface Windows {
  mode: 'punched' | 'ribbon';
  width?: number;
  height?: number;
}

export interface Style {
  tone?: Tone;
  windows?: Windows;
  /** Rotation about the vertical axis, in radians. */
  ry?: number;
  rx?: number;
  rz?: number;
  /** Skip the ink edges, for flat ground markings. */
  noEdges?: boolean;
}

export interface Sign {
  text: string;
  position: Vec3;
  ry: number;
  width: number;
}

export interface VehicleSpot {
  kind: 'car' | 'buggy';
  x: number;
  z: number;
  ry: number;
  tone: Tone;
}

export interface Drawing {
  vehicles: VehicleSpot[];
  faces: BufferGeometry;
  hull: BufferGeometry | null;
  edges: number[];
  signs: Sign[];
}

/**
 * Collects many primitives into one set of buffers, so a whole city block
 * costs only a few draw calls however much detail it holds.
 */
export class Builder {
  private position: number[] = [];
  private normal: number[] = [];
  private tone: number[] = [];
  private face: number[] = [];
  private win: number[] = [];
  private hullPosition: number[] = [];
  private hullNormal: number[] = [];
  private edges: number[] = [];
  private signs: Sign[] = [];
  private vehicles: VehicleSpot[] = [];
  private origin = new Matrix4();
  private stack: Matrix4[] = [];

  /** Draw `content` in a translated and rotated local frame. */
  at(x: number, y: number, z: number, ry: number, content: () => void) {
    this.stack.push(this.origin.clone());
    this.origin.multiply(new Matrix4().makeRotationY(ry).setPosition(x, y, z));
    content();
    this.origin = this.stack.pop() as Matrix4;
  }

  private matrix(position: Vec3, style: Style) {
    const rotation = new Quaternion().setFromEuler(new Euler(style.rx ?? 0, style.ry ?? 0, style.rz ?? 0));
    const local = new Matrix4().compose(new Vector3(...position), rotation, new Vector3(1, 1, 1));
    return this.origin.clone().multiply(local);
  }

  private add(
    geometry: BufferGeometry,
    position: Vec3,
    style: Style,
    options: { size?: Vec3; round?: boolean; edgeAngle?: number } = {},
  ) {
    const matrix = this.matrix(position, style);
    const normalMatrix = new Matrix3().getNormalMatrix(matrix);
    const flat = geometry.index ? geometry.toNonIndexed() : geometry;
    const points = flat.getAttribute('position');
    const normals = flat.getAttribute('normal');
    const point = new Vector3();
    const normal = new Vector3();
    const { windows } = style;
    const mode = windows ? (windows.mode === 'punched' ? 1 : 2) : 0;
    const cellWidth = windows?.width ?? (mode === 2 ? 0.55 : 0.75);
    const cellHeight = windows?.height ?? 0.9;

    for (let i = 0; i < points.count; i += 1) {
      point.fromBufferAttribute(points, i);
      normal.fromBufferAttribute(normals, i);

      let u = 0;
      let v = 0;
      let faceWidth = 0;
      let faceHeight = 0;
      let faceMode = 0;
      if (options.size && mode && Math.abs(normal.y) < 0.5) {
        const [width, height, depth] = options.size;
        const alongZ = Math.abs(normal.x) > 0.5;
        faceWidth = alongZ ? depth : width;
        faceHeight = height;
        u = (alongZ ? point.z : point.x) + faceWidth / 2;
        v = point.y;
        faceMode = mode;
      }

      point.applyMatrix4(matrix);
      normal.applyMatrix3(normalMatrix).normalize();
      this.position.push(point.x, point.y, point.z);
      this.normal.push(normal.x, normal.y, normal.z);
      this.tone.push(style.tone ?? TONE.surface);
      this.face.push(u, v, faceWidth, faceHeight);
      this.win.push(cellWidth, cellHeight, faceMode);

      // Round shapes get their outline from an expanded back-face shell.
      if (options.round) {
        this.hullPosition.push(point.x, point.y, point.z);
        this.hullNormal.push(normal.x, normal.y, normal.z);
      }
    }

    if (!style.noEdges) {
      const edges = new EdgesGeometry(geometry, options.edgeAngle ?? 25);
      const segment = edges.getAttribute('position');
      for (let i = 0; i < segment.count; i += 1) {
        point.fromBufferAttribute(segment, i).applyMatrix4(matrix);
        this.edges.push(point.x, point.y, point.z);
      }
      edges.dispose();
    }

    if (flat !== geometry) flat.dispose();
    geometry.dispose();
  }

  /** Heading of the current local frame about the vertical axis. */
  private turn() {
    const m = this.origin.elements;
    return Math.atan2(m[8], m[0]);
  }

  vehicle(kind: VehicleSpot['kind'], x: number, z: number, ry: number, tone: Tone) {
    const position = new Vector3(x, 0, z).applyMatrix4(this.origin);
    this.vehicles.push({ kind, x: position.x, z: position.z, ry: ry + this.turn(), tone });
  }

  /** A box standing on `(x, y, z)`. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, style: Style = {}) {
    this.add(new BoxGeometry(w, h, d).translate(0, h / 2, 0), [x, y, z], style, { size: [w, h, d] });
  }

  cylinder(x: number, y: number, z: number, radius: number, h: number, style: Style = {}, top = radius, segments = 20) {
    const sides = Math.max(radius, top) < 0.2 ? Math.min(segments, 6) : segments;
    this.add(new CylinderGeometry(top, radius, h, sides).translate(0, h / 2, 0), [x, y, z], style, {
      round: true,
      edgeAngle: 40,
    });
  }

  cone(x: number, y: number, z: number, radius: number, h: number, style: Style = {}, segments = 12) {
    this.add(new ConeGeometry(radius, h, segments).translate(0, h / 2, 0), [x, y, z], style, {
      round: true,
      edgeAngle: 40,
    });
  }

  /** A ball centred on `(x, y, z)`, optionally stretched. */
  ball(x: number, y: number, z: number, radius: number, style: Style = {}, stretch: Vec3 = [1, 1, 1]) {
    // Level of detail follows size: heads and bulbs need very few faces.
    const detail = radius < 0.2 ? 0 : radius < 0.65 ? 1 : 2;
    const geometry = new IcosahedronGeometry(radius, detail).scale(...stretch);
    // Smooth normals for a clean shell outline.
    const position = geometry.getAttribute('position');
    const normal = new Vector3();
    const normals: number[] = [];
    for (let i = 0; i < position.count; i += 1) {
      normal.fromBufferAttribute(position, i).divide(new Vector3(...stretch)).normalize();
      normals.push(normal.x, normal.y, normal.z);
    }
    geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
    this.add(geometry, [x, y, z], { ...style, noEdges: true }, { round: true });
  }

  /** Pitched roof with its ridge along X. `hip` pulls the ridge ends inward. */
  roof(x: number, y: number, z: number, w: number, h: number, d: number, style: Style = {}, hip = 0) {
    const hw = w / 2;
    const hd = d / 2;
    const ridge = hw - hip;
    const a: Vec3 = [-hw, 0, hd];
    const b: Vec3 = [hw, 0, hd];
    const c: Vec3 = [hw, 0, -hd];
    const e: Vec3 = [-hw, 0, -hd];
    const r1: Vec3 = [-ridge, h, 0];
    const r2: Vec3 = [ridge, h, 0];
    const triangles = [a, b, r2, a, r2, r1, c, e, r1, c, r1, r2, b, c, r2, e, a, r1];
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(triangles.flat(), 3));
    geometry.computeVertexNormals();
    this.add(geometry, [x, y, z], { tone: TONE.roof, ...style }, { edgeAngle: 15 });
  }

  /** A bare ink stroke through the given points. */
  line(...points: Vec3[]) {
    const point = new Vector3();
    for (let i = 0; i < points.length - 1; i += 1) {
      for (const end of [points[i], points[i + 1]]) {
        point.set(...end).applyMatrix4(this.origin);
        this.edges.push(point.x, point.y, point.z);
      }
    }
  }

  /** A horizontal ring of ink. */
  ring(x: number, y: number, z: number, rx: number, rz = rx, segments = 48) {
    this.line(
      ...Array.from({ length: segments + 1 }, (_, i): Vec3 => {
        const angle = (i / segments) * Math.PI * 2;
        return [x + Math.cos(angle) * rx, y, z + Math.sin(angle) * rz];
      }),
    );
  }

  /** A name board facing +Z before rotation, centred on `(x, y, z)`. */
  sign(text: string, x: number, y: number, z: number, width: number, ry = 0) {
    const position = new Vector3(x, y, z).applyMatrix4(this.origin);
    this.signs.push({ text: text.toUpperCase(), position: [position.x, position.y, position.z], ry: ry + this.turn(), width });
    this.box(x - Math.sin(ry) * 0.07, y - width / 12, z - Math.cos(ry) * 0.07, width + 0.15, width / 6, 0.1, {
      ry,
      tone: TONE.dark,
    });
  }

  build(): Drawing {
    const faces = new BufferGeometry();
    faces.setAttribute('position', new Float32BufferAttribute(this.position, 3));
    faces.setAttribute('normal', new Float32BufferAttribute(this.normal, 3));
    faces.setAttribute('tone', new Float32BufferAttribute(this.tone, 1));
    faces.setAttribute('face', new Float32BufferAttribute(this.face, 4));
    faces.setAttribute('win', new Float32BufferAttribute(this.win, 3));

    let hull: BufferGeometry | null = null;
    if (this.hullPosition.length) {
      hull = new BufferGeometry();
      hull.setAttribute('position', new Float32BufferAttribute(this.hullPosition, 3));
      hull.setAttribute('normal', new Float32BufferAttribute(this.hullNormal, 3));
    }

    return { faces, hull, edges: this.edges, signs: this.signs, vehicles: this.vehicles };
  }
}
