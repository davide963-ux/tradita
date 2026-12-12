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
