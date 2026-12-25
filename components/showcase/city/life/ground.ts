import { BLOCK_PITCH, BLOCK_SIZE, GRID_SIZE } from '@/lib/showcase';
import { ROAD_WIDTH, ROADS, TOWN_HALF } from '../world';

/** Distance of a driving lane from the middle of its road. */
export const LANE = 0.72;

export const wrap = (value: number) => {
  const span = TOWN_HALF * 2;
  return ((((value + TOWN_HALF) % span) + span) % span) - TOWN_HALF;
};

const nearestRoad = (value: number) =>
  ROADS.find((road) => Math.abs(value - road) <= ROAD_WIDTH / 2) ?? null;

export const inTown = (x: number, z: number) => Math.abs(x) <= TOWN_HALF && Math.abs(z) <= TOWN_HALF;

/** The road under a point, if any, along each axis. */
export function roadsAt(x: number, z: number) {
  if (!inTown(x, z)) return { alongX: null, alongZ: null };
  return { alongX: nearestRoad(z), alongZ: nearestRoad(x) };
}

/** Height of the surface under a point. */
export function surfaceHeight(x: number, z: number) {
  if (!inTown(x, z)) return -0.25;
  const roads = roadsAt(x, z);
  return roads.alongX !== null || roads.alongZ !== null ? -0.17 : 0;
}

export const cellCentre = (index: number) => (index - (GRID_SIZE - 1) / 2) * BLOCK_PITCH;

export const cellOf = (value: number) =>
  Math.min(GRID_SIZE - 1, Math.max(0, Math.round(value / BLOCK_PITCH + (GRID_SIZE - 1) / 2)));

export { BLOCK_SIZE, GRID_SIZE };
