"use client";

import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import type { RapierRigidBody } from "@react-three/rapier";
import { KeyboardControls, Sky, Stats } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group } from "three";
import PodracerController from "./PodracerController";
import { PlayerFollowLight } from "./components/PlayerFollowLight";
import { InfiniteGround } from "./components/InfiniteGround";
import { SpeedEffects } from "./components/SpeedEffects";
import { SpeedLines } from "./components/SpeedLines";
import { AudioListenerSync } from "./audio/AudioListenerSync";
import { SpatialEngineAudio } from "./audio/SpatialEngineAudio";
import { DesertTerrain } from "./components/DesertTerrain";
import { HeatMeter } from "./ui/HeatMeter";
import { MultiplayerPanel } from "./ui/MultiplayerPanel";
import { RemotePlayerList } from "./components/RemotePlayerList";
import { useRoom } from "./network/useRoom";


export enum Controls {
  forward = "forward",
  back = "back",
  left = "left",
  right = "right",
  boost = "boost",
}

const keyMap = [
  { name: Controls.forward, keys: ["ArrowUp", "KeyW"] },
  { name: Controls.back, keys: ["ArrowDown", "KeyS"] },
  { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
  { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
  { name: Controls.boost, keys: ["ShiftLeft", "ShiftRight"] },
];

const CANVAS_STYLE = { width: "100vw", height: "100vh" } as const;

function GameWorld() {
  const playerRef = useRef<RapierRigidBody>(null);
  const engineGroupRef = useRef<Group>(null);
  const { sendMovement } = useRoom();

  return (
    <>
      <Sky distance={5000} sunPosition={[100, 100, 100]} turbidity={8} rayleigh={2} />
      <ambientLight intensity={0.3} />
      <PlayerFollowLight playerRef={playerRef} />
      <Suspense fallback={null}>
        <Physics>
          <InfiniteGround playerRef={playerRef} />
          <PodracerController
            physicsRef={playerRef}
            engineGroupRef={engineGroupRef}
            onMovement={sendMovement}
          />
          <DesertTerrain />
          <RemotePlayerList />
        </Physics>
      </Suspense>
      <SpeedEffects />
      <SpeedLines />
      <AudioListenerSync />
      <SpatialEngineAudio engineGroupRef={engineGroupRef} />
      <Stats />
    </>
  );
}

export default function Scene() {
  return (
    <KeyboardControls map={keyMap}>
      <Canvas
        shadows
        camera={{ position: [0, 10, 20], fov: 60, near: 0.1, far: 10000 }}
        style={CANVAS_STYLE}
      >
        <GameWorld />
      </Canvas>
      <HeatMeter />
      <MultiplayerPanel />
    </KeyboardControls>
  );
}
