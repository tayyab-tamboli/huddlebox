// Rules tests for Holo Range targets. Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { TYPES, spawn, step, schedule } from '../public/games/range/targets.js';

/** Deterministic rand() returning the given values in order, then repeating the last. */
function seq(values) {
  let i = 0;
  return () => values[Math.min(i++, values.length - 1)];
}

test('range: every type spawns with its TYPES radius and life, shrinking late in the round', () => {
  for (const type of Object.keys(TYPES)) {
    const early = spawn(type, 0, seq([0.5]));
    assert.equal(early.type, type);
    assert.equal(early.r, TYPES[type].r);
    assert.equal(early.life, TYPES[type].life);
    assert.equal(early.age, 0);
    assert.equal(early.hit, false);
    const late = spawn(type, 1, seq([0.5]));
    assert.ok(Math.abs(late.life - TYPES[type].life * 0.7) < 1e-9, `${type} life shrinks by 30%`);
  }
});

test('range: discs and decoys spawn inside the play field', () => {
  for (const type of ['disc', 'decoy']) {
    const lo = spawn(type, 0, seq([0, 0, 0]));
    assert.deepEqual([lo.x, lo.y], [200, 220]);
    const hi = spawn(type, 0, seq([0, 1, 1]));
    assert.deepEqual([hi.x, hi.y], [1720, 820]);
  }
});

test('range: drones and jets enter from the side rand picks, faster later', () => {
  const droneL = spawn('drone', 0, seq([0, 0.1, 0, 0]));
  assert.equal(droneL.x, -60);
  assert.equal(droneL.vx, 180);
  const droneR = spawn('drone', 1, seq([0, 0.9, 0, 0]));
  assert.equal(droneR.x, 1980);
  assert.equal(droneR.vx, -380);
  const jetL = spawn('jet', 0, seq([0, 0.1, 0, 0.5]));
  assert.equal(jetL.x, -80);
  assert.equal(jetL.vx, 700);
  assert.equal(jetL.vy, 0);
  const jetR = spawn('jet', 1, seq([0, 0.9, 0, 1]));
  assert.equal(jetR.x, 2000);
  assert.equal(jetR.vx, -1100);
  assert.equal(jetR.vy, 60);
});

test('range: step moves a target and finishes it on hit, expiry, or leaving the field', () => {
  const drone = spawn('drone', 0, seq([0, 0.1, 0, 0]));
  assert.equal(step(drone, 0.5), true);
  assert.equal(drone.x, 30); // -60 + 180 * 0.5
  assert.equal(drone.age, 0.5);

  const hit = spawn('disc', 0, seq([0.5]));
  hit.hit = true;
  assert.equal(step(hit, 0.1), false);

  const expired = spawn('disc', 0, seq([0.5]));
  assert.equal(step(expired, TYPES.disc.life), false);

  const gone = spawn('jet', 0, seq([0, 0.1, 0, 0.5]));
  gone.x = 2060;
  assert.equal(step(gone, 0.1), false); // crosses x > 2070
});

test('range: orbs bounce off the field edges instead of leaving', () => {
  const orb = spawn('orb', 0, seq([0, 0, 0, 0, 0]));
  orb.x = 110; orb.y = 160; orb.vx = -100; orb.vy = -100;
  assert.equal(step(orb, 0.2), true);
  assert.equal(orb.vx, 100);
  assert.equal(orb.vy, 100);
});

test('range: schedule is empty when rand is high, full when rand is low, and busier late', () => {
  assert.deepEqual(schedule(0, seq([0.99])), []);
  assert.deepEqual(schedule(0, seq([0])), ['disc', 'drone', 'jet', 'orb', 'decoy']);
  // 0.5 clears the early disc threshold (0.55) but not the early drone one (0.4);
  // late in the round both thresholds triple, so both spawn.
  assert.deepEqual(schedule(0, seq([0.5, 0.5, 0.99])), ['disc']);
  assert.deepEqual(schedule(1, seq([0.5, 0.5, 0.99])), ['disc', 'drone']);
  for (const type of schedule(1, seq([0.3]))) assert.ok(type in TYPES);
});
