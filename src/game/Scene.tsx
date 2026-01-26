"use client";

import { Canvas } from "@react-three/fiber";
import { Physics, RigidBody } from "@react-three/rapier";
import { Grid, KeyboardControls } from "@react-three/drei";
import { Suspense } from "react";
import PodracerController from "./PodracerController";

export enum Controls {
  forward = "forward",
  back = "back",
  left = "left",
  right = "right",
}

const keyMap = [
  { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
  { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
  { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
  { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
];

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
    <KeyboardControls map={keyMap}>
      <Canvas
        camera={{ position: [0, 10, 20], fov: 60 }}
        style={{ width: "100vw", height: "100vh" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
        <Grid
          position={[0, 0.5, 0]}
          args={[500, 500]}
          cellSize={2}
          cellThickness={0.5}
          cellColor="#6f6f6f"
          sectionSize={10}
          sectionThickness={1}
          sectionColor="#9d4b4b"
          fadeDistance={200}
          infiniteGrid
        />
        <Suspense fallback={null}>
          <Physics>
            <Ground />
            <PodracerController />
          </Physics>
        </Suspense>
      </Canvas>
    </KeyboardControls>
  );
}
