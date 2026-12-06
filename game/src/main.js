// Boot and the one loop: input is read every frame, Pippa walks toward her
// target, a pending interaction fires when she arrives, and the renderer paints
// what is there. Clicking a hotspot sends Pippa there first; clicking the
// inventory picks up or puts back an object; clicking empty floor just walks.
//
// ?shot=start|play|end (with &seed=N, ignored) stages that scene instead of
// running the loop, paints it twice and sets window.__shotReady for a screenshot.
// Keyboard: 1/2 pick up an object, Tab moves the hotspot focus, Enter uses the
// focused hotspot, Esc puts the held object back, M mutes, R plays again.
import { CANVAS_HEIGHT, CANVAS_WIDTH, HOTSPOTS, SCENE_HEIGHT } from './config.js';
import { createSoundEngine } from './audio.js';
import { drawScene } from './art.js';
import { updatePippa, walkPippaTo } from './character.js';
import { heldItem, itemForKey, slotAt, stowItem, toggleItem } from './inventory.js';
import { createGameState, interact, restartGame } from './puzzle.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const state = createGameState();
const sound = createSoundEngine();

// What the renderer needs besides the game state: hover, keyboard focus, mouse.
const ui = {
  hoverHotspot: null,
  focusIndex: 0,
  mouse: null,
  muted: false,
};

// A handle for automated playtests: the live state, the sound engine and the
// helpers that drive a click, so a test can play the real game and read it back.
window.__pippa = { state, ui, sound, HOTSPOTS };

/** Announce a line for screen readers. */
function announce(message) {
  status.textContent = message;
}

/** The hotspot (if any) under a canvas point. */
function hotspotAt(point) {
  for (const hotspot of HOTSPOTS) {
    const r = hotspot.rect;
    if (point.x >= r.x && point.x <= r.x + r.width && point.y >= r.y && point.y <= r.y + r.height) {
      return hotspot;
    }
  }
  return null;
}

/** Send Pippa to a hotspot, then use it when she arrives. */
function goAndUse(hotspot) {
  walkPippaTo(state, hotspot.walkTo.x);
  state.pending = { hotspotId: hotspot.id, itemId: heldItem(state) };
}

/** Handle one canvas point clicked by mouse or touch. */
function handleClick(point) {
  if (state.won) {
    if (point.y < SCENE_HEIGHT) {
      restartGame(state);
      announce('Playing again. The lantern is dark once more.');
    }
    return;
  }
  const slot = slotAt(point);
  if (slot !== null) {
    toggleItem(state, slot);
    sound.click();
    announce(`${slot === 'key' ? 'Brass Key' : 'Copper Wire'} ${heldItem(state) === slot ? 'picked up' : 'put back'}.`);
    return;
  }
  const hotspot = hotspotAt(point);
  if (hotspot) {
    goAndUse(hotspot);
    return;
  }
  if (point.y < SCENE_HEIGHT) {
    walkPippaTo(state, point.x);
    state.pending = null;
  }
}

/** Convert a pointer event on the canvas to canvas coordinates (1280x800). */
function toCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
  };
}

canvas.addEventListener('click', (event) => {
  handleClick(toCanvasPoint(event));
});

canvas.addEventListener('mousemove', (event) => {
  const point = toCanvasPoint(event);
  ui.mouse = point;
  const hotspot = point.y < SCENE_HEIGHT ? hotspotAt(point) : null;
  ui.hoverHotspot = hotspot ? hotspot.id : null;
  const overSlot = slotAt(point) !== null;
  canvas.style.cursor = hotspot || overSlot ? 'pointer' : 'default';
});

canvas.addEventListener('mouseleave', () => {
  ui.mouse = null;
  ui.hoverHotspot = null;
  canvas.style.cursor = 'default';
});

document.addEventListener('keydown', (event) => {
  if (shot) return;
  if (event.key === 'm' || event.key === 'M') {
    ui.muted = sound.toggleMute();
    announce(ui.muted ? 'Muted.' : 'Sound on.');
    return;
  }
  if (state.won) {
    if (event.key === 'r' || event.key === 'R') {
      restartGame(state);
      announce('Playing again. The lantern is dark once more.');
    }
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    ui.focusIndex = (ui.focusIndex + 1) % HOTSPOTS.length;
    announce(`Focused: ${HOTSPOTS[ui.focusIndex].name}.`);
    return;
  }
  if (event.key === 'Enter') {
    goAndUse(HOTSPOTS[ui.focusIndex]);
    return;
  }
  if (event.key === 'Escape') {
    stowItem(state);
    announce('Object put back.');
    return;
  }
  const item = itemForKey(event.key);
  if (item !== null) {
    toggleItem(state, item);
    sound.click();
    announce(`${item === 'key' ? 'Brass Key' : 'Copper Wire'} ${heldItem(state) === item ? 'picked up' : 'put back'}.`);
  }
});

function runShot(name) {
  stageShot(name, state);
  let painted = 0;
  function paint() {
    drawScene(ctx, state, ui);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    state.time += dt;
    if (updatePippa(state, dt) && state.pending) {
      const pending = state.pending;
      state.pending = null;
      interact(state, pending.hotspotId, pending.itemId, sound);
      announce(state.dialogue.text);
    }
    drawScene(ctx, state, ui);
  }
  announce('Pippa and the Moon Lantern. Click a hotspot to walk there and use it.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
