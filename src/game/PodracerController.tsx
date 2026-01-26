"use client";

import { RigidBody, BallCollider } from "@react-three/rapier";
import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group } from "three";
import { Vector3 } from "three";
import { useInput } from "./hooks/useInput";
import { Cable } from "./components/Cable";

const LEFT_ENGINE_CABLE_ATTACH = new Vector3(-1.5, 0, 2);
const RIGHT_ENGINE_CABLE_ATTACH = new Vector3(1.5, 0, 2);
const COCKPIT_CABLE_ATTACH = new Vector3(0, 0, 3);

export default function PodracerController() {
  const sphereRef = useRef<RapierRigidBody>(null);
  const meshGroupRef = useRef<Group>(null);
  const input = useInput();

  const leftCableStart = useMemo(() => COCKPIT_CABLE_ATTACH.clone(), []);
  const leftCableEnd = useMemo(() => LEFT_ENGINE_CABLE_ATTACH.clone(), []);
  const rightCableStart = useMemo(() => COCKPIT_CABLE_ATTACH.clone(), []);
  const rightCableEnd = useMemo(() => RIGHT_ENGINE_CABLE_ATTACH.clone(), []);

  useEffect(() => {
    console.log("Input state:", input);
  }, [input]);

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

        {/* Cables connecting cockpit to engines */}
        <Cable
          startPos={leftCableStart}
          endPos={leftCableEnd}
          segments={10}
          radius={0.025}
        />
        <Cable
          startPos={rightCableStart}
          endPos={rightCableEnd}
          segments={10}
          radius={0.025}
        />
      </group>
    </>
  );
}
