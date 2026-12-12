"use client";

import { useEffect, useMemo } from "react";
import { Decal } from "@react-three/drei";
import * as THREE from "three";
import { eagleShieldTexture, feltBumpTexture } from "./textures";

/*
 * Qeleshe: white felt dome cap with the red shield + eagle on the front.
 * Built with a LatheGeometry (profile revolved around y). The profile was read
 * off the reference photo as half-width at relative heights; it is a hollow
 * shell with real felt thickness so the open underside looks right.
 * Units: scene units (not metres), base radius 0.4.
 */

const R = 0.4; // base radius
const H = 0.62; // height (photo ratio ≈ 0.78 of the base width)
const T = 0.018; // felt thickness

// [relative height, relative radius] measured from the reference photo.
const PROFILE: [number, number][] = [
  [0, 1],
  [0.1, 0.97],
  [0.3, 0.885],
  [0.5, 0.76],
  [0.7, 0.56],
  [0.85, 0.38],
  [0.95, 0.22],
  [0.985, 0.12],
  [1, 0],
];

// Smooth outer profile (x = radius, y = height), bottom → top.
const PROFILE_CURVE = new THREE.SplineCurve(PROFILE.map(([h, r]) => new THREE.Vector2(r * R, h * H)));

function capGeometry() {
  const outer = PROFILE_CURVE.getPoints(48);
  // Inner wall: outer shrunk by the felt thickness, walked top → bottom so the
  // lathe's normals face into the cap.
  const inner = outer
    .map((p) => new THREE.Vector2(Math.max(p.x - T, 0), Math.max(p.y - T, 0)))
    .reverse();
  inner[0].x = 0; // close the inner apex on the axis
  const pts = [...inner, new THREE.Vector2(R - T * 0.5, -0.002), ...outer];
  pts[pts.length - 1].x = 0; // close the outer apex on the axis
  const g = new THREE.LatheGeometry(pts, 128);
  g.computeVertexNormals();
  return g;
}

// Where the shield sits: a third of the way up the cap, on the front (+z), tilted back to
// follow the surface slope there.
const SHIELD_H = 0.34;
function shieldPlacement() {
  // find the first profile point at/above the target height
  const pts = PROFILE_CURVE.getPoints(200);
  let i = pts.findIndex((p) => p.y >= SHIELD_H * H);
  if (i < 1) i = 1;
  const p = pts[i];
  const prev = pts[i - 1];
  const slope = Math.atan2(prev.x - p.x, p.y - prev.y); // inward lean of the wall
  return { position: [0, p.y, p.x] as [number, number, number], tilt: -slope };
}

export default function Qeleshe() {
  const res = useMemo(() => {
    const bump = feltBumpTexture();
    const shield = eagleShieldTexture();
    const felt = new THREE.MeshPhysicalMaterial({
      color: "#f3efe4",
      roughness: 0.95,
      sheen: 1,
      sheenRoughness: 0.7,
      sheenColor: new THREE.Color("#ffffff"),
      bumpMap: bump,
      bumpScale: 0.6,
      side: THREE.DoubleSide,
    });
    return { bump, shield, felt, geo: capGeometry(), place: shieldPlacement() };
  }, []);

  useEffect(
    () => () => {
      res.bump.dispose();
      res.shield.dispose();
      res.felt.dispose();
      res.geo.dispose();
    },
    [res],
  );

  const { place } = res;

  return (
    <mesh geometry={res.geo} material={res.felt} castShadow receiveShadow>
      <Decal position={place.position} rotation={[place.tilt, 0, 0]} scale={[0.19, 0.24, 0.2]}>
        <meshStandardMaterial
          map={res.shield}
          transparent
          roughness={0.9}
          polygonOffset
          polygonOffsetFactor={-4}
        />
      </Decal>
    </mesh>
  );
}
