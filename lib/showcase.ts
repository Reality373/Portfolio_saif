import { projects } from '@/lib/projects';
import type { ProjectData } from '@/types';
import type { District } from '@/components/showcase/city/districts';

export const GRID_SIZE = 6;
export const BLOCK_SIZE = 14;
export const BLOCK_PITCH = 17.2;

export interface CityPlace {
  project: ProjectData;
  label: string;
  position: [number, number];
  /** Height of the pin above the ground. */
  pinHeight: number;
}

export interface CityDistrict {
  district: District;
  position: [number, number];
  seed: number;
}

/**
 * The town plan, back row first. A name in `LANDMARKS` is a project's block;
 * every other entry is scenery.
 */
const PLAN: string[][] = [
  ['midrise', 'downtown', 'downtown', 'midrise', 'downtown', 'midrise'],
  ['downtown', 'billstudio', 'downtown', 'chainpilot', 'expert-advisors', 'midrise'],
  ['midrise', 'lockedin', 'fiberopticcalc', 'plaza', 'cyo-image-search', 'downtown'],
  ['pact', 'downtown', 'can-firewall', 'cottonx', 'abhyuday-dbw', 'suraksha360'],
  ['midrise', 'dum-biryani', 'houses', 'speed-demon', 'floating-translator', 'houses'],
  ['houses', 'park', 'houses', 'sports', 'houses', 'park'],
];

const LANDMARKS: Record<string, { label: string; pinHeight: number }> = {
  'can-firewall': { label: 'CAN Firewall', pinHeight: 5.6 },
  fiberopticcalc: { label: 'FiberOpticCalc', pinHeight: 14.4 },
  'abhyuday-dbw': { label: 'Abhyuday DBW', pinHeight: 5 },
  'cyo-image-search': { label: 'CYO Image Search', pinHeight: 4.8 },
  'speed-demon': { label: 'Speed Demon', pinHeight: 5 },
  lockedin: { label: 'LockedIN', pinHeight: 13 },
  billstudio: { label: 'BillStudio', pinHeight: 6.8 },
  'dum-biryani': { label: 'Dum', pinHeight: 8.2 },
  pact: { label: 'PACT', pinHeight: 8 },
  suraksha360: { label: 'Suraksha360', pinHeight: 6.6 },
  cottonx: { label: 'CottonX', pinHeight: 6.8 },
  'expert-advisors': { label: 'Expert Advisors', pinHeight: 6.2 },
  chainpilot: { label: 'ChainPilot', pinHeight: 8.6 },
  'floating-translator': { label: 'Floating Translator', pinHeight: 8.4 },
};

const cell = (column: number, row: number): [number, number] => [
  (column - (GRID_SIZE - 1) / 2) * BLOCK_PITCH,
  (row - (GRID_SIZE - 1) / 2) * BLOCK_PITCH,
];

function plan() {
  const places: CityPlace[] = [];
  const districts: CityDistrict[] = [];
  const shown = projects.filter((project) => project.tier !== 'minor');
  // Projects without their own drawing take over ordinary house blocks.
  const unplaced = shown.filter((project) => !LANDMARKS[project.id]);

  PLAN.forEach((row, z) =>
    row.forEach((name, x) => {
      const position = cell(x, z);
      let project = shown.find((candidate) => candidate.id === name);
      if (!project && name === 'houses') project = unplaced.shift();

      if (project) {
        const known = LANDMARKS[project.id];
        places.push({
          project,
          position,
          label: known?.label ?? project.title,
          pinHeight: known?.pinHeight ?? 5.4,
        });
      } else {
        // A project removed from the data leaves a park behind.
        const district = LANDMARKS[name] ? 'park' : (name as District);
        districts.push({ district, position, seed: 100 + z * GRID_SIZE + x });
      }
    }),
  );

  // Keep the order of the project data, which the tour follows.
  places.sort((a, b) => shown.indexOf(a.project) - shown.indexOf(b.project));
  return { places, districts };
}

export const { places: CITY_PLACES, districts: CITY_DISTRICTS } = plan();
