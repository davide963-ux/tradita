"use client";

import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { hammeredBumpTexture, ibrikBodyTextures, type EngraveBand } from "./textures";

/*
 * Ibrik: hammered copper jug with engraved bands, domed lid with finial,
 * long S-spout, and a strap handle hinged to the lid.
 *
 * All dimensions were read off the reference photo in pixels (x, y with y
 * pointing down) and converted with `px()`: the jug's axis is at x = 590 px,
 * the foot sits at y = 1055 px, and 875 px of height become 0.9 scene units.
 */

const AXIS_X = 590;
const FOOT_Y = 1055;
const S = 0.9 / 875;
const NECK_TOP_Y = 365; // top of the body lathe (under the lid)

const px = (x: number, y: number) => new THREE.Vector3((x - AXIS_X) * S, (FOOT_Y - y) * S, 0);
/** Lathe point from a half-width and a y, both in photo pixels. */
const lp = (halfW: number, y: number) => new THREE.Vector2(halfW * S, (FOOT_Y - y) * S);

/* ---------- body: foot ring + bulb + neck ---------- */
function bodyGeometry() {
  const foot = [lp(0, 1055), lp(138, 1055), lp(141, 1046), lp(134, 1010), lp(124, 1003)];
  const bulb = new THREE.SplineCurve([
    lp(124, 1003),
    lp(152, 982),
    lp(183, 950),
    lp(203, 905),
    lp(207, 878),
    lp(202, 848),
    lp(193, 818),
    lp(178, 788),
    lp(160, 758),
    lp(138, 728),
    lp(114, 698),
    lp(97, 668),
    lp(88, 638),
    lp(85, 600),
    lp(85, 560),
    lp(87, 500),
    lp(90, 450),
    lp(94, 405),
    lp(99, 375),
    lp(101, NECK_TOP_Y),
  ]).getPoints(80);
  const lip = [lp(95, NECK_TOP_Y), lp(91, NECK_TOP_Y + 15)];
  const g = new THREE.LatheGeometry([...foot, ...bulb.slice(1), ...lip], 96);

  // Re-map v to height so engraving bands land at the same heights as in the photo.
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  const maxY = (FOOT_Y - NECK_TOP_Y) * S;
  for (let i = 0; i < pos.count; i++) uv.setY(i, Math.min(pos.getY(i) / maxY, 1));
  uv.needsUpdate = true;
  return g;
}

// Engraved bands, as fractions from the top of the body lathe: (y_px - 365) / 690.
const BANDS: EngraveBand[] = [
  { top: (398 - NECK_TOP_Y) / 690, bottom: (582 - NECK_TOP_Y) / 690, flowers: 1 },
  { top: (688 - NECK_TOP_Y) / 690, bottom: (862 - NECK_TOP_Y) / 690, flowers: 2 },
];

/* ---------- lid: rim band + hammered dome + finial ---------- */
function lidGeometry() {
  const pts = [
    lp(0, 369),
    lp(96, 369),
    lp(112, 366),
    lp(113, 349),
    lp(107, 343),
    lp(104, 340),
    ...new THREE.SplineCurve([
      lp(104, 340),
      lp(100, 318),
      lp(91, 294),
      lp(77, 272),
      lp(55, 255),
      lp(30, 246),
      lp(15, 243),
    ]).getPoints(24).slice(1),
    lp(11, 238),
    lp(10, 231),
    lp(15, 222),
    lp(16, 214),
    lp(12, 204),
    lp(6, 192),
    lp(0, 182),
  ];
  return new THREE.LatheGeometry(pts, 64);
}

/* ---------- tapered tube (spout) ---------- */
function taperedTube(points: THREE.Vector3[], r0: number, r1: number, segs = 64, radial = 20) {
  const path = new THREE.CatmullRomCurve3(points);
  const g = new THREE.TubeGeometry(path, segs, 1, radial, false);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  const c = new THREE.Vector3();
  // TubeGeometry lays out (segs + 1) rings of (radial + 1) vertices, ring i
  // centred on path.getPointAt(i / segs); scale each ring's offset to taper.
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    path.getPointAt(t, c);
    const r = r1 + (r0 - r1) * (1 - t) ** 1.5;
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      v.fromBufferAttribute(pos, k).sub(c).multiplyScalar(r).add(c);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return g;
}

function spoutGeometry() {
  return taperedTube(
    [
      px(432, 842),
      px(396, 812),
      px(362, 772),
      px(338, 702),
      px(328, 612),
      px(330, 522),
      px(332, 442),
      px(325, 388),
      px(306, 358),
      px(276, 346),
      px(240, 352),
    ],
    44 * S,
    11 * S,
  );
}

function handleGeometry() {
  const path = new THREE.CatmullRomCurve3([
    px(688, 388),
    px(730, 356),
    px(790, 360),
    px(840, 400),
    px(868, 470),
    px(862, 560),
    px(828, 650),
    px(795, 730),
    px(785, 800),
    px(802, 872),
  ]);
  return new THREE.TubeGeometry(path, 80, 12 * S, 14, false);
}

function leverGeometry() {
  // strap from the lid dome to the hinge knuckle
  const path = new THREE.CatmullRomCurve3([px(655, 300), px(700, 326), px(736, 346)]);
  return new THREE.TubeGeometry(path, 16, 7 * S, 10, false);
}

export default function Ibrik() {
  const gl = useThree((s) => s.gl);

  const res = useMemo(() => {
    // Procedural studio reflections (no HDR download): metals need something to reflect.
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04).texture;
    room.dispose();
    pmrem.dispose();

    const body = ibrikBodyTextures(BANDS);
    const hammered = hammeredBumpTexture([6, 3]);
    const hammeredSmall = hammeredBumpTexture([2, 8]);

    const copper = {
      color: new THREE.Color("#b86a42"),
      metalness: 1,
      roughness: 0.3,
      envMap: env,
      envMapIntensity: 0.9,
    };
    const mat = {
      body: new THREE.MeshPhysicalMaterial({ ...copper, map: body.map, bumpMap: body.bump, bumpScale: 1.2, side: THREE.DoubleSide }),
      lid: new THREE.MeshPhysicalMaterial({ ...copper, bumpMap: hammered, bumpScale: 1.2 }),
      spout: new THREE.MeshPhysicalMaterial({ ...copper, bumpMap: hammeredSmall, bumpScale: 0.8, side: THREE.DoubleSide }),
      hinge: new THREE.MeshPhysicalMaterial({ ...copper, color: new THREE.Color("#8f5434"), roughness: 0.45 }),
    };
    const geo = {
      body: bodyGeometry(),
      lid: lidGeometry(),
      spout: spoutGeometry(),
      handle: handleGeometry(),
      lever: leverGeometry(),
    };
    return { env, textures: [body.map, body.bump, hammered, hammeredSmall], mat, geo };
  }, [gl]);

  useEffect(
    () => () => {
      res.env.dispose();
      res.textures.forEach((t) => t.dispose());
      Object.values(res.mat).forEach((m) => m.dispose());
      Object.values(res.geo).forEach((g) => g.dispose());
    },
    [res],
  );

  const { geo, mat } = res;
  const hinge = px(736, 346);
  const knuckle = px(688, 388);

  return (
    <group>
      <mesh geometry={geo.body} material={mat.body} castShadow receiveShadow />
      <mesh geometry={geo.lid} material={mat.lid} castShadow />
      <mesh geometry={geo.spout} material={mat.spout} castShadow />
      <mesh geometry={geo.handle} material={mat.hinge} castShadow />
      <mesh geometry={geo.lever} material={mat.hinge} castShadow />
      {/* hinge knuckle on the lid and ring where the handle meets the neck */}
      <mesh position={hinge} rotation={[Math.PI / 2, 0, 0]} material={mat.hinge} castShadow>
        <cylinderGeometry args={[14 * S, 14 * S, 40 * S, 16]} />
      </mesh>
      <mesh position={knuckle} rotation={[Math.PI / 2, 0, 0]} material={mat.hinge} castShadow>
        <torusGeometry args={[12 * S, 5 * S, 10, 20]} />
      </mesh>
    </group>
  );
}
