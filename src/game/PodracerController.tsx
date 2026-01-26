"use client";

import { RigidBody, BallCollider } from "@react-three/rapier";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group } from "three";

export default function PodracerController() {
  const sphereRef = useRef<RapierRigidBody>(null);
  const meshGroupRef = useRef<Group>(null);

  useFrame(() => {
    if (sphereRef.current && meshGroupRef.current) {
      const pos = sphereRef.current.translation();
      meshGroupRef.current.position.set(pos.x, pos.y, pos.z);
    }
  });

  return (
    <>
      {/* Invisible physics sphere */}
      <RigidBody
        ref={sphereRef}
        position={[0, 1, 0]}
        type="dynamic"
        colliders={false}
        restitution={0.2}
        friction={1}
        linearDamping={0.5}
        angularDamping={0.5}
        canSleep={false}
        ccd={true}
      >
        <BallCollider args={[1]} />
      </RigidBody>

      {/* Visible mesh group */}
      <group ref={meshGroupRef}>
        {/* Left engine */}
        <mesh position={[-1.5, 0, 0]} castShadow>
          <boxGeometry args={[2, 0.5, 4]} />
          <meshStandardMaterial color="orange" />
        </mesh>

        {/* Right engine */}
        <mesh position={[1.5, 0, 0]} castShadow>
          <boxGeometry args={[2, 0.5, 4]} />
          <meshStandardMaterial color="orange" />
        </mesh>

        {/* Connection bar */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[3, 0.2, 0.2]} />
          <meshStandardMaterial color="gray" />
        </mesh>

        {/* Cockpit */}
        <mesh position={[0, 0, 4]} castShadow>
          <boxGeometry args={[1, 0.5, 2]} />
          <meshStandardMaterial color="blue" />
        </mesh>
      </group>
    </>
  );
}
