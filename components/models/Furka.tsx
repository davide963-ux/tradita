"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  feltBumpTexture,
  headCarvingTexture,
  stickCarvingTexture,
  woodTexture,
  yarnCopTextures,
} from "./textures";

/*
 * Furka (distaff) with a bundle of raw wool, and the boshti (spindle) with its
 * cop of spun yarn, lying on the floor as in the reference photo, joined by
 * the yarn strand.
 *
 * Placement comes from the photo: `photo(x, y)` turns photo pixels into floor
 * coordinates (x → world x, photo "up" → world −z), 1000 px = 1 scene unit.
 */

const S = 1 / 1000;
const photo = (x: number, y: number, h = 0) => new THREE.Vector3((x - 450) * S, h, (y - 575) * S);

/* ---------- distaff, built upright in its own frame (y = length, z = face normal) ---------- */
const STICK_LEN = 0.6;
const BOARD_T = 0.018;
const BEVEL = { bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 };

function distaffGeometry() {
  // Right half of the outline, bottom → top; mirrored for the left half.
  const half: [number, number][] = [
    [0.0175, 0],
    [0.015, STICK_LEN], // tapered stick
    [0.028, 0.635], // flare into the head
    [0.044, 0.652], // notch between stick and lower prong
    [0.05, 0.618],
    [0.057, 0.585], // lower prong tip (points back down the stick)
    [0.068, 0.59],
    [0.071, 0.662],
    [0.064, 0.69], // head plate shoulder
    [0.03, 0.705], // narrows into the board that carries the wool
    [0.03, 0.975],
    [0.04, 0.985], // upper prongs
    [0.036, 1.045],
    [0.028, 1.05],
    [0.02, 1.0],
    [0, 0.99],
  ];
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  half.forEach(([x, y]) => s.lineTo(x, y));
  [...half].reverse().forEach(([x, y]) => x > 0 && s.lineTo(-x, y));
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: BOARD_T, ...BEVEL, curveSegments: 8 });
  g.translate(0, 0, -BOARD_T / 2);
  return g;
}

/** Lumpy wool tuft: an icosphere pushed in and out by layered sine noise. */
function tuftGeometry(r: number, seed: number) {
  // Icosahedron faces don't share vertices; weld them so normals come out smooth.
  const raw = new THREE.IcosahedronGeometry(r, 5);
  raw.deleteAttribute("normal");
  raw.deleteAttribute("uv");
  const g = mergeVertices(raw);
  raw.dispose();
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  const p = [seed * 1.7, seed * 2.3, seed * 3.1];
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    // large lumps + small tufts + fine fluff
    const k =
      0.14 * Math.sin(n.x * 5 + p[0]) * Math.sin(n.y * 4 + p[1]) +
      0.09 * Math.sin(n.y * 13 + p[2]) * Math.sin(n.z * 11 + p[0]) +
      0.05 * Math.sin(n.z * 29 + p[1]) * Math.sin(n.x * 25 + p[2]) +
      0.025 * Math.sin(n.x * 61 + p[2]) * Math.sin(n.y * 57 + p[0]);
    v.addScaledVector(n, r * k);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

// Tufts making up the wool bundle, in the distaff's frame: [x, y, z, radius].
const TUFTS: [number, number, number, number][] = [
  [0.0, 0.74, 0.0, 0.07],
  [-0.06, 0.78, 0.02, 0.065],
  [0.065, 0.79, -0.01, 0.06],
  [0.01, 0.83, 0.04, 0.075],
  [-0.05, 0.86, -0.03, 0.065],
  [0.06, 0.87, 0.02, 0.06],
  [0.0, 0.9, -0.02, 0.07],
  [-0.045, 0.93, 0.03, 0.06],
  [0.05, 0.94, -0.02, 0.058],
  [0.0, 0.97, 0.01, 0.055],
  [0.085, 0.83, 0.0, 0.045],
  [-0.085, 0.82, 0.0, 0.045],
];

/** Loose yarn wraps around the bundle that hold the wool in place. */
function wrapGeometry(y: number, rx: number, rz: number, tilt: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * rx, y + Math.cos(a) * tilt, Math.sin(a) * rz));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, 0.003, 6, true);
}

/* ---------- spindle (along +y from its bottom tip) ---------- */
const SPINDLE_LEN = 0.6;
function spindleRodGeometry() {
  const pts = [
    [0, 0],
    [0.006, 0.006],
    [0.01, 0.07],
    [0.012, 0.16],
    [0.01, 0.48],
    [0.007, 0.57],
    [0.0045, 0.592],
    [0, SPINDLE_LEN],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(pts, 20);
}

function copGeometry() {
  const curve = new THREE.SplineCurve(
    [
      [0.012, 0.13],
      [0.03, 0.17],
      [0.05, 0.22],
      [0.062, 0.28],
      [0.064, 0.31],
      [0.055, 0.36],
      [0.035, 0.42],
      [0.013, 0.47],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
  );
  return new THREE.LatheGeometry(curve.getPoints(40), 48);
}

/** Orientation that lays an object's local +y along `dir` with local +z facing up. */
function layFlat(dir: THREE.Vector3) {
  const y = dir.clone().normalize();
  const z = new THREE.Vector3(0, 1, 0);
  const x = new THREE.Vector3().crossVectors(y, z).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

// Photo landmarks (px): distaff from its bottom end to the top prongs, spindle
// from its lower tip to its upper tip.
const DISTAFF_BOTTOM = photo(185, 1055);
const DISTAFF_DIR = photo(470, 90).sub(photo(185, 1055));
const SPINDLE_BOTTOM = photo(318, 998);
const SPINDLE_DIR = photo(716, 552).sub(photo(318, 998));
// Lift the far end so the wool rests on the floor while the stick end touches it.
const DISTAFF_TILT = 0.085;
const COP_R = 0.064;

export default function Furka() {
  const res = useMemo(() => {
    const wood = woodTexture("#8a6849", [6, 6]);
    wood.rotation = Math.PI / 2; // grain along the stick
    const woodSpindle = woodTexture("#93704f", [2, 2]);
    const stickCarve = stickCarvingTexture();
    const headCarve = headCarvingTexture();
    const fuzz = feltBumpTexture();
    fuzz.repeat.set(4, 4);
    const cop = yarnCopTextures();

    const wool = new THREE.MeshPhysicalMaterial({
      color: "#efe6d1",
      roughness: 1,
      sheen: 1,
      sheenRoughness: 0.9,
      sheenColor: new THREE.Color("#ffffff"),
      bumpMap: fuzz,
      bumpScale: 1.5,
    });
    const decal = (map: THREE.Texture) =>
      new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 });

    const mat = {
      wood: new THREE.MeshStandardMaterial({ map: wood, roughness: 0.6 }),
      woodSpindle: new THREE.MeshStandardMaterial({ map: woodSpindle, roughness: 0.55 }),
      stickCarve: decal(stickCarve),
      headCarve: decal(headCarve),
      wool,
      yarn: new THREE.MeshStandardMaterial({ color: "#e9dfca", roughness: 0.95 }),
      cop: new THREE.MeshPhysicalMaterial({
        map: cop.map,
        bumpMap: cop.bump,
        bumpScale: 2,
        roughness: 1,
        sheen: 0.6,
        sheenColor: new THREE.Color("#ffffff"),
      }),
    };

    const distaffQ = layFlat(DISTAFF_DIR).multiply(
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), DISTAFF_TILT),
    );
    const spindleQ = layFlat(SPINDLE_DIR);

    // Yarn strand: from the side of the wool bundle, sagging to the spindle's upper tip.
    const woolSide = new THREE.Vector3(0.09, 0.86, 0).applyQuaternion(distaffQ).add(DISTAFF_BOTTOM);
    woolSide.y = Math.max(woolSide.y + BOARD_T, 0.06);
    const spindleTip = SPINDLE_DIR.clone()
      .normalize()
      .multiplyScalar(SPINDLE_LEN * 0.97)
      .add(SPINDLE_BOTTOM);
    spindleTip.y = COP_R;
    const mid1 = woolSide.clone().lerp(spindleTip, 0.35).setY(0.03);
    const mid2 = woolSide.clone().lerp(spindleTip, 0.75).setY(0.035);
    const strand = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([woolSide, mid1, mid2, spindleTip]),
      64,
      0.0028,
      6,
      false,
    );

    const geo = {
      distaff: distaffGeometry(),
      rod: spindleRodGeometry(),
      cop: copGeometry(),
      strand,
      tufts: TUFTS.map(([, , , r], i) => tuftGeometry(r, i + 1)),
      wraps: [
        wrapGeometry(0.79, 0.105, 0.075, 0.03),
        wrapGeometry(0.85, 0.11, 0.08, -0.04),
        wrapGeometry(0.9, 0.1, 0.075, 0.05),
      ],
    };

    return {
      textures: [wood, woodSpindle, stickCarve, headCarve, fuzz, cop.map, cop.bump],
      mat,
      geo,
      distaffQ,
      spindleQ,
    };
  }, []);

  useEffect(
    () => () => {
      res.textures.forEach((t) => t.dispose());
      Object.values(res.mat).forEach((m) => m.dispose());
      const { tufts, wraps, ...single } = res.geo;
      [...tufts, ...wraps, ...Object.values(single)].forEach((g) => g.dispose());
    },
    [res],
  );

  const { geo, mat } = res;
  const face = BOARD_T / 2 + 0.0045; // front face incl. bevel

  return (
    <group>
      {/* Distaff + wool, in the distaff's own frame */}
      <group position={[DISTAFF_BOTTOM.x, BOARD_T / 2 + 0.004, DISTAFF_BOTTOM.z]} quaternion={res.distaffQ}>
        <mesh geometry={geo.distaff} material={mat.wood} castShadow receiveShadow />
        <mesh position={[0, 0.3, face]} material={mat.stickCarve}>
          <planeGeometry args={[0.028, 0.56]} />
        </mesh>
        <mesh position={[0, 0.66, face]} material={mat.headCarve}>
          <planeGeometry args={[0.07, 0.06]} />
        </mesh>
        {TUFTS.map(([x, y, z], i) => (
          <mesh key={i} geometry={geo.tufts[i]} material={mat.wool} position={[x, y, z]} castShadow receiveShadow />
        ))}
        {geo.wraps.map((g, i) => (
          <mesh key={i} geometry={g} material={mat.yarn} castShadow />
        ))}
      </group>

      {/* Spindle resting on its cop */}
      <group position={[SPINDLE_BOTTOM.x, COP_R, SPINDLE_BOTTOM.z]} quaternion={res.spindleQ}>
        <mesh geometry={geo.rod} material={mat.woodSpindle} castShadow />
        <mesh geometry={geo.cop} material={mat.cop} castShadow receiveShadow />
      </group>

      <mesh geometry={geo.strand} material={mat.yarn} castShadow />
    </group>
  );
}
