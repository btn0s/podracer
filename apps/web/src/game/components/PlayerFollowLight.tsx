"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { DirectionalLight } from "three";
import { Vector3 } from "three";

const LIGHT_OFFSET = new Vector3(50, 100, 50);
const SHADOW_MAP_SIZE = 4096;
const SHADOW_CAMERA_SIZE = 100;
const SHADOW_CAMERA_FAR = 300;

interface PlayerFollowLightProps {
  playerRef: React.RefObject<{ translation(): { x: number; y: number; z: number } } | null>;
  intensity?: number;
}

export function PlayerFollowLight({
  playerRef,
  intensity = 1.5,
}: PlayerFollowLightProps) {
  const lightRef = useRef<DirectionalLight>(null);

  useFrame(() => {
    if (!lightRef.current || !playerRef.current) return;

    const pos = playerRef.current.translation();
    
    // Move light to follow player
    lightRef.current.position.set(
      pos.x + LIGHT_OFFSET.x,
      pos.y + LIGHT_OFFSET.y,
      pos.z + LIGHT_OFFSET.z
    );
    
    // Point shadow camera at player
    lightRef.current.target.position.set(pos.x, pos.y, pos.z);
    lightRef.current.target.updateMatrixWorld();
  });

  return (
    <directionalLight
      ref={lightRef}
      position={[LIGHT_OFFSET.x, LIGHT_OFFSET.y, LIGHT_OFFSET.z]}
      intensity={intensity}
      castShadow
      shadow-mapSize-width={SHADOW_MAP_SIZE}
      shadow-mapSize-height={SHADOW_MAP_SIZE}
      shadow-camera-left={-SHADOW_CAMERA_SIZE}
      shadow-camera-right={SHADOW_CAMERA_SIZE}
      shadow-camera-top={SHADOW_CAMERA_SIZE}
      shadow-camera-bottom={-SHADOW_CAMERA_SIZE}
      shadow-camera-near={1}
      shadow-camera-far={SHADOW_CAMERA_FAR}
      shadow-bias={-0.0005}
    >
      <object3D attach="target" />
    </directionalLight>
  );
}
