// Every picture in the game, drawn with canvas paths: the dusk attic, the round
// window, the brass lantern, Momo the cat, Pippa the repairer, the pulsing
// hotspot markers, the dialogue box, the inventory strip and the win banner.
// No image files, no fonts from the network: only the canvas and system fonts.
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  DIALOGUE_HEIGHT,
  DIALOGUE_Y,
  FLOOR_Y,
  HOTSPOTS,
  INVENTORY_HEIGHT,
  INVENTORY_SLOTS,
  INVENTORY_Y,
  ITEMS,
  PALETTE,
  SCENE_HEIGHT,
} from './config.js';

/** Draw one whole frame: scene, dialogue, inventory, and the win banner on top. */
export function drawScene(ctx, state, ui) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawAttic(ctx, state);
  drawWindow(ctx, state);
  drawShelfAndLantern(ctx, state);
  drawRug(ctx);
  drawMomo(ctx, state);
  drawPippa(ctx, state);
  drawHotspotMarkers(ctx, state, ui);
  drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state, ui);
  if (ui.hoverHotspot) drawTooltip(ctx, ui.hoverHotspot, ui.mouse);
  if (state.won) drawWinBanner(ctx, state);
}

/** The room itself: dusk wall, wooden floor, beams and a cobweb in the corner. */
function drawAttic(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
  wall.addColorStop(0, PALETTE.wallTop);
  wall.addColorStop(1, PALETTE.wallBottom);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_WIDTH, SCENE_HEIGHT);

  // Roof beams leaning in from the top corners.
  ctx.fillStyle = '#2c1f33';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(300, 0);
  ctx.lineTo(0, 130);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(CANVAS_WIDTH, 0);
  ctx.lineTo(CANVAS_WIDTH - 300, 0);
  ctx.lineTo(CANVAS_WIDTH, 130);
  ctx.closePath();
  ctx.fill();

  // Wooden floor planks.
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, FLOOR_Y, CANVAS_WIDTH, SCENE_HEIGHT - FLOOR_Y);
  ctx.strokeStyle = PALETTE.floorDark;
  ctx.lineWidth = 2;
  for (let y = FLOOR_Y + 18; y < SCENE_HEIGHT; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }

  // A cobweb in the top-left corner.
  ctx.strokeStyle = 'rgba(240, 230, 255, 0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(0, 0, 24 + i * 14, 0, Math.PI / 2);
    ctx.stroke();
  }

  // The title, painted on the wall like a sign.
  ctx.fillStyle = 'rgba(242, 227, 198, 0.9)';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('Pippa and the Moon Lantern', 28, 52);
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillStyle = 'rgba(242, 227, 198, 0.65)';
  ctx.fillText('An attic at dusk — light the lantern before the festival.', 28, 76);

  // A potted plant by the right beam.
  drawPlant(ctx, 1200, FLOOR_Y);
}

function drawPlant(ctx, x, floorY) {
  ctx.fillStyle = '#a34d2d';
  ctx.beginPath();
  ctx.moveTo(x - 18, floorY - 34);
  ctx.lineTo(x + 18, floorY - 34);
  ctx.lineTo(x + 12, floorY);
  ctx.lineTo(x - 12, floorY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3f7a3a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (const [dx, dy] of [[-14, -58], [0, -72], [14, -58], [-6, -50], [8, -48]]) {
    ctx.beginPath();
    ctx.moveTo(x, floorY - 34);
    ctx.quadraticCurveTo(x + dx, floorY - 52, x + dx, floorY - 34 + dy);
    ctx.stroke();
  }
}

/** The round window: locked shutter by dusk, night sky and moonbeam once open. */
function drawWindow(ctx, state) {
  const cx = 1050;
  const cy = 212;
  const r = 96;

  if (state.windowOpen) {
    // Night sky, stars and a crescent moon.
    ctx.fillStyle = PALETTE.nightSky;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    for (const [sx, sy, sr] of [[1000, 160, 2], [1030, 260, 1.5], [1090, 150, 2], [1105, 250, 1.5], [1015, 215, 1.5], [1075, 185, 1.2]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    drawMoon(ctx, cx + 28, cy - 30, 30);
    // Moonbeam spilling across the floor.
    ctx.fillStyle = PALETTE.moonbeam;
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy + 60);
    ctx.lineTo(cx + 60, cy + 60);
    ctx.lineTo(cx - 150, FLOOR_Y + 70);
    ctx.lineTo(cx - 330, FLOOR_Y + 70);
    ctx.closePath();
    ctx.fill();
  } else {
    // Locked wooden shutter with a brass keyhole.
    ctx.fillStyle = '#5a3a22';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3d2716';
    ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(cx + i * 34, cy - r + 8);
      ctx.lineTo(cx + i * 34, cy + r - 8);
      ctx.stroke();
    }
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(cx, cy + 18, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 3, cy + 18, 6, 14);
  }

  // Wooden frame and crossbars.
  ctx.strokeStyle = '#4a2f1d';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
}

function drawMoon(ctx, x, y, r) {
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.nightSky;
  ctx.beginPath();
  ctx.arc(x + r * 0.45, y - r * 0.2, r * 0.85, 0, Math.PI * 2);
  ctx.fill();
}

/** The shelf on the left wall and the brass lantern standing on it. */
function drawShelfAndLantern(ctx, state) {
  // Shelf plank and its brackets.
  ctx.fillStyle = PALETTE.shelf;
  ctx.fillRect(140, 356, 220, 14);
  ctx.fillRect(160, 370, 10, 26);
  ctx.fillRect(330, 370, 10, 26);
  // A stack of books on the shelf.
  ctx.fillStyle = '#7a2e3a';
  ctx.fillRect(300, 322, 52, 34);
  ctx.fillStyle = '#2e5a7a';
  ctx.fillRect(306, 292, 46, 30);

  drawLantern(ctx, 238, 250, state);
}

/** The lantern: brass body, glass panels, copper coil once wound, gold glow on win. */
function drawLantern(ctx, x, y, state) {
  if (state.won) {
    const glow = ctx.createRadialGradient(x, y, 10, x, y, 170);
    glow.addColorStop(0, 'rgba(242, 193, 78, 0.55)');
    glow.addColorStop(1, 'rgba(242, 193, 78, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 170, 0, Math.PI * 2);
    ctx.fill();
  }
  // Handle.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y - 52, 26, Math.PI, 0);
  ctx.stroke();
  // Cap and base.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 46);
  ctx.lineTo(x + 26, y - 46);
  ctx.lineTo(x + 18, y - 30);
  ctx.lineTo(x - 18, y - 30);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 30, y + 62, 60, 10);
  // Glass: dark before the win, burning gold after it.
  ctx.fillStyle = state.won ? PALETTE.glass : '#3a3345';
  ctx.beginPath();
  ctx.moveTo(x - 24, y - 28);
  ctx.lineTo(x + 24, y - 28);
  ctx.lineTo(x + 28, y + 60);
  ctx.lineTo(x - 28, y + 60);
  ctx.closePath();
  ctx.fill();
  // Brass ribs.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  for (const dx of [-24, 0, 24]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.8, y - 28);
    ctx.lineTo(x + dx, y + 60);
    ctx.stroke();
  }
  if (state.won) {
    // A flame inside the glass.
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(x, y + 22, 10, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (state.coilWound && !state.won) {
    // Copper winding spiralling around the glass.
    ctx.strokeStyle = '#b87333';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 20; i += 1) {
      const t = i / 20;
      const px = x - 26 + t * 52;
      const py = y - 20 + t * 72 + Math.sin(t * Math.PI * 6) * 5;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
}

/** The round rug Momo sits on. */
function drawRug(ctx) {
  ctx.fillStyle = PALETTE.rug;
  ctx.beginPath();
  ctx.ellipse(646, 596, 190, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.rugTrim;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(646, 596, 168, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(646, 596, 120, 16, 0, 0, Math.PI * 2);
  ctx.stroke();
}

/** Momo: an orange cat sitting on the rug, tail curled, eyes half closed. */
function drawMomo(ctx, state) {
  const x = 646;
  const y = 500;
  const purr = Math.sin(state.time * 2) * 1.5;
  // Tail, curled around her side.
  ctx.strokeStyle = PALETTE.momo;
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 34, y + 46);
  ctx.quadraticCurveTo(x + 78, y + 52, x + 66, y + 8 + purr);
  ctx.stroke();
  // Body.
  ctx.fillStyle = PALETTE.momo;
  ctx.beginPath();
  ctx.ellipse(x, y + 30, 42, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes on the body.
  ctx.strokeStyle = PALETTE.momoStripe;
  ctx.lineWidth = 4;
  for (const sy of [y + 8, y + 24, y + 40]) {
    ctx.beginPath();
    ctx.moveTo(x - 30, sy);
    ctx.quadraticCurveTo(x, sy - 6, x + 30, sy);
    ctx.stroke();
  }
  // Head and ears.
  ctx.fillStyle = PALETTE.momo;
  ctx.beginPath();
  ctx.arc(x, y - 18, 30, 0, Math.PI * 2);
  ctx.fill();
  for (const ex of [-20, 20]) {
    ctx.beginPath();
    ctx.moveTo(x + ex - 10, y - 38);
    ctx.lineTo(x + ex, y - 62);
    ctx.lineTo(x + ex + 10, y - 38);
    ctx.closePath();
    ctx.fill();
  }
  // Closed, content eyes and a small nose.
  ctx.strokeStyle = '#5a2d0c';
  ctx.lineWidth = 2;
  for (const ex of [-11, 11]) {
    ctx.beginPath();
    ctx.arc(x + ex, y - 20, 5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  ctx.fillStyle = '#c65a6e';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 8);
  ctx.lineTo(x + 5, y - 8);
  ctx.lineTo(x, y - 2);
  ctx.closePath();
  ctx.fill();
  // Whiskers.
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.lineWidth = 1;
  for (const side of [-1, 1]) {
    for (const wy of [-14, -8]) {
      ctx.beginPath();
      ctx.moveTo(x + side * 14, y + wy);
      ctx.lineTo(x + side * 34, y + wy - 3);
      ctx.stroke();
    }
  }
}

/** Pippa: round purple hat, teal robe, cream scarf, walking with a small bob. */
function drawPippa(ctx, state) {
  const pippa = state.pippa;
  const bob = pippa.walking ? Math.abs(Math.sin(pippa.bobPhase)) * 4 : 0;
  const x = pippa.x;
  const ground = pippa.y;
  const f = pippa.facing;

  // Boots and robe hem.
  ctx.fillStyle = '#3a2418';
  const stepSwing = pippa.walking ? Math.sin(pippa.bobPhase) * 7 : 0;
  ctx.beginPath();
  ctx.ellipse(x - 8 + stepSwing, ground, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 10 - stepSwing, ground, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Teal robe, wide at the hem.
  ctx.fillStyle = PALETTE.pippaRobe;
  ctx.beginPath();
  ctx.moveTo(x - 14, ground - 96);
  ctx.quadraticCurveTo(x - 30, ground - 40, x - 26, ground - 4);
  ctx.lineTo(x + 26, ground - 4);
  ctx.quadraticCurveTo(x + 30, ground - 40, x + 14, ground - 96);
  ctx.closePath();
  ctx.fill();
  // Robe trim.
  ctx.strokeStyle = PALETTE.pippaScarf;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 26, ground - 10);
  ctx.lineTo(x + 26, ground - 10);
  ctx.stroke();

  // One arm, reaching toward where she faces.
  ctx.strokeStyle = PALETTE.pippaRobe;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + f * 10, ground - 84);
  ctx.lineTo(x + f * 26, ground - 62);
  ctx.stroke();

  // Cream scarf around the neck, with a tail that flutters.
  ctx.fillStyle = PALETTE.pippaScarf;
  ctx.fillRect(x - 16, ground - 104, 32, 10);
  ctx.beginPath();
  ctx.moveTo(x - f * 4, ground - 98);
  ctx.quadraticCurveTo(x - f * 26, ground - 88 + bob, x - f * 20, ground - 66);
  ctx.lineTo(x - f * 10, ground - 70);
  ctx.closePath();
  ctx.fill();

  // Head, hair and round purple hat.
  ctx.fillStyle = PALETTE.pippaSkin;
  ctx.beginPath();
  ctx.arc(x, ground - 118, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.pippaHair;
  ctx.beginPath();
  ctx.arc(x - f * 4, ground - 122, 16, Math.PI * 0.6, Math.PI * 1.5);
  ctx.fill();
  ctx.fillStyle = PALETTE.pippaHat;
  ctx.beginPath();
  ctx.ellipse(x, ground - 132, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, ground - 134, 17, Math.PI, 0);
  ctx.fill();
  // Eyes and a smile.
  ctx.fillStyle = '#241a2e';
  ctx.beginPath();
  ctx.arc(x + f * 6, ground - 120, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#241a2e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x + f * 4, ground - 112, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

/** The pulsing star and ring over each hotspot, plus the keyboard focus ring. */
function drawHotspotMarkers(ctx, state, ui) {
  HOTSPOTS.forEach((hotspot, index) => {
    const pulse = 0.55 + 0.45 * Math.sin(state.time * 3 + index * 1.7);
    const isHovered = ui.hoverHotspot === hotspot.id;
    const isFocused = ui.focusIndex === index;
    ctx.save();
    ctx.globalAlpha = isHovered ? 1 : 0.65 + 0.35 * pulse;
    // Dashed ring around the hotspot.
    ctx.strokeStyle = PALETTE.marker;
    ctx.lineWidth = isFocused ? 4 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(
      hotspot.rect.x + hotspot.rect.width / 2,
      hotspot.rect.y + hotspot.rect.height / 2,
      hotspot.rect.width / 2 + 8,
      hotspot.rect.height / 2 + 8,
      0,
      0,
      Math.PI * 2,
    );
    ctx.stroke();
    ctx.setLineDash([]);
    // A four-point star above the hotspot.
    drawStar(ctx, hotspot.marker.x, hotspot.marker.y - 52, 13 + pulse * 3, PALETTE.marker);
    // The hotspot's name, small, under the star.
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255, 217, 77, 0.95)';
    ctx.fillText(hotspot.name, hotspot.marker.x, hotspot.marker.y - 72);
    ctx.restore();
  });
}

function drawStar(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.38;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/** The dialogue box: speaker name in gold, one wrapped line of story. */
function drawDialogueBox(ctx, state) {
  ctx.fillStyle = PALETTE.dialogueBg;
  roundRect(ctx, 16, DIALOGUE_Y, CANVAS_WIDTH - 32, DIALOGUE_HEIGHT, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.dialogueBorder;
  ctx.lineWidth = 2;
  roundRect(ctx, 16, DIALOGUE_Y, CANVAS_WIDTH - 32, DIALOGUE_HEIGHT, 12);
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.brassBright;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(state.dialogue.speaker, 36, DIALOGUE_Y + 30);
  ctx.fillStyle = '#f2e9d8';
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, state.dialogue.text, CANVAS_WIDTH - 72);
  lines.slice(0, 2).forEach((line, index) => {
    ctx.fillText(line, 36, DIALOGUE_Y + 56 + index * 20);
  });
}

/** The inventory strip: two object slots, a held object glows, plus the keys. */
function drawInventoryStrip(ctx, state, ui) {
  ctx.fillStyle = PALETTE.panelBg;
  ctx.fillRect(0, INVENTORY_Y, CANVAS_WIDTH, INVENTORY_HEIGHT);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(0, INVENTORY_Y, CANVAS_WIDTH, 2);

  INVENTORY_SLOTS.forEach((slot, index) => {
    const item = ITEMS[index];
    const selected = state.inventory.selected === item.id;
    ctx.fillStyle = selected ? '#4a3560' : '#241a2e';
    roundRect(ctx, slot.x, slot.y, slot.width, slot.height, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.brassBright : '#6b5585';
    ctx.lineWidth = selected ? 3 : 1.5;
    roundRect(ctx, slot.x, slot.y, slot.width, slot.height, 8);
    ctx.stroke();
    if (item.id === 'key') drawKeyIcon(ctx, slot.x + 34, slot.y + 28, state.inventory.usedKey);
    else drawWireIcon(ctx, slot.x + 34, slot.y + 28, state.inventory.usedWire);
    ctx.fillStyle = '#f2e9d8';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${item.key}. ${item.name}`, slot.x + 62, slot.y + 25);
    ctx.fillStyle = '#b8a8cc';
    ctx.font = '12px Georgia, serif';
    const note = item.id === 'key' ? 'opens the window' : 'winds the lantern';
    ctx.fillText(selected ? 'Held — click a hotspot' : note, slot.x + 62, slot.y + 43);
  });

  ctx.fillStyle = '#b8a8cc';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Tab focus · Enter use · Esc stow · M mute', CANVAS_WIDTH - 24, INVENTORY_Y + 34);
  if (ui.muted) {
    ctx.fillStyle = PALETTE.brassBright;
    ctx.fillText('Muted', CANVAS_WIDTH - 24, INVENTORY_Y + 52);
  }
}

function drawKeyIcon(ctx, x, y, used) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.5);
  ctx.strokeStyle = used ? '#8a7a5a' : PALETTE.brassBright;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-10, 0, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-2, 0);
  ctx.lineTo(18, 0);
  ctx.moveTo(12, 0);
  ctx.lineTo(12, 8);
  ctx.moveTo(18, 0);
  ctx.lineTo(18, 8);
  ctx.stroke();
  ctx.restore();
  if (used) drawCheck(ctx, x + 14, y - 12);
}

function drawWireIcon(ctx, x, y, used) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = used ? '#8a6a4a' : '#d08a4a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let i = 0; i <= 16; i += 1) {
    const t = i / 16;
    const px = -16 + t * 32;
    const py = Math.sin(t * Math.PI * 3) * 7;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
  if (used) drawCheck(ctx, x + 14, y - 12);
}

function drawCheck(ctx, x, y) {
  ctx.strokeStyle = '#7ac74f';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 5, y);
  ctx.lineTo(x - 1, y + 5);
  ctx.lineTo(x + 6, y - 5);
  ctx.stroke();
}

/** The small name tag that follows the cursor over a hotspot. */
function drawTooltip(ctx, hotspotId, mouse) {
  const hotspot = HOTSPOTS.find((entry) => entry.id === hotspotId);
  if (!hotspot || !mouse) return;
  const label = hotspot.name;
  ctx.font = 'bold 14px Georgia, serif';
  const width = ctx.measureText(label).width + 20;
  const x = Math.min(mouse.x + 14, CANVAS_WIDTH - width - 8);
  const y = Math.max(mouse.y - 34, 8);
  ctx.fillStyle = 'rgba(36, 26, 46, 0.95)';
  roundRect(ctx, x, y, width, 26, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.marker;
  ctx.lineWidth = 1;
  roundRect(ctx, x, y, width, 26, 6);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 10, y + 18);
}

/** The gold win banner over the lit scene. */
function drawWinBanner(ctx, state) {
  ctx.fillStyle = 'rgba(20, 12, 30, 0.55)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, SCENE_HEIGHT);
  const w = 640;
  const h = 190;
  const x = (CANVAS_WIDTH - w) / 2;
  const y = 190;
  ctx.fillStyle = '#2e2138';
  roundRect(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassBright;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 16);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.brassBright;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('The Moon Lantern shines again!', CANVAS_WIDTH / 2, y + 62);
  ctx.fillStyle = '#f2e9d8';
  ctx.font = '18px Georgia, serif';
  ctx.fillText('Pippa lit the lantern — the festival is saved.', CANVAS_WIDTH / 2, y + 104);
  ctx.fillStyle = '#b8a8cc';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('Click or press R to play again', CANVAS_WIDTH / 2, y + 142);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

/** Split text into lines that fit `maxWidth`, word by word. */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(trial).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}
