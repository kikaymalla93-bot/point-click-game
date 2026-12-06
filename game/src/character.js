// Pippa's movement: she walks to the point the player clicked before she uses
// anything, so a click answers at once (she sets off) and the interaction lands
// when she arrives. A pending interaction waits in state.pending until then.
import { ARRIVE_DISTANCE, FLOOR_Y, WALK_SPEED } from './config.js';

/** Pippa's fresh position: standing on the attic floor, facing right. */
export function createPippa() {
  return { x: 430, y: FLOOR_Y, targetX: 430, facing: 1, walking: false, bobPhase: 0 };
}

/** Point Pippa at a floor position; she walks there on the next updates. */
export function walkPippaTo(state, x) {
  const pippa = state.pippa;
  pippa.targetX = Math.max(60, Math.min(1220, x));
  pippa.facing = pippa.targetX >= pippa.x ? 1 : -1;
  pippa.walking = true;
}

/** Advance Pippa one frame; returns true on the frame she arrives. */
export function updatePippa(state, dt) {
  const pippa = state.pippa;
  if (!pippa.walking) return false;
  const distance = pippa.targetX - pippa.x;
  if (Math.abs(distance) <= ARRIVE_DISTANCE) {
    pippa.x = pippa.targetX;
    pippa.walking = false;
    return true;
  }
  const step = Math.sign(distance) * WALK_SPEED * dt;
  pippa.x += Math.abs(step) >= Math.abs(distance) ? distance : step;
  pippa.bobPhase += dt * 14;
  return false;
}

/** True while Pippa is standing still at her destination. */
export function pippaIsIdle(state) {
  return !state.pippa.walking;
}
