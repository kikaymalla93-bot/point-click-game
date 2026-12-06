// The dialogue line shown in the box under the scene: who is speaking, and what
// they say. Every interaction in the game answers through this one line, so the
// player always reads the story's next beat here.
export const SPEAKERS = {
  pippa: 'Pippa',
  momo: 'Momo',
  narrator: 'Attic',
};

export const OPENING_LINE = {
  speaker: SPEAKERS.pippa,
  text: 'The Moon Lantern has gone dark, and the festival is tonight. First, light — that round window is locked tight.',
};

/** Replace the dialogue line with a new speaker and text. */
export function setDialogue(state, speaker, text) {
  state.dialogue = { speaker, text };
}

/** The line shown after the lantern is wound with copper wire. */
export function woundLine() {
  return {
    speaker: SPEAKERS.pippa,
    text: 'The copper coil is wound tight. Moonlight in, lantern ready — now, touch the lantern.',
  };
}

/** The line shown on the win screen, under the banner. */
export function winLine() {
  return {
    speaker: SPEAKERS.pippa,
    text: 'It burns gold again! Momo, we did it — the Moon Lantern is lit for the festival.',
  };
}
