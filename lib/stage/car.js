/* The vehicle maths behind "Drive it": a bicycle model with automatic emergency braking. No three.js here;
   scripts/check-car.mjs tests it. Units are those of the car model, floor plane x/z, yaw 0 faces +x and
   positive turns left. The state sits on the rear axle. */
export const CAR = { base: 2.19, back: .47, front: 2.93, half: .97, mid: 1.23, lock: .6, gap: .55 };
const VF = 6.6, VR = 3.6, ACC = 10, COAST = 7, COUNTER = 14, HARD = 12, SOFT = 9, H = 1 / 120;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function createCar(x, z, yaw) {
  return { x, z, yaw, v: 0, steer: 0, brake: 0, latch: false, stuck: false, gear: 1, wait: 0, back: 0, acc: 0 };
}

/* s along the arc the wheels are on now */
export function advance(p, steer, s) {
  const k = Math.tan(steer) / CAR.base, yaw = p.yaw + k * s;
  if (Math.abs(k) < 1e-6) return { x: p.x + Math.cos(p.yaw) * s, z: p.z - Math.sin(p.yaw) * s, yaw: p.yaw };
  return { x: p.x + (Math.sin(yaw) - Math.sin(p.yaw)) / k, z: p.z + (Math.cos(yaw) - Math.cos(p.yaw)) / k, yaw };
}

/* a point given in the car's own frame: f forward, l to the left */
export function at(p, f, l) {
  const c = Math.cos(p.yaw), s = Math.sin(p.yaw);
  return [p.x + c * f - s * l, p.z - s * f - c * l];
}

export function corners(p) {
  return [at(p, CAR.front, CAR.half), at(p, CAR.front, -CAR.half), at(p, -CAR.back, -CAR.half), at(p, -CAR.back, CAR.half)];
}

function touchesCircle(p, o) {
  const c = Math.cos(p.yaw), s = Math.sin(p.yaw), dx = o.x - p.x, dz = o.z - p.z;
  const f = dx * c - dz * s, l = -dx * s - dz * c;
  return Math.hypot(f - clamp(f, -CAR.back, CAR.front), l - clamp(l, -CAR.half, CAR.half)) < o.r;
}

/* separating axes, two convex polygons */
export function overlap(a, b) {
  for (const poly of [a, b]) {
    for (let i = 0; i < poly.length; i += 1) {
      const [x1, z1] = poly[i], [x2, z2] = poly[(i + 1) % poly.length], nx = z2 - z1, nz = x1 - x2;
      let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
      for (const [x, z] of a) { const d = x * nx + z * nz; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }
      for (const [x, z] of b) { const d = x * nx + z * nz; b0 = Math.min(b0, d); b1 = Math.max(b1, d); }
      if (a1 <= b0 || b1 <= a0) return false;
    }
  }
  return true;
}

/* how far the car pokes out of the convex floor */
export function outside(p, floor) {
  if (!floor) return 0;
  let area = 0;
  floor.forEach(([x, z], i) => { const [u, w] = floor[(i + 1) % floor.length]; area += x * w - u * z; });
  const turn = Math.sign(area);
  let worst = 0;
  for (const [x, z] of corners(p)) {
    floor.forEach(([x1, z1], i) => {
      const [x2, z2] = floor[(i + 1) % floor.length];
      worst = Math.max(worst, turn * ((x - x1) * (z2 - z1) - (z - z1) * (x2 - x1)) / Math.hypot(x2 - x1, z2 - z1));
    });
  }
  return worst;
}

/* Is the next `dist` along this arc free? "hard" is what the radar watches: cones and the letters, going forward.
   "soft" is what only slows the car: the edge of the floor, the page text, and the letters in reverse.
   Something already overlapped never blocks, so the car can always get out. */
function clear(p, steer, dir, dist, world, hard) {
  const now = corners(p), solid = dir > 0 === hard ? world.solid || [] : [];
  const polys = (hard ? solid : solid.concat(world.soft || [])).filter((q) => !overlap(now, q));
  const cones = hard && dir > 0 ? world.cones.filter((o) => !o.down && !touchesCircle(p, o)) : [];
  const out = hard ? 0 : outside(p, world.floor);
  for (let s = 0; s < dist;) {
    s = Math.min(dist, s + .08);
    const q = advance(p, steer, s * dir), box = corners(q);
    if (cones.some((o) => touchesCircle(q, { x: o.x, z: o.z, r: o.r + .15 })) || polys.some((o) => overlap(box, o))) return false;
    if (!hard && outside(q, world.floor) > out + 1e-6) return false;
  }
  return true;
}

function tick(c, input, world, events) {
  const before = c.v;
  if (!c.brake) {
    let t = input.throttle;
    if (c.latch && t > 0) {
      if (clear(c, c.steer, 1, 2.4, world, true)) c.latch = false; else t = 0;
    }
    if (t < 0) c.latch = false;
    const want = input.steer * CAR.lock, steer = c.steer + clamp(want - c.steer, -3.2 * H, 3.2 * H);
    const goal = t > 0 ? t * VF : t * VR;
    const rate = !t ? COAST : c.v * t < 0 ? COUNTER : Math.abs(c.v) > Math.abs(goal) ? COAST : ACC;
    let v = c.v + clamp(goal - c.v, -rate * H, rate * H);
    if (c.v * v < 0) v = 0;
    const dir = Math.sign(v);
    const danger = dir && !clear(c, steer, dir, v * v / (2 * HARD) + CAR.gap, world, true);
    const edge = dir && !clear(c, steer, dir, v * v / (2 * SOFT) + .1, world, false);
    if (!danger && !edge) {
      c.v = v; c.steer = steer;
      if (dir) c.stuck = false;
    } else if (c.v === 0) {
      /* wheels may turn on the spot, so steering can free the car */
      c.steer = steer; c.stuck = true;
    } else {
      /* brakes take over and the wheels lock where they are: the arc checked last tick is the one it stops on */
      const d = Math.sign(c.v);
      c.brake = danger || !clear(c, c.steer, d, c.v * c.v / (2 * SOFT) + CAR.gap, world, true) ? HARD : SOFT;
      c.stuck = true;
      if (danger && d > 0) {
        c.latch = true;
        if (c.v > 1.2) events.push({ type: 'aeb', v: c.v });
      }
    }
  }
  if (c.brake) {
    c.v = Math.sign(c.v) * Math.max(0, Math.abs(c.v) - c.brake * H);
    if (!c.v) { c.brake = 0; events.push({ type: 'stop', at: { x: c.x, z: c.z, yaw: c.yaw, steer: c.steer } }); }
  }
  if (c.v) Object.assign(c, advance(c, c.steer, c.v * H));
  world.cones.forEach((o, i) => {
    if (!o.down && c.v < 0 && touchesCircle(c, o)) { o.down = true; events.push({ type: 'knock', cone: i, v: c.v }); }
  });
  return (c.v - before) / H;
}

/* one frame. Fixed ticks inside, so every frame rate drives the same. input: {throttle,steer} in -1..1 */
export function step(car, input, world, dt) {
  const events = [];
  let accel = 0, n = 0;
  car.acc = Math.min(.1, car.acc + dt);
  for (; car.acc >= H - 1e-9; car.acc -= H, n += 1) accel += tick(car, input, world, events);
  return { events, accel: n ? accel / n : 0 };
}

/* can a new cone stand here without breaking the promise that the car can always stop? */
export function room(car, cone, world) {
  if (touchesCircle(car, { ...cone, r: cone.r + 1 })) return false;
  const dir = Math.sign(car.v) || 1;
  return dir < 0 || clear(car, car.steer, 1, car.v * car.v / (2 * HARD) + CAR.gap + .5, { ...world, cones: [cone], solid: [] }, true);
}

/* the driver behind press-and-hold: what to do with pedals and wheel to reach a point on the floor */
export function seek(car, [x, z], dt) {
  const c = Math.cos(car.yaw), s = Math.sin(car.yaw), dx = x - car.x, dz = z - car.z;
  const f = dx * c - dz * s, l = -dx * s - dz * c, side = l < 0 ? -1 : 1;
  const [mx, mz] = at(car, CAR.mid, 0), dist = Math.hypot(x - mx, z - mz), bearing = Math.atan2(l, f);
  car.wait = Math.max(0, car.wait - dt);
  car.back = Math.max(0, car.back - dt);
  if (dist < 1.4) return { throttle: 0, steer: 0 };
  /* stopped by something while the finger points elsewhere: go the other way for a moment, then round */
  if (car.stuck && !car.v && !car.back && (Math.abs(bearing) > .5 || Math.abs(l) > 2)) { car.back = car.wait = .9; car.gear = -car.gear; }
  if (!car.wait) {
    const r = CAR.base / Math.tan(CAR.lock);
    /* behind and near, or inside the turning circle where driving forward only orbits it */
    const gear = (f < 0 && dist < 9) || (f >= 0 && Math.hypot(f, Math.abs(l) - r) < r * .92) ? -1 : 1;
    if (gear !== car.gear) { car.gear = gear; car.wait = .45; }
  }
  const pace = clamp((dist - .8) / 3, .3, 1);
  if (car.back) return { throttle: car.gear * .8, steer: car.gear * side };
  if (car.gear < 0) return { throttle: -pace, steer: f < 0 ? clamp((Math.PI - Math.abs(bearing)) * 2, 0, 1) * side : -side };
  return { throttle: pace, steer: clamp(bearing * 1.8 / CAR.lock, -1, 1) };
}
