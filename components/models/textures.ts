import * as THREE from "three";

// Procedural textures drawn on <canvas>: no image files to download or license.

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable");
  return { c, ctx };
}

function toTexture(c: HTMLCanvasElement, repeat?: [number, number]) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

/** Walnut-like grain: wavy darker streaks over a warm base. */
export function woodTexture(base = "#8a5a36", repeat: [number, number] = [1, 1]) {
  const { c, ctx } = canvas(512, 512);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  // Deterministic pseudo-random so every render looks the same.
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 90; i++) {
    const y0 = rnd() * 512;
    const amp = 2 + rnd() * 6;
    const freq = 0.01 + rnd() * 0.02;
    ctx.strokeStyle = `rgba(40, 20, 8, ${0.08 + rnd() * 0.18})`;
    ctx.lineWidth = 0.6 + rnd() * 2.2;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 8) {
      const y = y0 + Math.sin(x * freq + i) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  return toTexture(c, repeat);
}

/** Kilim weave: red field, rows of stepped diamonds, cream/black borders. */
export function kilimTexture() {
  const { c, ctx } = canvas(512, 512);
  ctx.fillStyle = "#7d1a17";
  ctx.fillRect(0, 0, 512, 512);
  const diamond = (cx: number, cy: number, r: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fill();
  };
  // borders
  ctx.fillStyle = "#1c1410";
  ctx.fillRect(0, 0, 512, 40);
  ctx.fillRect(0, 472, 512, 40);
  for (let x = 16; x < 512; x += 32) {
    diamond(x, 20, 12, "#efe2c4");
    diamond(x, 492, 12, "#efe2c4");
  }
  // field
  for (let row = 0; row < 3; row++) {
    const cy = 120 + row * 136;
    for (let col = 0; col < 4; col++) {
      const cx = 64 + col * 128 + (row % 2) * 0;
      diamond(cx, cy, 52, "#1c1410");
      diamond(cx, cy, 38, "#efe2c4");
      diamond(cx, cy, 24, "#7d1a17");
      diamond(cx, cy, 10, "#c8902e");
    }
  }
  return toTexture(c);
}

/** Carved/painted sun rosette (dielli) on transparent background, used as a decal. */
export function rosetteTexture() {
  const { c, ctx } = canvas(512, 512);
  const cx = 256;
  const cy = 256;
  ctx.lineCap = "round";
  const cream = "#ead3a2";
  const red = "#8e201b";
  // outer ring with notches
  ctx.strokeStyle = cream;
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, 220, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = red;
  ctx.lineWidth = 8;
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 198, cy + Math.sin(a) * 198);
    ctx.lineTo(cx + Math.cos(a) * 176, cy + Math.sin(a) * 176);
    ctx.stroke();
  }
  // six-petal rosette: arcs of radius R centred on points of the circle
  const R = 160;
  ctx.fillStyle = "rgba(142, 32, 27, 0.55)";
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = cream;
  ctx.lineWidth = 14;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const px = cx + Math.cos(a) * R;
    const py = cy + Math.sin(a) * R;
    ctx.beginPath();
    ctx.arc(px, py, R, a + Math.PI - Math.PI / 3, a + Math.PI + Math.PI / 3);
    ctx.stroke();
  }
  ctx.fillStyle = cream;
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fill();
  return toTexture(c);
}

/** Fine felt fuzz, used as a bump map so the wool doesn't look like plastic. */
export function feltBumpTexture() {
  const size = 256;
  const { c, ctx } = canvas(size, size);
  const img = ctx.createImageData(size, size);
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 150 + rnd() * 105;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(10, 5);
  return t;
}

/**
 * Red shield with the black double-headed eagle, drawn with paths on a
 * transparent canvas (512×640). Used as a decal on the qeleshe.
 */
export function eagleShieldTexture() {
  const { c, ctx } = canvas(512, 640);

  // Shield: straight top and sides, curving to a point at the bottom.
  ctx.fillStyle = "#d61f26";
  ctx.beginPath();
  ctx.moveTo(36, 24);
  ctx.lineTo(476, 24);
  ctx.lineTo(476, 400);
  ctx.quadraticCurveTo(476, 560, 256, 624);
  ctx.quadraticCurveTo(36, 560, 36, 400);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = ctx.strokeStyle = "#141010";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const half = () => {
    // neck + head facing outwards
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(262, 250);
    ctx.quadraticCurveTo(262, 170, 290, 140);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(296, 132, 21, 0, Math.PI * 2);
    ctx.fill();
    // hooked beak
    ctx.beginPath();
    ctx.moveTo(310, 120);
    ctx.quadraticCurveTo(344, 118, 346, 140);
    ctx.quadraticCurveTo(332, 132, 314, 146);
    ctx.closePath();
    ctx.fill();
    // tongue
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(318, 146);
    ctx.lineTo(336, 158);
    ctx.stroke();

    // shoulder block joining body and wing
    ctx.beginPath();
    ctx.moveTo(256, 205);
    ctx.lineTo(300, 175);
    ctx.lineTo(304, 390);
    ctx.lineTo(256, 385);
    ctx.closePath();
    ctx.fill();

    // stacked wing feathers, longest at the top, tips curling up
    const lengths = [150, 168, 166, 158, 146, 128, 106, 82];
    lengths.forEach((len, i) => {
      const y = 186 + i * 26;
      ctx.lineWidth = 20 - i * 0.8;
      ctx.beginPath();
      ctx.moveTo(290, y);
      ctx.quadraticCurveTo(290 + len * 0.6, y + 6, 290 + len, y - 26 + i * 2.5);
      ctx.stroke();
    });

    // tail feathers fanning down
    ctx.lineWidth = 16;
    for (const [x, y] of [
      [276, 520],
      [298, 502],
      [316, 478],
    ]) {
      ctx.beginPath();
      ctx.moveTo(258, 380);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    // leg with talons
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(282, 392);
    ctx.lineTo(334, 432);
    ctx.stroke();
    ctx.lineWidth = 5;
    for (const [x, y] of [
      [352, 424],
      [356, 440],
      [346, 454],
    ]) {
      ctx.beginPath();
      ctx.moveTo(334, 432);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  half();
  ctx.save();
  ctx.translate(512, 0);
  ctx.scale(-1, 1);
  half();
  ctx.restore();

  // body + central tail feather
  ctx.beginPath();
  ctx.ellipse(256, 300, 34, 82, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(256, 380);
  ctx.lineTo(256, 540);
  ctx.stroke();

  // eyes
  ctx.fillStyle = "#d61f26";
  for (const x of [302, 210]) {
    ctx.beginPath();
    ctx.arc(x, 127, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  return toTexture(c);
}

/* ------------------------------------------------------------------ */
/* Ibrik (copper jug): hammered dimples + engraved bands.               */
/* ------------------------------------------------------------------ */

/** Hammer marks: overlapping soft dimples, darker = lower (bump map). */
function drawDimples(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number) {
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < (w * h) / 500; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 10 + rnd() * 18;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(0,0,0,0.22)");
    g.addColorStop(0.7, "rgba(0,0,0,0.06)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export type EngraveBand = { top: number; bottom: number; flowers: number };

/**
 * Engraved ornament bands (scallops, rope lines, vine with rosettes).
 * `bands` are in canvas-fraction units (0 = top of canvas = top of the lathe).
 * The canvas covers a quarter of the circumference; the texture repeats ×4.
 */
function drawEngraving(ctx: CanvasRenderingContext2D, w: number, h: number, bands: EngraveBand[]) {
  ctx.strokeStyle = ctx.fillStyle = "rgba(40, 18, 8, 0.9)";
  ctx.lineCap = "round";

  const line = (y: number, width = 2) => {
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  };
  const rope = (y: number, gap: number) => {
    line(y - gap / 2, 1.5);
    line(y + gap / 2, 1.5);
    ctx.lineWidth = 1.5;
    for (let x = 0; x < w; x += 7) {
      ctx.beginPath();
      ctx.moveTo(x, y + gap / 2);
      ctx.lineTo(x + 5, y - gap / 2);
      ctx.stroke();
    }
  };
  const scallops = (y: number, size: number, down: boolean) => {
    const n = Math.round(w / (size * 2));
    const step = w / n;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < n; i++) {
      const cx = i * step + step / 2;
      ctx.beginPath();
      ctx.arc(cx, y, step / 2, down ? 0 : Math.PI, down ? Math.PI : Math.PI * 2);
      ctx.stroke();
      // trefoil dot cluster in each scallop
      const dy = down ? size * 0.45 : -size * 0.45;
      for (const [ox, oy] of [
        [0, dy],
        [-3, dy * 0.6],
        [3, dy * 0.6],
      ]) {
        ctx.beginPath();
        ctx.arc(cx + ox, y + oy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
  const rosette = (cx: number, cy: number, r: number) => {
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * r * 0.45, cy + Math.sin(a) * r * 0.45, r * 0.42, r * 0.22, a, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
  };

  for (const b of bands) {
    const top = b.top * h;
    const bottom = b.bottom * h;
    const bh = bottom - top;
    scallops(top + bh * 0.07, bh * 0.07, true);
    rope(top + bh * 0.2, bh * 0.05);
    rope(bottom - bh * 0.2, bh * 0.05);
    scallops(bottom - bh * 0.07, bh * 0.07, true);
    // vine + rosettes in the middle
    const mid = top + bh * 0.5;
    const amp = bh * 0.14;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = mid + Math.sin((x / w) * Math.PI * 2 * b.flowers) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (let i = 0; i < b.flowers; i++) {
      rosette(((i + 0.25) / b.flowers) * w, mid, bh * 0.17);
      // small leaf curls between flowers
      const lx = ((i + 0.75) / b.flowers) * w;
      ctx.beginPath();
      ctx.ellipse(lx, mid, bh * 0.08, bh * 0.04, 0.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

/** Colour map (engraved lines darken the copper) + bump map (dimples + lines). */
export function ibrikBodyTextures(bands: EngraveBand[]) {
  const W = 512;
  const H = 1024;
  const a = canvas(W, H);
  a.ctx.fillStyle = "#ffffff";
  a.ctx.fillRect(0, 0, W, H);
  drawEngraving(a.ctx, W, H, bands);

  const b = canvas(W, H);
  drawDimples(b.ctx, W, H, 3);
  drawEngraving(b.ctx, W, H, bands);

  const map = toTexture(a.c, [4, 1]);
  const bump = new THREE.CanvasTexture(b.c);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(4, 1);
  return { map, bump };
}

export function hammeredBumpTexture(repeat: [number, number] = [4, 2]) {
  const { c, ctx } = canvas(512, 512);
  drawDimples(ctx, 512, 512, 5);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(...repeat);
  return t;
}

/* ------------------------------------------------------------------ */
/* Furka (distaff) + boshti (spindle)                                   */
/* ------------------------------------------------------------------ */

/** Carved groove pattern for the distaff stick (transparent; dark = cut). 64×1024. */
export function stickCarvingTexture() {
  const { c, ctx } = canvas(64, 1024);
  ctx.strokeStyle = ctx.fillStyle = "rgba(45, 24, 10, 0.75)";
  ctx.lineCap = "round";
  // edge lines
  ctx.lineWidth = 2;
  for (const x of [6, 58]) {
    ctx.beginPath();
    ctx.moveTo(x, 8);
    ctx.lineTo(x, 1016);
    ctx.stroke();
  }
  // alternating chevrons and notched dots, as knife-cut folk ornament
  for (let y = 24; y < 1000; y += 46) {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(14, y);
    ctx.lineTo(32, y + 16);
    ctx.lineTo(50, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, y + 32, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  return toTexture(c);
}

/** Lattice of small diamonds for the distaff head plate (transparent). */
export function headCarvingTexture() {
  const { c, ctx } = canvas(256, 256);
  ctx.strokeStyle = "rgba(45, 24, 10, 0.75)";
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 228, 228);
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const cx = 56 + i * 72;
      const cy = 56 + j * 72;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 28);
      ctx.lineTo(cx + 28, cy);
      ctx.lineTo(cx, cy + 28);
      ctx.lineTo(cx - 28, cy);
      ctx.closePath();
      ctx.stroke();
    }
  }
  return toTexture(c);
}

/** Cross-wound spun yarn on the spindle cop: colour map + bump map. */
export function yarnCopTextures() {
  const W = 512;
  const { c, ctx } = canvas(W, W);
  ctx.fillStyle = "#e7dcc6";
  ctx.fillRect(0, 0, W, W);
  let seed = 19;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) {
    const y = rnd() * W * 1.4 - W * 0.2;
    const dir = rnd() < 0.5 ? 1 : -1;
    const shade = 150 + rnd() * 90;
    ctx.strokeStyle = `rgba(${shade}, ${shade - 12}, ${shade - 35}, 0.55)`;
    ctx.lineWidth = 1 + rnd() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + dir * W * 0.35);
    ctx.stroke();
  }
  const map = toTexture(c, [3, 2]);
  const bump = new THREE.CanvasTexture(c);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3, 2);
  return { map, bump };
}
