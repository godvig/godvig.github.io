// Where the place names go on the map. A name belongs to the right of its symbol. If it would land on another name,
// on the symbol of another named place or outside the map, it goes to the left instead. If there is no room there
// either, it is left out until the visitor zooms in.

const HALF_LINE = 7.5; // half the height of a name, before scaling
const OUTLINE = 2; // the dark edge around the letters

const boxOf = (n, side, scale) => {
  const from = n.gap - OUTLINE, to = n.gap + n.width + OUTLINE;
  const [x0, x1] = side === 'right' ? [from, to] : [-to, -from];
  return { x0: n.x + x0 * scale, x1: n.x + x1 * scale, y0: n.y - HALF_LINE * scale, y1: n.y + HALF_LINE * scale };
};
const overlap = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
const near = (v, low, high) => Math.min(high, Math.max(low, v));

/**
 * @param {{ id: string, x: number, y: number, r: number, gap: number, width: number, first?: 'left' | 'right', always?: boolean }[]} names
 *   The most important first. x, y: the middle of the symbol, r: its radius, gap: from the middle to the name,
 *   width: of the name. `first` is the side to try first. An `always` name is shown even where there is no room.
 * @param {number} scale How much symbols and names are enlarged on this screen.
 * @param {number} mapWidth
 * @returns {Map<string, 'left' | 'right'>} The side of every name that is shown.
 */
export function placeNames(names, scale, mapWidth) {
  const sides = new Map();
  const taken = [];
  const free = (box, n) =>
    box.x0 >= 0 && box.x1 <= mapWidth
    && !taken.some(b => overlap(box, b))
    && !names.some(o => o !== n && Math.hypot(o.x - near(o.x, box.x0, box.x1), o.y - near(o.y, box.y0, box.y1)) < o.r * scale);
  for (const n of names) {
    const order = n.first === 'left' ? ['left', 'right'] : ['right', 'left'];
    const side = order.find(s => free(boxOf(n, s, scale), n)) || (n.always && order[0]);
    if (!side) continue;
    sides.set(n.id, side);
    taken.push(boxOf(n, side, scale));
  }
  return sides;
}
