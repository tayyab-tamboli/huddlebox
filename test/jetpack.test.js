import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUN_TIME, JetpackGame, WEAPONS } from '../public/games/jetpack/game.js';

function newGame() {
  const game = new JetpackGame();
  // One spawn, no falling and no random pickups while the clock advances.
  game.setMap({ gravity: 0, blocks: [], spawns: [[200, 400]], pickups: [] });
  return game;
}

test('jetstorm: a takeout scores once and the target respawns after three seconds', () => {
  const game = newGame();
  const shooter = game.addPlayer(1, 'A', '#f00');
  const target = game.addPlayer(2, 'B', '#00f');
  game.resetMatch();
  game.scoring = true;
  game.update(2); // Let spawn protection wear off.

  target.x += 100; // Close enough that even the widest blaster spread hits.
  const fullHealth = target.hp;
  target.hp = 1;
  const idle = shooter.input;
  game.setInput(shooter.slot, { ...idle, ax: 1, f: 1 });
  game.update(0.05);
  game.setInput(shooter.slot, idle);

  assert.equal(target.alive, false);
  assert.equal(shooter.kills, 1);
  assert.equal(target.deaths, 1);

  game.update(2.75);
  assert.equal(target.alive, false);
  game.update(0.25);
  assert.equal(target.alive, true);
  assert.equal(target.hp, fullHealth);
});

function pickUpRailgun() {
  const game = newGame();
  const player = game.addPlayer(1, 'A', '#f00');
  game.resetMatch();
  game.pickups.push({ kind: 'sniper', x: player.x, y: player.y, born: game.time });
  game.update(1 / 60);
  return { game, player };
}

test('jetstorm: a picked-up railgun stays equipped until its timer expires', () => {
  const { game, player } = pickUpRailgun();
  game.update(GUN_TIME - 0.25);
  assert.equal(game.statusFor(player).weaponId, 'sniper');
  game.update(0.25);
  assert.equal(game.statusFor(player).weaponId, 'blaster');
  assert.equal(game.statusFor(player).extra, null);
});

test('jetstorm: firing the last round returns the player to the blaster', () => {
  const { game, player } = pickUpRailgun();
  const { ammo, cooldown } = WEAPONS.sniper;
  game.setInput(player.slot, { ...player.input, f: 1 });
  for (let i = 1; i < ammo; i++) game.update(cooldown);
  assert.equal(game.statusFor(player).extra?.ammo, 1);
  game.update(cooldown);
  assert.equal(game.statusFor(player).weaponId, 'blaster');
  assert.equal(game.statusFor(player).extra, null);
});

test('jetstorm: thrust burns fuel and landing refills the tank up to full', () => {
  const game = new JetpackGame();
  const floor = { x: 0, y: 600, w: 400, h: 40, solid: true };
  game.setMap({ blocks: [floor], spawns: [[200, floor.y]], pickups: [] });
  const player = game.addPlayer(1, 'A', '#f00');
  game.resetMatch();

  const idle = player.input;
  game.setInput(player.slot, { ...idle, my: -1 });
  for (let i = 0; i < 30; i++) game.update(1 / 60);
  assert.equal(player.onGround, false);
  const afterThrust = player.fuel;
  assert.ok(afterThrust < 1);

  game.setInput(player.slot, idle);
  for (let i = 0; i < 60 && !player.onGround; i++) game.update(1 / 60);
  assert.equal(player.onGround, true);
  assert.ok(player.fuel > afterThrust && player.fuel < 1);

  for (let i = 0; i < 30; i++) game.update(1 / 60);
  assert.equal(player.fuel, 1);
});
