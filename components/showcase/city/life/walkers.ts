import { InstancedMesh, Matrix4 } from 'three';
import { Builder, TONE } from '../builder';
import { faceMaterial, hullMaterial } from '../materials';
import { seeded } from '../props';
import { cellCentre, GRID_SIZE } from './ground';

/**
 * Half-width of the square each walker loops, inside the kerbside furniture.
 * Its corners line up with the zebra crossings.
 */
const LOOP = 6.32;
const CORNERS: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

export interface Walker {
  column: number;
  row: number;
  /** Corner being walked from, and the corner being walked to. */
  from: [number, number];
  to: [number, number];
  /** Set while crossing the road to the neighbouring block. */
  crossing: { column: number; row: number } | null;
  progress: number;
  speed: number;
  turn: 1 | -1;
  x: number;
  z: number;
}

const cornerIndex = ([x, z]: [number, number]) => CORNERS.findIndex(([a, b]) => a === x && b === z);

export class Crowd {
  readonly walkers: Walker[] = [];
  readonly objects: InstancedMesh[] = [];
  private meshes: InstancedMesh[][] = [];
  private rand = seeded(23);
  private matrix = new Matrix4();
  private time = 0;

  constructor(perBlock = 3) {
    for (let row = 0; row < GRID_SIZE; row += 1) {
      for (let column = 0; column < GRID_SIZE; column += 1) {
        for (let i = 0; i < perBlock; i += 1) {
          const start = Math.floor(this.rand() * 4);
          const turn = this.rand() > 0.5 ? 1 : -1;
          this.walkers.push({
            column,
            row,
            from: CORNERS[start],
            to: CORNERS[(start + turn + 4) % 4],
            crossing: null,
            progress: this.rand(),
            speed: 0.7 + this.rand() * 0.6,
            turn,
            x: 0,
            z: 0,
          });
        }
      }
    }

    // Two shades of clothing.
    for (const [shade, tone] of [TONE.dark, TONE.mid].entries()) {
      const builder = new Builder();
      builder.cylinder(0, 0, 0, 0.15, 0.4, { tone }, 0.1, 8);
      builder.ball(0, 0.54, 0, 0.13, { tone: TONE.surface });
      const model = builder.build();
      const count = Math.ceil((this.walkers.length - shade) / 2);
      const meshes = [new InstancedMesh(model.faces, faceMaterial, count)];
      if (model.hull) meshes.push(new InstancedMesh(model.hull, hullMaterial, count));
      for (const mesh of meshes) {
        mesh.frustumCulled = false;
        mesh.raycast = () => null;
        this.objects.push(mesh);
      }
      this.meshes.push(meshes);
    }
    this.step(0);
  }

  private arrive(walker: Walker) {
    if (walker.crossing) {
      // Reached the far kerb: carry on round the new block.
      const dx = walker.crossing.column - walker.column;
      const dz = walker.crossing.row - walker.row;
      walker.column = walker.crossing.column;
      walker.row = walker.crossing.row;
      walker.crossing = null;
      walker.from = [dx ? -walker.to[0] : walker.to[0], dz ? -walker.to[1] : walker.to[1]];
    } else {
      walker.from = walker.to;
      // Sometimes cross the road, straight on from the side just walked.
      if (this.rand() < 0.3) {
        const alongX = this.rand() > 0.5;
        const column = walker.column + (alongX ? walker.from[0] : 0);
        const row = walker.row + (alongX ? 0 : walker.from[1]);
        if (column >= 0 && column < GRID_SIZE && row >= 0 && row < GRID_SIZE) {
          walker.crossing = { column, row };
          walker.to = walker.from;
          return;
        }
      }
    }
    walker.to = CORNERS[(cornerIndex(walker.from) + walker.turn + 4) % 4];
  }

  step(delta: number) {
    this.time += delta;
    this.walkers.forEach((walker, i) => {
      const length = walker.crossing ? 4.6 : LOOP * 2;
      walker.progress += (walker.speed * delta) / length;
      if (walker.progress >= 1) {
        walker.progress = 0;
        this.arrive(walker);
      }

      const { column, row, from, to, crossing, progress } = walker;
      const startX = cellCentre(column) + from[0] * LOOP;
      const startZ = cellCentre(row) + from[1] * LOOP;
      let endX = cellCentre(column) + to[0] * LOOP;
      let endZ = cellCentre(row) + to[1] * LOOP;
      if (crossing) {
        if (crossing.column !== column) endX = cellCentre(crossing.column) - to[0] * LOOP;
        if (crossing.row !== row) endZ = cellCentre(crossing.row) - to[1] * LOOP;
      }
      walker.x = startX + (endX - startX) * progress;
      walker.z = startZ + (endZ - startZ) * progress;

      const bob = Math.abs(Math.sin(this.time * 7 * walker.speed + i)) * 0.07;
      this.matrix.makeTranslation(walker.x, (crossing ? -0.16 : 0) + bob, walker.z);
      for (const mesh of this.meshes[i % 2]) {
        mesh.setMatrixAt(Math.floor(i / 2), this.matrix);
        mesh.instanceMatrix.needsUpdate = true;
      }
    });
  }

  dispose() {
    for (const object of this.objects) object.geometry.dispose();
  }
}
