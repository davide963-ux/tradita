"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { useSyncExternalStore, type ReactNode } from "react";
import Djep from "./Djep";
import Furka from "./Furka";
import Ibrik from "./Ibrik";
import Qeleshe from "./Qeleshe";
import type { ModelKey } from "./registry";

type Framing = { model: ReactNode; camera: [number, number, number]; target: [number, number, number] };

function framing(name: ModelKey, animate: boolean): Framing {
  switch (name) {
    case "qeleshe":
      return { model: <Qeleshe />, camera: [0.3, 0.5, 2.15], target: [0, 0.28, 0] };
    case "ibrik":
      return { model: <Ibrik />, camera: [0.2, 0.62, 2.05], target: [0, 0.43, 0] };
    case "furka":
      return { model: <Furka />, camera: [0.15, 1.35, 1.3], target: [0, 0.03, 0] };
    case "djep":
      return { model: <Djep animate={animate} />, camera: [1.65, 1.05, 1.8], target: [0, 0.26, 0] };
  }
}

const motionQuery = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(motionQuery);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
}

/**
 * One self-contained 3D scene. `active` pauses rendering (frameloop "never")
 * while the vitrine is off-screen so idle models cost no GPU time.
 */
export default function Scene({
  name,
  active,
  fallback,
}: {
  name: ModelKey;
  active: boolean;
  fallback: ReactNode;
}) {
  const reduced = useReducedMotion();
  const { model, camera, target } = framing(name, !reduced);

  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ position: camera, fov: 32, near: 0.05, far: 20 }}
      gl={{ antialias: true, alpha: true }}
      fallback={fallback}
    >
      <hemisphereLight args={["#ffe9c4", "#2a180f", 0.7]} />
      <directionalLight
        position={[1.8, 3, 1.6]}
        intensity={2.4}
        color="#fff1d6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-1.2}
        shadow-camera-right={1.2}
        shadow-camera-top={1.2}
        shadow-camera-bottom={-1.2}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-2, 1.2, -1.5]} intensity={0.6} color="#c8902e" />
      {model}
      <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={2.4} blur={2.4} far={0.8} />
      <OrbitControls
        target={target}
        enablePan={false}
        minDistance={0.9}
        maxDistance={3}
        maxPolarAngle={Math.PI / 2 - 0.05}
        autoRotate={!reduced}
        autoRotateSpeed={0.7}
        enableDamping
      />
    </Canvas>
  );
}
