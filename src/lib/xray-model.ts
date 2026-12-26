// Closed solids. Each vertex carries its density, its travel when pressed and the group it lights up with.

export const GROUPS = ['cap', 'ring', 'spring', 'contact', 'wire'] as const;
export type Group = (typeof GROUPS)[number];

export const TRAVEL = 0.27;
type Vec = [number, number, number];
export type Pair = [number, number];

interface Solid {
  density: number;
  group?: Group;
  /** Share of the travel, from 0 (fixed) to 1 (moves with the cap), by height. */
  moves?: (y: number) => number;
}

export const STRIDE = 6;
const TAU = Math.PI * 2;
const vertices: number[] = [];

function add(points: Vec[], triangles: number[], { density, group, moves }: Solid) {
  let volume = 0;
  for (let i = 0; i < triangles.length; i += 3) {
    const [a, b, c] = [points[triangles[i]!]!, points[triangles[i + 1]!]!, points[triangles[i + 2]!]!];
    volume += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  }
  const outward = volume > 0;
  const id = group ? GROUPS.indexOf(group) : -1;
  for (let i = 0; i < triangles.length; i += 3) {
    for (const k of outward ? [0, 1, 2] : [0, 2, 1]) {
      const p = points[triangles[i + k]!]!;
      vertices.push(p[0], p[1], p[2], density, moves ? moves(p[1]) : 0, id);
    }
  }
}

/** Joins rings of points into a skin. */
function skin(rings: Vec[][], solid: Solid, closed: boolean) {
  const size = rings[0]!.length;
  const triangles: number[] = [];
  const last = closed ? rings.length : rings.length - 1;
  for (let i = 0; i < last; i++) {
    for (let j = 0; j < size; j++) {
      const a = i * size + j;
      const b = i * size + ((j + 1) % size);
      const c = ((i + 1) % rings.length) * size + j;
      const d = ((i + 1) % rings.length) * size + ((j + 1) % size);
      triangles.push(a, b, c, b, d, c);
    }
  }
  const points = rings.flat();
  if (!closed) {
    for (const [ring, flip] of [[0, false], [rings.length - 1, true]] as const) {
      for (let j = 1; j < size - 1; j++) {
        const [a, b, c] = [ring * size, ring * size + j, ring * size + j + 1];
        triangles.push(...(flip ? [a, b, c] : [a, c, b]));
      }
    }
  }
  add(points, triangles, solid);
}

/** Spins a closed outline of [radius, height] around the button's axis. */
function lathe(outline: Pair[], solid: Solid, at: Pair = [0, 0], sides = 96) {
  const rings = Array.from({ length: sides }, (_, i): Vec[] => {
    const angle = (i / sides) * TAU;
    return outline.map(([r, y]) => [at[0] + Math.cos(angle) * r, y, at[1] + Math.sin(angle) * r]);
  });
  skin(rings, solid, true);
}

function tube(path: Vec[], radius: number | ((t: number) => number), solid: Solid, sides = 12) {
  let side: Vec = [0, 0, 1];
  const rings = path.map((p, i): Vec[] => {
    const next = path[Math.min(i + 1, path.length - 1)]!;
    const before = path[Math.max(i - 1, 0)]!;
    const dir = unit([next[0] - before[0], next[1] - before[1], next[2] - before[2]]);
    const lean = side[0] * dir[0] + side[1] * dir[1] + side[2] * dir[2];
    side = unit([side[0] - dir[0] * lean, side[1] - dir[1] * lean, side[2] - dir[2] * lean]);
    const up = cross(dir, side);
    const r = typeof radius === 'number' ? radius : radius(i / (path.length - 1));
    return Array.from({ length: sides }, (_, j): Vec => {
      const c = Math.cos((j / sides) * TAU) * r;
      const s = Math.sin((j / sides) * TAU) * r;
      return [p[0] + side[0] * c + up[0] * s, p[1] + side[1] * c + up[1] * s, p[2] + side[2] * c + up[2] * s];
    });
  });
  skin(rings, solid, false);
}

/** Pushes a flat convex outline of [x, y] from one depth to another. */
function slab(outline: Pair[], from: number, to: number, solid: Solid) {
  skin([outline.map(([x, y]): Vec => [x, y, from]), outline.map(([x, y]): Vec => [x, y, to])], solid, false);
}

function box(x0: number, x1: number, y0: number, y1: number, depth: number, solid: Solid, corner = 0.02) {
  const outline: Pair[] = [];
  const turns: [number, number, number][] = [[x1 - corner, y1 - corner, 0], [x0 + corner, y1 - corner, 1], [x0 + corner, y0 + corner, 2], [x1 - corner, y0 + corner, 3]];
  for (const [cx, cy, quarter] of turns) {
    for (let i = 0; i <= 5; i++) {
      const angle = (quarter + i / 5) * (TAU / 4);
      outline.push([cx + Math.cos(angle) * corner, cy + Math.sin(angle) * corner]);
    }
  }
  slab(outline, -depth, depth, solid);
}

/** A pin or a hole that runs from front to back. */
function pin(x: number, y: number, radius: number, depth: number, solid: Solid, sides = 32) {
  const outline = Array.from({ length: sides }, (_, i): Pair => [x + Math.cos((i / sides) * TAU) * radius, y + Math.sin((i / sides) * TAU) * radius]);
  slab(outline, -depth, depth, solid);
}

function coil(radius: (t: number) => number, wire: number, y0: number, y1: number, turns: number, solid: Solid, at: Pair = [0, 0]) {
  const steps = Math.round(turns * 44);
  // The end turns lie almost flat, as in a ground spring.
  const flat = 0.9 / turns;
  const rise = (t: number) => {
    const slow = 0.18;
    const ease = (u: number) => (u < flat ? u * slow : flat * slow + (u - flat));
    const top = ease(1 - flat) + flat * slow;
    return (t > 1 - flat ? ease(1 - flat) + (t - 1 + flat) * slow : ease(t)) / top;
  };
  const path = Array.from({ length: steps + 1 }, (_, i): Vec => {
    const t = i / steps;
    const angle = t * turns * TAU;
    return [at[0] + Math.cos(angle) * radius(t), y0 + (y1 - y0) * rise(t), at[1] + Math.sin(angle) * radius(t)];
  });
  tube(path, wire, solid, 10);
}

const threads = (radius: number, depth: number, y0: number, y1: number, pitch: number): Pair[] => {
  const count = Math.round((y1 - y0) / pitch);
  return Array.from({ length: count * 2 + 1 }, (_, i) => [radius - (i % 2 ? depth : 0), y0 + ((y1 - y0) * i) / (count * 2)]);
};

const curve = (points: Vec[], steps: number): Vec[] => {
  const path: Vec[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [points[Math.max(i - 1, 0)]!, points[i]!, points[i + 1]!, points[Math.min(i + 2, points.length - 1)]!];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      path.push([0, 1, 2].map((k) => 0.5 * (2 * b[k]! + (c[k]! - a[k]!) * t + (2 * a[k]! - 5 * b[k]! + 4 * c[k]! - d[k]!) * t * t + (3 * b[k]! - a[k]! - 3 * c[k]! + d[k]!) * t ** 3)) as Vec);
    }
  }
  path.push(points[points.length - 1]!);
  return path;
};

export function smooth(from: number, to: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

function bezier(a: Vec, b: Vec, c: Vec, d: Vec, steps: number): Vec[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = 1 - t;
    return [0, 1, 2].map((k) => u ** 3 * a[k]! + 3 * u * u * t * b[k]! + 3 * u * t * t * c[k]! + t ** 3 * d[k]!) as Vec;
  });
}

function unit([x, y, z]: Vec): Vec {
  const size = Math.hypot(x, y, z) || 1;
  return [x / size, y / size, z / size];
}
function cross(a: Vec, b: Vec): Vec {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

const whole = () => 1;
const between = (y0: number, y1: number) => (y: number) => Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));

export function buildButton(): Float32Array {
  vertices.length = 0;

  // Cap, with a seat for the spring.
  const cap: Solid = { density: 1.5, group: 'cap', moves: whole };
  const dome: Pair[] = Array.from({ length: 13 }, (_, i) => {
    const r = (i / 12) * 1.04;
    return [r, 1.95 - 0.13 * (r / 1.04) ** 2];
  });
  const lip: Pair[] = Array.from({ length: 7 }, (_, i) => {
    const angle = (1 - i / 6) * (TAU / 4);
    return [1.04 + Math.cos(angle) * 0.17, 1.65 + Math.sin(angle) * 0.17];
  });
  lathe([...dome, ...lip.slice(1), [1.23, 1.3], [1.2, 1.26], [1.13, 1.26], [1.1, 1.3], [1.09, 1.6], [1.0, 1.7], [0.7, 1.75], [0, 1.78]], cap, [0, 0], 128);
  lathe([[0.56, 1.42], [0.62, 1.42], [0.62, 1.77], [0.56, 1.77]], cap);
  lathe([[0.3, 1.5], [0.35, 1.5], [0.35, 1.785], [0.3, 1.785]], cap);

  // Stem and its steel core.
  lathe([[0, 1.8], [0.2, 1.8], [0.2, 0.72], [0.17, 0.69], [0.17, 0.61], [0.2, 0.58], [0.2, -0.3], [0.27, -0.34], [0.27, -0.44], [0.2, -0.48], [0.2, -0.86], [0.13, -0.95], [0, -0.95]], { density: 1.1, moves: whole }, [0, 0], 64);
  lathe([[0, 1.62], [0.05, 1.58], [0.05, -1.42], [0.03, -1.46], [0, -1.46]], { density: 7, moves: whole }, [0, 0], 32);

  // Main spring, compressed between the barrel floor and the cap.
  coil(() => 0.46, 0.043, -0.7, 1.7, 8.5, { density: 7, group: 'spring', moves: between(-0.7, 1.7) });

  // Ring and threaded barrel.
  lathe([
    ...threads(0.99, 0.05, -0.86, 0.98, 0.092),
    [1.38, 1.0], [1.47, 1.04], [1.5, 1.1], [1.47, 1.17], [1.38, 1.21], [1.3, 1.2], [1.27, 1.12], [0.86, 1.08], [0.83, 1.02], [0.83, -0.7], [0.3, -0.76], [0.3, -0.86],
  ], { density: 1.15, group: 'ring' }, [0, 0], 128);
  lathe([[0.3, -0.72], [0.36, -0.72], [0.36, 0.05], [0.3, 0.05]], { density: 1.1 }, [0, 0], 64);
  const gasket: Pair[] = Array.from({ length: 12 }, (_, i) => [1.2 + Math.cos((i / 12) * TAU) * 0.07, 0.935 + Math.sin((i / 12) * TAU) * 0.04]);
  lathe(gasket, { density: 2.4, group: 'ring' });

  // Panel it is mounted on.
  box(-2.3, 2.3, 0.79, 0.885, 1.4, { density: 0.42 }, 0.03);
  lathe([[0, 0.79], [1.0, 0.79], [1.0, 0.885], [0, 0.885]], { density: -0.42 }, [0, 0], 64);

  // Washer and hexagonal nut.
  lathe([[1.0, 0.72], [1.4, 0.72], [1.4, 0.775], [1.0, 0.775]], { density: 1.6 });
  const nut = 96;
  const hex = (angle: number) => 1.24 / Math.cos(((angle + 0.35) % (TAU / 6)) - TAU / 12);
  skin(Array.from({ length: nut }, (_, i): Vec[] => {
    const angle = (i / nut) * TAU;
    return ([[0.98, 0.4], [hex(angle), 0.4], [hex(angle), 0.7], [0.98, 0.7]] as Pair[]).map(([r, y]) => [Math.cos(angle) * r, y, Math.sin(angle) * r]);
  }), { density: 1.5 }, true);

  // Contact block.
  box(-1.06, 1.06, -2.16, -0.88, 0.78, { density: 0.75 }, 0.09);
  box(-0.98, 0.98, -2.07, -0.97, 0.7, { density: -0.75 }, 0.05);
  for (const side of [-1, 1]) {
    pin(side * 0.86, -1.07, 0.085, 0.84, { density: 1.5 });
    pin(side * 0.86, -1.07, 0.035, 0.84, { density: 1.6 });
    pin(side * 0.86, -1.97, 0.085, 0.84, { density: 1.5 });
    pin(side * 0.86, -1.97, 0.035, 0.84, { density: 1.6 });
  }

  // The bridge travels with the stem and closes the gap to the fixed contacts.
  const contact: Solid = { density: 6, group: 'contact' };
  box(-0.68, 0.68, -1.4, -1.355, 0.13, { ...contact, moves: whole });
  for (const side of [-1, 1]) {
    lathe([[0, -1.45], [0.1, -1.45], [0.12, -1.42], [0.12, -1.4], [0, -1.4]], { ...contact, density: 8, moves: whole }, [side * 0.54, 0], 32);
    lathe([[0, -1.72], [0.12, -1.72], [0.12, -1.75], [0.1, -1.77], [0, -1.77]], { ...contact, density: 8 }, [side * 0.54, 0], 32);
    box(side * 0.6 - 0.19, side * 0.6 + 0.19, -1.815, -1.77, 0.13, contact);
    // Terminal blade, with its hole.
    box(side * 0.68 - 0.11, side * 0.68 + 0.11, -2.55, -1.815, 0.05, { density: 6, group: 'contact' }, 0.03);
    pin(side * 0.68, -2.32, 0.045, 0.05, { density: -6, group: 'contact' }, 24);
  }
  coil((t) => 0.24 - 0.12 * t, 0.024, -2.04, -1.47, 5.5, { density: 7, moves: between(-2.04, -1.47) });

  wire(1, [0.66, -2.9, 0.05], bezier([0.66, -2.9, 0.05], [0.5, -3.2, 0.12], [0.1, -3.25, 0.14], [0.1, -5.4, 0.1], 60));
  wire(-1, [-0.66, -2.9, 0.05], bezier([-0.66, -2.9, 0.05], [-0.5, -3.2, 0.0], [-0.12, -3.25, 0.0], [-0.12, -5.4, 0.1], 60));
  return new Float32Array(vertices);
}

/** Soft sleeve and copper strands, crimped to the blade. */
function wire(side: number, bend: Vec, onwards: Vec[]) {
  const path = [...curve([[side * 0.68, -2.5, 0], [side * 0.68, -2.72, 0.02], bend], 22), ...onwards.slice(1)];
  box(side * 0.68 - 0.1, side * 0.68 + 0.1, -2.74, -2.47, 0.1, { density: 2.6, group: 'wire' }, 0.04);
  tube(path.slice(18), 0.1, { density: 1.15, group: 'wire' }, 28);
  for (let strand = 0; strand < 3; strand++) {
    const twisted = path.slice(10).map(([x, y, z], i): Vec => {
      const angle = i * 0.42 + (strand / 3) * TAU;
      return [x + Math.cos(angle) * 0.03, y + Math.sin(angle) * 0.02, z + Math.sin(angle) * 0.03];
    });
    tube(twisted, 0.023, { density: 7, group: 'wire' }, 8);
  }
}

/** Height of the picture, and how far down it the middle of the panel sits, in model units. */
export const HEIGHT = 5.7;
export const TOP = 2.05;
/** How far the piece tips towards the viewer at rest. */
export const TILT = 0.19;
/** Where each label points, in model units. */
export const ANCHORS: Record<Group, Pair> = {
  cap: [1.19, 1.6],
  ring: [-1.36, 1.2],
  spring: [0.5, 0.06],
  contact: [-0.66, -1.62],
  wire: [-0.62, -3.2],
};

/** Lowest edge of each part, with no gaps between them. */
export const BANDS: [Group, number][] = [['cap', 1.24], ['ring', 0.42], ['spring', -0.86], ['contact', -2.55], ['wire', -9]];
