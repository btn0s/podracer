"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Vector3, Quaternion } from "three";
import type { RemotePlayer } from "../stores/networkStore";

interface RemotePodracerProps {
  player: RemotePlayer;
}

const INTERPOLATION_FACTOR = 0.15;

const targetPosition = new Vector3();
const targetQuaternion = new Quaternion();

export function RemotePodracer({ player }: RemotePodracerProps) {
  const groupRef = useRef<Group>(null);
  const currentPosition = useRef(new Vector3(player.x, player.y, player.z));
  const currentQuaternion = useRef(new Quaternion(player.rotX, player.rotY, player.rotZ, player.rotW));

  useFrame(() => {
    if (!groupRef.current) return;

    targetPosition.set(player.x, player.y, player.z);
    targetQuaternion.set(player.rotX, player.rotY, player.rotZ, player.rotW);

    currentPosition.current.lerp(targetPosition, INTERPOLATION_FACTOR);
    currentQuaternion.current.slerp(targetQuaternion, INTERPOLATION_FACTOR);

    groupRef.current.position.copy(currentPosition.current);
    groupRef.current.quaternion.copy(currentQuaternion.current);
  });

  const isDead = player.playerState === "dying" || player.playerState === "dead";
  const baseColor = isDead ? "#666" : "orange";
  const cockpitColor = isDead ? "#444" : "blue";

  return (
    <group ref={groupRef}>
      <mesh position={[-1.5, 0, 0]} castShadow>
        <boxGeometry args={[2, 0.5, 4]} />
        <meshStandardMaterial color={baseColor} />
      </mesh>

      <mesh position={[1.5, 0, 0]} castShadow>
        <boxGeometry args={[2, 0.5, 4]} />
        <meshStandardMaterial color={baseColor} />
      </mesh>

      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[3, 0.2, 0.2]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      <mesh position={[0, 0, 4]} castShadow>
        <boxGeometry args={[1, 0.5, 2]} />
        <meshStandardMaterial color={cockpitColor} />
      </mesh>
    </group>
  );
}
