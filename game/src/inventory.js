// The inventory strip: two objects, Brass Key and Copper Wire. Either can be
// picked up (click, or keys 1 and 2), carried to a hotspot, and used on it; Esc
// puts the held object back. Using an object never deletes it — the puzzle is
// about using the right thing in the right place, not about losing tools.
import { INVENTORY_SLOTS, ITEMS } from './config.js';

/** The inventory's fresh state: both objects on the strip, none held. */
export function createInventory() {
  return { selected: null, usedKey: false, usedWire: false };
}

/** Pick up an object, or put it back if it is already held. */
export function toggleItem(state, itemId) {
  state.inventory.selected = state.inventory.selected === itemId ? null : itemId;
}

/** Put whatever is held back on the strip. */
export function stowItem(state) {
  state.inventory.selected = null;
}

/** The object currently held, or null. */
export function heldItem(state) {
  return state.inventory.selected;
}

/** The inventory slot (if any) under a canvas point. */
export function slotAt(point) {
  for (let index = 0; index < INVENTORY_SLOTS.length; index += 1) {
    const slot = INVENTORY_SLOTS[index];
    if (point.x >= slot.x && point.x <= slot.x + slot.width && point.y >= slot.y && point.y <= slot.y + slot.height) {
      return ITEMS[index].id;
    }
  }
  return null;
}

/** The item id bound to a number key, or null. */
export function itemForKey(key) {
  const found = ITEMS.find((item) => item.key === key);
  return found ? found.id : null;
}
