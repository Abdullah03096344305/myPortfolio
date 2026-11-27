/**
 * Voxel layout of "a tiny developer holding a laptop", in build order.
 * Pure data so the 3D scene and the SVG poster share it. Axes: +x right, +y up, +z toward the viewer.
 */

export type VoxelKind = "body" | "screen";

export interface Voxel {
  x: number;
  y: number;
  z: number;
  kind: VoxelKind;
  color: string;
  /** > 0 for glowing pixels (code on the screen, lenses). */
  lit: number;
  /** Part of the laptop lid, leaned back around the hinge. */
  tilted: boolean;
}

/** Where the laptop sits in the grid (centre-x of its base, base-layer y, hinge z). */
export const LAPTOP = { x: 10, y: 11, z: 0 };

const C = {
  skin: "#e6b690",
  hair: "#2e2e42",
  hood: "#6a54e6",
  hoodDark: "#4a3cb8",
  string: "#e6e6f2",
  jeans: "#2b3350",
  shoe: "#ececf4",
  sole: "#1a1a24",
  frame: "#1f1f2b",
  lens: "#a8ecff",
  mouth: "#a8574a",
  phones: "#22d3ee",
  base: "#3b3b49",
  trackpad: "#54546e",
  key: "#6c6c86",
  lid: "#30303c",
  bezel: "#1a1a23",
  off: "#0b0d1c",
};

const CODE_COLORS: Record<string, string> = { v: "#8b6cff", c: "#22d3ee", p: "#f472b6", w: "#c9cde3" };
/** Display rows top → bottom, 7 columns (local x = -3…3). */
const CODE = ["vvv.cc.", ".cc.vvv", "ww.ppp.", ".cccc..", "vv.w..."];

interface Opts {
  kind?: VoxelKind;
  lit?: number;
  tilted?: boolean;
}

function buildLayout(): Voxel[] {
  const map = new Map<string, Voxel>();
  const key = (x: number, y: number, z: number) => `${x},${y},${z}`;
  const put = (x: number, y: number, z: number, color: string, o: Opts = {}) => {
    const k = key(x, y, z);
    map.delete(k); // later writes are built later
    map.set(k, { x, y, z, color, kind: o.kind ?? "body", lit: o.lit ?? 0, tilted: o.tilted ?? false });
  };
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, color: string, o?: Opts) => {
    for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) put(x, y, z, color, o);
  };

  // ── developer, feet first ──
  for (const [a, b] of [[-3, -1], [1, 3]] as const) {
    box(a, b, 0, 0, 1, 4, C.sole); // soles
    box(a, b, 1, 1, 1, 4, C.shoe); // shoes
    box(a, b, 2, 5, 1, 3, C.jeans); // legs
  }
  box(-3, 3, 6, 11, 0, 4, C.hood); // hoodie torso
  box(-2, 2, 6, 7, 4, 4, C.hoodDark); // pocket
  for (const x of [-1, 1]) box(x, x, 9, 10, 4, 4, C.string); // hood strings
  // hanging arm (viewer's left) + hand
  box(-5, -4, 8, 11, 2, 3, C.hood);
  box(-5, -4, 6, 7, 2, 3, C.skin);
  // raised arm, out to the side, hand under the laptop
  box(4, 5, 11, 11, 2, 3, C.hood);
  box(4, 8, 9, 10, 2, 3, C.hood);
  box(9, 11, 9, 10, 2, 3, C.skin);
  // head
  box(-3, 3, 12, 18, -1, 5, C.skin);
  box(-3, 3, 18, 18, -1, 5, C.hair); // hair top
  box(-3, 3, 12, 18, -1, 1, C.hair); // hair back
  box(-3, 3, 17, 17, 4, 5, C.hair); // fringe
  for (const x of [-3, 3]) box(x, x, 14, 16, 1, 3, C.hair); // sideburns
  // headphones
  for (const x of [-4, 4]) box(x, x, 14, 16, 1, 3, C.phones);
  for (const x of [-4, 4]) box(x, x, 17, 18, 2, 2, C.phones);
  box(-3, 3, 19, 19, 2, 2, C.phones);
  // glasses + glowing lenses + smile
  for (const x of [-3, -1, 0, 1, 3]) put(x, 15, 5, C.frame);
  for (const ex of [-2, 2]) put(ex, 15, 5, C.lens, { kind: "screen", lit: 1 });
  for (const x of [-2, 2]) put(x, 13, 5, C.mouth); // smile corners
  for (const x of [-1, 0, 1]) put(x, 12, 5, C.mouth);

  // ── laptop, held out on his hand ──
  const L = LAPTOP;
  const lp = (lx: number, ly: number, lz: number, color: string, o?: Opts) => put(L.x + lx, L.y + ly, L.z + lz, color, o);
  for (let z = 0; z <= 5; z++)
    for (let x = -4; x <= 4; x++) {
      const pad = z === 5 && x >= -1 && x <= 1;
      lp(x, 0, z, pad ? C.trackpad : C.base);
    }
  for (const x of [-3, -1, 1, 3]) lp(x, 1, 2, C.key);
  for (const x of [-2, -1, 0, 1, 2]) lp(x, 1, 4, C.key);
  for (let y = 1; y <= 7; y++) for (let x = -4; x <= 4; x++) lp(x, y, -1, C.lid, { tilted: true });
  const isDisplay = (x: number, y: number) => x >= -3 && x <= 3 && y >= 2 && y <= 6;
  for (let y = 1; y <= 7; y++) for (let x = -4; x <= 4; x++) if (!isDisplay(x, y)) lp(x, y, 0, C.bezel, { tilted: true });
  for (let y = 2; y <= 6; y++) {
    const row = CODE[6 - y];
    for (let x = -3; x <= 3; x++) {
      const col = CODE_COLORS[row[x + 3]];
      lp(x, y, 0, col ?? C.off, { kind: "screen", lit: col ? 1 : 0, tilted: true });
    }
  }

  // drop fully enclosed voxels — they're never seen
  const all = [...map.values()];
  return all.filter(
    (v) =>
      !(
        map.has(key(v.x + 1, v.y, v.z)) &&
        map.has(key(v.x - 1, v.y, v.z)) &&
        map.has(key(v.x, v.y + 1, v.z)) &&
        map.has(key(v.x, v.y - 1, v.z)) &&
        map.has(key(v.x, v.y, v.z + 1)) &&
        map.has(key(v.x, v.y, v.z - 1))
      ),
  );
}

export const LAYOUT: Voxel[] = buildLayout();

export const BOUNDS = LAYOUT.reduce(
  (b, v) => ({
    minX: Math.min(b.minX, v.x),
    maxX: Math.max(b.maxX, v.x),
    minY: Math.min(b.minY, v.y),
    maxY: Math.max(b.maxY, v.y),
    minZ: Math.min(b.minZ, v.z),
    maxZ: Math.max(b.maxZ, v.z),
  }),
  { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, minZ: Infinity, maxZ: -Infinity },
);
