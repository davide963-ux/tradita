// Albanian folk-art motifs drawn as inline SVG (no image requests, scale to any size).
// Colors come from CSS custom properties so the palette lives in globals.css.

import type { ReactNode, SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

/* ------------------------------------------------------------------ */
/* Double-headed eagle in stepped "kilim" style, as woven in old rugs.  */
/* Defined as the left half incl. the centre column, mirrored at build. */
/* ------------------------------------------------------------------ */
const EAGLE_LEFT = [
  "........##..",
  ".......###..",
  "......####..",
  "........##..",
  "#........##.",
  "##.......###",
  "###.....####",
  "####...#####",
  ".#####.#####",
  "..##########",
  "...#########",
  "....##..####",
  "......#.####",
  "........####",
  ".........###",
  "........#.##",
  ".......##..#",
];

const EAGLE_ROWS = EAGLE_LEFT.map(
  (half) => half + half.slice(0, -1).split("").reverse().join(""),
);
const EAGLE_W = EAGLE_ROWS[0].length;
const EAGLE_H = EAGLE_ROWS.length;

// Precompute cells once at module load; rendering is then a plain map.
const EAGLE_CELLS = EAGLE_ROWS.flatMap((row, y) =>
  row.split("").flatMap((c, x) => (c === "#" ? [{ x, y }] : [])),
);

export function KilimEagle({ fill = "currentColor", ...props }: Props & { fill?: string }) {
  return (
    <svg
      viewBox={`0 0 ${EAGLE_W} ${EAGLE_H}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {EAGLE_CELLS.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Large medallion: stepped lozenges with the eagle in the centre.     */
/* ------------------------------------------------------------------ */
function stepped(cx: number, cy: number, r: number, step: number): string {
  // Builds a stepped (pixelated) diamond outline, the defining kilim shape.
  const pts: string[] = [];
  const n = Math.round(r / step);
  for (let i = 0; i < n; i++) pts.push(`${cx + i * step},${cy - r + i * step}`, `${cx + (i + 1) * step},${cy - r + i * step}`);
  for (let i = 0; i < n; i++) pts.push(`${cx + r - i * step},${cy + i * step}`, `${cx + r - i * step},${cy + (i + 1) * step}`);
  for (let i = 0; i < n; i++) pts.push(`${cx - i * step},${cy + r - i * step}`, `${cx - (i + 1) * step},${cy + r - i * step}`);
  for (let i = 0; i < n; i++) pts.push(`${cx - r + i * step},${cy - i * step}`, `${cx - r + i * step},${cy - (i + 1) * step}`);
  return pts.join(" ");
}

export function KilimMedallion(props: Props) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" {...props}>
      <rect width="400" height="400" fill="var(--c-red)" />
      {/* corner triangles */}
      {[
        "0,0 90,0 0,90",
        "400,0 310,0 400,90",
        "0,400 90,400 0,310",
        "400,400 310,400 400,310",
      ].map((p) => (
        <polygon key={p} points={p} fill="var(--c-black)" />
      ))}
      {[
        "0,0 50,0 0,50",
        "400,0 350,0 400,50",
        "0,400 50,400 0,350",
        "400,400 350,400 400,350",
      ].map((p) => (
        <polygon key={p} points={p} fill="var(--c-ochre)" />
      ))}
      <polygon points={stepped(200, 200, 190, 10)} fill="var(--c-black)" />
      <polygon points={stepped(200, 200, 170, 10)} fill="var(--c-cream)" />
      <polygon points={stepped(200, 200, 150, 10)} fill="var(--c-red)" />
      <polygon points={stepped(200, 200, 135, 15)} fill="var(--c-cream)" />
      {/* "syri" (eye) hooks on the four tips, an apotropaic motif */}
      {[
        [200, 30],
        [370, 200],
        [200, 370],
        [30, 200],
      ].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 6} y={y - 6} width="12" height="12" fill="var(--c-ochre)" transform={`rotate(45 ${x} ${y})`} />
      ))}
      <g transform="translate(118 140) scale(7.1)">
        <KilimEagle fill="var(--c-black)" width={EAGLE_W} height={EAGLE_H} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section divider: a woven band of stepped diamonds.                   */
/* ------------------------------------------------------------------ */
export function KilimDivider(props: Props) {
  return (
    <svg className="kilim-divider" viewBox="0 0 240 24" preserveAspectRatio="xMidYMid meet" aria-hidden="true" {...props}>
      <line x1="0" y1="12" x2="240" y2="12" stroke="var(--c-red)" strokeWidth="1" />
      {[40, 80, 120, 160, 200].map((x) => (
        <g key={x}>
          <polygon points={`${x},1 ${x + 11},12 ${x},23 ${x - 11},12`} fill="var(--c-red)" />
          <polygon points={`${x},6 ${x + 6},12 ${x},18 ${x - 6},12`} fill="var(--c-cream)" />
          <rect x={x - 2} y={10} width="4" height="4" fill="var(--c-black)" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Icons for the heirloom chest. Simple line drawings, 64×64 grid.      */
/* ------------------------------------------------------------------ */
const iconBase = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const ICONS: Record<string, ReactNode> = {
  // Qeleshe: white felt dome cap
  qeleshe: (
    <>
      <path d="M12 42 C12 18 52 18 52 42 Z" />
      <path d="M8 42 H56 V47 H8 Z" />
      <path d="M22 26 C26 22 38 22 42 26" />
    </>
  ),
  // Xhubleta: bell-shaped felt skirt with woven bands
  xhubleta: (
    <>
      <path d="M24 10 H40 L44 22 L54 54 H10 L20 22 Z" />
      <path d="M20 22 H44" />
      <path d="M16 36 H48" />
      <path d="M13 46 H51" />
      <path d="M26 41 L32 36 L38 41" />
    </>
  ),
  // Lahuta: single-string bowed lute
  lahuta: (
    <>
      <ellipse cx="32" cy="46" rx="11" ry="13" />
      <path d="M32 33 V8" />
      <path d="M28 8 H36 L34 4 H30 Z" />
      <path d="M32 12 V56" strokeWidth="1.2" />
      <path d="M26 54 H38" />
    </>
  ),
  // Ibrik: copper water jug with spout
  ibrik: (
    <>
      <path d="M26 10 H38 L36 20 C46 24 48 34 46 44 C44 54 20 54 18 44 C16 34 18 24 28 20 Z" />
      <path d="M18 32 L8 20" />
      <path d="M46 26 C56 26 56 42 46 42" />
      <path d="M22 54 H42" />
    </>
  ),
  // Djep: wooden cradle on rockers
  djep: (
    <>
      <path d="M14 26 H50 V42 H14 Z" />
      <path d="M8 50 C20 56 44 56 56 50" />
      <path d="M18 42 L16 52" />
      <path d="M46 42 L48 52" />
      <path d="M14 26 C14 12 50 12 50 26" />
      <path d="M26 34 L32 30 L38 34 L32 38 Z" />
    </>
  ),
  // Furka: distaff with a bundle of wool
  furka: (
    <>
      <path d="M32 26 V60" />
      <path d="M32 6 C44 8 44 24 32 26 C20 24 20 8 32 6 Z" />
      <path d="M26 12 C30 14 34 14 38 12" />
      <path d="M25 19 C30 21 34 21 39 19" />
      <path d="M28 44 H36" />
    </>
  ),
};

export function HeirloomIcon({ name, ...props }: Props & { name: string }) {
  return <svg {...iconBase} {...props}>{ICONS[name]}</svg>;
}

/* Small generic motif for list bullets: a filled diamond with an eye. */
export function DiamondBullet(props: Props) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <polygon points="8,0 16,8 8,16 0,8" fill="var(--c-red)" />
      <polygon points="8,4 12,8 8,12 4,8" fill="var(--c-cream)" />
      <rect x="6.5" y="6.5" width="3" height="3" fill="var(--c-black)" />
    </svg>
  );
}
