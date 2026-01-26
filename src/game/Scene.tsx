"use client";

import { Canvas } from "@react-three/fiber";
import { Physics, RigidBody } from "@react-three/rapier";
import { Suspense } from "react";
import PodracerController from "./PodracerController";

function Ground() {
  return (
    <RigidBody type="fixed" colliders="cuboid">
      <mesh receiveShadow>
        <boxGeometry args={[500, 0.5, 500]} />
        <meshStandardMaterial color="#e5e5e5" />
      </mesh>
    </RigidBody>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 10, 20], fov: 60 }}
      style={{ width: "100vw", height: "100vh" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
      <Suspense fallback={null}>
        <Physics>
          <Ground />
          <PodracerController />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
