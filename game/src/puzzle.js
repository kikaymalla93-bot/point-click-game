// The puzzle: one chained repair, three steps long. The brass key opens the
// round window's locked shutter, moonlight comes in, the copper wire winds the
// lantern, and touching the lantern lights it. Momo the cat remembers what the
// player has done: her first click is a hint, her second is a reminder. Every
// wrong use gets its own answer instead of silence.
import { OPENING_LINE, SPEAKERS, setDialogue, winLine, woundLine } from './dialogue.js';
import { createInventory } from './inventory.js';
import { createPippa } from './character.js';

/** A fresh game: shutter locked, lantern cold and unwound, cat unmet. */
export function createGameState() {
  return {
    windowOpen: false,
    coilWound: false,
    won: false,
    momoClicks: 0,
    inventory: createInventory(),
    pippa: createPippa(),
    pending: null,
    dialogue: { ...OPENING_LINE },
    time: 0,
  };
}

/** Start over after a win, or from the Play again banner. */
export function restartGame(state) {
  const fresh = createGameState();
  Object.assign(state, fresh);
}

/**
 * Use a hotspot, with or without a held object. Called only once Pippa has
 * walked up to it, so the answer always lands where she stands.
 */
export function interact(state, hotspotId, itemId, sound) {
  if (state.won) return;
  if (hotspotId === 'window') return interactWindow(state, itemId, sound);
  if (hotspotId === 'lantern') return interactLantern(state, itemId, sound);
  return interactMomo(state, itemId, sound);
}

function interactWindow(state, itemId, sound) {
  if (itemId === 'key') {
    if (state.windowOpen) {
      setDialogue(state, SPEAKERS.pippa, 'The shutter is already open — look at that moonlight!');
      sound.wrong();
      return;
    }
    state.windowOpen = true;
    state.inventory.usedKey = true;
    sound.unlock();
    setDialogue(state, SPEAKERS.pippa, 'Click! The shutter swings open and moonlight pours across the attic floor.');
    return;
  }
  if (itemId === 'wire') {
    setDialogue(state, SPEAKERS.pippa, 'The wire will not hold a shutter. This lock wants a key, not copper.');
    sound.wrong();
    return;
  }
  if (state.windowOpen) {
    setDialogue(state, SPEAKERS.pippa, 'Moonlight spills in through the round window. Just what the lantern needs.');
    sound.chime();
    return;
  }
  setDialogue(state, SPEAKERS.pippa, 'Locked tight. The shutter has a brass keyhole — and I have a brass key.');
  sound.wrong();
}

function interactLantern(state, itemId, sound) {
  if (itemId === 'key') {
    setDialogue(state, SPEAKERS.pippa, 'No keyhole on a lantern. It opens with a touch — once it is wired for the moon.');
    sound.wrong();
    return;
  }
  if (itemId === 'wire') {
    if (!state.windowOpen) {
      setDialogue(state, SPEAKERS.pippa, 'Too dark to wind wire by feel. Open the round window first and let the moon in.');
      sound.wrong();
      return;
    }
    if (state.coilWound) {
      setDialogue(state, SPEAKERS.pippa, 'The copper coil is already wound tight around the lantern.');
      sound.wrong();
      return;
    }
    state.coilWound = true;
    state.inventory.usedWire = true;
    sound.chime();
    setDialogue(state, SPEAKERS.pippa, woundLine().text);
    return;
  }
  if (!state.coilWound) {
    setDialogue(state, SPEAKERS.pippa, 'Cold and dark. The lantern needs its copper winding before it can catch the moon.');
    sound.wrong();
    return;
  }
  if (!state.windowOpen) {
    setDialogue(state, SPEAKERS.pippa, 'The coil is ready, but there is no moonlight to catch. Open the round window first.');
    sound.wrong();
    return;
  }
  lightTheLantern(state, sound);
}

function interactMomo(state, itemId, sound) {
  if (itemId === 'key') {
    setDialogue(state, SPEAKERS.momo, 'Mrrp! Momo bats the key away with one paw. Not a toy, apparently.');
    sound.meow();
    return;
  }
  if (itemId === 'wire') {
    setDialogue(state, SPEAKERS.momo, 'Momo tries to eat the copper wire. Pippa pulls it back just in time.');
    sound.meow();
    return;
  }
  state.momoClicks += 1;
  sound.meow();
  if (state.momoClicks === 1) {
    setDialogue(
      state,
      SPEAKERS.momo,
      'Mrrp. Momo looks at the locked window, then at the cold lantern. A key... and wire...',
    );
    return;
  }
  if (!state.windowOpen) {
    setDialogue(state, SPEAKERS.momo, 'Momo flicks her tail toward the round window. The shutter. The key. She remembers.');
    return;
  }
  if (!state.coilWound) {
    setDialogue(state, SPEAKERS.momo, 'Momo pads over to the lantern and sniffs the brass. Wire, she purrs. Then touch.');
    return;
  }
  setDialogue(state, SPEAKERS.momo, 'Momo sits up straight, eyes on the lantern. Touch it, she seems to say. Touch it!');
}

/** The win: the lantern burns gold, the banner rises, the game is complete. */
export function lightTheLantern(state, sound) {
  state.won = true;
  sound.win();
  setDialogue(state, SPEAKERS.pippa, winLine().text);
}
