import { CITY_DISTRICTS, CITY_PLACES } from '@/lib/showcase';
import { Builder, type Drawing, type VehicleSpot } from './builder';
import { pavement } from './Block';
import { drawDistrict } from './districts';
import { drawLandmark } from './landmarks';
import { seeded } from './props';
import { drawWorld } from './world';

export interface CityBlock {
  position: [number, number];
  ground: Drawing;
  content: Drawing;
}

/** Draws the whole town once, gathering every vehicle into one fleet. */
export function buildCity() {
  const fleet: VehicleSpot[] = [];

  const block = (position: [number, number], draw: (b: Builder) => void): CityBlock => {
    const ground = new Builder();
    pavement(ground, Math.round(position[0] * 31 + position[1] * 7));
    const content = new Builder();
    draw(content);
    const built = { position, ground: ground.build(), content: content.build() };
    for (const spot of built.content.vehicles) {
      fleet.push({ ...spot, x: spot.x + position[0], z: spot.z + position[1] });
    }
    return built;
  };

  const projects = CITY_PLACES.map((place, order) =>
    block(place.position, (b) => drawLandmark(b, place.project.id, seeded(order + 1))),
  );
  const scenery = CITY_DISTRICTS.map((entry) =>
    block(entry.position, (b) => drawDistrict(b, entry.district, seeded(entry.seed))),
  );
  const builder = new Builder();
  drawWorld(builder);
  const world = builder.build();
  fleet.push(...world.vehicles);

  return { projects, scenery, world, fleet };
}
