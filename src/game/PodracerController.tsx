"use client";

import { RigidBody, BallCollider } from "@react-three/rapier";
import { useRef } from "react";

export default function PodracerController() {
  const sphereRef = useRef(null);

  return (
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
      {/* Temporary wireframe for debugging */}
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial wireframe color="red" />
      </mesh>
    </RigidBody>
  );
}
