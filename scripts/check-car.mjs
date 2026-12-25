// node scripts/check-car.mjs : the promises lib/stage/car.js makes, checked with its own distance test.
import assert from 'node:assert/strict';
import { CAR, createCar, seek, step } from '../lib/stage/car.js';

let seed = 7;
const rnd = (a, b) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
/* distance from the car's footprint to a point, written separately from the code under test */
const gapTo = (c, x, z) => {
  const dx = x - c.x, dz = z - c.z, f = dx * Math.cos(c.yaw) - dz * Math.sin(c.yaw), l = -dx * Math.sin(c.yaw) - dz * Math.cos(c.yaw);
  return Math.hypot(Math.max(-CAR.back - f, 0, f - CAR.front), Math.max(Math.abs(l) - CAR.half, 0));
};
const letters = [[-8, -9], [8, -9], [8, -7.5], [-8, -7.5]];
const edge = [];
for (let x = -8; x <= 8; x += .3) edge.push([x, -7.5], [x, -9]);
const floor = [[-14, -11], [14, -11], [14, 11], [-14, 11]];
const world = () => ({ cones: [{ x: rnd(-6, 6), z: rnd(-3, 6), r: .3 }], solid: [letters], soft: [], floor });
const clearance = (c, w) => Math.min(...w.cones.map((o) => gapTo(c, o.x, o.z) - o.r), ...edge.map(([x, z]) => gapTo(c, x, z)));

/* how much further the car could roll on its present lock before touching, by small straight steps */
const ahead = (c, w) => {
  const p = { x: c.x, z: c.z, yaw: c.yaw };
  for (let s = 0; s < 3; s += .01) {
    if (clearance(p, w) <= 0) return s;
    p.x += Math.cos(p.yaw) * .01;
    p.z -= Math.sin(p.yaw) * .01;
    p.yaw += .01 * Math.tan(c.steer) / CAR.base;
  }
  return 3;
};

let stops = 0, closest = Infinity, shortest = Infinity;
for (const dt of [1 / 30, 1 / 60, 1 / 144]) {
  seed = 7;
  for (let run = 0; run < 200; run += 1) {
    const w = world();
    let c;
    do c = createCar(rnd(-9, 9), rnd(-4, 8), rnd(-3.2, 3.2)); while (clearance(c, w) < 1);
    const cone = w.cones[0];
    let input = { throttle: 1, steer: 0 }, held = 0, least = Infinity, braking = false;
    for (let t = 0; t < 12; t += dt) {
      if ((held -= dt) <= 0) {
        held = rnd(.2, 2);
        /* mostly aim at the cone or the letters, the rest of the time anything */
        const aim = rnd(0, 1) < .5 ? [cone.x, cone.z] : [rnd(-9, 9), -9];
        input = rnd(0, 1) < .6 ? null : { throttle: rnd(0, 1) < .85 ? 1 : 0, steer: rnd(-1, 1) };
        if (!input) input = { aim };
      }
      let now = input;
      if (input.aim) {
        const b = Math.atan2(-(input.aim[1] - c.z), input.aim[0] - c.x) - c.yaw;
        now = { throttle: 1, steer: Math.max(-1, Math.min(1, Math.atan2(Math.sin(b), Math.cos(b)) * 3)) };
      }
      const r = step(c, now, w, dt);
      assert.ok(c.v >= 0 && !r.events.some((e) => e.type === 'knock'));
      least = Math.min(least, clearance(c, w));
      for (const e of r.events) {
        if (e.type === 'aeb') { braking = true; stops += 1; }
        if (e.type === 'stop' && braking) {
          braking = false;
          const free = ahead(e.at, w); /* the wheels may turn again later in the same frame */
          assert.ok(free >= CAR.gap - .15, `run ${run}: stopped ${free.toFixed(2)} short`);
          shortest = Math.min(shortest, free);
        }
      }
    }
    assert.ok(least > 0, `run ${run} at dt ${dt.toFixed(4)}: touched`);
    closest = Math.min(closest, least);
  }
}
assert.ok(stops > 300, `only ${stops} emergency stops, the test is not reaching the cone`);

const drive = (c, input, w, seconds, dt = 1 / 60) => { for (let i = 0; i < Math.round(seconds / dt); i += 1) step(c, input, w, dt); return c; };
const open = (cones) => ({ cones, solid: [], soft: [], floor: null });
const go = { throttle: 1, steer: 0 };

/* head on: it stops with the gap and stays there however long the pedal is held */
for (const dt of [1 / 30, 1 / 60, 1 / 144]) {
  const w = open([{ x: 10, z: 0, r: .3 }]), c = drive(createCar(0, 0, 0), go, w, 6, dt);
  const gap = gapTo(c, 10, 0) - .3;
  assert.ok(c.v === 0 && gap >= CAR.gap - .12 && gap < 1.2, `gap ${gap}`);
  const x = c.x;
  drive(c, go, w, 3, dt);
  assert.equal(c.x, x);
  /* a car cannot sidestep: head on, it backs up, then steers round */
  drive(c, { throttle: -1, steer: 0 }, w, 1.2, dt);
  drive(c, { throttle: 1, steer: 1 }, w, 1.5, dt);
  assert.ok(c.z < -2 && Math.abs(c.v) > 3, 'reverse then steer does not free it');
}
/* off centre: turning the wheel away is enough */
{
  const w = open([{ x: 10, z: 1, r: .3 }]), c = drive(createCar(0, 0, 0), go, w, 6), from = [c.x, c.z];
  assert.ok(c.v === 0 && c.latch, 'it never stopped for the off-centre cone');
  drive(c, { throttle: 1, steer: 1 }, w, 2);
  assert.ok(Math.hypot(c.x - from[0], c.z - from[1]) > 3, 'steering away does not free it');
}
/* turning circle of the rear axle: wheelbase / tan(lock) */
{
  const c = createCar(0, 0, 0), w = open([]), radius = CAR.base / Math.tan(CAR.lock);
  drive(c, { throttle: 1, steer: 1 }, w, 2);
  for (let i = 0; i < 300; i += 1) {
    step(c, { throttle: 1, steer: 1 }, w, 1 / 60);
    /* centre of the circle: radius to the left of the axle */
    const cx = c.x - Math.sin(c.yaw) * radius, cz = c.z - Math.cos(c.yaw) * radius;
    c.centre ??= [cx, cz];
    assert.ok(Math.hypot(cx - c.centre[0], cz - c.centre[1]) < .01);
  }
}
/* same drive, three frame rates */
{
  const ends = [1 / 30, 1 / 60, 1 / 144].map((dt) => drive(createCar(0, 0, 0), { throttle: 1, steer: .4 }, open([]), 3, dt));
  for (const e of ends) assert.ok(Math.hypot(e.x - ends[0].x, e.z - ends[0].z) < .2);
}
/* reverse is not watched: the cone goes over, then the car pushes past it */
{
  const w = open([{ x: -4, z: 0, r: .3 }]), c = createCar(0, 0, 0);
  drive(c, { throttle: -1, steer: 0 }, w, 3);
  assert.ok(w.cones[0].down && c.x < -4);
}
/* reverse into the letters: a soft stop, no contact */
{
  const w = { ...open([]), solid: [letters] }, c = createCar(0, 0, -Math.PI / 2);
  drive(c, { throttle: -1, steer: 0 }, w, 6);
  assert.ok(c.v === 0 && clearance(c, w) > 0 && clearance(c, w) < 1);
}
/* the edge of the floor stops the car inside it */
{
  const w = { ...open([]), floor }, c = drive(createCar(0, 0, 0), go, w, 6);
  assert.ok(c.v === 0 && c.x + CAR.front <= 14 && c.x + CAR.front > 13);
}
/* press and hold reaches points ahead, beside and behind */
for (const target of [[12, 0], [3, -3], [-4, 0], [-12, 5], [1, 2.5]]) {
  const c = createCar(0, 0, 0), w = open([]);
  let near = Infinity;
  for (let t = 0; t < 8; t += 1 / 60) {
    step(c, seek(c, target, 1 / 60), w, 1 / 60);
    near = Math.min(near, Math.hypot(c.x + Math.cos(c.yaw) * CAR.mid - target[0], c.z - Math.sin(c.yaw) * CAR.mid - target[1]));
  }
  assert.ok(near < 1.8 && Math.abs(c.v) < .5, `press and hold at ${target}: nearest ${near.toFixed(2)}, speed ${c.v.toFixed(1)}`);
}
/* press and hold while wedged: nose at the letters, tail at the edge, a cone in the way */
const pen = [[-14, -9], [14, -9], [14, 9], [-14, 9]];
for (const [name, start, first, target, w] of [
  ['nose at the letters, target behind', [0, 0, Math.PI / 2], { throttle: 1, steer: 0 }, [1, 8], { ...open([]), solid: [letters], floor: pen }],
  ['tail at the edge, target ahead and aside', [-8, 0, 0], { throttle: -1, steer: 0 }, [-9, -3], { ...open([]), floor: pen }],
  ['stopped at a cone, finger moved off to one side', [0, 0, 0], { throttle: 1, steer: 0 }, [8, 6], open([{ x: 7, z: 0, r: .3 }])],
]) {
  const c = drive(createCar(...start), first, w, 4);
  let near = Infinity;
  for (let t = 0; t < 10; t += 1 / 60) {
    step(c, seek(c, target, 1 / 60), w, 1 / 60);
    near = Math.min(near, Math.hypot(c.x + Math.cos(c.yaw) * CAR.mid - target[0], c.z - Math.sin(c.yaw) * CAR.mid - target[1]));
  }
  assert.ok(near < 2.2, `${name}: got no nearer than ${near.toFixed(2)}`);
}
console.log(`car ok, ${stops} automatic stops, shortest gap ahead ${shortest.toFixed(2)}, closest pass alongside ${closest.toFixed(3)}`);
