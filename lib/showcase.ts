import { projects } from '@/lib/projects';
import type { ProjectData } from '@/types';

export type BuildingKind = 'gate' | 'track' | 'tower' | 'datacenter' | 'house';

export interface CityPlace {
  project: ProjectData;
  kind: BuildingKind;
  label: string;
  position: [number, number];
  /** Height of the name pin above the ground. */
  pinHeight: number;
  /** Position of this house among the houses, used to vary its shape. */
  variant: number;
}

export const LOT_SIZE = 10;
export const LOT_PITCH = 14;

const LANDMARKS: Record<string, Omit<CityPlace, 'project' | 'variant'>> = {
  'can-firewall': { kind: 'gate', label: 'CAN Firewall', position: [-7, 7], pinHeight: 5 },
  'abhyuday-dbw': { kind: 'track', label: 'Abhyuday DBW', position: [7, 7], pinHeight: 4 },
  fiberopticcalc: { kind: 'tower', label: 'FiberOpticCalc', position: [-7, -7], pinHeight: 11 },
  'cyo-image-search': { kind: 'datacenter', label: 'CYO Image Search', position: [7, -7], pinHeight: 5 },
};

/** Outer ring of the 4×4 grid, ordered from the front of the default view to the back. */
const HOUSE_LOTS: [number, number][] = [
  [7, 21], [21, 7], [-7, 21], [21, -7], [21, 21], [-21, 7],
  [7, -21], [-21, 21], [21, -21], [-7, -21], [-21, -7], [-21, -21],
];

function buildPlaces(): CityPlace[] {
  let houses = 0;
  const places: CityPlace[] = [];

  for (const project of projects) {
    const landmark = LANDMARKS[project.id];
    if (landmark) {
      places.push({ project, variant: 0, ...landmark });
    } else if (project.tier !== 'minor' && houses < HOUSE_LOTS.length) {
      places.push({
        project,
        kind: 'house',
        label: project.title.replace(/\s*\(.*\)$/, ''),
        position: HOUSE_LOTS[houses],
        pinHeight: 5,
        variant: houses,
      });
      houses += 1;
    }
  }

  return places;
}

export const CITY_PLACES = buildPlaces();

/** Lots with no project become parks. */
export const PARK_LOTS = HOUSE_LOTS.slice(CITY_PLACES.filter((p) => p.kind === 'house').length);
