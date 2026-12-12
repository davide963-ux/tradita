"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { kilimTexture, rosetteTexture, woodTexture } from "./textures";

/*
 * Traditional Albanian wooden cradle (djep), units in metres.
 *
 *   - two tall end boards with an arched top, a hand-hole and a painted rosette
 *   - two long side boards with diamond cut-outs, slightly flared outwards
 *   - a carrying bar through both hand-holes, with turned knobs
 *   - two curved rockers across the width (the cradle rocks side to side)
 *   - kilim mattress and a white pillow inside
 *
 * World axes: x = length, y = up, z = width. Floor at y = 0.
 */

const L = 0.95; // inner length between end boards
const W = 0.46; // width
const BASE = 0.08; // top of rockers / bottom of end boards
const END_H = 0.52; // end board height
const END_W = 0.54; // end board width (z)
const END_T = 0.035; // end board thickness
const SIDE_H = 0.27;
const SIDE_T = 0.022;
const BAR_Y = BASE + 0.45;
const BEVEL = { bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 };

function diamondPath(cx: number, cy: number, rx: number, ry: number) {
  const p = new THREE.Path();
  p.moveTo(cx, cy - ry);
  p.lineTo(cx + rx, cy);
  p.lineTo(cx, cy + ry);
  p.lineTo(cx - rx, cy);
  p.closePath();
  return p;
}

/** End board outline in its own plane (u across width, v up), with hand-hole. */
function endBoardGeometry() {
  const hw = END_W / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + 0.03, 0);
  s.lineTo(hw - 0.03, 0);
  s.lineTo(hw, 0.04); // small foot chamfer
  s.lineTo(hw, END_H - 0.12);
  s.quadraticCurveTo(hw, END_H, 0, END_H); // arched top
  s.quadraticCurveTo(-hw, END_H, -hw, END_H - 0.12);
  s.lineTo(-hw, 0.04);
  s.closePath();

  // Elongated hand-hole the carrying bar passes through.
  const hole = new THREE.Path();
  hole.absellipse(0, BAR_Y - BASE, 0.075, 0.03, 0, Math.PI * 2, false, 0);
  s.holes.push(hole);

  const g = new THREE.ExtrudeGeometry(s, { depth: END_T, ...BEVEL, curveSegments: 24 });
  g.translate(0, 0, -END_T / 2);
  return g;
}

/** Long side board (x along length, y up) with three diamond cut-outs. */
function sideBoardGeometry() {
  const hl = L / 2;
  const s = new THREE.Shape();
  s.moveTo(-hl, 0);
  s.lineTo(hl, 0);
  s.lineTo(hl, SIDE_H);
  // gentle dip in the middle of the top edge, typical of hand-cut boards
  s.quadraticCurveTo(0, SIDE_H - 0.04, -hl, SIDE_H);
  s.closePath();
  for (const x of [-0.26, 0, 0.26]) s.holes.push(diamondPath(x, SIDE_H * 0.5, 0.045, 0.06));
  const g = new THREE.ExtrudeGeometry(s, { depth: SIDE_T, ...BEVEL, curveSegments: 16 });
  g.translate(0, 0, -SIDE_T / 2);
  return g;
}

/** Crescent rocker across the width; its lowest point touches y = 0. */
function rockerGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.36, 0.07);
  s.quadraticCurveTo(0, -0.07, 0.36, 0.07); // bottom arc, midpoint at y = 0
  s.lineTo(0.36, 0.11);
  s.quadraticCurveTo(0, 0.05, -0.36, 0.11); // top arc, midpoint at y ≈ 0.08
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, ...BEVEL, curveSegments: 32 });
  g.translate(0, 0, -0.025);
  return g;
}

export default function Djep({ animate = true }: { animate?: boolean }) {
  const group = useRef<THREE.Group>(null);

  const res = useMemo(() => {
    const wood = woodTexture("#8a5a36", [3, 3]);
    const woodDark = woodTexture("#6b4026", [3, 3]);
    const kilim = kilimTexture();
    const rosette = rosetteTexture();
    return {
      textures: [wood, woodDark, kilim, rosette],
      geo: { end: endBoardGeometry(), side: sideBoardGeometry(), rocker: rockerGeometry() },
      mat: {
        wood: new THREE.MeshStandardMaterial({ map: wood, roughness: 0.62, metalness: 0.02 }),
        woodDark: new THREE.MeshStandardMaterial({ map: woodDark, roughness: 0.58, metalness: 0.02 }),
        kilim: new THREE.MeshStandardMaterial({ map: kilim, roughness: 0.95 }),
        linen: new THREE.MeshStandardMaterial({ color: "#f3ead6", roughness: 0.9 }),
        rosette: new THREE.MeshStandardMaterial({
          map: rosette,
          transparent: true,
          roughness: 0.7,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        }),
      },
    };
  }, []);

  // Free GPU memory when the vitrine scrolls far away and the canvas unmounts.
  useEffect(
    () => () => {
      res.textures.forEach((t) => t.dispose());
      Object.values(res.geo).forEach((g) => g.dispose());
      Object.values(res.mat).forEach((m) => m.dispose());
    },
    [res],
  );

  // Gentle side-to-side rocking around the rockers' curvature.
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.x = animate ? Math.sin(clock.elapsedTime * 1.1) * 0.05 : 0;
  });

  const { geo, mat } = res;
  const endX = L / 2 + END_T / 2;

  return (
    <group ref={group}>
      {/* End boards (rotated so their plane faces ±x) */}
      {[-1, 1].map((side) => (
        <group key={`end${side}`} position={[side * endX, BASE, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh geometry={geo.end} material={mat.woodDark} castShadow receiveShadow />
          {/* painted rosette on the outer face */}
          <mesh
            position={[0, 0.22, side * (END_T / 2 + 0.0045)]}
            rotation={[0, side > 0 ? 0 : Math.PI, 0]}
            material={mat.rosette}
          >
            <planeGeometry args={[0.3, 0.3]} />
          </mesh>
        </group>
      ))}

      {/* Rockers under each end board */}
      {[-1, 1].map((side) => (
        <mesh
          key={`rocker${side}`}
          geometry={geo.rocker}
          material={mat.woodDark}
          position={[side * endX, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          castShadow
          receiveShadow
        />
      ))}

      {/* Side boards, flared ~5° outwards */}
      {[-1, 1].map((side) => (
        <mesh
          key={`side${side}`}
          geometry={geo.side}
          material={mat.wood}
          position={[0, BASE + 0.03, side * (W / 2)]}
          rotation={[side * 0.09, 0, 0]}
          castShadow
          receiveShadow
        />
      ))}

      {/* Bottom board */}
      <mesh material={mat.wood} position={[0, BASE + 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[L, 0.02, W]} />
      </mesh>

      {/* Kilim mattress + pillow */}
      <RoundedBox
        args={[L - 0.04, 0.09, W - 0.05]}
        radius={0.02}
        smoothness={3}
        position={[0, BASE + 0.095, 0]}
        material={mat.kilim}
        receiveShadow
      />
      <RoundedBox
        args={[0.2, 0.07, W - 0.12]}
        radius={0.03}
        smoothness={4}
        position={[-L / 2 + 0.14, BASE + 0.17, 0]}
        material={mat.linen}
        castShadow
      />

      {/* Carrying bar with turned knobs */}
      <mesh material={mat.woodDark} position={[0, BAR_Y, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.017, 0.017, L + END_T * 2 + 0.08, 20]} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={`knob${side}`}
          material={mat.woodDark}
          position={[side * (L / 2 + END_T + 0.05), BAR_Y, 0]}
          castShadow
        >
          <sphereGeometry args={[0.03, 20, 16]} />
        </mesh>
      ))}
    </group>
  );
}
