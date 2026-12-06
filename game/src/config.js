// Shared constants for "Pippa and the Moon Lantern": canvas size, layout, hotspot
// geometry, palette and the walk-to points Pippa heads for before she interacts.
export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 800;

// The scene fills the top of the canvas; the dialogue box and the inventory strip
// sit below it, so every screenshot shows all three at once.
export const SCENE_HEIGHT = 640;
export const DIALOGUE_Y = 648;
export const DIALOGUE_HEIGHT = 80;
export const INVENTORY_Y = 736;
export const INVENTORY_HEIGHT = 56;

export const FLOOR_Y = 560;

export const PALETTE = {
  wallTop: '#3a2b4d',
  wallBottom: '#7a4a52',
  floor: '#6b4429',
  floorDark: '#54341f',
  rug: '#8e2f3c',
  rugTrim: '#d9a441',
  shelf: '#4a2f1d',
  brass: '#c9962e',
  brassBright: '#f2c14e',
  glass: '#f7e8b0',
  nightSky: '#1b2340',
  moon: '#f7e8b0',
  moonbeam: 'rgba(247, 232, 176, 0.28)',
  pippaHat: '#7b5ea7',
  pippaRobe: '#2e7f7a',
  pippaScarf: '#f2e3c6',
  pippaSkin: '#f2c9a0',
  pippaHair: '#5a3a28',
  momo: '#e8862e',
  momoStripe: '#b85c14',
  marker: '#ffd94d',
  dialogueBg: '#241a2e',
  dialogueBorder: '#8a6fb0',
  panelBg: '#2e2138',
};

// One entry per hotspot: where it is drawn, where Pippa stands to use it, and the
// label the tooltip and the keyboard focus ring show.
export const HOTSPOTS = [
  {
    id: 'lantern',
    name: 'Brass Lantern',
    rect: { x: 168, y: 196, width: 140, height: 160 },
    marker: { x: 238, y: 250 },
    walkTo: { x: 340, y: FLOOR_Y },
  },
  {
    id: 'momo',
    name: 'Momo the Cat',
    rect: { x: 566, y: 428, width: 160, height: 140 },
    marker: { x: 646, y: 470 },
    walkTo: { x: 500, y: FLOOR_Y },
  },
  {
    id: 'window',
    name: 'Round Window',
    rect: { x: 948, y: 118, width: 204, height: 224 },
    marker: { x: 1050, y: 212 },
    walkTo: { x: 890, y: FLOOR_Y },
  },
];

// The two inventory objects. The strip shows them in this order; keys 1 and 2 pick them.
export const ITEMS = [
  { id: 'key', name: 'Brass Key', key: '1' },
  { id: 'wire', name: 'Copper Wire', key: '2' },
];

export const INVENTORY_SLOTS = [
  { x: 24, y: INVENTORY_Y, width: 190, height: INVENTORY_HEIGHT },
  { x: 224, y: INVENTORY_Y, width: 190, height: INVENTORY_HEIGHT },
];

export const WALK_SPEED = 280;
export const ARRIVE_DISTANCE = 12;
