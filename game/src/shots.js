// The screenshot scenes behind ?shot=start|play|end. Each one sets a real game
// state — the same flags a player reaches by playing — so the frame is what the
// game truly looks like at that moment, with no staged props.
import { SPEAKERS, setDialogue } from './dialogue.js';
import { createGameState } from './puzzle.js';

/**
 * Set `state` to the named scene (start, play or end; any other name is start).
 * Start: the attic at dusk, everything to do. Play: the window is open, the
 * moonbeam is in, the coil is wound, Pippa stands at the lantern. End: the
 * lantern burns gold under the win banner.
 */
export function stageShot(name, state) {
  const fresh = createGameState();
  Object.assign(state, fresh);
  if (name === 'play') {
    state.windowOpen = true;
    state.coilWound = true;
    state.inventory.usedKey = true;
    state.inventory.usedWire = true;
    state.momoClicks = 1;
    state.pippa.x = 340;
    state.pippa.targetX = 340;
    state.pippa.facing = 1;
    setDialogue(
      state,
      SPEAKERS.pippa,
      'The copper coil is wound tight. Moonlight in, lantern ready — now, touch the lantern.',
    );
    return;
  }
  if (name === 'end') {
    state.windowOpen = true;
    state.coilWound = true;
    state.won = true;
    state.inventory.usedKey = true;
    state.inventory.usedWire = true;
    state.momoClicks = 2;
    state.pippa.x = 340;
    state.pippa.targetX = 340;
    state.pippa.facing = 1;
    setDialogue(
      state,
      SPEAKERS.pippa,
      'It burns gold again! Momo, we did it — the Moon Lantern is lit for the festival.',
    );
    return;
  }
  // Start: the fresh state already says it all.
}
